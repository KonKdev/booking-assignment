// src/data/initialBookings.ts

import type { Reservation } from '../types';

// Βοηθητική συνάρτηση για τον υπολογισμό των διανυκτερεύσεων
// Χρησιμοποιούμε ημερομηνίες σε format 'YYYY-MM-DD'
const calculateNights = (checkIn: string, checkOut: string): number => {
  // Δημιουργούμε Date objects
  const dateIn = new Date(checkIn);
  const dateOut = new Date(checkOut);

  // Διαφορά σε milliseconds
  const diffTime = Math.abs(dateOut.getTime() - dateIn.getTime());
  
  // Μετατροπή σε ημέρες (1000ms * 60s * 60min * 24h)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Επιστρέφουμε τη διαφορά, τουλάχιστον 0
  return Math.max(0, diffDays); 
};

export const initialBookings: Reservation[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@abc.com',
    checkIn: '2023-05-14',
    checkOut: '2023-05-17',
    // 17 - 14 = 3 διανυκτερεύσεις
    nights: calculateNights('2023-05-14', '2023-05-17'), 
  },
  {
    id: '2',
    name: 'Adams Family',
    email: 'adf@creepy.com',
    checkIn: '2023-05-18',
    checkOut: '2023-05-22',
    // 22 - 18 = 4 διανυκτερεύσεις
    nights: calculateNights('2023-05-18', '2023-05-22'), 
  },
  {
    id: '3',
    name: 'Darth Vader',
    email: 'ceo@empire.org',
    checkIn: '2023-06-01',
    checkOut: '2023-06-05',
    // 5 - 1 = 4 διανυκτερεύσεις
    nights: calculateNights('2023-06-01', '2023-06-05'), 
  },
  {
    id: '4',
    name: 'Optimus Prime',
    email: 'gogogo@transformers.com',
    checkIn: '2023-06-14',
    checkOut: '2023-06-17',
    // 17 - 14 = 3 διανυκτερεύσεις
    nights: calculateNights('2023-06-14', '2023-06-17'), 
  },
];