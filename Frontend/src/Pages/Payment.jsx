import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { createPayment, createPaymentIntent, confirmPayment } from "../api/paymentApi";
import { getBookingById } from "../api/bookingApi";
import { getAllTickets, getTicketById } from "../api/ticketApi";

function Payment() {
  const { id } = useParams();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [amount, setAmount] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAmount = async () => {
      try {
        setError("");
        const booking = await getBookingById(id);
        let ticket;
        if (booking.ticketId) {
          ticket = await getTicketById(booking.ticketId);
        } else {
          const tickets = await getAllTickets();
          ticket = tickets.find((item) => item.eventId === booking.eventId && item.availableQuantity > 0);
        }
        if (!ticket) throw new Error("No ticket is available for this booking.");
        setAmount(ticket.price * booking.quantity);
      } catch (loadError) {
        console.error("Unable to load payment details:", loadError);
        setError("We couldn't prepare payment for this booking. Please return to the event and create a new booking.");
      }
    };
    loadAmount();
  }, [id]);

  const payNow = async () => {
    if (!stripe || !elements || !amount) return;
    try {
      setProcessing(true);
      setError("");
      const stripeData = await createPaymentIntent(amount);
      const payment = await createPayment({ bookingId: id, amount, currency: "INR", paymentIntentId: stripeData.paymentIntentId });
      const result = await stripe.confirmCardPayment(stripeData.clientSecret, {
        payment_method: { card: elements.getElement(CardElement), billing_details: { name: "EventHub attendee" } },
      });
      if (result.error) throw result.error;
      await confirmPayment(payment.id);
      navigate(`/payment-success/${payment.id}`);
    } catch (paymentError) {
      console.error("Payment error:", paymentError);
      setError(paymentError.message || "Payment could not be completed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const completeDemoPayment = async () => {
    if (!amount) return;
    try {
      setProcessing(true);
      setError("");
      const payment = await createPayment({ bookingId: id, amount, currency: "INR" });
      await confirmPayment(payment.id);
      navigate(`/payment-success/${payment.id}`);
    } catch (paymentError) {
      console.error("Demo payment error:", paymentError);
      setError("Demo checkout could not be completed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <section className="max-w-xl mx-auto bg-slate-800 border border-slate-700 p-8 rounded-3xl shadow-2xl">
        <p className="text-cyan-300 font-semibold">Secure checkout</p>
        <h1 className="text-3xl font-bold mt-2 mb-2">Complete your payment</h1>
        <p className="text-slate-400 mb-8">Your ticket will be available immediately after successful payment.</p>
        {error && <p className="mb-5 rounded-lg bg-red-950/70 text-red-200 p-4">{error}</p>}
        <div className="bg-white rounded-xl p-4"><CardElement /></div>
        <button onClick={payNow} disabled={processing || !amount || !!error} className="mt-7 w-full bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed py-3 rounded-xl font-semibold hover:bg-cyan-400">
          {processing ? "Processing payment..." : amount ? `Pay ₹${amount}` : error ? "Payment unavailable" : "Preparing payment..."}
        </button>
        <button onClick={completeDemoPayment} disabled={processing || !amount} className="mt-3 w-full border border-cyan-400/60 text-cyan-200 disabled:opacity-50 py-3 rounded-xl font-semibold hover:bg-cyan-400/10">
          {processing ? "Completing checkout..." : "Complete demo checkout"}
        </button>
        <p className="mt-3 text-xs text-slate-400 text-center">Use demo checkout for local testing. Configure Stripe keys in the API for real card payments.</p>
      </section>
    </main>
  );
}

export default Payment;
