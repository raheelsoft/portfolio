import { profile } from "@/data/portfolio";

/** A wa.me link with the message already typed. The visitor presses send. */
export const whatsappLink = (text: string) => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export const openWhatsapp = (text: string) => window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
