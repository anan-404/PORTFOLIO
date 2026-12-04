const TIME = 800;
const clamp = n => Math.min(1, Math.max(0, n));

export function bindWeatherToggle(button, commit) {
  const art = button.querySelector('.weather-toggle__art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const allowMotion = () => button.dataset.motion !== 'off' && !reduced.matches;
  const sources = ['day','night'].map(mode => art.querySelector('.weather-toggle__scene--'+mode+' img').src);
  let drag, transition, frame, settleTimer, observer, ignorePointerClick = false;

  function paint(p) {
    button.style.setProperty('--weather-scrub', (-TIME * p)+'ms');
  }
  function clear() {
    if (frame != null) cancelAnimationFrame(frame);
    if (settleTimer != null) clearTimeout(settleTimer);
    observer?.disconnect();
    frame = settleTimer = observer = undefined;
    transition?.remove();
    transition = undefined;
    delete button.dataset.scrub;
    delete button.dataset.dragging;
    button.style.removeProperty('--weather-scrub');
  }
  function start(mode) {
    transition = document.createElement('span');
    transition.className = 'weather-toggle__travel'+(mode==='night' ? ' weather-toggle__travel--dawn':'');
    const roll = document.createElement('span');
    roll.className = 'weather-toggle__traveler';
    ['sun','moon'].forEach((face,i) => {
      const surface = document.createElement('span');
      surface.className = 'weather-toggle__traveler-'+face;
      surface.style.setProperty('--art','url('+JSON.stringify(sources[i])+')');
      roll.append(surface);
    });
    transition.append(roll);
    paint(0);
    button.dataset.scrub='true';
    art.append(transition);
  }
  function finish(mode) {
    if (button.dataset.mode !== mode) { clear(); return; }
    if (transition) {
      observer = new MutationObserver(() => {
        if (button.dataset.mode !== mode) clear();
      });
      observer.observe(button,{attributes:true,attributeFilter:['data-mode']});
      settleTimer = setTimeout(clear,1200);
    }
    const rect = button.getBoundingClientRect();
    commit(rect.left+rect.width/2,rect.top+rect.height/2);
  }
  function settle(from,to,mode,clicked=false) {
    if (!transition || !allowMotion()) {
      clear();
      if (to === 1) finish(mode);
      return;
    }
    const startAt=performance.now();
    const duration=clicked?TIME:Math.min(430,Math.max(130,Math.abs(to-from)*530));
    const tick=now=>{
      const t=clamp((now-startAt)/duration);
      const eased=clicked?t*t*(3-2*t):1-(1-t)**3;
      paint(from+(to-from)*eased);
      if(t<1) frame=requestAnimationFrame(tick);
      else if(to===1) finish(mode); else clear();
    };
    frame=requestAnimationFrame(tick);
  }
  function down(e) {
    if (e.button!==0 || !e.isPrimary || transition || drag) return;
    ignorePointerClick=false;
    drag={id:e.pointerId,x:e.clientX,mode:button.dataset.mode,progress:0,moved:false};
    button.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag || drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x;
    if (!drag.moved && Math.abs(dx)<4) return;
    if (!drag.moved) {
      drag.moved=true;
      button.dataset.dragging='true';
      if(allowMotion()) start(drag.mode);
    }
    const direction=drag.mode==='night'?-1:1;
    const width = art.clientWidth || button.clientWidth;
    drag.progress=clamp(dx*direction/(width*.44));
    if(transition) paint(drag.progress);
  }
  function release(e) {
    if(!drag || drag.id!==e.pointerId)return;
    if(e.type==='pointerup')move(e);
    const current=drag;
    drag=undefined;
    if(button.hasPointerCapture(e.pointerId))button.releasePointerCapture(e.pointerId);
    delete button.dataset.dragging;
    if(!current.moved)return;
    ignorePointerClick=true;
    const shouldSwitch=e.type==='pointerup' && current.progress>=.5;
    settle(current.progress,shouldSwitch?1:0,current.mode);
  }
  function click(e) {
    if (e.detail>0 && ignorePointerClick) {ignorePointerClick=false;return;}
    if (transition || drag)return;
    const mode=button.dataset.mode;
    if(allowMotion()) start(mode);
    settle(0,1,mode,true);
  }
  const handlers={pointerdown:down,pointermove:move,pointerup:release,pointercancel:release,lostpointercapture:release,click};
  for(const [name,fn] of Object.entries(handlers))button.addEventListener(name,fn);
  return ()=>{
    for(const [name,fn] of Object.entries(handlers))button.removeEventListener(name,fn);
    if(drag && button.hasPointerCapture(drag.id))button.releasePointerCapture(drag.id);
    clear();
  };
}
