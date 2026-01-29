const WHATSAPP_LINKS: Record<string, string> = {
    Presencial: "https://wa.me/573117734152",
    Virtual: "https://wa.me/573043770400",
};

export function getWhatsAppLink(modality: string): string {
    return WHATSAPP_LINKS[modality] || WHATSAPP_LINKS.Presencial;
}
