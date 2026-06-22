import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Reservation = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/reservation/send`,
        {
          firstName,
          lastName,
          email,
          phone,
          date,
          time,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      toast.success(data.message);

      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setDate("");
      setTime("");

      navigate("/success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section className="reservation" id="reservation">
      <div className="reservationContainer">

        {/* LEFT SIDE IMAGE */}

        <div className="reservationImage">
          <img src="/reservation.png" alt="Reservation" />
        </div>

        {/* RIGHT SIDE */}

        <div className="reservationForm">

          <span className="reservationTag">
            🍽️ BOOK A TABLE
          </span>

          <h2>Reserve Your Perfect Dining Experience</h2>

          <p>
            Book your favourite table in just a few clicks and enjoy an
            unforgettable dining experience with your friends and family.
          </p>

          <form onSubmit={handleReservation}>

            <div className="inputRow">

              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />

            </div>

            <div className="inputRow">

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 10) {
                    setPhone(value);
                  }
                }}
                required
              />

            </div>

            <div className="inputRow">

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />

            </div>

            <button type="submit" className="reserveSubmit">

              Reserve Now

              <span>
                <HiOutlineArrowNarrowRight />
              </span>

            </button>

            <p className="bookingNote">
              ✔ Instant Confirmation &nbsp; • &nbsp;
              ✔ No Hidden Charges &nbsp; • &nbsp;
              ✔ Free Cancellation
            </p>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Reservation;