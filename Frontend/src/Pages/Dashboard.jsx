import { useEffect, useState } from "react";
import {
  getBookings,
  getPayments,
  getTickets,
} from "../api/dashboardApi";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [bookingData, paymentData, ticketData] = await Promise.all([
        getBookings(),
        getPayments(),
        getTickets(),
      ]);

      setBookings(Array.isArray(bookingData) ? bookingData : []);
      setPayments(Array.isArray(paymentData) ? paymentData : []);
      setTickets(Array.isArray(ticketData) ? ticketData : []);
    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 text-white">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-xl">📒 My Bookings</h2>
          <p className="text-5xl mt-4 font-bold">{bookings.length}</p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-xl">💳 Payments</h2>
          <p className="text-5xl mt-4 font-bold">{payments.length}</p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-xl">🎟 Tickets</h2>
          <p className="text-5xl mt-4 font-bold">{tickets.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;