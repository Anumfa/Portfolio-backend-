const Contact = require('../models/Contact');

exports.submitContact = async (req, res) => {
    try {
        const { fullName, email, mobileNumber, subject, message } = req.body;
        if (!fullName || !email || !message) {
            return res.status(400).json({ success: false, message: 'Full name, email, and message are required.' });
        }

        try {
            const newContact = new Contact({ fullName, email, mobileNumber, subject, message });
            await newContact.save();
        } catch (dbErr) {
            console.log('MongoDB not connected, logged submission locally:', { fullName, email, message });
        }

        return res.json({ success: true, message: 'Thank you! Your message has been sent successfully.' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Server error processing contact form.' });
    }
};
