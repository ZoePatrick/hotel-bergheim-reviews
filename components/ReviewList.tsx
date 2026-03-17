'use client';

import { useState } from 'react';
import { Review } from '@/lib/mock-data';

interface ReviewListProps {
  reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  const [filter, setFilter] = useState<'all' | 'google' | 'booking' | 'unanswered'>('all');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positiv' | 'neutral' | 'negativ'>('all');

  const filteredReviews = reviews.filter(review => {
    if (filter === 'google') return review.platform === 'google';
    if (filter === 'booking') return review.platform === 'booking';
    if (filter === 'unanswered') return review.status === 'new';
    return true;
  }).filter(review => {
    if (sentimentFilter === 'all') return true;
    return review.sentiment_label === sentimentFilter;
  });

  return (
    <div>
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Plattform</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value as any)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="all">Alle Plattformen</option>
              <option value="google">Google</option>
              <option value="booking">Booking.com</option>
              <option value="unanswered">Unbeantwortet</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stimmung</label>
            <select 
              value={sentimentFilter} 
              onChange={(e) => setSentimentFilter(e.target.value as any)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="all">Alle Stimmungen</option>
              <option value="positiv">Positiv</option>
              <option value="neutral">Neutral</option>
              <option value="negativ">Negativ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">
        {filteredReviews.length} von {reviews.length} Bewertungen angezeigt
      </p>

      {/* Reviews */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    review.platform === 'google' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-indigo-100 text-indigo-800'
                  }`}
                  >
                    {review.platform === 'google' ? 'Google' : 'Booking.com'}
                  </span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    review.sentiment_label === 'positiv' ? 'bg-green-100 text-green-800' :
                    review.sentiment_label === 'neutral' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}
                  >
                    {review.sentiment_label === 'positiv' ? 'Positiv' :
                     review.sentiment_label === 'neutral' ? 'Neutral' : 'Negativ'}
                    {review.sentiment_score && ` (${review.sentiment_score}/10)`}
                  </span>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    review.status === 'answered' ? 'bg-green-100 text-green-800' :
                    review.status === 'new' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}
                  >
                    {review.status === 'answered' ? 'Beantwortet' :
                     review.status === 'new' ? 'Neu' : 'Archiviert'}
                  </span>
                </div>
                
                <p className="text-gray-800 mb-4">{review.text}</p>
                
                {review.themes && review.themes.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {review.themes.map(theme => (
                      <span key={theme} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {theme}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center text-sm text-gray-500">
                  <span className="font-medium">{review.author}</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(review.date).toLocaleDateString('de-DE', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
              </div>

              <div className="ml-4">
                <a 
                  href={`/reviews/${review.id}`}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  {review.status === 'new' ? 'Antworten' : 'Ansehen'}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
