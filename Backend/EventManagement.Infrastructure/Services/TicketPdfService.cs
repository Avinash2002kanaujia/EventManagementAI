using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace EventManagement.Infrastructure.Services;

public class TicketPdfService
{

    public byte[] GenerateTicket(
        string eventName,
        string venue,
        DateTime date,
        Guid bookingId,
        double amount,
        string status,
        string qrPath)
    {

        var document = Document.Create(container =>
        {

            container.Page(page =>
            {

                page.Size(PageSizes.A4);

                page.Margin(50);


                page.Content()
                .Column(column =>
                {

                    column.Item()
                    .Text("EventHub Ticket")
                    .FontSize(28)
                    .Bold();



                    column.Item()
                    .PaddingTop(20)
                    .Text($"Event: {eventName}");

                    column.Item()
                    .Text($"Venue: {venue}");

                    column.Item()
                    .Text($"Date: {date}");

                    column.Item()
                    .Text($"Booking ID: {bookingId}");

                    column.Item()
                    .Text($"Amount Paid: ₹{amount}");

                    column.Item()
                    .Text($"Status: {status}");


                    if(File.Exists(qrPath))
                    {
                        column.Item()
                        .PaddingTop(20)
                        .Image(qrPath);
                    }


                });


            });

        });


        return document.GeneratePdf();

    }

}