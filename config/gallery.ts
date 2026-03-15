import { GalleryImage } from "@/types/gallery";

import mainFloor from "@/public/images/interior/noir-main-floor.jpg";
import stylingMirrors from "@/public/images/interior/noir-styling-mirrors.jpg";
import pedicureArea from "@/public/images/interior/noir-pedicure-area.jpg";
import glassPartition from "@/public/images/gallery/noir-glass-partition.jpg";
import reception from "@/public/images/branding/noir-reception.jpg";
import nightLogo from "@/public/images/branding/noir-night-logo.jpg";

export const galleryConfig: GalleryImage[] = [
  {
    id: "1",
    src: mainFloor,
    alt: "NOIR salon main interior",
    category: "Interior"
  },
  {
    id: "2",
    src: stylingMirrors,
    alt: "NOIR styling stations",
    category: "Interior"
  },
  {
    id: "3",
    src: pedicureArea,
    alt: "NOIR pedicure area",
    category: "Interior"
  },
  {
    id: "4",
    src: glassPartition,
    alt: "NOIR luxury interior design",
    category: "Experience"
  },
  {
    id: "5",
    src: reception,
    alt: "NOIR reception area",
    category: "Brand"
  },
  {
    id: "6",
    src: nightLogo,
    alt: "NOIR salon brand logo",
    category: "Brand"
  }
];
