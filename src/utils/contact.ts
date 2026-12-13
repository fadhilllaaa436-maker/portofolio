export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand below
    }
  }
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    document.body.removeChild(textarea);
    return false;
  }
}

export function normalizeIndonesianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('62')) return digits;
  return `62${digits}`;
}

export function buildWhatsAppUrl(
  phone: string,
  text = 'Halo Fadhila Lestari, saya melihat website portofolio Anda.',
): string {
  return `https://wa.me/${normalizeIndonesianPhone(phone)}?text=${encodeURIComponent(text)}`;
}

export function formatContactMessageBody(payload: ContactPayload): string {
  return [
    'Halo Fadhila Lestari,',
    '',
    `Nama: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    payload.subject.trim() ? `Topik: ${payload.subject.trim()}` : null,
    '',
    'Pesan:',
    payload.message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export function buildWhatsAppMessageUrl(phone: string, payload: ContactPayload): string {
  return buildWhatsAppUrl(phone, formatContactMessageBody(payload));
}

export function buildMailtoUrl(
  email: string,
  subject = 'Pesan dari Website Portofolio',
  body = '',
): string {
  const params = new URLSearchParams();
  if (subject.trim()) params.set('subject', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function buildGmailUrl(
  email: string,
  subject = 'Pesan dari Website Portofolio',
  body = '',
): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
  });
  if (subject.trim()) params.set('su', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildInstagramUrl(handle: string): string {
  return `https://instagram.com/${handle.replace(/^@/, '').trim()}`;
}

export function buildMapsUrl(location: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}

export function validateContactPayload(payload: ContactPayload): ContactValidationResult {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (name.length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  } else if (name.length > 120) {
    errors.name = 'Nama lengkap maksimal 120 karakter.';
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (message.length < 5) {
    errors.message = 'Isi pesan minimal 5 karakter.';
  } else if (message.length > 2000) {
    errors.message = 'Isi pesan maksimal 2000 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
