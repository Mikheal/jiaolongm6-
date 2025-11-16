import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { INDIAN_LEGAL_SYSTEM_PROMPT } from '@/lib/legal-prompts';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const { messages, domain } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { 
          message: "I apologize, but the AI service is not configured. Please set up the OPENAI_API_KEY environment variable. For now, I can provide general legal information based on Indian law. How can I assist you today?" 
        },
        { status: 200 }
      );
    }

    // Prepare messages for OpenAI
    const chatMessages = [
      {
        role: 'system' as const,
        content: INDIAN_LEGAL_SYSTEM_PROMPT + `\n\nThe user has selected the legal domain: ${domain}. Focus your response on this area while being comprehensive.`
      },
      ...messages.map((msg: any) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      }))
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: chatMessages,
      temperature: 0.7,
      max_tokens: 2000,
    });

    const assistantMessage = completion.choices[0]?.message?.content || 
      'I apologize, but I could not generate a response. Please try again.';

    return NextResponse.json({ message: assistantMessage });
  } catch (error: any) {
    console.error('Error in chat API:', error);
    
    // Provide helpful error messages
    if (error?.status === 401) {
      return NextResponse.json(
        { message: 'API authentication failed. Please check your OpenAI API key configuration.' },
        { status: 200 }
      );
    }
    
    return NextResponse.json(
      { message: 'I apologize, but I encountered an error processing your request. Please try again.' },
      { status: 200 }
    );
  }
}
