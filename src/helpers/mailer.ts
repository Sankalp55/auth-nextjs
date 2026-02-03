import nodemailer from 'nodemailer';
import User from '../models/userModel';
import bcryptjs from 'bcryptjs';

export const sendEmail = async ({email , emailType , userId} : any) => {
    try {
        const hashedToken = await bcryptjs.hash(userId.toString() , 10) ;
        if(emailType === "VERIFY_EMAIL") {
            await User.findByIdAndUpdate(userId , 
                {verifyToken : hashedToken , 
                verifyTokenExpiry : Date.now() + 3600000
            });
                
        } else if(emailType === "RESET") {
            await User.findByIdAndUpdate(userId , 
                {forgotPasswordToken : hashedToken , 
                forgotPasswordTokenExpiry : Date.now() + 3600000
                });
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        var transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "5ad973616b017d",
                pass: "c883d342963e60"
            }
            });

        const mailOptions = {
            from: 'sankalptyagi55@gmail.com',
            to: email,
            subject: emailType === "VERIFY_EMAIL" ? "Verify your email" : "Reset your password",
            html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY_EMAIL" ? "verify your email" : "reset your password"}
            or copy and paste the following link in your browser. <br> ${process.env.DOMAIN}/verifyemail?token=${hashedToken}
            </p>`
        };    

        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse;


    } catch (error:any) {
        throw new Error(error.message);
    }
}