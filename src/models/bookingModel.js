import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        property: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        checkIn: {
            type: Date,
            required: true,
        },
        checkOut: {
            type: Date,
            required: true,
        },
        totalPrice: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled", "completed"],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);


bookingSchema.pre("save", async function () {
    const newBooking = this;

    const overlappingBooking = await mongoose.models.Booking.findOne({
        property: newBooking.property,
        status: { $ne: "cancelled" },
        $or: [
            {
                checkIn: { $lt: newBooking.checkOut },
                checkOut: { $gt: newBooking.checkIn },
            }
        ],
    });

    if (overlappingBooking) {
        throw new Error("This property is already booked for these dates.");
    }

});
const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;