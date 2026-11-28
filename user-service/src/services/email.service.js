const nodemailer = require("nodemailer");
const { config } = require("../config");
const transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 2525,
    secure: false,
    auth: {
        user: config.BREVO_SMTP_USER,
        pass: config.BREVO_SMTP_KEY
    }
});
const sendOtpEmail = async (email, otp, ttlMinutes = 5) => {
    const message = {
        from: `IRCTC Backend <${config.MAIL_SEND}>`,
        to: email,
        subject: "IRCTC Email Verification OTP",
        text: `Your IRCTC verification OTP is ${otp}. It is valid for ${ttlMinutes} minutes.`,
        html: `
            <h2>IRCTC Email Verification</h2>
            <p>Your OTP is:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for ${ttlMinutes} minutes.</p>
            <p>Do not share this OTP with anyone.</p>
        `
    };
    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Brevo OTP Email Error:", error.message);
        throw error;
    }
};
const sendPasswordResetOtpEmail = async (email, otp, ttlMinutes = 5) => {
    const message = {
        from: `IRCTC Backend <${config.MAIL_SEND}>`,
        to: email,
        subject: "IRCTC Password Reset OTP",
        text: `Your IRCTC password reset OTP is ${otp}. It is valid for ${ttlMinutes} minutes. If you did not request this, ignore this email.`,
        html: `
            <h2>IRCTC Password Reset</h2>
            <p>Use this OTP to reset your password:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for ${ttlMinutes} minutes.</p>
            <p>If you did not request a password reset, you can safely ignore this email.</p>
            <p>Never share this OTP with anyone.</p>
        `
    };
    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Brevo Password Reset Email Error:", error.message);
        throw error;
    }
};
const sendWelcomeEmail = async (email, firstName) => {
    const message = {
        from: `IRCTC Backend <${config.MAIL_SEND}>`,
        to: email,
        subject: "Welcome to IRCTC",
        text: `Welcome ${firstName}! Your IRCTC account has been created successfully.`,
        html: `
            <h2>Welcome to IRCTC, ${firstName}!</h2>
            <p>Your account has been created successfully.</p>
        `
    };
    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Brevo Welcome Email Error:", error.message);
        throw error;
    }
};
module.exports = {
    sendOtpEmail,
    sendPasswordResetOtpEmail,
    sendWelcomeEmail
};
