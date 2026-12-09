import type { ComponentProps } from 'react';
import imageVariants from '../data/optimizedImages.json';

type Variant = { compact: string; compactWidth: number; fullWidth: number };
const variants: Record<string, Variant | undefined> = imageVariants;

export function ResponsiveImage({
  src, sizes = '100vw', decoding = 'async', ...props
}: Omit<ComponentProps<'img'>, 'srcSet'>) {
  const variant = src ? variants[src] : undefined;
  return <img
    {...props}
    src={src}
    decoding={decoding}
    srcSet={variant ? variant.compact + ' ' + variant.compactWidth + 'w, ' + src + ' ' + variant.fullWidth + 'w' : undefined}
    sizes={variant ? sizes : undefined}
  />;
}