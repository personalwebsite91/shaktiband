import { GoogleGenAI } from "@google/genai";
import { SimulationResult } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is not defined in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const processVoiceCommand = async (transcript: string): Promise<SimulationResult> => {
  const ai = getClient();
  
  // Fallback if no API key is present to allow UI demo
  if (!ai) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (transcript.toLowerCase().includes("help") || transcript.toLowerCase().includes("danger")) {
      return { action: "SOS", details: "Triggering Network-wide Alert & Audio Recording", location: true };
    }
    if (transcript.toLowerCase().includes("send to")) {
      return { action: "MESSAGE", details: "Sending encrypted voice message", recipient: "Identified Contact", location: false };
    }
    if (transcript.toLowerCase().includes("alarm")) {
      return { action: "ALARM", details: "Silent vibration alarm set", location: false };
    }
    return { action: "IGNORE", details: "No command detected", location: false };
  }

  const systemInstruction = `
    You are the SHAKTI-BAND Operating System (MCU AI).
    Your job is to interpret voice transcripts and determine the user's intent based on specific keywords.
    
    Keywords & Actions:
    1. "Listen" + "Help" or "Code" -> SOS Trigger.
    2. "Listen" + "Send to [Name]" + [Message] -> Send Message.
    3. "Listen" + "Set Alarm" -> Set Alarm.
    
    Return ONLY a raw JSON object with this schema:
    {
      "action": "SOS" | "MESSAGE" | "ALARM" | "IGNORE",
      "details": "Short description of what the hardware is doing",
      "recipient": "Name of person (if applicable)",
      "location": boolean (true if GPS logic should trigger)
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: transcript,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SimulationResult;
  } catch (error) {
    console.error("Gemini processing error:", error);
    return { action: "IGNORE", details: "Processing failed", location: false };
  }
};