// Tư thế đúng và sai, tài liệu tham khảo (kế hoạch 004). Chỉ có hàm thuần để test được, không đọc content.
export type FormRef =
  | { type: 'guide' | 'article' | 'study'; title: string; publisher: string; url: string; lang: string; seen: string }
  | { type: 'video'; title: string; publisher: string; url: string; lang: string; seen: string; youtube?: string; watched: boolean }
  | { type: 'photo'; src: string; title: string; author: string; license: string; url: string };

/** Video chỉ hiện sau khi có người xem hết và đổi `watched: true` (AC-11); bản dev và SHOW_DRAFTS vẫn hiện để duyệt. */
export function shownRefs(refs: FormRef[], drafts = false): FormRef[] {
  return refs.filter((r) => r.type !== 'video' || r.watched || drafts);
}

/** Lỗi đã có hình thì không lặp lại ở "Lỗi thường gặp" (AC-5). */
export function restMistakes(mistakes: string[], pairs: { mistake?: number }[] = []): string[] {
  const shown = new Set(pairs.map((p) => p.mistake));
  return mistakes.filter((_, i) => !shown.has(i));
}

/** Link liên hệ: thay giá trị `BAI` và `LINK` trong link điền sẵn của Google Form (AC-8). Chưa cấu hình thì trả null. */
export function reportUrl(formUrl: string, title = '', page = ''): string | null {
  if (!formUrl) return null;
  const u = new URL(formUrl);
  for (const [k, v] of [...u.searchParams]) {
    if (v === 'BAI') u.searchParams.set(k, title);
    if (v === 'LINK') u.searchParams.set(k, page);
  }
  return u.href;
}
