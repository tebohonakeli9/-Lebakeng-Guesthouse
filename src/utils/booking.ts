export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
}

export function buildPhoneHref(localPhone: string): string {
  const digits = localPhone.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    return `tel:+27${digits.slice(1)}`;
  }
  if (digits.startsWith('27')) {
    return `tel:+${digits}`;
  }
  return `tel:${digits}`;
}

export function buildMapUrl(plusCode: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(plusCode.trim())}`;
}

export function formatStayWhatsAppMessage(title: string, priceSummary: string): string {
  return `Hello Lebakeng Guesthouse, I would like to ask about availability for ${title} (${priceSummary}).`;
}

export interface ContactValidationResult {
  valid: boolean;
  nameError?: string;
  messageError?: string;
  formattedMessage?: string;
}

export function validateContactForm(name: string, message: string): ContactValidationResult {
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  const nameError = trimmedName.length < 2 ? 'Please enter your name.' : undefined;
  const messageError = trimmedMessage.length < 4 ? 'Please enter a short message.' : undefined;

  if (nameError || messageError) {
    return {
      valid: false,
      nameError,
      messageError,
    };
  }

  return {
    valid: true,
    formattedMessage: `Hello Lebakeng Guesthouse, my name is ${trimmedName}. ${trimmedMessage}`,
  };
}

export function getNextIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}
