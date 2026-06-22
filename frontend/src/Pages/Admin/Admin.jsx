import React, { useEffect, useState } from "react";
import axios from "axios";

const Admin = () => {
  const [reservations, setReservations] = useState([]);

  // FETCH RESERVATIONS
  const fetchReservations = async () => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/reservation/all`
      );

      setReservations(data.reservations);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // DELETE RESERVATION
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/reservation/delete/${id}`
      );

      // REMOVE FROM UI INSTANTLY
      setReservations(
        reservations.filter((element) => element._id !== id)
      );

      alert("Reservation Deleted Successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>All Reservations</h1>

      {reservations.map((element) => (
        <div
          key={element._id}
          style={{
            border: "1px solid black",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>
            {element.firstName} {element.lastName}
          </h3>

          <p>Email: {element.email}</p>
          <p>Phone: {element.phone}</p>
          <p>Date: {element.date}</p>
          <p>Time: {element.time}</p>

          <button
            onClick={() => handleDelete(element._id)}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              border: "none",
              background: "red",
              color: "white",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Delete Reservation
          </button>
        </div>
      ))}
    </div>
  );
};

export default Admin;