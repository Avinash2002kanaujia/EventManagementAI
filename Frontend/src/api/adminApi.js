import api from "./axios";


// ADMIN DASHBOARD DATA
export const getAdminDashboard = async () => {

    const response = await api.get("/Admin/dashboard");

    return response.data;

};

export const getAdminBookings = async () => {
    const response = await api.get("/Admin/bookings");
    return response.data;
};



// GET ALL EVENTS
export const getAllEvents = async () => {

    const response = await api.get("/Event");

    return response.data;

};

export const getVenues = async () => {
    const response = await api.get("/Venue");
    return response.data;
};


// CREATE EVENT
export const createEvent = async (event) => {

    const response = await api.post(
        "/Event",
        event
    );

    return response.data;

};
export const getEventById = async(id)=>{

    const response = await api.get(`/Event/${id}`);

    return response.data;

};




// UPDATE EVENT
export const updateEvent = async (id,event) => {

    const response = await api.put(
        `/Event/${id}`,
        event
    );

    return response.data;

};


// DELETE EVENT
export const deleteEvent = async (id) => {

    const response = await api.delete(
        `/Event/${id}`
    );

    return response.data;

};
