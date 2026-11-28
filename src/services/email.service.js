import nodemailer from "nodemailer";

let transporter = null;

const getTransporter = async () => {
    if (transporter) return transporter;

    const testAccount = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_HOST) || 587,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        }
    });

    return transporter;
};


export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const mailTransporter = await getTransporter();

        const info = await mailTransporter.sendMail({
            from: process.env.EMAIL_FROM || '"Notification Service" <no-reply@notificationservice.com>',
            to,
            subject,
            text,
            html,
        })

        console.log(`Email sent: ${info.messageId}`);
        console.log(`Preview URL: ${nodemailer.getTestMessageUrl(info)}`);

        return info;
    } catch (error) {
        console.log("Failed to send email:", error.message);
        throw error;
    }
}

