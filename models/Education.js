const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String },
    year: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ['education', 'experience', 'certification'], required: true },
    icon: { type: String, default: 'bx bxs-calendar' },
    certificateImage: { type: String },
    verifyLink: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Education', educationSchema);
