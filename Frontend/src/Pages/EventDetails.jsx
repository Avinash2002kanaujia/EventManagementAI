import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";


function EventDetails(){

    const { id } = useParams();
    const navigate = useNavigate();

    const [event,setEvent] = useState(null);
    const [loading,setLoading] = useState(true);


    useEffect(()=>{

        fetchEvent();

    },[]);



    const fetchEvent = async()=>{

        try{

            const token = localStorage.getItem("token");


            const response = await axios.get(
                `http://localhost:5208/api/Event/${id}`,
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            );


            setEvent(response.data);


        }
        catch(error){

            console.log(error);

        }
        finally{

            setLoading(false);

        }

    };



    if(loading)
    {
        return (
            <h1 className="text-white text-center mt-10">
                Loading...
            </h1>
        )
    }



    if(!event)
    {
        return (
            <h1 className="text-white text-center mt-10">
                Event Not Found
            </h1>
        )
    }



    return(

        <div className="max-w-xl mx-auto mt-10 text-white">

            <div className="bg-slate-800 p-8 rounded-xl">

                <h1 className="text-3xl text-cyan-400 font-bold">
                    {event.title}
                </h1>


                <p className="mt-4">
                    {event.description}
                </p>


                <p className="mt-4">
                    Capacity: {event.capacity}
                </p>


                <p>
                    Start:
                    {" "}
                    {new Date(event.startDate).toLocaleString()}
                </p>


                <p>
                    End:
                    {" "}
                    {new Date(event.endDate).toLocaleString()}
                </p>



                <button

                onClick={()=>navigate(`/booking/${event.id}`)}

                className="mt-6 bg-cyan-500 px-6 py-3 rounded-lg"

                >

                    Book Now

                </button>


            </div>


        </div>

    )

}


export default EventDetails;