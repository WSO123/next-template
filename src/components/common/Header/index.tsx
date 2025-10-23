'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ThemeToggle } from '../ThemeToggle';
import { LocaleSwitcher } from '../LocaleSwitcher';
import type { Locale } from '@/i18n';

export function Header() {
  const t = useTranslations('common');
  const params = useParams();
  const locale = (params.locale as Locale) || 'en';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href={`/${locale}`} className="text-xl font-bold">
            JOGO
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href={`/${locale}`}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {t('nav.home')}
            </Link>
            <Link
              href={`/${locale}/market`}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {t('nav.market')}
            </Link>
            <Link
              href={`/${locale}/test`}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              API Test
            </Link>
            <Link
              href={`/${locale}/about`}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {t('nav.about')}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
