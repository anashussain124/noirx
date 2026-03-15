import { StaticImageData } from "next/image";

export interface GalleryImage {
  id: string;
  src: string | StaticImageData;
  alt: string;
  category: string;
}
