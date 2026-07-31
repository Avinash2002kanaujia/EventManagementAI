import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../api/eventApi";
import { getAllTickets } from "../api/ticketApi";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const [eventData, ticketData] = await Promise.all([getEventById(id), getAllTickets()]);
        setEvent(eventData);
        setTickets(ticketData.filter((ticket) => ticket.eventId === id && ticket.availableQuantity > 0));
      } catch (loadError) {
        console.error("Unable to load event:", loadError);
        setError("This event could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  if (loading) return <p className="text-center text-white mt-20">Loading event...</p>;
  if (!event || error) return <p className="text-center text-red-400 mt-20">{error || "Event not found."}</p>;

  return (
    <main className="max-w-5xl mx-auto px-6 py-12 text-white">
      <section className="rounded-3xl overflow-hidden border border-slate-700 bg-slate-800 shadow-2xl">
        <div className="h-56 bg-[linear-gradient(120deg,#0891b2,#312e81,#0f172a)] p-8 flex items-end">
          <div>
            <p className="text-cyan-100 font-semibold">{new Date(event.startDate).toLocaleString()}</p>
            <h1 className="text-4xl font-bold mt-2">{event.title}</h1>
          </div>
        </div>
        <div className="p-8 grid md:grid-cols-[1fr,320px] gap-10">
          <div>
            <h2 className="text-xl font-semibold mb-3">About this event</h2>
            <p className="text-slate-300 leading-7">{event.description}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="rounded-full bg-slate-700 px-4 py-2">Ends {new Date(event.endDate).toLocaleString()}</span>
              <span className="rounded-full bg-slate-700 px-4 py-2">Capacity: {event.capacity}</span>
            </div>
          </div>
          <aside className="rounded-2xl bg-slate-900 p-6 border border-slate-700">
            <h2 className="text-xl font-bold mb-4">Choose your ticket</h2>
            {tickets.length === 0 ? (
              <p className="text-slate-400">Tickets are not available for this event yet.</p>
            ) : (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <button key={ticket.id} onClick={() => navigate(`/booking/${event.id}?ticketId=${ticket.id}`)} className="w-full text-left rounded-xl border border-slate-600 p-4 hover:border-cyan-400 hover:bg-slate-800 transition">
                    <span className="block font-semibold">{ticket.category}</span>
                    <span className="text-cyan-300">₹{ticket.price}</span>
                    <span className="block text-xs text-slate-400 mt-1">{ticket.availableQuantity} tickets remaining</span>
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

export default EventDetails;
