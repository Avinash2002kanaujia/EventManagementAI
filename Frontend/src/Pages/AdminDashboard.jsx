import { useEffect, useState } from "react";
import { getAdminDashboard } from "../api/adminApi";
import { Link } from "react-router-dom";


function AdminDashboard() {

  const [data, setData] = useState(null);



  useEffect(() => {

    loadDashboard();

  }, []);



  const loadDashboard = async () => {

    try {

      const response = await getAdminDashboard();

      console.log(response);

      setData(response);


    } catch (error) {

      console.error(error);

      alert("Unable to load dashboard");

    }

  };



  if (!data) {

    return (

      <div className="text-white text-center mt-20 text-2xl">
        Loading Dashboard...
      </div>

    );

  }



  return (

    <div className="max-w-6xl mx-auto mt-12 text-white">


      <h1 className="text-4xl font-bold text-cyan-400 mb-10">
        Admin Dashboard
      </h1>



      <div className="grid md:grid-cols-4 gap-6">


        <div className="bg-slate-800 p-6 rounded-xl">

          <h2 className="text-gray-400">
            Total Users
          </h2>

          <p className="text-4xl font-bold mt-3">
            {data.totalUsers}
          </p>

        </div>



        <div className="bg-slate-800 p-6 rounded-xl">

          <h2 className="text-gray-400">
            Total Events
          </h2>

          <p className="text-4xl font-bold mt-3">
            {data.totalEvents}
          </p>

        </div>




        <div className="bg-slate-800 p-6 rounded-xl">

          <h2 className="text-gray-400">
            Total Bookings
          </h2>

          <p className="text-4xl font-bold mt-3">
            {data.totalBookings}
          </p>

        </div>




        <div className="bg-slate-800 p-6 rounded-xl">

          <h2 className="text-gray-400">
            Revenue
          </h2>

          <p className="text-4xl font-bold mt-3 text-green-400">
            ₹{data.totalRevenue}
          </p>

        </div>


      </div>

      <div className="mt-10 flex gap-4">
        <Link to="/admin/events" className="bg-cyan-500 px-6 py-3 rounded-lg font-semibold">
          Manage Events
        </Link>
        <Link to="/admin/create-event" className="bg-slate-700 px-6 py-3 rounded-lg font-semibold">
          Create Event
        </Link>
      </div>


    </div>

  );

}


export default AdminDashboard;
