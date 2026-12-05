import { fetchDirectus, toRemoteImage, type DirectusFile, type RemoteImage } from "../lib/directus";

export interface Photo {
  image: RemoteImage;
  caption: string;
}

interface DirectusPhoto {
  image: DirectusFile;
  caption: string;
}

function toPhoto(row: DirectusPhoto): Photo {
  return {
    image: toRemoteImage(row.image),
    caption: row.caption,
  };
}

const rows = await fetchDirectus<DirectusPhoto[]>("/items/photos", {
  fields: "caption,image.id,image.width,image.height",
  sort: "id",
});

export const photos = rows.map(toPhoto);
