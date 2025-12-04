import nodemailer from "nodemailer";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    const { fullName, email, service, description } = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "pirathapanahilan2001@gmail.com",
            pass: process.env.GMAIL_APP_PASSWORD, // stored securely
        },
    });

    const mailOptions = {
        from: email,
        to: "pirathapanahilan2001@gmail.com",
        subject: "New Lead Submission",
        text: `
Name: ${fullName}
Email: ${email}
Service: ${service}
Description:
${description}
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        return res.status(500).json({ error: error.toString() });
    }
}
