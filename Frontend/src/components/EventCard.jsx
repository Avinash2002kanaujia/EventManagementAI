import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 transition duration-300">

      <img
        src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=700"
        alt="Event"
        className="h-52 w-full object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold">
          {event.title}
        </h2>

        <p className="text-gray-400 mt-3 line-clamp-3">
          {event.description}
        </p>

        <div className="mt-5 flex justify-between items-center">

          <span className="text-cyan-400 font-bold text-xl">
            ₹ {event.ticketPrice}
          </span>

          <Link
            to={`/events/${event.id}`}
            className="bg-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-600"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>
  );
}

export default EventCard;