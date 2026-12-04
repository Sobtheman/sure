// Las cuatro promesas de envío que acompañan la foto en Envíos y cambios
import { shipping } from "@/lib/config";

const es = {
  photoAlt: "Modelo con la camiseta Disidencia blanca y una bolsa de SURE en las manos, sentada en un sofá de cuero",
  promises: [
    { big: "Gratis", small: "El envío en Bogotá, y a toda Colombia con hoodie + camiseta" },
    { big: "Nequi", small: "O llave Bre-B, sin comisión" },
    { big: `${shipping.deliveryDays} días`, small: "Hábiles o menos para que te llegue" },
    { big: `${shipping.exchangeDays} días`, small: "Para cambiar la talla" },
  ],
};

const en: typeof es = {
  photoAlt: "Model in the white Disidencia tee holding a SURE bag, sitting on a leather sofa",
  promises: [
    { big: "Free", small: "Shipping in Bogotá, and anywhere in Colombia on a hoodie + tee" },
    { big: "Nequi", small: "Or Bre-B key, no fees" },
    { big: `${shipping.deliveryDays} days`, small: "Or less to your door (business days)" },
    { big: `${shipping.exchangeDays} days`, small: "To exchange your size" },
  ],
};

export const shippingCopy = { es, en };
