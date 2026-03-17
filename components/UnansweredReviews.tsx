'use client';

import { Review } from '@/lib/mock-data';

export default function UnansweredReviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Unbeantwortete Bewertungen</h2>
        <div className="text-center py-8 text-gray-500">
          <svg className="mx-auto h-12 w-12 text-green-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>Alle Bewertungen wurden beantwortet! 🎉</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Unbeantwortete Bewertungen</h2>
        <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          {reviews.length} offen
        </span>
      </div>

      <div className="space-y-4">
        {reviews.slice(0, 5).map((review) => (
          <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    review.platform === 'google' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {review.platform === 'google' ? 'Google' : 'Booking.com'}
                  </span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    review.sentiment_label === 'positiv' ? 'bg-green-100 text-green-800' :
                    review.sentiment_label === 'neutral' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {review.sentiment_label === 'positiv' ? 'Positiv' :
                     review.sentiment_label === 'neutral' ? 'Neutral' : 'Negativ'}
                  </span>
                </div>
                
                <p className="text-gray-700 text-sm mb-2 line-clamp-2">{review.text}</p>
                
                <div className="flex items-center text-xs text-gray-500">
                  <span>{review.author}</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(review.date).toLocaleDateString('de-DE')}</span>
                </div>
              </div>

              <a 
                href={`/reviews/${review.id}`}
                className="ml-4 inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Antworten
              </a>
            </div>
          </div>
        ))}
      </div>

      {reviews.length > 5 && (
        <div className="mt-4 text-center">
          <a href="/reviews" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Alle {reviews.length} unbeantworteten Bewertungen anzeigen →
          </a>
        </div>
      )}
    </div>
  );
}
