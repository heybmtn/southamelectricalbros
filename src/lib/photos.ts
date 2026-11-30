import photo1 from '../assets/photos/photo-1.jpg';
import photo2 from '../assets/photos/photo-2.jpg';
import photo3 from '../assets/photos/photo-3.jpg';
import photo4 from '../assets/photos/photo-4.jpg';
import team from '../assets/photos/team.jpg';
import type { PhotoKey } from '../data/services';

export const PHOTOS = {
  'photo-1': photo1,
  'photo-2': photo2,
  'photo-3': photo3,
  'photo-4': photo4,
  team,
} as const satisfies Record<PhotoKey, ImageMetadata>;
