import { describe, expect, it } from 'vitest';
import { COUNTRIES, countryForLang, flag, guessCountry, storeLinks, type Product } from '../src/lib/shop';

const none = { amazonTags: {}, wrap: {} };
const mat: Product = { id: 'mat', search: { en: 'exercise mat', vi: 'thảm tập', 'pt-br': 'colchonete para exercícios' } };
const host = (u: string) => new URL(u).hostname;

describe('link cửa hàng theo quốc gia (AC-28)', () => {
  it('Việt Nam ra Shopee, Lazada, Tiki với từ khóa tiếng Việt', () => {
    const l = storeLinks(mat, 'VN', none);
    expect(l.map((x) => x.store)).toEqual(['shopee', 'lazada', 'tiki']);
    expect(new URL(l[0].url).searchParams.get('keyword')).toBe('thảm tập');
  });
  it('Mỹ ra amazon.com', () => { expect(storeLinks(mat, 'US', none).map((x) => host(x.url))).toEqual(['www.amazon.com']); });
  it('thiếu từ khóa của ngôn ngữ thì dùng tiếng Anh', () => { expect(storeLinks(mat, 'DE', none)[0].url).toContain('exercise%20mat'); });
  it('sản phẩm bị loại hoặc quốc gia lạ thì không có link', () => {
    expect(storeLinks({ ...mat, exclude: ['SG'] }, 'SG', none)).toEqual([]);
    expect(storeLinks(mat, 'XX', none)).toEqual([]);
  });
  it('mọi quốc gia đều tạo được URL https hợp lệ', () => {
    for (const c of Object.keys(COUNTRIES)) {
      const l = storeLinks(mat, c, none);
      expect(l.length).toBeGreaterThan(0);
      for (const x of l) { expect(new URL(x.url).protocol).toBe('https:'); expect(x.url).not.toMatch(/[{} ]/); }
    }
  });
  it('Mercado Livre dùng dấu gạch nối', () => { expect(storeLinks(mat, 'BR', none)[1].url).toBe('https://lista.mercadolivre.com.br/colchonete-para-exerc%C3%ADcios'); });
});

describe('nhãn affiliate (AC-29)', () => {
  it('chưa có tài khoản thì không gắn nhãn', () => { for (const c of Object.keys(COUNTRIES)) expect(storeLinks(mat, c, none).some((l) => l.affiliate)).toBe(false); });
  it('mã Amazon chỉ áp dụng cho đúng quốc gia', () => {
    const cfg = { amazonTags: { US: 'gym-20' }, wrap: {} };
    const us = storeLinks(mat, 'US', cfg)[0];
    expect([us.affiliate, new URL(us.url).searchParams.get('tag')]).toEqual([true, 'gym-20']);
    expect(storeLinks(mat, 'GB', cfg)[0].affiliate).toBe(false);
  });
  it('deep link bọc nguyên link gốc', () => {
    const l = storeLinks(mat, 'VN', { amazonTags: {}, wrap: { 'shopee:VN': 'https://go.example/?u={url}' } });
    expect(host(new URL(l[0].url).searchParams.get('u')!)).toBe('shopee.vn');
    expect(l.map((x) => x.affiliate)).toEqual([true, false, false]);
  });
  it('link riêng của sản phẩm thay link tìm kiếm', () => {
    const l = storeLinks({ ...mat, links: { VN: { shopee: 'https://s.shopee.vn/abc' } } }, 'VN', none)[0];
    expect([l.url, l.affiliate]).toEqual(['https://s.shopee.vn/abc', true]);
  });
});

describe('đoán quốc gia', () => {
  it('ưu tiên: đã lưu, múi giờ, vùng ngôn ngữ, ngôn ngữ trang, Mỹ', () => {
    const tz = 'Asia/Saigon';
    expect(guessCountry({ saved: 'JP', timeZone: tz, lang: 'en' })).toBe('JP');
    expect(guessCountry({ saved: 'XX', timeZone: tz, languages: ['en-GB'], lang: 'en' })).toBe('VN');
    expect(guessCountry({ timeZone: 'UTC', languages: ['zh-Hant-TW', 'en-GB'], lang: 'en' })).toBe('TW');
    expect(guessCountry({ timeZone: 'UTC', languages: ['en'], lang: 'vi' })).toBe('VN');
    expect(guessCountry({ timeZone: 'UTC', languages: ['en'], lang: 'en' })).toBe('US');
    expect(guessCountry({ timeZone: 'Australia/Perth', lang: 'en' })).toBe('AU');
    expect(guessCountry({ timeZone: 'Pacific/Auckland', lang: 'en' })).toBe('NZ');
  });
  it('quốc gia mặc định và cờ', () => { expect(COUNTRIES[countryForLang('ar')]).toBeDefined(); expect(flag('VN')).toBe('🇻🇳'); });
});
