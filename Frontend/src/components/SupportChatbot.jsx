import { useState } from "react";
import { getAllEvents } from "../api/eventApi";
import { getAllTickets, getMyTickets } from "../api/ticketApi";

const suggestions = ["Show event schedule", "How do I book?", "Payment help", "My tickets"];

const formatDate = (value) => new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

async function answerFor(question) {
  const text = question.toLowerCase();
  if (text.includes("schedule") || text.includes("time") || text.includes("when") || text.includes("date")) {
    const events = await getAllEvents();
    const matched = events.filter((event) => text.includes(event.title.toLowerCase()));
    const list = matched.length ? matched : events.slice().sort((a, b) => new Date(a.startDate) - new Date(b.startDate)).slice(0, 4);
    return list.length ? `Upcoming schedule:\n${list.map((event) => `• ${event.title} — ${formatDate(event.startDate)}`).join("\n")}` : "There are no events scheduled right now.";
  }
  if (text.includes("available") || text.includes("price") || text.includes("cost")) {
    const [events, tickets] = await Promise.all([getAllEvents(), getAllTickets()]);
    const available = tickets.filter((ticket) => ticket.availableQuantity > 0).slice(0, 5).map((ticket) => {
      const event = events.find((item) => item.id === ticket.eventId);
      return `• ${event?.title || "Event"}: ${ticket.category} — ₹${ticket.price} (${ticket.availableQuantity} left)`;
    });
    return available.length ? `Available tickets:\n${available.join("\n")}` : "I couldn't find any available tickets at the moment.";
  }
  if (text.includes("my ticket") || text.includes("my booking") || text.includes("where is")) {
    if (!localStorage.getItem("token")) return "Please log in first. After a successful payment, open My Tickets to download your PDF ticket and QR code.";
    const tickets = await getMyTickets();
    return tickets.length ? `You have ${tickets.length} paid ticket${tickets.length === 1 ? "" : "s"}. Open My Tickets to download your PDF or QR code.` : "You don't have a paid ticket yet. Complete payment after booking to receive one.";
  }
  if (text.includes("pay") || text.includes("stripe") || text.includes("card") || text.includes("refund")) return "Choose a ticket and confirm your booking first. At checkout, use a configured Stripe card payment, or use Complete demo checkout for local testing. After payment succeeds, your QR code and PDF appear in My Tickets. For payment issues, do not create multiple bookings—contact the event administrator with your booking ID.";
  if (text.includes("book") || text.includes("register")) return "To book: open Events → select an event → choose an available ticket → set quantity → Confirm Booking → complete payment. Your ticket inventory is reserved when the booking is created.";
  if (text.includes("qr") || text.includes("download")) return "QR codes are generated after successful payment. Open My Tickets, then choose Download QR or Download PDF Ticket. If payment did not complete, use the checkout page again first.";
  if (text.includes("admin")) return "Admins can use Admin → Manage Events to create, view, edit, and delete events. The event form includes a venue selector; only Admin accounts can make these changes.";
  return "I can check live event schedules and ticket availability, and help with booking, payment, QR tickets, or admin event management. Try: “Show event schedule”, “What tickets are available?”, or “Payment help”.";
}

function SupportChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([{ from: "bot", text: "Hi! I can check event schedules, ticket availability, bookings, and payment guidance. What can I help with?" }]);
  const send = async (question) => {
    const clean = question.trim();
    if (!clean || busy) return;
    setMessages((current) => [...current, { from: "user", text: clean }]);
    setInput("");
    setBusy(true);
    try {
      const answer = await answerFor(clean);
      setMessages((current) => [...current, { from: "bot", text: answer }]);
    } catch (error) {
      console.error("Support assistant error:", error);
      setMessages((current) => [...current, { from: "bot", text: "I couldn't reach the event service right now. Please refresh and try again." }]);
    } finally { setBusy(false); }
  };
  return <div className="fixed bottom-5 right-5 z-50">
    {open && <section className="mb-3 w-[min(380px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
      <header className="bg-cyan-500 px-5 py-4 flex justify-between items-center"><div><p className="font-bold">EventHub Support</p><p className="text-xs text-cyan-950">Live event and booking assistant</p></div><button onClick={() => setOpen(false)} aria-label="Close chat" className="text-xl">×</button></header>
      <div className="h-80 overflow-y-auto p-4 space-y-3">{messages.map((message, index) => <p key={index} className={`whitespace-pre-line max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-5 ${message.from === "user" ? "ml-auto bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-200"}`}>{message.text}</p>)}{busy && <p className="bg-slate-800 text-slate-300 rounded-2xl px-4 py-3 text-sm w-fit">Checking EventHub...</p>}</div>
      <div className="px-4 pb-3 flex flex-wrap gap-2">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)} disabled={busy} className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400 disabled:opacity-50">{suggestion}</button>)}</div>
      <form onSubmit={(event) => { event.preventDefault(); send(input); }} className="border-t border-slate-700 p-3 flex gap-2"><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about events, payments, schedules..." className="min-w-0 flex-1 rounded-xl bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400" /><button disabled={busy} className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50">Send</button></form>
    </section>}
    <button onClick={() => setOpen((value) => !value)} className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-cyan-500 text-2xl text-slate-950 shadow-lg hover:bg-cyan-400" aria-label="Open customer support chat">💬</button>
  </div>;
}

export default SupportChatbot;
