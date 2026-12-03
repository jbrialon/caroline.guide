import {
  fetchDirectus,
  toRemoteImage,
  type DirectusFile,
  type RemoteImage,
} from "../lib/directus";

export interface Service {
  title: string;
  category: "caleche" | "mulet";
  duration?: string;
  price: string;
  image: RemoteImage;
  text: string;
  note?: string;
}

interface DirectusService {
  title: string;
  category: "caleche" | "mulet";
  duration: string | null;
  price: string;
  image: DirectusFile;
  text: string;
  note: string | null;
}

function toService(row: DirectusService): Service {
  return {
    title: row.title,
    category: row.category,
    duration: row.duration ?? undefined,
    price: row.price,
    image: toRemoteImage(row.image),
    text: row.text,
    note: row.note ?? undefined,
  };
}

const rows = await fetchDirectus<DirectusService[]>("/items/services", {
  fields:
    "title,category,duration,price,text,note,image.id,image.width,image.height",
  "filter[archived][_eq]": "false",
  sort: "sort,id",
});

export const services = rows.map(toService);
