
import { useEffect, useState } from "react";
import { createEvent, getVenues } from "../../api/adminApi";
import { useNavigate } from "react-router-dom";


function CreateEvent(){

    const navigate = useNavigate();
    const [venues, setVenues] = useState([]);


    const [event,setEvent] = useState({

        title:"",
        description:"",
        startDate:"",
        endDate:"",
        capacity:"",
        venueId:""

    });

    useEffect(() => {
        getVenues()
            .then((data) => {
                setVenues(data);
                setEvent((current) => ({ ...current, venueId: data[0]?.id ?? "" }));
            })
            .catch((error) => console.error("Unable to load venues:", error));
    }, []);



    const handleChange=(e)=>{

        setEvent({

            ...event,
            [e.target.name]:e.target.value

        });

    };



    const handleSubmit=async(e)=>{

        e.preventDefault();


        try{

            await createEvent({

                ...event,

                capacity:Number(event.capacity)

            });


            alert("Event Created Successfully");


            navigate("/admin/events");


        }
        catch(err){

            console.log(err);

            alert("Failed to create event");

        }

    };



    return(

        <div className="max-w-xl mx-auto mt-10 text-white">


            <h1 className="text-3xl font-bold text-cyan-400 mb-8">
                Create Event
            </h1>



            <form
            onSubmit={handleSubmit}
            className="bg-slate-800 p-8 rounded-xl space-y-5"
            >


                <input
                name="title"
                placeholder="Event Title"
                value={event.title}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                />



                <textarea
                name="description"
                placeholder="Description"
                value={event.description}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                />



                <input
                type="datetime-local"
                name="startDate"
                value={event.startDate}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                />



                <input
                type="datetime-local"
                name="endDate"
                value={event.endDate}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                />



                <input
                type="number"
                name="capacity"
                placeholder="Capacity"
                value={event.capacity}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                />



                <select
                name="venueId"
                value={event.venueId}
                onChange={handleChange}
                className="w-full p-3 rounded text-black"
                required
                >
                    <option value="">Select a venue</option>
                    {venues.map((venue) => <option key={venue.id} value={venue.id}>{venue.name} — {venue.city}</option>)}
                </select>



                <button
                className="w-full bg-cyan-500 py-3 rounded-lg"
                >
                    Create Event
                </button>


            </form>


        </div>

    );

}


export default CreateEvent;
