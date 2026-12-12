// Keep this condition in sync with the collage's CSS. The browser chooses the
// source before hydration, including when a window moves between monitors.
export const panoramicMedia = '(min-width: 1600px) and (min-aspect-ratio: 21/9)';

export const emptyImage = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
const widths = {
  campaign: [800, 1280, 1600, 2560, 3200, 3840],
  jeans: [480, 960, 1280, 1920, 2560],
  hoodie: [480, 960, 1440, 1920],
  shoes: [480, 960, 1200, 1920, 2560],
  'print-jeans': [480, 960],
  'print-hoodie': [480, 960],
  'print-shoes': [480, 960],
  portrait: [480, 1254],
  rack: [480, 1440, 2560, 3440, 4096, 5120, 6880, 8192, 10240],
  shop: [480, 1200],
  rail: [480, 960, 1200, 1920],
} as const;

export type PanoramicPhoto = keyof typeof widths;

// The wide photo is cropped to cover. Select for the rendered height as
// well as the viewport width so regular desktop crops stay sharp on Retina.
export const rackSource = {
  photo: 'rack',
  media: '(min-width: 1441px)',
  sizes: `${panoramicMedia} max(100vw, 3417px), max(100vw, calc(clamp(1440px, 88vw, 2304px) * 2.24))`,
} as const;

export function PanoramicSource({
  photo,
  sizes,
  media = panoramicMedia,
}: {
  photo: PanoramicPhoto;
  sizes: string;
  media?: string;
}) {
  return (
    <source
      media={media}
      type="image/webp"
      sizes={sizes}
      srcSet={widths[photo].map((w) => `/design/panoramic/${photo}-${w}.webp ${w}w`).join(', ')}
    />
  );
}
