import Link from "next/link";

const gradients = [
  "from-[#FEE2F8] via-[#E0C3FC] to-[#8EC5FC]",
  "from-[#FDE68A] via-[#F7A4A4] to-[#AEC9FF]",
  "from-[#C1FDFF] via-[#FBC2EB] to-[#A6C1EE]",
];

const featureCards = [
  {
    title: "Adaptive Intelligence",
    description:
      "Our models learn your brand voice and instantly craft campaigns that feel handcrafted by your best strategists.",
  },
  {
    title: "Flow Orchestration",
    description:
      "Design high-converting funnels with drag-and-drop simplicity. Automations sync across channels in a single gesture.",
  },
  {
    title: "Pulse Analytics",
    description:
      "Live dashboards pulse with predictive metrics, revealing which ideas spark traction before launch day arrives.",
  },
];

const highlights = [
  { label: "avg. launch time", value: "6× faster" },
  { label: "conversion lift", value: "+37%" },
  { label: "team adoption", value: "94%" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-16 top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,_rgba(120,119,198,0.35),_transparent_70%)] blur-3xl" />
        <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25),_transparent_60%)] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(244,114,182,0.15),_transparent_70%)] blur-2xl" />
      </div>

      <header className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-violet-400 to-fuchsia-500 text-lg font-semibold text-white shadow-lg shadow-fuchsia-500/20">
            NL
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Nimbus Labs</p>
            <p className="text-base text-slate-300">Craft tomorrow&apos;s launches today.</p>
          </div>
        </div>
        <nav className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
          <Link className="transition hover:text-white/90" href="#vision">
            Vision
          </Link>
          <Link className="transition hover:text-white/90" href="#platform">
            Platform
          </Link>
          <Link className="transition hover:text-white/90" href="#stories">
            Stories
          </Link>
          <Link className="rounded-full border border-white/10 px-4 py-2 text-white transition hover:border-white/30 hover:bg-white/10" href="#early-access">
            Join Beta
          </Link>
        </nav>
      </header>

      <main className="relative mx-auto max-w-5xl px-6 pb-24">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] px-8 py-16 shadow-[0_50px_100px_-40px_rgba(56,189,248,0.35)]">
          <div className="absolute inset-y-4 right-6 flex w-52 flex-col gap-5 opacity-70 sm:right-10 sm:w-64">
            {gradients.map((gradient, index) => (
              <div key={gradient} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-70 blur-3xl transition-all duration-500 group-hover:opacity-100`} />
                <div className="relative text-sm text-slate-900">
                  <p className="font-semibold uppercase tracking-[0.2em] text-slate-600">Idea {index + 1}</p>
                  <p className="mt-2 text-lg font-semibold">Launch canvas ready</p>
                  <p className="mt-3 text-sm text-slate-700/70">
                    Autocomplete your narrative with adaptive audience insights and on-brand storytelling.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative max-w-xl">
            <span className="text-xs uppercase tracking-[0.6em] text-sky-300">creative automation studio</span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Launch unforgettable experiences in days, not months.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Nimbus Labs is the command center for founders and marketing visionaries. We fuse AI intuition with human
              imagination so your next launch arrives polished, personal, and impossible to ignore.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#early-access"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/40 transition hover:shadow-violet-500/60"
              >
                Request early access
              </Link>
              <Link
                href="#platform"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/40 hover:bg-white/10"
              >
                Explore the platform
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 text-left text-sm text-slate-300">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vision" className="mt-24 space-y-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Why teams choose Nimbus</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
                We craft interfaces that feel effortless. Our invisible automation layers free your team to work on ideas
                that move markets.
              </p>
            </div>
            <Link
              href="#stories"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 transition hover:border-white/40 hover:bg-white/10"
            >
              Customer stories
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featureCards.map((card) => (
              <div key={card.title} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.4em] text-slate-400">{card.title}</p>
                  <p className="mt-4 text-lg font-semibold text-white">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="platform" className="mt-24">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-white/[0.01] px-8 py-12">
            <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-70" />
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="text-xs uppercase tracking-[0.4em] text-slate-300">Sculpt experiences</span>
                <h3 className="mt-5 text-3xl font-semibold text-white">A playground for orchestrated storytelling</h3>
                <p className="mt-5 text-base leading-7 text-slate-300">
                  Compose audience journeys, calibrate tone, and launch with precision from a single interface. Our
                  creative graph understands the emotional arc you want to deliver and guides your team toward magnetic outcomes.
                </p>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      title: "Canvas Editor",
                      text: "Design multi-channel campaigns with modular stories, synced in real time.",
                    },
                    {
                      title: "Insight Capsules",
                      text: "Surface high-impact ideas from live market signals and AI-assisted research.",
                    },
                    {
                      title: "Brand DNA",
                      text: "Teach Nimbus your brand personality and enforce consistency effortlessly.",
                    },
                    {
                      title: "Launch Codex",
                      text: "Generate landing pages, email arcs, and launch assets on demand.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="relative h-full w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/20 bg-slate-900/40 p-6 shadow-[0_30px_80px_-30px_rgba(167,139,250,0.5)]">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-slate-400">
                    <span>Pulse feed</span>
                    <span>Live</span>
                  </div>
                  <div className="mt-6 space-y-6">
                    {[
                      {
                        title: "Narrative resonance +12%",
                        body: "Storyboard testing shows strong affinity for the 'future launchpad' storyline.",
                      },
                      {
                        title: "Audience alignment 92",
                        body: "Core segments respond to guided co-creation modules with higher completion rates.",
                      },
                      {
                        title: "Launch index prime",
                        body: "Campaign ready. Forecasted launch velocity indicates a 3.1x faster adoption curve.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">{item.title}</p>
                        <p className="mt-2 text-sm text-slate-200">{item.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-gradient-to-r from-fuchsia-600/60 via-violet-500/40 to-sky-500/50 p-4 text-left shadow-[0_20px_40px_-30px_rgba(56,189,248,0.7)]">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/80">Launch cadence</p>
                    <p className="mt-2 text-sm text-white">
                      Set your launch rhythm. Nimbus orchestrates each drop with cinematic precision.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stories" className="mt-24">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.02] px-8 py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.4em] text-slate-300">founders in the loop</span>
                <h3 className="mt-4 text-3xl font-semibold text-white">Stories from teams that ship fast</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                  Nimbus shapes market-ready narratives for product visionaries, growth teams, and boutique agencies. We
                  nurture ideas from whiteboard to global stage.
                </p>
              </div>
              <Link
                href="#early-access"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 transition hover:border-white/40 hover:bg-white/10"
              >
                Reserve your launch slot
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  quote:
                    "Nimbus reframed our launch narrative in 72 hours. The AI co-creation studio feels like a creative director who never sleeps.",
                  name: "Jalen Park",
                  role: "Co-founder, Aether Dynamics",
                },
                {
                  quote:
                    "We orchestrated a multi-market debut with zero stress. Pulse analytics gave us the confidence to scale instantly.",
                  name: "Mara Singh",
                  role: "Head of Brand, Luma Collective",
                },
                {
                  quote:
                    "From script to cinematic microsites, Nimbus automates the heavy lifting so our team can stay focused on inventive ideas.",
                  name: "Diego Ruiz",
                  role: "Creative Lead, Signal & Sound",
                },
              ].map((story) => (
                <div key={story.name} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
                  <div className="relative">
                    <p className="text-sm leading-6 text-slate-200">{story.quote}</p>
                    <div className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-400">
                      {story.name} • {story.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="early-access" className="mt-24">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-fuchsia-500/70 via-violet-600/60 to-sky-500/60 p-10 text-center shadow-[0_50px_120px_-40px_rgba(168,85,247,0.8)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(248,250,252,0.18)_0%,_transparent_55%)]" />
            <div className="relative mx-auto max-w-2xl">
              <span className="text-xs uppercase tracking-[0.6em] text-white/80">Early Access</span>
              <h3 className="mt-5 text-3xl font-semibold text-white">
                Become a founding partner and unlock the Nimbus innovation loop.
              </h3>
              <p className="mt-4 text-base leading-7 text-white/80">
                Secure your spot in the private beta. We onboard a limited cohort of teams who are ready to reimagine how
                launches come to life.
              </p>
              <form className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
                <input
                  type="email"
                  required
                  placeholder="you@visionary.studio"
                  className="h-12 w-full rounded-full border border-white/40 bg-white/20 px-5 text-sm text-white placeholder:text-white/80 backdrop-blur focus:border-white focus:outline-none sm:max-w-sm"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Request Invite
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative mx-auto max-w-5xl px-6 pb-16 pt-10 text-xs text-slate-500">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nimbus Labs. Crafted with precision.</p>
          <div className="flex items-center gap-6">
            <Link className="transition hover:text-slate-300" href="#">
              Privacy
            </Link>
            <Link className="transition hover:text-slate-300" href="#">
              Terms
            </Link>
            <Link className="transition hover:text-slate-300" href="#">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

