import api from "./axios";


// CREATE TICKET
export const createTicket = async(ticket)=>{

    const response = await api.post(
        "/Ticket",
        ticket
    );

    return response.data;
};


// GET ALL TICKETS
export const getAllTickets = async()=>{

    const response = await api.get(
        "/Ticket"
    );

    return response.data;
};


// GET TICKET BY ID
export const getTicketById = async(id)=>{

    const response = await api.get(
        `/Ticket/${id}`
    );

    return response.data;
};


// UPDATE TICKET
export const updateTicket = async(id,ticket)=>{

    const response = await api.put(
        `/Ticket/${id}`,
        ticket
    );

    return response.data;
};


// DELETE TICKET
export const deleteTicket = async(id)=>{

    const response = await api.delete(
        `/Ticket/${id}`
    );

    return response.data;
};


// USER MY TICKETS
export const getMyTickets = async()=>{

    const response = await api.get(
        "/Ticket/my-tickets"
    );

    return response.data;
};