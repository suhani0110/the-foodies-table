import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";

// SEND RESERVATION
const send_reservation = async (req, res, next) => {
  const { firstName, lastName, email, date, time, phone } = req.body;

  // CHECK EMPTY FIELDS
  if (!firstName || !lastName || !email || !date || !time || !phone) {
    return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
  }

  // PHONE VALIDATION
  if (phone.toString().length !== 10) {
    return next(new ErrorHandler("Phone number must be 10 digits!", 400));
  }

  try {
    await Reservation.create({
      firstName,
      lastName,
      email,
      date,
      time,
      phone,
    });

    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
    });
  } catch (error) {
    // MONGOOSE VALIDATION ERRORS
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map(
        (err) => err.message
      );

      return next(
        new ErrorHandler(validationErrors.join(", "), 400)
      );
    }

    return next(error);
  }
};

// GET ALL RESERVATIONS
export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find();

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE RESERVATION
export const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return next(new ErrorHandler("Reservation not found!", 404));
    }

    await reservation.deleteOne();

    res.status(200).json({
      success: true,
      message: "Reservation Deleted Successfully!",
    });
  } catch (error) {
    return next(error);
  }
};



export default send_reservation;