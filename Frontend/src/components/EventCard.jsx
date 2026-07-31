import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <article className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-lg hover:-translate-y-1 hover:shadow-cyan-500/20 transition duration-300">

      <img
        src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=700"
        alt="People attending an event"
        className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold text-white">
          {event.title}
        </h2>

        <p className="text-gray-400 mt-3 line-clamp-3">
          {event.description}
        </p>

        <div className="mt-5 flex justify-between items-center gap-3">

          <span className="text-slate-400 text-sm">
            {new Date(event.startDate).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
          </span>

          <Link
            to={`/events/${event.id}`}
            className="bg-cyan-500 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400"
          >
            View Details
          </Link>

        </div>

      </div>

    </article>
  );
}

export default EventCard;
