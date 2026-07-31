import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById, getVenues, updateEvent } from "../../api/adminApi";


function EditEvent(){

    const { id } = useParams();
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



    useEffect(()=>{

        loadEvent();

    },[]);



    const loadEvent = async()=>{

        try{

            const [data, venueData] = await Promise.all([getEventById(id), getVenues()]);
            setVenues(venueData);

            setEvent({

                title:data.title,
                description:data.description,
                startDate:data.startDate.substring(0,16),
                endDate:data.endDate.substring(0,16),
                capacity:data.capacity,
                venueId:data.venueId

            });


        }
        catch(error){

            console.log(error);

        }

    };



    const handleChange=(e)=>{

        setEvent({

            ...event,
            [e.target.name]:e.target.value

        });

    };



    const handleSubmit=async(e)=>{

        e.preventDefault();


        try{

            await updateEvent(id,{
                ...event,
                capacity:Number(event.capacity)
            });


            alert("Event Updated Successfully");

            navigate("/admin/events");


        }
        catch(error){

            console.log(error);
            alert("Update Failed");

        }

    };



    return(

        <div className="max-w-xl mx-auto mt-10 text-white">


            <h1 className="text-3xl font-bold text-cyan-400 mb-8">
                Edit Event
            </h1>


            <form
            onSubmit={handleSubmit}
            className="bg-slate-800 p-8 rounded-xl space-y-5"
            >


            <input
            name="title"
            value={event.title}
            onChange={handleChange}
            className="w-full p-3 rounded text-black"
            />


            <textarea
            name="description"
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
                Update Event
            </button>


            </form>


        </div>

    );

}


export default EditEvent;
