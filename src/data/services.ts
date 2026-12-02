import type { ImageMetadata } from "astro";
import image1 from "../assets/presentation/image-1.jpg";
import image2 from "../assets/presentation/image-2.jpg";
import image3 from "../assets/presentation/image-trois.jpg";
import image4 from "../assets/presentation/image-4.jpg";
import image5 from "../assets/presentation/image-5.jpg";
import image6 from "../assets/presentation/image-6.jpg";
import image7 from "../assets/presentation/image-7.jpg";
import image8 from "../assets/presentation/image-8.jpg";
import image9 from "../assets/presentation/image-9.jpg";

export interface Service {
  title: string;
  category: "caleche" | "mulet";
  duration?: string;
  price: string;
  image: ImageMetadata;
  text: string;
  note?: string;
}

export const services: Service[] = [
  {
    category: "caleche",
    title: "Balade au fil de l'eau",
    duration: "1 heure",
    price: "35 € adulte · 20 € enfant",
    image: image1,
    text: "Au départ du plan d'eau de Rioclar, venez profiter d'une balade le long de la rivière, avec de jolis points de vue sur l'Ubaye.",
  },
  {
    category: "caleche",
    title: "Balade dans le vallon de Rioclar",
    duration: "1 heure",
    price: "35 € adulte · 20 € enfant",
    image: image2,
    text: "Au départ de Rioclar, venez prendre le temps de découvrir un joli vallon de montagne marqué par le pastoralisme.",
  },
  {
    category: "caleche",
    title: "Balade gourmande",
    duration: "3 heures",
    price: "65 € adulte · 35 € enfant",
    image: image3,
    text: "Au départ de Rioclar, venez déguster un petit panier de produits locaux lors d'une balade dans le vallon, au rythme des chevaux.",
    note: "Calèche privatisée pour un couple : 100 € par personne.",
  },
  {
    category: "mulet",
    title: "Itinérance avec portage muletier",
    price: "150 € par personne",
    image: image4,
    text: "Venez randonner avec une professionnelle de la montagne sur 2 jours, en famille ou entre amis, avec une nuit en bivouac. Un sac léger à la journée, une soirée conviviale et les joies du partage avec l'animal.",
  },
  {
    category: "mulet",
    title: "Bivouac avec portage muletier",
    price: "Tarif à définir ensemble",
    image: image5,
    text: "Une expérience sur plusieurs jours avec une accompagnatrice en montagne et son mulet Badou, qui deviendra vite la mascotte de l'expédition.",
  },
  {
    category: "mulet",
    title: "Portage muletier",
    price: "350 € par jour",
    image: image6,
    text: "Avec le portage animal, nous proposons une alternative écologique à l'héliportage et aux engins motorisés. Que ce soit pour ravitailler des refuges ou des cabanes d'alpage, ou pour monter du matériel de travaux ou de vidéo en montagne, le portage animal est la solution.",
  },
  {
    category: "mulet",
    title: "Débardage",
    price: "350 € par jour",
    image: image7,
    text: "Profitez de la traction animale pour faire votre bois en réduisant votre impact carbone. Les chevaux peuvent se faufiler dans des espaces difficiles d'accès pour les engins motorisés.",
  },
  {
    category: "mulet",
    title: "Travaux agricoles",
    price: "Tarif à définir ensemble",
    image: image8,
    text: "La traction animale convient très bien aux travaux de maraîchage. La précision du travail et le respect des sols sont très appréciés dans les petites exploitations.",
  },
  {
    category: "mulet",
    title: "Pension",
    price: "6 € par jour et par cheval",
    image: image9,
    text: "Vous cherchez à faire garder votre dada préféré dans un troupeau de montagne ? Les Crinières des Cimes, c'est aussi un troupeau de 4 à 15 équidés tout au long de l'année, dans différents parcs, avec herbe, foin et eau à volonté, ainsi que des soins à définir ensemble.",
  },
];
