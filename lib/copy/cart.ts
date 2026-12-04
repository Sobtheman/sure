// Textos de la bolsa (panel lateral, bolsa vacía, barra de envío gratis) y de los avisos al agregar. Mismas claves en los dos idiomas.
const es = {
  bag: "Bolsa",
  close: "Cerrar bolsa",
  // "Blanco · Talla M"
  sizeLine: (size: string) => `Talla ${size}`,
  remove: "Quitar",
  subtotal: "Subtotal",
  shipping: "Envío",
  free: "Gratis",
  total: "Total",
  checkout: "Finalizar compra",
  // Bolsa vacía
  emptyTitle: "Tu bolsa está vacía.",
  emptyLead: "Empieza por una de estas.",
  viewCollection: "Ver la colección",
  // Sugerencias de la bolsa vacía
  addProduct: (name: string) => `Agregar ${name} a la bolsa`,
  closeSizes: (name: string) => `Cerrar tallas de ${name}`,
  pickSize: "Elige tu talla",
  sizeOption: (size: string) => `Talla ${size}`,
  addFailed: "No se pudo agregar.",
  // Aviso de envío: gratis en Bogotá o con hoodie + camiseta
  comboDone: "Envío gratis a toda Colombia: llevas hoodie + camiseta.",
  bogotaFree: "Envío gratis en Bogotá.",
  addTee: "Suma una camiseta y el envío es gratis a toda Colombia.",
  addHoodie: "Suma un hoodie y el envío es gratis a toda Colombia.",
  addCombo: "Hoodie + camiseta: envío gratis a toda Colombia.",
  bogotaNote: "En Bogotá siempre es gratis.",
  shippingRow: (fee: string) => `${fee} · gratis en Bogotá`,
  // Motivos de cart.add() cuando no se puede agregar
  sizeSoldOut: "Talla agotada",
  allInBag: (size: string) => `Ya tienes en la bolsa todas las unidades disponibles en talla ${size}.`,
};

const en: typeof es = {
  bag: "Bag",
  close: "Close bag",
  sizeLine: (size: string) => `Size ${size}`,
  remove: "Remove",
  subtotal: "Subtotal",
  shipping: "Shipping",
  free: "Free",
  total: "Total",
  checkout: "Checkout",
  emptyTitle: "Your bag is empty.",
  emptyLead: "Start with one of these.",
  viewCollection: "Shop the collection",
  addProduct: (name: string) => `Add ${name} to bag`,
  closeSizes: (name: string) => `Close sizes for ${name}`,
  pickSize: "Pick your size",
  sizeOption: (size: string) => `Size ${size}`,
  addFailed: "Couldn't add it.",
  comboDone: "Free shipping anywhere in Colombia: you've got a hoodie + a tee.",
  bogotaFree: "Free shipping in Bogotá.",
  addTee: "Add a tee and shipping is free anywhere in Colombia.",
  addHoodie: "Add a hoodie and shipping is free anywhere in Colombia.",
  addCombo: "Hoodie + tee: free shipping anywhere in Colombia.",
  bogotaNote: "Always free in Bogotá.",
  shippingRow: (fee: string) => `${fee} · free in Bogotá`,
  sizeSoldOut: "Size sold out",
  allInBag: (size: string) => `Every available size ${size} is already in your bag.`,
};

export const cartCopy = { es, en };
