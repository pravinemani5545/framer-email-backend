import nodemailer from "nodemailer";

export default async function handler(req, res) {
    // Set CORS headers to allow requests from any origin
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight OPTIONS request
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    const { fullName, email, service, description } = req.body;

    // Validate required fields
    if (!fullName || !email) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "pirathapanahilan2001@gmail.com",
            pass: process.env.GMAIL_APP_PASSWORD, // stored securely in Vercel
        },
    });

    const mailOptions = {
        from: `"${fullName}" <pirathapanahilan2001@gmail.com>`,
        replyTo: email,
        to: "pirathapanahilan2001@gmail.com",
        subject: `New Lead Submission from ${fullName}`,
        text: `
Name: ${fullName}
Email: ${email}
Service: ${service || "Not specified"}
Description:
${description || "No description provided"}
        `,
        html: `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; border-left: 3px solid #667eea; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2 style="margin: 0;">🚀 New Lead Submission</h2>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">👤 Name</div>
                <div class="value">${fullName}</div>
            </div>
            <div class="field">
                <div class="label">📧 Email</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
            </div>
            <div class="field">
                <div class="label">🎯 Service</div>
                <div class="value">${service || "Not specified"}</div>
            </div>
            <div class="field">
                <div class="label">📝 Description</div>
                <div class="value">${description || "No description provided"}</div>
            </div>
        </div>
    </div>
</body>
</html>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        console.error("Email error:", error);
        return res.status(500).json({ error: error.toString() });
    }
}

