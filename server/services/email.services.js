import {Resend} from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(userData) {
    const {data, error} = await resend.emails.send({
        from: 'info@0xhaseeb.com',
        to: userData.to,
        subject: userData.subject,
        html: userData.html,
        text: userData.text
    })  
    if(error){
        console.log("Error sending email: ", error);
        return false
    }
    console.log("Email sent successfully: ", data);
    return true
}

export const sendOTP = async(email, otp) => {
    const html = `<p>Your OTP for email verification is: <strong>${otp}</strong></p>`
    const text = `Your OTP for email verification is: ${otp}`
    return await sendEmail({to: email, subject: 'Email Verification OTP', html, text})
}

