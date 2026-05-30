import Link from 'next/link';

function BrandLogo() {
  return (
    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#10B981] shadow" />
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <div>
              <div className="font-semibold tracking-wide">MyProduct</div>
              <div className="text-xs text-white/70">Local buy & sell marketplace</div>
            </div>
          </div>
          <nav className="hidden items-center gap-4 text-sm text-white/80 md:flex">
            <Link className="hover:text-white" href="#buy">Buy</Link>
            <Link className="hover:text-white" href="#sell">Sell</Link>
            <Link className="hover:text-white" href="#learn">Why it works</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              Trusted local listings • Fast negotiation
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Buy and sell products around you.
            </h1>

            <p className="mt-4 text-white/75">
              Find nearby deals within a 5km radius, negotiate in chat, and contact sellers instantly.
            </p>

            <div className="mt-6">
              <input
                type="text"
                placeholder="Search products (e.g., phone, sofa, bike)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#2563EB]"
              />
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Link
                href="#buy"
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <div className="text-sm text-white/70">Explore</div>
                <div className="mt-2 text-xl font-semibold">Buy Products</div>
                <div className="mt-3 text-sm text-white/60">Nearby listings within your radius.</div>
                <div className="mt-4 h-1 w-14 rounded-full bg-[#2563EB] opacity-90 transition group-hover:w-20" />
              </Link>

              <Link
                href="#sell"
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <div className="text-sm text-white/70">Get started</div>
                <div className="mt-2 text-xl font-semibold">Sell Products</div>
                <div className="mt-3 text-sm text-white/60">Upload media, negotiate, and track buyers.</div>
                <div className="mt-4 h-1 w-14 rounded-full bg-[#10B981] opacity-90 transition group-hover:w-20" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="text-sm text-white/70">Trending now</div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  Mobile-first
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                  >
                    <div className="h-24 rounded-xl bg-gradient-to-br from-white/10 to-white/5" />
                    <div className="mt-3 font-medium text-sm">Product {i}</div>
                    <div className="mt-1 text-xs text-white/70">₹ {(i * 999).toLocaleString('en-IN')}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-[#2563EB]/25 blur-2xl" />
            <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-[#10B981]/20 blur-2xl" />
          </div>
        </section>

        <section id="buy" className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Buyer • Nearby marketplace</h2>
          <p className="mt-2 text-sm text-white/70">
            Enable GPS permission to see listings within 5km (default) with optional 10km and 20km radius.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
            <li>• Product gallery + videos</li>
            <li>• Negotiation offers & counter-offers</li>
            <li>• Buy request with contact actions</li>
            <li>• Chat with typing + read receipts (next)</li>
          </ul>
        </section>

        <section id="sell" className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Seller • Upload & dashboard</h2>
          <p className="mt-2 text-sm text-white/70">
            Upload product media with progress UI, compress/optimize, then manage listings and negotiations.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
            <li>• Multi-image + video upload</li>
            <li>• Edit/delete/mark sold</li>
            <li>• Offers analytics</li>
            <li>• Buyer inquiry management</li>
          </ul>
        </section>

        <section id="learn" className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">MyProduct principles</h2>
          <p className="mt-2 text-sm text-white/70">
            Glassmorphism UI • Secure auth • Fast media • Local-first distance filtering.
          </p>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-sm text-white/60">
        © {new Date().getFullYear()} MyProduct
      </footer>
    </div>
  );
}

