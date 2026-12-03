import { fetchDirectus } from "../lib/directus";

interface DirectusSite {
  name: string;
  title: string;
  tagline: string;
  description: string;
  footer_tagline: string;
  facebook_url: string;
  phone: string;
  email: string;
  place_name: string;
  place_description: string;
  latitude: number;
  longitude: number;
}

const row = await fetchDirectus<DirectusSite>("/items/site");

export const site = {
  name: row.name,
  title: row.title,
  tagline: row.tagline,
  description: row.description,
  footerTagline: row.footer_tagline,
  facebookUrl: row.facebook_url,
  phone: row.phone,
  email: row.email,
  place: {
    name: row.place_name,
    description: row.place_description,
    latitude: row.latitude,
    longitude: row.longitude,
  },
};
