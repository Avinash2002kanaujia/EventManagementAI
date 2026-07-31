import { useEffect, useState } from "react";
import {
    getAllEvents,
    deleteEvent
} from "../../api/adminApi";
import { useNavigate } from "react-router-dom";


function AdminEvents(){
    const navigate = useNavigate();

    const [events,setEvents] = useState([]);


    useEffect(()=>{
        loadEvents();
    },[]);


    const loadEvents = async()=>{

        try{

            const data = await getAllEvents();

            setEvents(data);

        }
        catch(err){
            console.log(err);
            alert("Unable to load events");
        }

    };


    const removeEvent = async(id)=>{

        if(!window.confirm("Delete event?"))
            return;


        try{

            await deleteEvent(id);

            alert("Event deleted");

            loadEvents();

        }
        catch(err){

            console.log(err);

        }

    };



    return (

        <div className="max-w-6xl mx-auto mt-10 text-white">


            <h1 className="text-4xl font-bold text-cyan-400 mb-8">
                Manage Events
            </h1>
            <button
            onClick={()=>navigate("/admin/create-event")}
            className="mb-6 bg-cyan-500 px-6 py-3 rounded-lg text-white"
            >
          + Create Event
             </button>



            <div className="grid md:grid-cols-3 gap-6">


            {
                events.map(event=>(

                    <div
                    key={event.id}
                    className="bg-slate-800 p-6 rounded-xl"
                    >


                    <h2 className="text-2xl font-bold">
                        {event.title}
                    </h2>


                    <p className="mt-3">
                        {event.description}
                    </p>


                    <p className="mt-3">
                        Capacity: {event.capacity}
                    </p>


                    <button
onClick={()=>navigate(`/admin/edit-event/${event.id}`)}
className="bg-yellow-500 px-4 py-2 rounded mr-2"
>
Edit
                  </button>
                  <button
onClick={()=>navigate(`/events/${event.id}`)}
className="bg-cyan-500 px-3 py-1 rounded mr-2"
>
    View
</button>


 
                    <button
                    onClick={()=>removeEvent(event.id)}
                    className="mt-5 bg-red-500 px-5 py-2 rounded"
                    >
                        Delete
                    </button>
                    


                    </div>

                ))
            }


            </div>


        </div>

    );
}


export default AdminEvents;