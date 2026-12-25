const nodemailer = require("nodemailer");
const { SMTP_USER, SMTP_PASS } = require("../config/env");
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    pot: 587,
    secure: false,
    auth:{
        user:SMTP_USER,
        pass:SMTP_PASS
    }
});
// transporter.verify((error, success) => {
//     if (error) {
//         console.error('Error connecting to email server:', error);
//     } else {
//         console.log('Email server is ready to send messages');
//     }
// }); 

const sendMail = async ({to, subject, html}) => {
    try {
        await transporter.sendMail({
        to: to,
        subject: subject,
        html: html
    });
    } catch (error) {
        throw new Error(`Error sending mail${error.message}`);
    }
};


module.exports = sendMail;