import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPaymentById } from "../api/paymentApi";

function PaymentSuccess() {
  const { id } = useParams();

  const [payment, setPayment] = useState(null);

  useEffect(() => {
    loadPayment();
  }, []);

  const loadPayment = async () => {
    try {
      const data = await getPaymentById(id);
      console.log(data);
      setPayment(data);
    } catch (err) {
      console.error(err);
      alert("Unable to load payment.");
    }
  };

  if (!payment) {
    return (
      <div className="text-center mt-20 text-white text-2xl">
        Loading Payment...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 bg-slate-800 rounded-xl p-8 text-white">

      <h1 className="text-4xl font-bold text-green-400 mb-8">
        ✅ Payment Successful
      </h1>

      <div className="space-y-4 text-lg">

        <p>
          <strong>Payment ID:</strong> {payment.id}
        </p>

        <p>
          <strong>Booking ID:</strong> {payment.bookingId}
        </p>

        <p>
          <strong>Amount:</strong> ₹{payment.amount}
        </p>

        <p>
          <strong>Currency:</strong> {payment.currency}
        </p>

        <p>
          <strong>Status:</strong> {payment.status}
        </p>

      </div>

      {payment.qrCodePath && (
  <div className="mt-10">

    <h2 className="text-2xl mb-4">
      QR Code
    </h2>

    <img
      src={`http://localhost:5208${payment.qrCodePath}`}
      alt="QR Code"
      className="w-72 rounded-lg border bg-white p-2"
    />


    {/* Download QR Button */}
    <a
      href={`http://localhost:5208${payment.qrCodePath}`}
      download
      className="mt-6 inline-block bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600"
    >
      Download QR Code
    </a>

  </div>
)}

    </div>
  );
}

export default PaymentSuccess;