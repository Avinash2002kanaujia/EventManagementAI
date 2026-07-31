import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="bg-slate-950 text-white overflow-hidden">
      <section className="relative min-h-[620px] flex items-center px-6 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(6,182,212,.25),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,.20),_transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-cyan-200 text-sm">Events made effortless</p>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">Discover moments worth <span className="text-cyan-400">showing up for.</span></h1>
            <p className="mt-6 text-lg leading-8 text-slate-300 max-w-xl">Explore workshops, meetups, and conferences. Reserve your place, pay securely, and keep your ticket in one beautiful place.</p>
            <div className="mt-9 flex flex-wrap gap-4"><Link to="/events" className="bg-cyan-500 px-7 py-4 rounded-xl font-semibold hover:bg-cyan-400">Explore events</Link><Link to="/register" className="border border-slate-500 px-7 py-4 rounded-xl font-semibold hover:border-cyan-300">Create an account</Link></div>
            <div className="mt-12 flex gap-8 text-slate-300"><div><b className="block text-2xl text-white">5+</b> live events</div><div><b className="block text-2xl text-white">Secure</b> payments</div><div><b className="block text-2xl text-white">Instant</b> tickets</div></div>
          </div>
          <div className="relative"><img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200" alt="Attendees at an event" className="rounded-[2rem] shadow-2xl ring-1 ring-white/15" /><div className="absolute -bottom-6 -left-6 bg-slate-900/95 border border-slate-700 rounded-2xl p-5 shadow-xl"><p className="text-cyan-300 text-sm">Next featured event</p><p className="font-semibold mt-1">Tech Innovation Summit</p></div></div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-6"><Feature title="Find the right event" text="Browse clear event details, dates, and ticket categories." /><Feature title="Book with confidence" text="Availability is checked before your booking is confirmed." /><Feature title="Keep tickets handy" text="Download a PDF ticket and QR code once your payment succeeds." /></section>
    </main>
  );
}

function Feature({ title, text }) { return <article className="rounded-2xl bg-slate-900 border border-slate-800 p-7"><div className="h-10 w-10 rounded-xl bg-cyan-400/15 text-cyan-300 grid place-items-center mb-5">✦</div><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 text-slate-400 leading-7">{text}</p></article>; }

export default Home;
