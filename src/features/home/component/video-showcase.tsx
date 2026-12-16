import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import ShowcasePlayer from './showcase-player';

const videoPath = '/videos/showroom.mp4';
const posterPath = '/videos/showroom-poster.webp';

export default function VideoShowcase() {
  const publicDir = join(process.cwd(), 'public');
  const hasVideo = existsSync(join(publicDir, 'videos', 'showroom.mp4'));
  const hasPoster = existsSync(join(publicDir, 'videos', 'showroom-poster.webp'));
  return <ShowcasePlayer video={hasVideo ? videoPath : undefined} poster={hasPoster ? posterPath : undefined}/>;
}
