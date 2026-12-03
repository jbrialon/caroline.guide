import { DIRECTUS_URL } from "astro:env/server";

export interface DirectusFile {
  id: string;
  width: number;
  height: number;
}

export interface RemoteImage {
  src: string;
  width: number;
  height: number;
}

export async function fetchDirectus<Data>(path: string, query: Record<string, string> = {}): Promise<Data> {
  const url = new URL(path, DIRECTUS_URL);
  for (const [key, value] of Object.entries(query)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url);
  // stop the build rather than publish a page with missing content
  if (!response.ok) {
    throw new Error(`Directus answered ${response.status} for ${url.pathname}: ${await response.text()}`);
  }

  const body: { data: Data } = await response.json();
  return body.data;
}

export function toRemoteImage(file: DirectusFile): RemoteImage {
  return {
    src: new URL(`/assets/${file.id}`, DIRECTUS_URL).href,
    width: file.width,
    height: file.height,
  };
}
