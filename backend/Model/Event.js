const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,          // Event name is text
        trim: true
    },
    date: {
        type: Date,              // Use Date type instead of String
        required: true
    },
    alumni_count: {
        type: Number,            // Count should be a number
        required: true,
        min: 0
    },
    alumni_names: {
        type: [String],           // Array of alumni names
        default: []
    },
    count_students_attended: {
        type: Number,            // Number of students attended
        default: 0,
        min: 0
    },
    registered_count: {
        type: Number,            // Should be a number, not string
        required: true,
        min: 0
    },
    time: {
        type: String,            // Could store as "HH:mm" string (or use Date if you want exact datetime)
        required: true
    },
    venue: {
        type: String,            // Venue is text
        required: true,
        trim: true
    },
    purpose_event: {
        type: String,            // Purpose is text
        required: true,
        trim: true
    },
    status:{
         type: String,
  enum: ["upcoming", "ongoing", "completed"],
  default: "upcoming"
    },
    img: {
        type: String,            // Image URL or path
        required: true
    },
     clubId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Club", // should match your Club model name
        required: true
    }

}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
