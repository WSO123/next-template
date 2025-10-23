import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  const t = useTranslations('error.notFound');

  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-12">
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <FileQuestion className="text-muted-foreground" size={32} />
          </div>
        </div>

        <h1 className="mb-2 text-6xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">{t('title')}</h2>
        <p className="mb-8 text-muted-foreground">{t('description')}</p>

        <Link
          href="/"
          className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t('backHome')}
        </Link>
      </div>
    </div>
  );
}
