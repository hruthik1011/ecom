import Booking from "../models/Booking.js";
import Property from "../models/Property.js";

// POST /api/bookings  (application/json)
export async function createBooking(req, res) {
  const { propertyId, name, phone, email, message } = req.body;

  const property = await Property.findById(propertyId);
  if (!property) return res.status(404).json({ message: "Property not found" });

  const booking = await Booking.create({
    property: propertyId,
    name,
    phone,
    email,
    message
  });

  res.status(201).json(booking);
}

// GET /api/bookings (admin usage)
export async function listBookings(req, res) {
  const bookings = await Booking.find()
    .populate("property")
    .sort({ createdAt: -1 });

  res.json(bookings);
}
