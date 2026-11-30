import { Worker } from "bullmq";
import { sendEmail } from "../services/email.service.js";
import { redisConnection } from "../config/redis.js";

export const emailWorker = new Worker("emailQueue", async (job) => {
        console.log(`Worker picked up job ${job.id}: Sending email to ${job.data.to}...`);

        await sendEmail({
            to: job.data.to,
            subject: job.data.subject,
            text: job.data.text,
            html: job.data.html,
        });

        console.log(`Worker completed job ${job.id}`);
    },
    {
        connection: redisConnection,
    }
);

emailWorker.on("ready", () => {
    console.log("Email Worker is connected to Redis and listening for Jobs!")
})