import type { ImageMetadata } from "astro";
import background from "../assets/background.jpg";
import background2 from "../assets/background-2.jpg";
import background3 from "../assets/background-3.jpg";
import backgroundBanner from "../assets/background-banner.jpg";
import image1 from "../assets/presentation/image-1.jpg";
import image2 from "../assets/presentation/image-2.jpg";
import image5 from "../assets/presentation/image-5.jpg";
import image6 from "../assets/presentation/image-6.jpg";
import image7 from "../assets/presentation/image-7.jpg";
import image9 from "../assets/presentation/image-9.jpg";

export interface Photo {
  image: ImageMetadata;
  caption: string;
}

export const photos: Photo[] = [
  {
    image: background3,
    caption: "Randonnée sur les crêtes avec le mulet bâté",
  },
  {
    image: backgroundBanner,
    caption: "Jeunes mariés en calèche, face aux montagnes de l'Ubaye",
  },
  {
    image: image6,
    caption: "Portage muletier dans l'alpage, face aux sommets",
  },
  { image: background2, caption: "Sommet rocheux saupoudré de neige" },
  { image: image1, caption: "Balade en calèche le long de la rivière" },
  {
    image: image5,
    caption: "Arrivée au bivouac avec le mulet et les randonneurs",
  },
  { image: background, caption: "Lac d'altitude au pied des sommets" },
  { image: image9, caption: "Deux chevaux au pré dans la vallée" },
  { image: image7, caption: "Cheval de trait attelé pour le débardage" },
  {
    image: image2,
    caption: "Calèche sur la route du village, couleurs d'automne",
  },
];
