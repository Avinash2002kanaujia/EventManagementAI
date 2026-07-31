import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { createBooking } from "../api/bookingApi";
import { getAllTickets } from "../api/ticketApi";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [quantity, setQuantity] = useState(1);
  const [tickets, setTickets] = useState([]);
  const [ticketId, setTicketId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const availableTickets = await getAllTickets();
        const eventTickets = availableTickets.filter(
          (ticket) => ticket.eventId === id && ticket.availableQuantity > 0
        );
        setTickets(eventTickets);
        const requestedTicketId = searchParams.get("ticketId");
        setTicketId(eventTickets.some((ticket) => ticket.id === requestedTicketId) ? requestedTicketId : (eventTickets[0]?.id ?? ""));
      } catch (error) {
        console.error("Unable to load tickets:", error);
      }
    };

    loadTickets();
  }, [id, searchParams]);

  const bookNow = async () => {
    try {
      setLoading(true);

      if (!ticketId) {
        alert("No tickets are currently available for this event.");
        return;
      }

      const selectedTicket = tickets.find((ticket) => ticket.id === ticketId);
      if (!selectedTicket || Number(quantity) > selectedTicket.availableQuantity) {
        alert("Please select an available ticket quantity.");
        return;
      }

      const booking = {
        eventId: id,
        ticketId,
        quantity: Number(quantity),
      };

      const data = await createBooking(booking);

      alert("Booking Created Successfully!");

      navigate(`/payment/${data.id}`);
    } catch (err) {
      console.error("Booking Error:", err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Headers:", err.response.headers);
        console.log("Data:", err.response.data);

        let message = "Booking Failed";

        if (typeof err.response.data === "string") {
          message = err.response.data;
        } else if (err.response.data?.message) {
          message = err.response.data.message;
        } else {
          message = JSON.stringify(err.response.data, null, 2);
        }

        alert(message);
      } else {
        console.error(err);
        alert(err.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 p-8 rounded-2xl w-[420px] shadow-2xl border border-slate-700">

        <h1 className="text-3xl font-bold text-white mb-6">
          Book Event
        </h1>

        <label className="block text-gray-300 mb-2">
          Quantity
        </label>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 mb-6"
        />

        <label className="block text-gray-300 mb-2">Ticket type</label>
        <select
          value={ticketId}
          onChange={(event) => setTicketId(event.target.value)}
          className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 mb-6"
          disabled={tickets.length === 0}
        >
          {tickets.length === 0 ? (
            <option value="">No tickets available</option>
          ) : (
            tickets.map((ticket) => (
              <option key={ticket.id} value={ticket.id}>
                {ticket.category} — ₹{ticket.price} ({ticket.availableQuantity} left)
              </option>
            ))
          )}
        </select>

        {ticketId && <p className="text-cyan-300 text-sm mb-5">Total: ₹{(tickets.find((ticket) => ticket.id === ticketId)?.price || 0) * Number(quantity || 0)}</p>}

        <button
          onClick={bookNow}
          disabled={loading || !ticketId}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold"
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>

      </div>
    </div>
  );
}

export default Booking;
