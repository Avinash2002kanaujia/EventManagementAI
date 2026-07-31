import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTicketById } from "../api/ticketApi";

function Ticket() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    loadTicket();
  }, []);

  const loadTicket = async () => {
    try {
      const data = await getTicketById(id);
      console.log(data);
      setTicket(data);
    } catch (err) {
      console.error(err);
      alert("Unable to load ticket.");
    }
  };

  if (!ticket) {
    return (
      <div className="text-center mt-20 text-white">
        Loading Ticket...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-16 bg-slate-800 rounded-xl shadow-lg p-8 text-white">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        🎫 Event Ticket
      </h1>

      <div className="space-y-4">

        <p>
          <strong>Ticket ID:</strong> {ticket.id}
        </p>

        <p>
          <strong>Booking ID:</strong> {ticket.bookingId}
        </p>

        <p>
          <strong>Status:</strong> {ticket.status}
        </p>

      </div>

      {ticket.qrCodePath && (
        <div className="mt-10">

          <h2 className="text-xl mb-4">
            QR Code
          </h2>

          <img
            src={`http://localhost:5208${ticket.qrCodePath}`}
            alt="QR Code"
            className="w-64 border rounded-lg"
          />

        </div>
      )}

    </div>
  );
}

export default Ticket;