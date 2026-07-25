export function buildWhatsAppLink(whatsappNumber: string, message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}

export function productInquiryLink(whatsappNumber: string, productName: string): string {
  return buildWhatsAppLink(
    whatsappNumber,
    `Hi! I'm interested in the "${productName}". Could you provide more information?`
  );
}

export function generalInquiryLink(whatsappNumber: string, siteName: string): string {
  return buildWhatsAppLink(whatsappNumber, `Hi ${siteName}! I'd love to know more about your collection.`);
}
