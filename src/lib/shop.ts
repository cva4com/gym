// Quy tắc chọn sàn theo quốc gia và tạo link mua hàng (T17, AC-28, AC-29).
// Module thuần: không đụng DOM, dùng được cả lúc build, trên trình duyệt và trong test.

export interface AffiliateConfig {
  /** Mã Amazon Associates theo quốc gia, ví dụ { US: 'gyma4-20' }. Mỗi nước là một tài khoản riêng. */
  amazonTags: Record<string, string>;
  /** Mẫu deep link của sàn khác, khóa "san:QUOCGIA", {url} là link gốc đã mã hóa. */
  wrap: Record<string, string>;
}
export interface Product {
  id: string;
  /** Từ khóa tìm kiếm theo ngôn ngữ; luôn có `en`. */
  search: Record<string, string>;
  /** Link riêng theo quốc gia rồi theo sàn, thay cho link tìm kiếm. */
  links?: Record<string, Record<string, string>>;
  /** Quốc gia không bán sản phẩm này. */
  exclude?: string[];
}
export interface StoreLink { store: string; name: string; url: string; affiliate: boolean }

const amazon = (domain: string) => ({ id: 'amazon', name: 'Amazon', url: `https://www.${domain}/s?k={q}` });
const shopee = (domain: string) => ({ id: 'shopee', name: 'Shopee', url: `https://${domain}/search?keyword={q}` });
const lazada = (domain: string) => ({ id: 'lazada', name: 'Lazada', url: `https://www.${domain}/catalog/?q={q}` });

interface Country { lang: string; stores: { id: string; name: string; url: string; slug?: boolean }[] }
/** `lang` = ngôn ngữ của từ khóa tìm kiếm. Thứ tự sàn = thứ tự hiển thị. */
export const COUNTRIES: Record<string, Country> = {
  US: { lang: 'en', stores: [amazon('amazon.com')] },
  GB: { lang: 'en', stores: [amazon('amazon.co.uk')] },
  CA: { lang: 'en', stores: [amazon('amazon.ca')] },
  AU: { lang: 'en', stores: [amazon('amazon.com.au')] },
  NZ: { lang: 'en', stores: [amazon('amazon.com.au')] },
  IE: { lang: 'en', stores: [amazon('amazon.ie')] },
  IN: { lang: 'en', stores: [amazon('amazon.in'), { id: 'flipkart', name: 'Flipkart', url: 'https://www.flipkart.com/search?q={q}' }] },
  SG: { lang: 'en', stores: [shopee('shopee.sg'), lazada('lazada.sg'), amazon('amazon.sg')] },
  MY: { lang: 'en', stores: [shopee('shopee.com.my'), lazada('lazada.com.my')] },
  PH: { lang: 'en', stores: [shopee('shopee.ph'), lazada('lazada.com.ph')] },
  VN: { lang: 'vi', stores: [shopee('shopee.vn'), lazada('lazada.vn'), { id: 'tiki', name: 'Tiki', url: 'https://tiki.vn/search?q={q}' }] },
  TH: { lang: 'th', stores: [shopee('shopee.co.th'), lazada('lazada.co.th')] },
  ID: { lang: 'id', stores: [shopee('shopee.co.id'), { id: 'tokopedia', name: 'Tokopedia', url: 'https://www.tokopedia.com/search?q={q}' }] },
  CN: { lang: 'zh-hans', stores: [{ id: 'jd', name: '京东 JD', url: 'https://search.jd.com/Search?keyword={q}' }] },
  TW: { lang: 'zh-hant', stores: [shopee('shopee.tw')] },
  JP: { lang: 'ja', stores: [amazon('amazon.co.jp'), { id: 'rakuten', name: '楽天市場', url: 'https://search.rakuten.co.jp/search/mall/{q}/' }] },
  KR: { lang: 'ko', stores: [{ id: 'coupang', name: '쿠팡 Coupang', url: 'https://www.coupang.com/np/search?q={q}' }] },
  DE: { lang: 'de', stores: [amazon('amazon.de')] },
  AT: { lang: 'de', stores: [amazon('amazon.de')] },
  CH: { lang: 'de', stores: [amazon('amazon.de')] },
  FR: { lang: 'fr', stores: [amazon('amazon.fr')] },
  ES: { lang: 'es', stores: [amazon('amazon.es')] },
  MX: { lang: 'es', stores: [amazon('amazon.com.mx')] },
  PT: { lang: 'pt-br', stores: [amazon('amazon.es')] },
  BR: { lang: 'pt-br', stores: [amazon('amazon.com.br'), { id: 'mercadolivre', name: 'Mercado Livre', url: 'https://lista.mercadolivre.com.br/{q}', slug: true }] },
  IT: { lang: 'it', stores: [amazon('amazon.it')] },
  NL: { lang: 'nl', stores: [{ id: 'bol', name: 'bol', url: 'https://www.bol.com/nl/nl/s/?searchtext={q}' }, amazon('amazon.nl')] },
  PL: { lang: 'pl', stores: [{ id: 'allegro', name: 'Allegro', url: 'https://allegro.pl/listing?string={q}' }, amazon('amazon.pl')] },
  RU: { lang: 'ru', stores: [{ id: 'ozon', name: 'Ozon', url: 'https://www.ozon.ru/search/?text={q}' }, { id: 'wildberries', name: 'Wildberries', url: 'https://www.wildberries.ru/catalog/0/search.aspx?search={q}' }] },
  TR: { lang: 'tr', stores: [{ id: 'trendyol', name: 'Trendyol', url: 'https://www.trendyol.com/sr?q={q}' }, amazon('amazon.com.tr')] },
  AE: { lang: 'en', stores: [amazon('amazon.ae')] },
  SA: { lang: 'en', stores: [amazon('amazon.sa')] },
};
export const DEFAULT_COUNTRY = 'US';

/** Các link mua của một sản phẩm ở một quốc gia. Mảng rỗng = không bán ở đó, cần ẩn sản phẩm. */
export function storeLinks(p: Product, country: string, cfg: AffiliateConfig): StoreLink[] {
  const c = COUNTRIES[country];
  if (!c || p.exclude?.includes(country)) return [];
  const term = p.search[c.lang] ?? p.search.en;
  return c.stores.map((s) => {
    const own = p.links?.[country]?.[s.id];
    if (own) return { store: s.id, name: s.name, url: own, affiliate: true };
    const q = s.slug ? term.trim().replace(/\s+/g, '-') : term;
    let url = s.url.replace('{q}', encodeURIComponent(q));
    let affiliate = false;
    if (s.id === 'amazon' && cfg.amazonTags[country]) {
      url += `&tag=${encodeURIComponent(cfg.amazonTags[country])}`;
      affiliate = true;
    }
    const wrap = cfg.wrap[`${s.id}:${country}`];
    if (wrap) {
      url = wrap.replace('{url}', encodeURIComponent(url));
      affiliate = true;
    }
    return { store: s.id, name: s.name, url, affiliate };
  });
}

// Múi giờ → quốc gia. Chỉ liệt kê múi giờ của các quốc gia có sàn ở trên.
const ZONES: Record<string, string> = {
  US: 'America/New_York America/Detroit America/Chicago America/Denver America/Boise America/Phoenix America/Los_Angeles America/Anchorage Pacific/Honolulu America/Indiana/Indianapolis America/Kentucky/Louisville',
  CA: 'America/Toronto America/Montreal America/Vancouver America/Edmonton America/Winnipeg America/Halifax America/Regina America/St_Johns America/Moncton America/Whitehorse',
  MX: 'America/Mexico_City America/Monterrey America/Tijuana America/Cancun America/Merida America/Chihuahua America/Hermosillo',
  BR: 'America/Sao_Paulo America/Bahia America/Fortaleza America/Recife America/Manaus America/Belem America/Cuiaba America/Campo_Grande America/Porto_Velho America/Maceio',
  GB: 'Europe/London Europe/Belfast', IE: 'Europe/Dublin', DE: 'Europe/Berlin Europe/Busingen', AT: 'Europe/Vienna', CH: 'Europe/Zurich',
  FR: 'Europe/Paris', ES: 'Europe/Madrid Atlantic/Canary Africa/Ceuta', PT: 'Europe/Lisbon Atlantic/Madeira Atlantic/Azores', IT: 'Europe/Rome', NL: 'Europe/Amsterdam', PL: 'Europe/Warsaw', TR: 'Europe/Istanbul Asia/Istanbul',
  RU: 'Europe/Moscow Europe/Kaliningrad Europe/Samara Europe/Volgograd Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Yakutsk Asia/Vladivostok',
  IN: 'Asia/Kolkata Asia/Calcutta', SG: 'Asia/Singapore', MY: 'Asia/Kuala_Lumpur Asia/Kuching', PH: 'Asia/Manila',
  VN: 'Asia/Ho_Chi_Minh Asia/Saigon', TH: 'Asia/Bangkok', ID: 'Asia/Jakarta Asia/Makassar Asia/Jayapura Asia/Pontianak',
  CN: 'Asia/Shanghai Asia/Urumqi Asia/Chongqing', TW: 'Asia/Taipei', JP: 'Asia/Tokyo', KR: 'Asia/Seoul', AE: 'Asia/Dubai', SA: 'Asia/Riyadh',
};
const LANG_COUNTRY: Record<string, string> = {
  vi: 'VN', ja: 'JP', ko: 'KR', hi: 'IN', ru: 'RU', pl: 'PL', de: 'DE', fr: 'FR', es: 'ES', it: 'IT', nl: 'NL', tr: 'TR', id: 'ID', th: 'TH', ms: 'MY',
  'pt-br': 'BR', 'zh-hans': 'CN', 'zh-hant': 'TW', ar: 'SA',
};
/** Quốc gia mặc định của một ngôn ngữ giao diện (dùng khi tắt JavaScript). */
export function countryForLang(lang: string): string { return LANG_COUNTRY[lang] ?? DEFAULT_COUNTRY; }

/** Đoán quốc gia: đã lưu → múi giờ → vùng trong ngôn ngữ trình duyệt → ngôn ngữ trang → Mỹ. */
export function guessCountry(o: { saved?: string | null; timeZone?: string; languages?: readonly string[]; lang: string }): string {
  if (o.saved && COUNTRIES[o.saved]) return o.saved;
  if (/^Australia\//.test(o.timeZone ?? '')) return 'AU';
  if (/^(Pacific\/(Auckland|Chatham))$/.test(o.timeZone ?? '')) return 'NZ';
  for (const [c, zones] of Object.entries(ZONES)) if (o.timeZone && zones.split(' ').includes(o.timeZone)) return c;
  for (const l of o.languages ?? []) {
    const region = l.split('-').find((x, i) => i > 0 && /^[a-z]{2}$/i.test(x))?.toUpperCase();
    if (region && COUNTRIES[region]) return region;
  }
  return countryForLang(o.lang);
}
/** 'VN' → 🇻🇳 */
export function flag(code: string): string { return String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0))); }
