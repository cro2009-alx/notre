export const CONTACTS = [
  { name: "Secrétariat", phone: "0196204695" },
  { name: "Maternelle", phone: "0166529122" },
  { name: "Primaire A", phone: "0196710211" },
  { name: "Primaire B", phone: "0196750982" },
  { name: "Comptabilité", phone: "0196779545" },
  { name: "Secondaire", phone: "0197873801" },
  { name: "Censeur", phone: "0197768023" },
  { name: "Surveillance", phone: "0162855723" },
  { name: "Fondateur", phone: "0197724743" },
] as const;

export const phoneLabel = (phone: string) => `(+229) ${phone.match(/.{1,2}/g)?.join(" ") ?? phone}`;
export const phoneLink = (phone: string) => `tel:+229${phone}`;