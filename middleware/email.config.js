import nodemailer from "nodemailer";
import {email_verification} from "./email.js"

// first create transporter

const transporter = await nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.USER_EMAIL,
    pass: process.env.USER_PASS,
  },
});



export const sendVerificationCode = async (email, verificationCode) => {
  try {
    const response = await transporter.sendMail({
      from: ` "Gautam Pvt.ltd💕" <process.env.USER_EMAIL> ` ,
      to: email,
      subject: "Email verification",
      text: "Your verification code is ",
      html: email_verification.replace("{verificationCode}", verificationCode),
    });

    console.log("Email sent successfully", response.messageId);

  } catch (error) {
    console.log(error);
  }
};
