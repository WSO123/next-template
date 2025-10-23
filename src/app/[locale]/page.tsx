import Link from 'next/link';
import { ArrowRight, ShoppingBag, Shield, Zap } from 'lucide-react';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div className="container py-12">
      {/* Hero Section */}
      <section className="mb-20 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          Welcome to <span className="text-primary">JOGO</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          Trade game items safely with players worldwide. Fast, secure, and
          reliable marketplace for all your gaming needs.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href={`/${locale}/market`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse Market
            <ArrowRight size={20} />
          </Link>
          <Link
            href={`/${locale}/about`}
            className="inline-flex items-center gap-2 rounded-lg border bg-background px-6 py-3 font-semibold transition-colors hover:bg-muted"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-20">
        <h2 className="mb-12 text-center text-3xl font-bold">
          Why Choose JOGO?
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="text-primary" size={24} />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Secure Transactions</h3>
            <p className="text-muted-foreground">
              All transactions are protected with advanced security measures and
              buyer protection.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="text-primary" size={24} />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Fast Delivery</h3>
            <p className="text-muted-foreground">
              Get your items instantly after purchase. No waiting, no delays.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <ShoppingBag className="text-primary" size={24} />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Best Prices</h3>
            <p className="text-muted-foreground">
              Competitive prices and regular deals. Save money on your favorite
              items.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-xl border bg-card p-12 text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to Start Trading?</h2>
        <p className="mb-8 text-lg text-muted-foreground">
          Join thousands of players who trust JOGO for their gaming needs.
        </p>
        <Link
          href={`/${locale}/market`}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Explore Marketplace
          <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}
