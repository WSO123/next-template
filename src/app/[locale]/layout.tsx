import { getMessages } from 'next-intl/server';
import { Providers } from '@/app/_components/Providers';
import { locales, localeConfig, type Locale } from '@/i18n';
import '@/styles/globals.scss';
import { Inter } from 'next/font/google';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { ARMSScript } from '@/components/common/ARMSScript';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  return {
    title: 'JOGO - Game Items Trading Platform',
    description: 'Trade game items safely with global players',
    keywords: ['game', 'trading', 'items', 'marketplace'],
    authors: [{ name: 'JOGO Team' }],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      languages: Object.fromEntries(
        locales.map((loc) => [loc, `${baseUrl}/${loc}`])
      ),
    },
    openGraph: {
      type: 'website',
      locale,
      url: `${baseUrl}/${locale}`,
      siteName: 'JOGO',
      title: 'JOGO - Game Items Trading Platform',
      description: 'Trade game items safely with global players',
    },
  };
}

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://api-dev.example.com';
  const cdnUrl =
    process.env.NEXT_PUBLIC_CDN_URL || 'https://cdn-dev.example.com';

  // 提取域名用于预连接
  const apiDomain = new URL(apiUrl).origin;
  const cdnDomain = new URL(cdnUrl).origin;

  // 获取当前 locale 的时区配置
  const timeZone = localeConfig[locale as Locale]?.timeZone || 'UTC';

  return (
    <html lang={locale} suppressHydrationWarning className={inter.className}>
      <head>
        {/* DNS 预解析 */}
        <link rel="dns-prefetch" href={apiDomain} />
        <link rel="dns-prefetch" href={cdnDomain} />

        {/* 预连接 */}
        <link rel="preconnect" href={apiDomain} />
        <link rel="preconnect" href={cdnDomain} crossOrigin="anonymous" />

        {/* hreflang 标签 */}
        {locales.map((loc) => (
          <link
            key={loc}
            rel="alternate"
            hrefLang={loc}
            href={`${baseUrl}/${loc}`}
          />
        ))}
        <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/en`} />

        {/* Open Graph 本地化 */}
        <meta property="og:locale" content={locale} />
        {locales
          .filter((loc) => loc !== locale)
          .map((loc) => (
            <meta key={loc} property="og:locale:alternate" content={loc} />
          ))}
      </head>
      <body>
        <Providers messages={messages} locale={locale} timeZone={timeZone}>
          <ARMSScript />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
