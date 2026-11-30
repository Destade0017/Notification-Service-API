import { Worker } from "bullmq";
import { sendEmail } from "../services/email.service.js";
import { redisConnection } from "../config/redis.js";

export const emailWorker = new Worker("emailQueue", async (job) => {
    console.log(`Worker picked up job ${job.id}: Sending email to ${job.data.to}...`);


    if (job.name === "sendWelcomeEmail") {
        await sendEmail({
            to: job.data.to,
            subject: `${job.data.name} User Successfully Logged In`,
            text: `Hello ${job.data.name}, You haave successfully logged in at ${new Date()}`,
            html: job.data.html,
        });
    }    

    if (job.name === "sendRegistrationEmail") {
        await sendEmail({
            to: job.data.to,
            subject: `${job.data.name} an account has been created for you`,
            text: `A confirmation email that you have successfully created an account with us`,
            html: job.data.html,
        });
    }

    console.log(`Worker completed job ${job.id}`);
},
    {
        connection: redisConnection,
    }
);

emailWorker.on("ready", () => {
    console.log("Email Worker is connected to Redis and listening for Jobs!")
})