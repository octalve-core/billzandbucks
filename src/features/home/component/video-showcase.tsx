import ShowcasePlayer from './showcase-player';

// Both assets are committed to public/videos; no runtime filesystem dependency.
export default function VideoShowcase() {
  return <ShowcasePlayer video="/videos/showroom.mp4" poster="/videos/showroom-poster.webp"/>;
}
