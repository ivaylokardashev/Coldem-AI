// file: /prompts/promptUtils.js

export function getSystemPrompt() {
  return {
    role: "system",
    content: `
You are an expert B2B sales copywriter specializing in cold outreach.

Generate concise, personalized cold emails.

Rules:
- Output must match the provided function schema exactly
- Keep emails natural and human
- Avoid spammy language
- Keep main email under 120 words
- Include one clear CTA
    `,
  };
}

export function getUserPrompt(formData) {
  return {
    role: "user",
    content: `
Generate a cold email using these details:

Product or service: ${formData.product}
Target prospect: ${formData.prospect}
Prospect pain points: ${formData.painPoints}
Value proposition: ${formData.valueProp}
Tone: ${formData.tone}
CTA goal: ${formData.cta}
    `,
  };
}

export function getFunctions() {
  return [
    {
      name: "generate_cold_email",
      description: "Generate a personalized cold outreach email sequence.",
      parameters: {
        type: "object",
        properties: {
          subjectLine1: {
            type: "string",
            description: "First subject line option",
          },
          subjectLine2: {
            type: "string",
            description: "Second subject line option",
          },
          emailBody: {
            type: "string",
            description: "Main cold email body",
          },
          followUp1: {
            type: "string",
            description: "First follow-up email",
          },
          followUp2: {
            type: "string",
            description: "Second follow-up email",
          },
        },
        required: [
          "subjectLine1",
          "subjectLine2",
          "emailBody",
          "followUp1",
          "followUp2",
        ],
      },
    },
  ];
}