import { useEffect, useState } from "react";
import api from "../api/api";

const MyTickets = () => {

    const [tickets, setTickets] = useState([]);
    const [message, setMessage] = useState("");
    const [downloadingBookingId, setDownloadingBookingId] = useState(null);


    useEffect(() => {

        const fetchTickets = async () => {
            try {

                const response = await api.get(
    "/Ticket/my-tickets"
);


setTickets(response.data);
            } catch (error) {
                console.error("Unable to load tickets:", error);
                setMessage("Unable to load your tickets. Please log in again.");
            }
        };


        fetchTickets();

    }, []);



    const downloadQR = async (qrPath) => {

    try {

        const response = await fetch(
        `${api.defaults.baseURL.replace(/\/api$/, "")}${qrPath}`
        );


        if(!response.ok)
        {
            throw new Error("QR not found");
        }


        const blob = await response.blob();


        const url = window.URL.createObjectURL(blob);


        const link = document.createElement("a");


        link.href = url;


        link.download = "ticket-qr.png";


        document.body.appendChild(link);


        link.click();


        link.remove();


        window.URL.revokeObjectURL(url);


    }
    catch(error)
    {
        console.error("QR download error:", error);
        setMessage("The QR code is not available yet.");
    }

};



    return (
        <div className="min-h-screen bg-slate-950 text-white p-10">


            <h1 className="text-3xl font-bold text-cyan-400 mb-8">
                My Tickets
            </h1>

            {message && <p className="mb-6 text-red-400">{message}</p>}



            <div className="grid md:grid-cols-2 gap-6">


            {
                tickets.length === 0 ? (

                    <p>No Tickets Found</p>

                ) : (

                    tickets.map(ticket => (

                        <div
                        key={ticket.id}
                        className="bg-slate-800 p-6 rounded-xl"
                        >


                            <h2 className="text-xl text-cyan-400">
                                {ticket.eventName}
                            </h2>


                            <p>
                                Venue: {ticket.venueName}
                            </p>


                            <p>
                                Date:
                                {
                                    new Date(ticket.eventDate)
                                    .toLocaleString()
                                }
                            </p>


                            <p>
                                Amount: ₹{ticket.amountPaid}
                            </p>


                            <p>
                                Status:
                                <span className="text-green-400 ml-2">
                                    {ticket.paymentStatus}
                                </span>
                            </p>



                            {
                                ticket.qrCodePath &&

                                <img
                                src={`${api.defaults.baseURL.replace(/\/api$/, "")}${ticket.qrCodePath}`}
                                alt="QR Code"
                                className="w-40 mt-4"
                                />

                            }



                            
    {
    ticket.bookingId &&
    <div className="flex gap-3 mt-4">

        {/* Download QR */}
        {ticket.qrCodePath && <button
    onClick={() => {
        downloadQR(ticket.qrCodePath);
    }}
    className="bg-cyan-500 px-4 py-2 rounded"
>
    Download QR
</button>}

{/* Download PDF */}
<button
onClick={async () => {

try {
setDownloadingBookingId(ticket.bookingId);
setMessage("");
const response = await api.get(
    `/Ticket/download/${ticket.bookingId}`,
    { responseType: "blob" }
);


        const url = window.URL.createObjectURL(
            response.data
        );


        const link = document.createElement("a");

        link.href = url;

        link.download = "EventHub_Ticket.pdf";


        document.body.appendChild(link);

        link.click();

        link.remove();


        window.URL.revokeObjectURL(url);


    }
    catch(error){
        console.error("PDF download error:", error);
        setMessage("Unable to download this ticket. Please try again.");
    }
    finally {
        setDownloadingBookingId(null);

    }

}}
className="bg-green-500 px-4 py-2 rounded"
disabled={downloadingBookingId === ticket.bookingId}
>
{downloadingBookingId === ticket.bookingId ? "Preparing PDF..." : "Download PDF Ticket"}
</button>


    </div>
}
                            


                        </div>

                    ))

                )
            }


            </div>


        </div>
    );
};


export default MyTickets;
