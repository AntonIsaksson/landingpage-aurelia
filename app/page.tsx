import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Background base (ingen fancy än) */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgb(var(--bg))]/70 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="text-sm font-semibold tracking-wide">AURELIA</div>
            <div className="flex items-center gap-3">
              <Button variant="ghost">Docs</Button>
              <Button>Request demo</Button>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <p className="text-sm text-[rgb(var(--muted))]">
                AI insights for teams that move fast
              </p>
              <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Turn messy data into decisions — instantly.
              </h1>
              <p className="text-base leading-relaxed text-[rgb(var(--muted))] md:text-lg">
                Aurelia is a premium insight layer for modern SaaS teams. Connect
                your tools, ask questions, get answers you can trust.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button>Start free</Button>
                <Button variant="ghost">See how it works</Button>
              </div>
              <p className="text-xs text-[rgb(var(--muted))]">
                No credit card • Setup in 5 minutes
              </p>
            </div>

            <Card className="p-6 md:p-8">
              <div className="space-y-4">
                <div className="h-6 w-40 rounded-full bg-white/10" />
                <div className="h-40 rounded-2xl bg-white/10" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-16 rounded-2xl bg-white/10" />
                  <div className="h-16 rounded-2xl bg-white/10" />
                  <div className="h-16 rounded-2xl bg-white/10" />
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Logos */}
      <section className="py-10">
        <Container>
          <div className="text-center text-xs text-[rgb(var(--muted))]">
            Trusted by teams at
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 opacity-70 md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-10 rounded-2xl bg-white/5 border border-white/10" />
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-20">
        <Container>
          <div className="mb-10 max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Built for clarity, speed and trust.
            </h2>
            <p className="text-[rgb(var(--muted))]">
              A product experience that feels premium — because decisions should.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {["Unified sources", "Instant answers", "Decision trails"].map((t) => (
              <Card key={t} className="p-6">
                <div className="h-10 w-10 rounded-2xl bg-white/10" />
                <h3 className="mt-4 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-[rgb(var(--muted))]">
                  Short, sharp copy that sells the value without fluff.
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-semibold md:text-3xl">Pricing</h2>
              <p className="text-[rgb(var(--muted))]">
                Simple tiers. Premium experience.
              </p>
            </div>
            <div className="text-sm text-[rgb(var(--muted))]">Monthly / Yearly (kommer steg 2)</div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {["Starter", "Pro", "Enterprise"].map((t) => (
              <Card key={t} className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{t}</h3>
                  {t === "Pro" && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 text-3xl font-semibold">$49</div>
                <ul className="mt-4 space-y-2 text-sm text-[rgb(var(--muted))]">
                  <li>• Feature one</li>
                  <li>• Feature two</li>
                  <li>• Feature three</li>
                </ul>
                <Button className="mt-6 w-full">Choose</Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer CTA */}
      <section className="py-20">
        <Container>
          <Card className="p-10 text-center">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Ready to ship smarter decisions?
            </h2>
            <p className="mt-3 text-[rgb(var(--muted))]">
              Launch your insight layer in minutes.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button>Start free</Button>
              <Button variant="ghost">Request demo</Button>
            </div>
          </Card>

          <div className="mt-10 text-center text-xs text-[rgb(var(--muted))]">
            © {new Date().getFullYear()} Aurelia. Built for your portfolio.
          </div>
        </Container>
      </section>
    </main>
  );
}