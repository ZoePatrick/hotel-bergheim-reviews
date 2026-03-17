export interface Review {
  id: string;
  platform: 'google' | 'booking';
  rating: number;
  text: string;
  author: string;
  date: string;
  sentiment_score?: number;
  sentiment_label?: 'positiv' | 'neutral' | 'negativ';
  themes?: string[];
  status: 'new' | 'answered' | 'archived';
}

export const mockReviews: Review[] = [
  // Google Reviews
  {
    id: '1',
    platform: 'google',
    rating: 5,
    text: 'Wunderbares Hotel! Das Personal war extrem freundlich und hilfsbereit. Das Zimmer war sauber und modern eingerichtet. Das Frühstück war reichhaltig und lecker. Wir kommen definitiv wieder!',
    author: 'Maria Schmidt',
    date: '2026-03-10T10:00:00Z',
    sentiment_score: 9,
    sentiment_label: 'positiv',
    themes: ['Personal', 'Zimmer', 'Sauberkeit', 'Frühstück'],
    status: 'answered'
  },
  {
    id: '2',
    platform: 'google',
    rating: 3,
    text: 'Das Zimmer war okay, aber etwas klein. Die Lage ist gut, direkt am Stadtrand. Der Parkplatz war allerdings immer voll. Für Geschäftsreisende okay.',
    author: 'Thomas Weber',
    date: '2026-03-08T14:30:00Z',
    sentiment_score: 5,
    sentiment_label: 'neutral',
    themes: ['Zimmer', 'Lage', 'Parkplatz'],
    status: 'new'
  },
  {
    id: '3',
    platform: 'google',
    rating: 2,
    text: 'Enttäuschend. Das Frühstück war kalt und das Personal am Empfang unfreundlich. Das Zimmer roch nach Rauch obwohl Nichtraucher gebucht war. Für den Preis hätte ich mehr erwartet.',
    author: 'Sabine Müller',
    date: '2026-03-05T09:15:00Z',
    sentiment_score: 3,
    sentiment_label: 'negativ',
    themes: ['Frühstück', 'Personal', 'Zimmer', 'Preis'],
    status: 'new'
  },
  {
    id: '4',
    platform: 'google',
    rating: 4,
    text: 'Sehr gutes Businesshotel. Saubere Zimmer, gutes WLAN und zentrale Lage. Das Frühstück könnte etwas abwechslungsreicher sein, aber insgesamt empfehlenswert.',
    author: 'Michael Bauer',
    date: '2026-03-03T16:45:00Z',
    sentiment_score: 7,
    sentiment_label: 'positiv',
    themes: ['Zimmer', 'Frühstück', 'Lage'],
    status: 'answered'
  },
  {
    id: '5',
    platform: 'google',
    rating: 1,
    text: 'Schreckliche Erfahrung! Das Zimmer war dreckig, die Klimaanlage laut und das Personal hat sich nicht um Beschwerden gekümmert. Nie wieder!',
    author: 'Klaus Fischer',
    date: '2026-03-01T11:20:00Z',
    sentiment_score: 2,
    sentiment_label: 'negativ',
    themes: ['Zimmer', 'Sauberkeit', 'Personal'],
    status: 'new'
  },
  // Booking.com Reviews
  {
    id: '6',
    platform: 'booking',
    rating: 5,
    text: 'Excellent stay! The staff went above and beyond to make us comfortable. Room was spotless and the bed very comfortable. Great value for money.',
    author: 'John Smith',
    date: '2026-03-12T08:00:00Z',
    sentiment_score: 10,
    sentiment_label: 'positiv',
    themes: ['Personal', 'Zimmer', 'Sauberkeit', 'Preis'],
    status: 'answered'
  },
  {
    id: '7',
    platform: 'booking',
    rating: 4,
    text: 'Good hotel for business travelers. Clean rooms, fast WiFi and good location near the highway. Breakfast was decent but nothing special.',
    author: 'Sarah Johnson',
    date: '2026-03-09T19:30:00Z',
    sentiment_score: 7,
    sentiment_label: 'positiv',
    themes: ['Zimmer', 'Frühstück', 'Lage'],
    status: 'new'
  },
  {
    id: '8',
    platform: 'booking',
    rating: 2,
    text: 'Disappointing experience. The room was not clean when we arrived, hair in the bathroom. Staff was apologetic but the issue should not happen in the first place.',
    author: 'Emma Davis',
    date: '2026-03-06T13:00:00Z',
    sentiment_score: 3,
    sentiment_label: 'negativ',
    themes: ['Zimmer', 'Sauberkeit', 'Personal'],
    status: 'new'
  },
  {
    id: '9',
    platform: 'booking',
    rating: 3,
    text: 'Average hotel. Nothing special but nothing terrible either. The location is convenient for business trips. Parking situation could be better.',
    author: 'Robert Wilson',
    date: '2026-03-04T10:45:00Z',
    sentiment_score: 5,
    sentiment_label: 'neutral',
    themes: ['Lage', 'Parkplatz'],
    status: 'new'
  },
  {
    id: '10',
    platform: 'booking',
    rating: 5,
    text: 'Perfect for our business trip! Friendly staff, comfortable rooms and excellent breakfast. Will definitely book again when in the area.',
    author: 'Lisa Anderson',
    date: '2026-03-02T15:20:00Z',
    sentiment_score: 9,
    sentiment_label: 'positiv',
    themes: ['Personal', 'Zimmer', 'Frühstück'],
    status: 'answered'
  }
];

export const getSentimentStats = (reviews: Review[]) => {
  const total = reviews.length;
  const positive = reviews.filter(r => r.sentiment_label === 'positiv').length;
  const neutral = reviews.filter(r => r.sentiment_label === 'neutral').length;
  const negative = reviews.filter(r => r.sentiment_label === 'negativ').length;
  
  return {
    total,
    positive,
    neutral,
    negative,
    positivePercent: total > 0 ? Math.round((positive / total) * 100) : 0,
    neutralPercent: total > 0 ? Math.round((neutral / total) * 100) : 0,
    negativePercent: total > 0 ? Math.round((negative / total) * 100) : 0,
  };
};

export const getThemeStats = (reviews: Review[]) => {
  const themeCounts: Record<string, { count: number; avgRating: number }> = {};
  
  reviews.forEach(review => {
    review.themes?.forEach(theme => {
      if (!themeCounts[theme]) {
        themeCounts[theme] = { count: 0, avgRating: 0 };
      }
      themeCounts[theme].count++;
      themeCounts[theme].avgRating += review.rating;
    });
  });
  
  return Object.entries(themeCounts)
    .map(([theme, data]) => ({
      theme,
      count: data.count,
      avgRating: Math.round((data.avgRating / data.count) * 10) / 10
    }))
    .sort((a, b) => b.count - a.count);
};

export const getUnansweredReviews = (reviews: Review[]) => {
  return reviews.filter(r => r.status === 'new').sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

export const getAlerts = (reviews: Review[]) => {
  const last14Days = reviews.filter(r => {
    const reviewDate = new Date(r.date);
    const daysAgo = (Date.now() - reviewDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo <= 14 && r.sentiment_label === 'negativ';
  });
  
  const themeCounts: Record<string, number> = {};
  last14Days.forEach(review => {
    review.themes?.forEach(theme => {
      themeCounts[theme] = (themeCounts[theme] || 0) + 1;
    });
  });
  
  return Object.entries(themeCounts)
    .filter(([_, count]) => count >= 2)
    .map(([theme, count]) => ({ theme, count }));
};
