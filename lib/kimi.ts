// Kimi K2.5 API Integration
// Diese Datei enthält die Integration für die Moonshot API (Kimi K2.5)

interface AnalysisResult {
  sentiment: 'positiv' | 'neutral' | 'negativ';
  score: number;
  themes: string[];
  reply_de: string;
  reply_en: string;
}

const KIMI_API_URL = 'https://api.moonshot.cn/v1/chat/completions';

export async function analyzeReview(text: string, apiKey: string): Promise<AnalysisResult> {
  const prompt = `Analysiere diese Hotel-Bewertung und gib das Ergebnis als JSON zurück:

Bewertung: "${text}"

Gib zurück:
{
  "sentiment": "positiv" | "neutral" | "negativ",
  "score": 1-10,
  "themes": ["Zimmer", "Frühstück", "Personal", "Sauberkeit", "Lage", "Preis", "Parkplatz", "Sonstiges"],
  "reply_de": "Höfliche Antwort auf Deutsch (max 3 Sätze), professionell, hoteltypisch",
  "reply_en": "Polite response in English (max 3 sentences), professional, hotel-style"
}

Wähle nur relevante Themen aus der Liste. Score 1-10 wobei 10 sehr positiv ist.`;

  try {
    const response = await fetch(KIMI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'kimi-k2.5',
        messages: [
          {
            role: 'system',
            content: 'Du bist ein hilfreicher Assistent für Hotel-Bewertungsanalyse. Antworte immer im geforderten JSON-Format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' }
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error('No content in response');
    }

    return JSON.parse(content);
  } catch (error) {
    console.error('Kimi API Error:', error);
    
    // Fallback für Demo-Zwecke
    return {
      sentiment: text.toLowerCase().includes('gut') || text.toLowerCase().includes('super') ? 'positiv' : 
                  text.toLowerCase().includes('schlecht') || text.toLowerCase().includes('enttäuscht') ? 'negativ' : 'neutral',
      score: text.toLowerCase().includes('gut') ? 8 : text.toLowerCase().includes('schlecht') ? 3 : 5,
      themes: ['Zimmer', 'Personal'],
      reply_de: 'Vielen Dank für Ihr Feedback. Wir nehmen Ihre Anmerkungen ernst und arbeiten kontinuierlich an Verbesserungen.',
      reply_en: 'Thank you for your feedback. We take your comments seriously and continuously work on improvements.'
    };
  }
}

// Mock-Funktion für Entwicklung ohne API-Key
export function analyzeReviewMock(text: string): AnalysisResult {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('wunderbar') || lowerText.includes('super') || lowerText.includes('tolle')) {
    return {
      sentiment: 'positiv',
      score: 9,
      themes: ['Personal', 'Zimmer', 'Frühstück'],
      reply_de: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr, dass Ihnen Ihr Aufenthalt gefallen hat und hoffen, Sie bald wieder bei uns begrüßen zu dürfen.',
      reply_en: 'Thank you so much for your wonderful review! We are delighted that you enjoyed your stay and hope to welcome you back soon.'
    };
  }
  
  if (lowerText.includes('schlecht') || lowerText.includes('enttäuscht') || lowerText.includes('nie wieder')) {
    return {
      sentiment: 'negativ',
      score: 2,
      themes: ['Zimmer', 'Sauberkeit', 'Personal'],
      reply_de: 'Es tut uns sehr leid zu hören, dass Ihr Aufenthalt nicht Ihren Erwartungen entsprach. Wir nehmen Ihre Kritik ernst und werden uns bemühen, uns zu verbessern.',
      reply_en: 'We are very sorry to hear that your stay did not meet your expectations. We take your criticism seriously and will strive to improve.'
    };
  }
  
  return {
    sentiment: 'neutral',
    score: 5,
    themes: ['Zimmer', 'Lage'],
    reply_de: 'Danke für Ihr Feedback. Wir nehmen Ihre Anmerkungen ernst und arbeiten kontinuierlich an Verbesserungen.',
    reply_en: 'Thank you for your feedback. We take your comments seriously and continuously work on improvements.'
  };
}
