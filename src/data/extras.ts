import { fetchDirectus } from "../lib/directus";

export interface Extra {
  label: string;
  price: string;
}

export const extras = await fetchDirectus<Extra[]>("/items/extras", {
  fields: "label,price",
  sort: "id",
});
