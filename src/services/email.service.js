import nodemailer from "nodemailer";

let transporter = null;

const getTransporter = async () => {
    if (transporter) return transporter;

    const testAccount = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        };
    });

    return transporter;
};


export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const mailTransporter = await getTransporter();

        const info = await mailTransporter.sendMail({
            from: '"Notification Service" <no-reply@notificationservice.com>',
            to,
            subject,
            text,
            html,
        })
    } catch (error) {

    }
}