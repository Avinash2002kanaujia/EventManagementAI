import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import PaymentSuccess from "./Pages/PaymentSuccess";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Events from "./Pages/Events";
import Profile from "./Pages/Profile";
import EventDetails from "./Pages/EventDetails";
import Booking from "./Pages/Booking";
import Payment from "./Pages/Payment";
import Dashboard from "./Pages/Dashboard";
import MyTickets from "./Pages/MyTickets";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminEvents from "./Pages/Admin/AdminEvents";
import CreateEvent from "./Pages/Admin/CreateEvent";
import EditEvent from "./Pages/Admin/EditEvent";
import SupportChatbot from "./components/SupportChatbot";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/events" element={<Events />} />
        <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
/>

<Route
 path="/admin/dashboard"
 element={
   <AdminRoute>
      <AdminDashboard />
   </AdminRoute>
 }
/>
<Route
 path="/admin/events"
 element={<AdminRoute><AdminEvents/></AdminRoute>}
/>
<Route
 path="/admin/create-event"
 element={<AdminRoute><CreateEvent/></AdminRoute>}
/>
<Route
 path="/admin/edit-event/:id"
 element={<AdminRoute><EditEvent/></AdminRoute>}
/>
<Route
  path="/my-tickets"
  element={
    <ProtectedRoute>
      <MyTickets />
    </ProtectedRoute>
  }
/>
        <Route
  path="/events/:id"
  element={<EventDetails />}
/>
<Route
    path="/booking/:id"
    element={
        <ProtectedRoute>
            <Booking />
        </ProtectedRoute>
    }
/>
<Route
  path="/payment/:id"
  element={
    <ProtectedRoute>
      <Payment />
    </ProtectedRoute>
  }
/>

        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
  
/>
<Route
  path="/payment-success/:id"
  element={
    <ProtectedRoute>
      <PaymentSuccess />
    </ProtectedRoute>
  }
/>
      </Routes>
      <SupportChatbot />
    </BrowserRouter>
  );
}

export default App;
