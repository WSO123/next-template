import { formatDistanceToNow } from 'date-fns';
import { enUS, ptBR, zhCN } from 'date-fns/locale';
import { localeConfig, type Locale } from '@/i18n';

// date-fns locale 映射
const dateFnsLocales = {
  en: enUS,
  'pt-BR': ptBR,
  'zh-CN': zhCN,
};

export const formatDateTime = (
  date: Date | string,
  locale: Locale,
  options?: { includeTime?: boolean; relative?: boolean }
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const config = localeConfig[locale];
  const dateFnsLocale = dateFnsLocales[locale];

  if (options?.relative) {
    // 使用 date-fns 相对时间（带 locale 支持）
    return formatDistanceToNow(dateObj, {
      addSuffix: true,
      locale: dateFnsLocale,
    });
  }

  // 优先使用原生 Intl API
  if (!options?.includeTime) {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: config.timeZone,
    }).format(dateObj);
  }

  // 包含时间的格式化
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: config.timeFormat === '12h',
    timeZone: config.timeZone,
  }).format(dateObj);
};

export const formatCurrency = (amount: number, locale: Locale): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: localeConfig[locale].currency,
  }).format(amount);
};
