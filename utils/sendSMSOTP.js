import twilio from "twilio";

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

export async function sendSMS(to, otp) {
  try {
    // 🛠 Clean the number → remove all non-digits, and strip leading +91 if present
    let cleaned = to.replace(/\D/g, "");   // keep only digits
    if (cleaned.startsWith("91") && cleaned.length === 12) {
      cleaned = cleaned.slice(2); // remove country code if user sent +91 already
    }

    if (cleaned.length !== 10) {
      throw new Error("Invalid phone number format");
    }

    const message = await client.messages.create({
      body: `Your Lands&Homes OTP is ${otp}. Expires in ${process.env.OTP_EXP_MINUTES || 5} minutes.`,
      from: process.env.TWILIO_PHONE, // must be Twilio-verified phone number
      to: `+91${cleaned}`,            // always final in E.164
    });

    console.log("SMS sent:", message.sid);
    return true;
  } catch (error) {
    console.error("Error sending SMS OTP:", error);
    return false;
  }
}
