'use client';

import { useState } from 'react';
import { Review } from '@/lib/mock-data';

interface ReviewDetailProps {
  review: Review;
}

export default function ReviewDetail({ review }: ReviewDetailProps) {
  const [replyText, setReplyText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReply = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const generatedReply = review.sentiment_label === 'positiv' 
      ? `Vielen Dank für Ihre tolle Bewertung, ${review.author}! Wir freuen uns sehr, dass Ihnen Ihr Aufenthalt bei uns gefallen hat. Ihr Lob für ${review.themes?.join(', ')} motiviert uns weiterhin, unseren Gästen den bestmöglichen Service zu bieten. Wir würden uns freuen, Sie bald wieder bei uns begrüßen zu dürfen!`
      : review.sentiment_label === 'neutral'
      ? `Danke für Ihr Feedback, ${review.author}. Wir nehmen Ihre Anmerkungen zu ${review.themes?.join(', ')} ernst und arbeiten kontinuierlich an Verbesserungen. Bei Ihrem nächsten Besuch werden Sie die Fortschritte sicher bemerken.`
      : `Vielen Dank für Ihr ehrliches Feedback, ${review.author}. Es tut uns leid zu hören, dass Ihr Aufenthalt nicht Ihren Erwartungen entsprach. Wir nehmen Ihre Kritik zu ${review.themes?.join(', ')} sehr ernst und werden uns bemühen, diese Punkte zu verbessern. Wir hoffen, Sie geben uns eine Chance, uns bei einem zukünftigen Besuch zu rehabilitieren.`;
    
    setReplyText(generatedReply);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <a 
        href="/reviews" 
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Zurück zur Übersicht
      </a>

      {/* Review Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-2 mb-4">
          <span className={`text-sm font-medium px-3 py-1 rounded ${
            review.platform === 'google' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-indigo-100 text-indigo-800'
          }`}
          >
            {review.platform === 'google' ? 'Google' : 'Booking.com'}
          </span>
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-6 h-6 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-2">{review.author}</h2>
        <p className="text-gray-500 text-sm mb-4">
          {new Date(review.date).toLocaleDateString('de-DE', { 
            weekday: 'long',
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-gray-800 text-lg leading-relaxed">{review.text}</p>
        </div>

        {/* Analysis */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Stimmung</p>
            <div className="flex items-center">
              <span className={`text-lg font-semibold ${
                review.sentiment_label === 'positiv' ? 'text-green-600' :
                review.sentiment_label === 'neutral' ? 'text-yellow-600' :
                'text-red-600'
              }`}>
                {review.sentiment_label === 'positiv' ? 'Positiv' :
                 review.sentiment_label === 'neutral' ? 'Neutral' : 'Negativ'}
              </span>
              {review.sentiment_score && (
                <span className="ml-2 text-gray-500">({review.sentiment_score}/10)</span>
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Themen</p>
            <div className="flex flex-wrap gap-2">
              {review.themes?.map(theme => (
                <span key={theme} className="text-sm bg-white border border-gray-200 px-2 py-1 rounded">
                  {theme}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reply Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Antwort verfassen</h3>
        
        {!replyText && (
          <button
            onClick={generateReply}
            disabled={isGenerating}
            className="mb-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-700" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generiere Antwort...
              </>
            ) : (
              'KI-Antwort generieren'
            )}
          </button>
        )}

        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Hier können Sie Ihre Antwort verfassen..."
          rows={6}
          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
        />

        {replyText && (
          <div className="mt-4 flex space-x-3">
            <button
              onClick={() => {/* TODO: Publish reply */}}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
            >
              Antwort veröffentlichen
            </button>
            <button
              onClick={() => setReplyText('')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Verwerfen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
