/* SURE — datos del negocio. Se cambian aquí y se actualizan en todo el sitio. */

// WhatsApp de pedidos (sin indicativo)
const PHONE = "3204262765";
// Nequi y llave Bre-B para los pagos (otro número)
const PAY = "3138131476";

export const store = {
  name: "SURE",
  instagram: "https://www.instagram.com/surewearco/",
  instagramHandle: "@surewearco",
  // Mensaje directo de Instagram (abre el chat con la marca)
  instagramDM: "https://ig.me/m/surewearco",
  tiktok: "https://www.tiktok.com/@surewearco",
  // Video "SURE, el primer año" (también va en la página de la historia)
  tiktokVideo: "https://www.tiktok.com/@surewearco/video/7703394356274679061",
  // WhatsApp de pedidos, con indicativo y sin espacios
  whatsapp: `57${PHONE}`,
  whatsappLabel: readableKey(PHONE),
  // Pago por transferencia (Nequi o llave Bre-B), sin comisión. holder: titular, se muestra solo si no está vacío.
  transfer: {
    nequi: PAY,
    llave: PAY,
    holder: "",
  },
};

// Número o llave en grupos legibles: 3204262765 -> 320 426 2765
export function readableKey(value: string) {
  return /^\d{10}$/.test(value) ? value.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3") : value;
}

// Todo chat de WhatsApp abre con un mensaje listo para enviar (según el idioma de la página)
export const whatsappHello = {
  es: "Hola SURE, vengo de la página y quiero más información.",
  en: "Hi SURE, I'm writing from your website and I'd like more info.",
};

export function whatsappLink(text: string = whatsappHello.es) {
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const hero = {
  collection: "Disidencia",
  // Film "disidencia 02" (Drive), sin audio y recortado antes del cierre. Celular 720p, escritorio 1080p.
  film: { mobile: "/media/disidencia-720.mp4", desktop: "/media/disidencia-1080.mp4" },
  poster: "/img/hero/film-poster.jpg",
  posterAlt: {
    es: "Modelo con la camiseta Disidencia blanca y una pañoleta roja en una librería",
    en: "Model wearing the white Disidencia tee and a red bandana in a bookstore",
  },
};

export const shipping = {
  fee: 15000, // envío al resto del país
  freeRegion: "Bogotá D.C.", // dentro de Bogotá el envío es gratis
  deliveryDays: 4, // "Llega en 4 días hábiles o menos"
  exchangeDays: 15, // días para cambio de talla después de la entrega
};

// Combo: un hoodie y una camiseta en el mismo pedido = envío gratis a toda Colombia
export function hasCombo(kinds: string[]) {
  return kinds.includes("hoodie") && kinds.includes("camiseta");
}

// Costo de envío. kinds: tipo de cada prenda del pedido; region: departamento (sin región aún, como fuera de Bogotá).
// Lo usan la bolsa, el checkout y el servidor.
export function shippingFor(kinds: string[], region?: string) {
  if (region === shipping.freeRegion || hasCombo(kinds)) return 0;
  return shipping.fee;
}
