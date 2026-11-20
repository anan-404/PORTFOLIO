/**
 * Central Social Media Links Configuration.
 * 
 * Empty values remain inactive and will not create broken links.
 * When real URLs are supplied here, icons activate automatically.
 */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/culture.chief/",
  whatsapp: "https://wa.me/918796794107",
  linkedin: "https://www.linkedin.com/in/anand-gupta-strategist",
  substack: "https://thetraceindia.substack.com/"
};

export type SocialPlatform = keyof typeof SOCIAL_LINKS;
