import bookingModel from '../models/bookingModel.js'
import propertyModel from '../models/propertyModel.js'

const createBooking = async (req, res) => {
    try {
        const { propertyId, checkIn, checkOut, totalPrice } = req.body;

        if (!propertyId || !checkIn || !checkOut || !totalPrice) {
            return res.status(400).json({ message: "Missing required booking details." });
        }

        const property = await propertyModel.findById(propertyId);
        if (!property) {
            return res.status(404).json({ message: "Property not found." });
        }

        const booking = await bookingModel.create({
            user: req.user._id,
            property: propertyId,
            checkIn,
            checkOut,
            totalPrice
        })

        res.status(201).json({
            message: "Booking created successfully!",
            booking
        });

    } catch (error) {
        console.error("Create Booking Error:", error);
        res.status(500).json({ message: "Server error creating booking." });
    }
}

const getBookings = async (req, res) => {
    try {
        const bookings = await bookingModel.find({ user: req.user._id }).populate('property', 'title location images price');

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error("Get User Bookings Error:", error);
        res.status(500).json({ message: "Server error fetching your bookings." });
    }

}

export default {
    createBooking,
    getBookings,
}