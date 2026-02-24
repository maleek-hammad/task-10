import nodemailer from "nodemailer";
import { OTP_PASS } from "../../../../config/config.service.js";



export const generateOTP = async () => {
    const otp = Math.floor(10000 +  (Math.random() * 1000000) )
    const otpString = otp.toString()
    return otpString
}

export const sendOTP = async (email, otp) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "hammadmaleek90@gmail.com",
            pass: OTP_PASS
        }
    });

    await transporter.sendMail({
        from: `"malek" <hammadmaleek90>`,
        to: email,
        subject: "OTP Code",
        html: `<h1>${otp}</h1>`
    });

};
