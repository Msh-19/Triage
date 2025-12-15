import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType, Schema } from '@google/generative-ai';
import { z } from 'zod';

// Schema for input validation
const TriageRequestSchema = z.object({
  productName: z.string().optional(),
  channel: z.string().optional(),
  message: z.string()
    .min(10, "Message must be at least 10 characters long")
    .refine((msg) => msg.trim().split(/\s+/).length >= 3, {
      message: "Message must contain at least 3 words to be meaningful",
    }),
});

// Schema for Gemini output validation (Zod)
const TriageResponseSchema = z.object({
  urgency: z.enum(['low', 'medium', 'high', 'critical']),
  category: z.enum(['billing', 'bug', 'account', 'feature_request', 'general']),
  sentiment: z.enum(['positive', 'neutral', 'negative']),
  suggested_response: z.string(),
  internal_notes: z.string(),
});

// JSON Schema for Gemini SDK (exact structure matching Zod)
const geminiSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    urgency: {
      type: SchemaType.STRING,
      format: 'enum',
      enum: ['low', 'medium', 'high', 'critical']
    },
    category: {
      type: SchemaType.STRING,
      format: 'enum',
      enum: ['billing', 'bug', 'account', 'feature_request', 'general']
    },
    sentiment: {
      type: SchemaType.STRING,
      format: 'enum',
      enum: ['positive', 'neutral', 'negative']
    },
    suggested_response: { type: SchemaType.STRING },
    internal_notes: { type: SchemaType.STRING },
  },
  required: ['urgency', 'category', 'sentiment', 'suggested_response', 'internal_notes'],
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // 1. Validate Input
    const parseResult = TriageRequestSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const { message, productName, channel } = parseResult.data;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error('GEMINI_API_KEY is not set');
      return NextResponse.json(
        { error: 'Server misconfiguration' },
        { status: 500 }
      );
    }

    // 2. Setup Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    // Using specific version variant to ensure availability
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: geminiSchema,
        temperature: 0.2,
      },
    });

    // 3. Construct Prompt
    const prompt = `
      You are an expert customer support triage AI.
      Analyze the following customer message and provide a structured JSON response.

      Context:
      - Product: ${productName || 'N/A'}
      - Channel: ${channel || 'N/A'}

      Customer Message:
      "${message}"

      Requirements:
      - Urgency: Assess how critical this is (low/medium/high/critical).
      - Category: Classify into billing, bug, account, feature_request, or general.
      - Sentiment: Detect emotional tone (positive/neutral/negative).
      - Suggested Response: Write a professional, empathetic reply. Keep it ready to send.
      - Internal Notes: Brief advice for the support agent on next steps or what to check.

      Output MUST be strict JSON matching the schema.
    `;

    // 4. Call Gemini
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    if (!text) {
        throw new Error('Empty response from Gemini');
    }

    // 5. Validate Output (Double Check)
    let jsonResponse;
    try {
        jsonResponse = JSON.parse(text);
    } catch (e) {
        console.error('JSON parse error from Gemini:', text);
        return NextResponse.json({ error: 'AI produced invalid format' }, { status: 502 });
    }

    const outputValidation = TriageResponseSchema.safeParse(jsonResponse);
    if (!outputValidation.success) {
      console.error('Schema validation failed:', outputValidation.error);
      return NextResponse.json({ error: 'AI response schema mismatch' }, { status: 502 });
    }

    return NextResponse.json(outputValidation.data);

  } catch (error: any) {
    console.error('Triage API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
