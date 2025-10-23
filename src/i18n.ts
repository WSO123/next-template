import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['en', 'pt-BR', 'zh-CN'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeConfig: Record<
  Locale,
  {
    name: string;
    timeZone: string;
    dateFormat: string;
    timeFormat: '12h' | '24h';
    currency: string;
  }
> = {
  en: {
    name: 'English',
    timeZone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    currency: 'USD',
  },
  'pt-BR': {
    name: 'Português (Brasil)',
    timeZone: 'America/Sao_Paulo',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'BRL',
  },
  'zh-CN': {
    name: '简体中文',
    timeZone: 'Asia/Shanghai',
    dateFormat: 'YYYY-MM-DD',
    timeFormat: '24h',
    currency: 'CNY',
  },
};

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as Locale)) notFound();

  return {
    messages: (await import(`../locales/${locale}/index.ts`)).default,
    timeZone: localeConfig[locale as Locale].timeZone,
    now: new Date(),
  };
});
