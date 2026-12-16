import ShowcasePlayer from './showcase-player';

// The original is preserved; use the exposure-corrected copy and matching first-frame poster.
export default function VideoShowcase() {
  return <ShowcasePlayer video="/videos/showroom-graded.mp4" poster="/videos/showroom-graded-poster.webp"/>;
}
