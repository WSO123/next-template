'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import type { Locale } from '@/i18n';

export function Footer() {
  const t = useTranslations('common');
  const params = useParams();
  const locale = (params.locale as Locale) || 'en';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-bold">JOGO</h3>
            <p className="text-sm text-muted-foreground">
              Game Items Trading Platform
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Navigation</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href={`/${locale}`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {t('nav.home')}
              </Link>
              <Link
                href={`/${locale}/market`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {t('nav.market')}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {t('nav.about')}
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href={`/${locale}/privacy`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Terms of Service
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {currentYear} JOGO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
