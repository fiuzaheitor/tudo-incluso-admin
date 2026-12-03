export const STORE_URL = process.env.NEXT_PUBLIC_STORE_URL || "http://localhost:3000";

export const storeItemUrl = (slug: string) => `${STORE_URL}/item/${slug}`;
export const imageSrc = (url: string) => (url.startsWith("/") ? STORE_URL + url : url);
