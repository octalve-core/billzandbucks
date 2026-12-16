import { existsSync } from 'node:fs';
import { join } from 'node:path';
import ShowcasePlayer from './showcase-player';

export default function VideoShowcase() {
 const has=(name:string)=>existsSync(join(process.cwd(),'public','videos',name));
 const replacement=has('interior-showcase.mp4');
 return <ShowcasePlayer video={replacement?'/videos/interior-showcase.mp4':'/videos/showroom-graded.mp4'} poster={replacement?(has('interior-showcase-poster.webp')?'/videos/interior-showcase-poster.webp':undefined):'/videos/showroom-graded-poster.webp'}/>;
}
