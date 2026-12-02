
const nodemailer = require("nodemailer");
const { config } = require("../config");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: {
        user: config.GMAIL_USER,
        pass: config.GMAIL_APP_PASSWORD
    }
});

const SENDER_NAME = "RailGoo";

const sendOtpEmail = async (email, otp, ttlMinutes = 5) => {
    const message = {
        from: `${SENDER_NAME} <${config.MAIL_SEND}>`,
        to: email,
        subject: "RailGoo - Email Verification Code",
        text: `Your RailGoo email verification code is ${otp}. It is valid for ${ttlMinutes} minutes. Do not share this code with anyone.`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 10px;">
                <h2 style="color: #4A3AFF;">RailGoo Email Verification</h2>
                <p>Your verification code is:</p>
                <h1 style="color: #4A3AFF; letter-spacing: 8px;">${otp}</h1>
                <p>This code expires in <strong>${ttlMinutes} minutes</strong>.</p>
                <p>Do not share this code with anyone.</p>
                <p>If you did not request this code, you can safely ignore this email.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
                <p style="color: #888; font-size: 13px;">RailGoo Account Services</p>
            </div>
        `
    };

    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Gmail OTP Email Error:", error.message);
        throw error;
    }
};

const sendPasswordResetOtpEmail = async (email, otp, ttlMinutes = 5) => {
    const message = {
        from: `${SENDER_NAME} <${config.MAIL_SEND}>`,
        to: email,
        subject: "RailGoo - Password Reset Code",
        text: `Your RailGoo password reset code is ${otp}. It is valid for ${ttlMinutes} minutes. If you did not request this, ignore this email. Never share this code with anyone.`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 10px;">
                <h2 style="color: #4A3AFF;">RailGoo Password Reset</h2>
                <p>Use the following code to reset your password:</p>
                <h1 style="color: #4A3AFF; letter-spacing: 8px;">${otp}</h1>
                <p>This code expires in <strong>${ttlMinutes} minutes</strong>.</p>
                <p>Never share this code with anyone.</p>
                <p>If you did not request a password reset, you can safely ignore this email.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
                <p style="color: #888; font-size: 13px;">RailGoo Account Services</p>
            </div>
        `
    };

    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Gmail Password Reset Email Error:", error.message);
        throw error;
    }
};

const sendWelcomeEmail = async (email, firstName) => {
    const message = {
        from: `${SENDER_NAME} <${config.MAIL_SEND}>`,
        to: email,
        subject: "RailGoo - Account Successfully Created",
        text: `Hello ${firstName}! Your RailGoo account has been successfully created and your email address has been verified.`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 10px;">
                <h2 style="color: #4A3AFF;">Welcome to RailGoo!</h2>
                <p>Hello <strong>${firstName}</strong>,</p>
                <p>Your account has been successfully created and your email address has been verified.</p>
                <p>You can now sign in to your RailGoo account.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
                <p style="color: #888; font-size: 13px;">RailGoo Account Services</p>
            </div>
        `
    };

    try {
        return await transporter.sendMail(message);
    } catch (error) {
        console.error("Gmail Welcome Email Error:", error.message);
        throw error;
    }
};

module.exports = {
    sendOtpEmail,
    sendPasswordResetOtpEmail,
    sendWelcomeEmail
};
