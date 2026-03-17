'use client';

interface Alert {
  theme: string;
  count: number;
}

const themeLabels: Record<string, string> = {
  'Zimmer': 'Zimmer',
  'Frühstück': 'Frühstück',
  'Personal': 'Personal',
  'Sauberkeit': 'Sauberkeit',
  'Lage': 'Lage',
  'Preis': 'Preis-Leistung',
  'Parkplatz': 'Parkplatz',
  'Sonstiges': 'Sonstiges'
};

export default function AlertCards({ alerts }: { alerts: Alert[] }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-red-800">Aufmerksamkeit erforderlich</h3>
          <div className="mt-2 text-sm text-red-700">
            <p>Folgende Themen wurden in den letzten 14 Tagen wiederholt negativ erwähnt:</p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              {alerts.map((alert) => (
                <li key={alert.theme}>
                  <strong>{themeLabels[alert.theme] || alert.theme}</strong>: {alert.count}x negativ
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
