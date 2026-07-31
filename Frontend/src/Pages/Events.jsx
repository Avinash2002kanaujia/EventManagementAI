import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { getAllEvents } from "../api/eventApi";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await getAllEvents();
      console.log(data);
      setEvents(data);
    } catch (err) {
      console.error(err);
      alert("Unable to load events");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <h1 className="text-center mt-20 text-3xl">
        Loading Events...
      </h1>
    );

  return (
    <div className="max-w-7xl mx-auto p-10">

      <h1 className="text-5xl font-bold mb-10">
        Upcoming Events
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

    </div>
  );
}

export default Events;