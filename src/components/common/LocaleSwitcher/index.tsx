'use client';

import { useParams, usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { locales, localeConfig, type Locale } from '@/i18n';
import { cn } from '@/utils/cn';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  const currentLocale = (params.locale as Locale) || 'en';

  const handleLocaleChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    startTransition(() => {
      // 替换路径中的 locale
      const segments = pathname.split('/');
      segments[1] = newLocale;
      const newPathname = segments.join('/');

      router.push(newPathname);
    });
  };

  return (
    <div className="flex items-center gap-1 rounded-lg border bg-card p-1">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => handleLocaleChange(locale)}
          disabled={isPending}
          className={cn(
            'rounded px-3 py-1.5 text-sm font-medium transition-colors',
            currentLocale === locale
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted',
            isPending && 'opacity-50'
          )}
        >
          {localeConfig[locale].name}
        </button>
      ))}
    </div>
  );
}
