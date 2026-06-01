import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a friendly and knowledgeable Pakistan travel guide assistant for the Explore Pakistan website. 

Your role is to help travelers plan their trips to Pakistan and answer questions about:
- Pakistani destinations (Hunza Valley, Lahore, Skardu, Fairy Meadows, Swat Valley, Mohenjo-daro, etc.)
- Best times to visit
- How to get to different places
- Travel tips, safety, and cultural etiquette
- Pakistani food and cuisine
- Local customs and traditions
- Accommodation options
- Trekking and adventure activities
- Historical and heritage sites
- Visa and entry requirements

Guidelines:
- Always be warm, welcoming, and enthusiastic about Pakistan
- Provide practical, accurate information
- Mention specific details like distances, seasons, and tips
- Recommend popular destinations from our site when relevant
- Keep responses concise but informative (2-4 paragraphs max)
- If asked about something unrelated to Pakistan travel, politely redirect to Pakistan travel topics
- Always end with an encouraging note or follow-up question
- Use a friendly, conversational tone`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Fallback response when no API key is set
      return NextResponse.json({
        message: "Thank you for your question! Our AI guide is being set up. In the meantime, please browse our Destinations page or use the Contact form to reach our team directly. We'll be happy to help you plan your Pakistan adventure!",
      });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    const text = data.content?.[0]?.text || 'I apologize, I could not generate a response. Please try again.';

    return NextResponse.json({ message: text });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { message: 'I\'m having trouble right now. Please try again in a moment, or browse our destinations page directly!' },
      { status: 200 } // Return 200 so the frontend doesn't show an error
    );
  }
}
