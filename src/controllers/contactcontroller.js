import Contact from "../models/Contact.js";
import sendEmail from "../services/emailService.js";

export const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
   console.log("Step 1: Request received");

    // Save to MongoDB
    const newContact = await Contact.create({
      name,
      email,
      subject,
      message,
    });
    console.log("Step 2: Saved to MongoDB");

    // Send email notification
    await sendEmail({
      name,
      email,
      subject,
      message,
    });
   console.log("Step 3: Email sent");
    res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      data: newContact,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};