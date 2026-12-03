import catalog from "./catalog.json";
import { resolveAbout } from "./about.js";
import { resolveHome } from "./home.js";

export const site = catalog.site;
export const about = resolveAbout(catalog.about);
export const home = resolveHome(catalog.home);
export const announcements = catalog.announcements;
export const freeGift = catalog.freeGift;
export const ageGate = catalog.ageGate;
export const images = catalog.images;
export const discounts = catalog.discounts;
export const promoCodes = discounts.promoCodes ?? [];
// Promo codes are matched case-insensitively and ignore surrounding spaces.
export const normalizePromoCode = (value) => String(value ?? "").trim().toUpperCase();
export const findPromoCode = (value) => {
  const normalized = normalizePromoCode(value);
  if (!normalized) return null;
  return promoCodes.find((promo) => normalizePromoCode(promo.code) === normalized) ?? null;
};
export const paymentMethods = catalog.paymentMethods;
export const categories = catalog.categories;
export const products = catalog.products;
export const merch = catalog.merch;
export const getCategory = (id) => categories.find((c) => c.id === id);

// A category name of "." (or empty) is a placeholder that should not be shown.
const placeholderName = /^\.*$/;
export const isPlaceholderName = (value) => placeholderName.test(String(value ?? "").trim());
export const visibleName = (value) =>
  isPlaceholderName(value) ? "" : String(value ?? "").trim();
export const categorySeoName = (category) =>
  visibleName(category?.name) ||
  String(category?.introTitle || category?.blurb || "").trim() ||
  "Products";

// Telegram order/contact link. Accepts a username, @username or full t.me URL.
export const telegramUsername = (value = site.telegram) =>
  String(value || "")
    .trim()
    .replace(/^@/, "")
    .replace(/^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\//i, "")
    .replace(/[/?#].*$/, "");
export const telegramHref = (text = "") => {
  const username = telegramUsername();
  return `https://t.me/${username}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};
