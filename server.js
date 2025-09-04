// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/send-email', async (req, res) => {
    const { name, email, subject, message } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    try {
        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL_USER,
            subject: subject,
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
        });
        res.send('Email sent successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error sending email');
    }
});

app.listen(5000, () => console.log('Server running on port 5000'));
