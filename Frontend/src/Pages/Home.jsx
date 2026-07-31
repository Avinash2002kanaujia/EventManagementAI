function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-slate-900 min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>

              <h1 className="text-6xl font-bold leading-tight">

                Discover Amazing

                <span className="text-cyan-400">
                  {" "}Events
                </span>

              </h1>

              <p className="text-gray-400 mt-6 text-lg">

                Book concerts, seminars,
                workshops, hackathons,
                conferences and much more
                with a single click.

              </p>

              <div className="mt-10 flex gap-4">

                <button className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-semibold">

                  Explore Events

                </button>

                <button className="px-8 py-4 rounded-xl border border-cyan-500 hover:bg-cyan-500">

                  Learn More

                </button>

              </div>

            </div>

            <div className="flex justify-center">

              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=700"
                alt="Events"
                className="rounded-3xl shadow-2xl"
              />

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Home;