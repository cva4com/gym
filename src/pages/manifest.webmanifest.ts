// Manifest để cài Gym A4 như ứng dụng (T19, AC-27). Đường dẫn theo base nên đổi hosting không cần sửa.
import { asset, href } from '../lib/url';
import { t } from '../i18n/ui';
export function GET() {
  const icon = (file: string, size: number, purpose = 'any') => ({ src: asset(`icons/${file}`), sizes: `${size}x${size}`, type: 'image/png', purpose });
  return new Response(JSON.stringify({
    id: href(null), start_url: href(null), scope: href(null),
    name: 'Gym A4', short_name: 'Gym A4', description: t('en', 'site.description'),
    display: 'standalone', background_color: '#FAFAF7', theme_color: '#C2410C', categories: ['fitness', 'health'],
    icons: [icon('icon-192.png', 192), icon('icon-512.png', 512), icon('icon-maskable-512.png', 512, 'maskable')],
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
}
