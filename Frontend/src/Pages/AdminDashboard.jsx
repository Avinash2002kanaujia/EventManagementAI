import { useEffect, useState } from "react";
import { getAdminBookings, getAdminDashboard } from "../api/adminApi";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getAdminDashboard(), getAdminBookings()])
      .then(([dashboard, bookingData]) => { setData(dashboard); setBookings(bookingData); })
      .catch((loadError) => { console.error(loadError); setError("Unable to load admin data."); });
  }, []);

  if (!data && !error) return <div className="text-white text-center mt-20 text-2xl">Loading dashboard...</div>;
  if (error) return <div className="text-red-300 text-center mt-20">{error}</div>;
  const visibleBookings = filter === "All" ? bookings : bookings.filter((booking) => booking.paymentStatus === filter);

  return <main className="max-w-7xl mx-auto px-6 py-12 text-white">
    <div className="flex flex-wrap justify-between gap-5 mb-10"><div><p className="text-cyan-300 font-semibold">Administration</p><h1 className="text-4xl font-bold mt-1">Admin Dashboard</h1></div><div className="flex gap-3"><Link to="/admin/events" className="bg-cyan-500 px-5 py-3 rounded-xl font-semibold">Manage Events</Link><Link to="/admin/create-event" className="bg-slate-700 px-5 py-3 rounded-xl font-semibold">Create Event</Link></div></div>
    <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[["Customers", data.totalUsers, "text-white"], ["Events", data.totalEvents, "text-cyan-300"], ["Bookings", data.totalBookings, "text-white"], ["Paid revenue", `₹${data.totalRevenue}`, "text-emerald-300"]].map(([label, value, color]) => <article key={label} className="rounded-2xl border border-slate-700 bg-slate-800 p-6"><p className="text-slate-400">{label}</p><p className={`text-3xl font-bold mt-3 ${color}`}>{value}</p></article>)}</section>
    <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-800 overflow-hidden"><div className="p-6 flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-2xl font-bold">Customer bookings</h2><p className="text-slate-400 mt-1">All booking and latest payment status records.</p></div><select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl bg-slate-900 border border-slate-600 px-4 py-2"><option>All</option><option>Paid</option><option>Pending</option><option>Failed</option></select></div><div className="overflow-x-auto"><table className="w-full text-left"><thead className="bg-slate-900 text-slate-400 text-sm"><tr><th className="p-4">Customer</th><th className="p-4">Event</th><th className="p-4">Qty</th><th className="p-4">Booked</th><th className="p-4">Amount</th><th className="p-4">Payment</th></tr></thead><tbody>{visibleBookings.map((booking) => <tr key={booking.bookingId} className="border-t border-slate-700"><td className="p-4"><p className="font-medium">{booking.customerName}</p><p className="text-sm text-slate-400">{booking.customerEmail}</p></td><td className="p-4">{booking.eventTitle}</td><td className="p-4">{booking.quantity}</td><td className="p-4 text-slate-300">{new Date(booking.bookedAt).toLocaleString()}</td><td className="p-4">₹{booking.amount}</td><td className="p-4"><span className={`rounded-full px-3 py-1 text-sm ${booking.paymentStatus === "Paid" ? "bg-emerald-500/15 text-emerald-300" : booking.paymentStatus === "Failed" ? "bg-red-500/15 text-red-300" : "bg-amber-500/15 text-amber-200"}`}>{booking.paymentStatus}</span></td></tr>)}{visibleBookings.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-slate-400">No {filter === "All" ? "bookings" : filter.toLowerCase() + " bookings"} found.</td></tr>}</tbody></table></div></section>
  </main>;
}

export default AdminDashboard;
