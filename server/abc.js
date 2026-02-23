import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

async function testCall() {
  try {
    const call = await client.calls.create({
      to: "+919342869610",  // your phone
      from: process.env.TWILIO_PHONE_NUMBER,
      url: "http://demo.twilio.com/docs/voice.xml" // ✅ Twilio demo XML (always works)
    });
    console.log("📞 Call initiated:", call.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

testCall();
