
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCosmicInsight = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Provide a short, mystical, and uplifting spiritual affirmation for someone seeking cosmic healing. Max 20 words.',
      config: {
        systemInstruction: "You are a cosmic sage from the Andromeda galaxy. Your words are soft, poetic, and spiritually profound."
      }
    });
    return response.text || "The stars are aligning for your highest good today.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your journey through the stars is guided by infinite love.";
  }
};

export const generateSacredEmail = async (type: 'new_booking' | 'deletion' | 'status_update' | 'client_confirmation', details: any) => {
  let prompt = '';
  
  if (type === 'new_booking') {
    prompt = `Generate a mystical email body for a new booking at Cosmic Whispers. Client: ${details.clientName}, Service: ${details.serviceTitle}, Date: ${details.date}. The email is for the admin. Be professional yet spiritual.`;
  } else if (type === 'deletion') {
    prompt = `Generate a short notification email body for the admin of Cosmic Whispers. A booking for ${details.clientName} for the service ${details.serviceTitle} on ${details.date} has been removed from the records. Keep it solemn and professional.`;
  } else if (type === 'status_update') {
    prompt = `Generate a mystical and professional status update email for a client named ${details.clientName}. Their session for ${details.serviceTitle} on ${details.date} has been changed to "${details.newStatus}". Use uplifting language if confirmed, and gentle, supportive language if cancelled.`;
  } else if (type === 'client_confirmation') {
    prompt = `Draft a warm, professional, and spiritually aligning booking confirmation email to the client ${details.clientName}. 
    
    You MUST explicitly include the following details in the email body:
    1. Service Name: ${details.serviceTitle}
    2. Date: ${details.date}
    3. Time: ${details.time}
    4. Booking Reference ID: ${details.id}

    Subject line should be: "Booking Confirmed: ${details.serviceTitle}".
    The tone should be welcoming and assure them that their space is held.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are the Celestial Scribe of Cosmic Whispers. Your writing is elegant, slightly mystical, and deeply respectful of the healing journey."
      }
    });
    return response.text || "The transmission has been recorded in the cosmic archives.";
  } catch (error) {
    return "A sacred change has occurred in the celestial records.";
  }
};
