
import nodemailer from "nodemailer";
import { supabase } from "../lib/supabase.js";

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

        const cleanName = String(name || "").trim();
        const cleanEmail = String(email || "").trim();
        const cleanPhone = String(phone || "").trim();
        const cleanService = String(service || "").trim();
        const cleanMessage = String(message || "").trim();

        if (!cleanName || !cleanEmail || !cleanService || !cleanMessage) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required fields."
            });
        }

        if (
            cleanName.length > 120 ||
            cleanEmail.length > 254 ||
            cleanPhone.length > 40 ||
            cleanService.length > 120 ||
            cleanMessage.length > 5000
        ) {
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

        // SAVE IN SUPABASE

        const { error: databaseError } = await supabase
            .from("client_inquiries")
            .insert([{
                name: cleanName,
                email: cleanEmail,
                phone: cleanPhone,
                service: cleanService,
                message: cleanMessage
            }]);

        if (databaseError) {
            console.error("Supabase inquiry error:", databaseError);

            return res.status(500).json({
                success: false,
                message: "Unable to save your enquiry. Please try again."
            });
        }

        // SEND EMAIL THROUGH GMAIL

        const gmailUser = process.env.GMAIL_USER;
        const gmailPassword = process.env.GMAIL_APP_PASSWORD;

        if (!gmailUser || !gmailPassword) {
            console.error("Gmail environment variables are missing.");

            return res.status(200).json({
                success: true,
                message: "Your enquiry was saved, but email notification is unavailable."
            });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: gmailUser,
                pass: gmailPassword
            }
        });

        try {

            await transporter.sendMail({
                from: `"HS Tech Solutions Website" <${gmailUser}>`,
                to: "hstechsolutionn@gmail.com",
                replyTo: cleanEmail,
                subject: "New Project Enquiry - HS Tech Solutions",
                text: `Name: ${cleanName}
Email: ${cleanEmail}
Phone: ${cleanPhone || "Not provided"}
Service: ${cleanService}

Message:
${cleanMessage}`
            });

            return res.status(200).json({
                success: true,
                message: "Thank you! Your enquiry has been saved and sent successfully."
            });

        } catch (emailError) {

            console.error("Gmail sending error:", emailError);

            return res.status(200).json({
                success: true,
                message: "Your enquiry was saved, but email notification could not be sent."
            });
        }

    } catch (error) {

        console.error("Contact API error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your enquiry right now. Please try again later."
        });
    }
}
