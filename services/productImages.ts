const imageOrigin = 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/';

// Keep the original as the fallback. Only request renditions of our own catalogue photos.
export function photoProps(src: string, sizes: string, widths = [480, 800, 1200]) {
  if (!src.startsWith(imageOrigin) || !/\.(png|jpe?g)$/i.test(src)) return { src };

  const srcSet = widths.map(width =>
    `${src}?imageMogr2/thumbnail/${width}x/format/webp/quality/85 ${width}w`
  ).join(', ');
  return { src, srcSet, sizes };
}
