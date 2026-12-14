const WHATSAPP_PLACEHOLDER = /^\/whatsapp\/?$/i;
const DEFAULT_MESSAGE = 'Olá, preciso de uma desentupidora';

export function isWhatsAppPlaceholder(href: string | undefined): boolean {
  return Boolean(href && WHATSAPP_PLACEHOLDER.test(href.trim()));
}

export function buildWhatsAppUrl(
  whatsappNumber: string | undefined,
  text = DEFAULT_MESSAGE,
): string | undefined {
  const digits = whatsappNumber?.replace(/\D/g, '') ?? '';
  if (!digits) {
    return undefined;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function resolveCtaHref(
  href: string | undefined,
  whatsappNumber?: string,
  text?: string,
): string {
  if (!href) {
    return '';
  }

  if (!isWhatsAppPlaceholder(href)) {
    return href;
  }

  return buildWhatsAppUrl(whatsappNumber, text) ?? href;
}

function humanizeSlug(slug: string): string {
  return slug.replaceAll('-', ' ');
}

/**
 * Mensagem pré-preenchida do WhatsApp com a origem do lead (serviço,
 * localidade ou artigo), derivada do caminho da página atual.
 */
export function whatsappMessageForPath(pathname: string): string {
  const service = pathname.match(/^\/servicos\/([^/]+)\/?$/);
  if (service) {
    return `Olá, vim pelo site Desentupidora Central e preciso de atendimento para ${humanizeSlug(service[1])} em Curitiba.`;
  }

  const location = pathname.match(/^\/locais\/([^/]+)\/?$/);
  if (location) {
    return `Olá, vim pelo site Desentupidora Central e preciso de uma desentupidora em ${humanizeSlug(location[1])}.`;
  }

  const article = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (article) {
    return `Olá, vim pelo site Desentupidora Central, li o artigo sobre ${humanizeSlug(article[1])} e gostaria de um atendimento.`;
  }

  return 'Olá, vim pelo site Desentupidora Central e gostaria de um atendimento.';
}
