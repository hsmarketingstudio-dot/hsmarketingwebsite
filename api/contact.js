import nodemailer from "nodemailer";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({
            success: false,
            message: "Method not allowed."
        });
    }

    try {
        const { name, email, phone, service, message } = req.body || {};

        const cleanName = typeof name === "string" ? name.trim() : "";
        const cleanEmail = typeof email === "string" ? email.trim() : "";
        const cleanPhone = typeof phone === "string" ? phone.trim() : "";
        const cleanService = typeof service === "string" ? service.trim() : "";
        const cleanMessage = typeof message === "string" ? message.trim() : "";

        if (!cleanName || !cleanEmail || !cleanService || !cleanMessage) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required fields."
            });
        }

        if (cleanName.length > 120 || cleanEmail.length > 254 ||
            cleanPhone.length > 40 || cleanService.length > 120 ||
            cleanMessage.length > 5000) {
            return res.status(400).json({
                success: false,
                message: "One or more fields are too long."
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
            console.error("Missing Gmail environment variables.");
            return res.status(500).json({
                success: false,
                message: "Email service is not configured yet. Please contact us directly."
            });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD
            }
        });

        await transporter.sendMail({
            from: `"HS Tech Solutions Website" <${process.env.GMAIL_USER}>`,
            to: "hstechsolutionn@gmail.com",
            replyTo: cleanEmail,
            subject: "New Project Enquiry - HS Tech Solutions",
            text: [
                `Name: ${cleanName}`,
                `Email: ${cleanEmail}`,
                `Phone: ${cleanPhone || "Not provided"}`,
                `Service: ${cleanService}`,
                "",
                "Message:",
                cleanMessage
            ].join("\n")
        });

        return res.status(200).json({
            success: true,
            message: "Thank you! Your enquiry has been sent successfully."
        });
    } catch (error) {
        console.error("Contact email error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to send your enquiry right now. Please try again later."
        });
    }
}
