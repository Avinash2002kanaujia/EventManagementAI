import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import {
  createPayment,
  createPaymentIntent,
  confirmPayment,
} from "../api/paymentApi";
import { getBookingById } from "../api/bookingApi";
import { getTicketById } from "../api/ticketApi";


function Payment() {

  const { id } = useParams(); // Booking ID

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(null);

  useEffect(() => {
    const loadAmount = async () => {
      try {
        const booking = await getBookingById(id);
        const ticket = await getTicketById(booking.ticketId);
        setAmount(ticket.price * booking.quantity);
      } catch (error) {
        console.error("Unable to load payment details:", error);
      }
    };

    loadAmount();
  }, [id]);


  const payNow = async () => {

    if (!stripe || !elements) {
      alert("Stripe is not loaded");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Unable to determine the booking amount.");
      return;
    }


    try {

      setLoading(true);


      // Step 1: Create Stripe Payment Intent
      const stripeData = await createPaymentIntent(amount);


      // Step 2: Save Payment in Database
      const payment = await createPayment({

        bookingId: id,

        amount,

        currency: "INR",

        paymentIntentId: stripeData.paymentIntentId,

      });


      console.log("Payment Created:", payment);



      // Step 3: Confirm Stripe Payment

      const result = await stripe.confirmCardPayment(

        stripeData.clientSecret,

        {
          payment_method: {

            card: elements.getElement(CardElement),

            billing_details: {
              name: "Avinash",
            },

          },

        }

      );



      if (result.error) {

        console.error(result.error);

        alert(result.error.message);

        return;

      }



      // Step 4: Confirm Payment in Backend

      const confirmedPayment = await confirmPayment(payment.id);


      console.log(
        "Payment Confirmed:",
        confirmedPayment
      );



      alert("Payment Successful!");



      // Step 5: Go to success page

      navigate(
        `/payment-success/${payment.id}`
      );



    } catch (err) {

      console.error(
        "Payment Error:",
        err
      );

      alert("Payment Failed");

    }
    finally {

      setLoading(false);

    }

  };



  return (

    <div className="max-w-xl mx-auto mt-20 bg-slate-800 p-8 rounded-xl text-white">

      <h1 className="text-3xl font-bold mb-8">
        Stripe Payment
      </h1>


      <div className="bg-white rounded p-4">

        <CardElement />

      </div>



      <button

        onClick={payNow}

        disabled={loading || !amount}

        className="mt-8 w-full bg-cyan-500 py-3 rounded-lg hover:bg-cyan-600"

      >

        {loading ? "Processing..." : amount ? `Pay ₹${amount}` : "Loading payment..."}

      </button>


    </div>

  );

}


export default Payment;
