// src/components/ReservationList.tsx

import React from 'react';
import ReservationItem from './ReservationItem';
import type { Reservation } from '../types'; 

// 1. ΟΡΙΣΜΟΣ ΤΩΝ PROPS (ΤΟ ΚΡΙΣΙΜΟ INTERFACE)
interface ReservationListProps {
  // Η ιδιότητα bookings περιμένει έναν πίνακα Reservation
  bookings: Reservation[];
  // Η ιδιότητα onDelete περιμένει μια συνάρτηση που δέχεται string
  onDelete: (id: string) => void;
}

// 2. ΕΦΑΡΜΟΓΗ ΤΩΝ PROPS ΣΤΟ COMPONENT
// Χρησιμοποιούμε το interface ReservationListProps ως generic type στο React.FC
const ReservationList: React.FC<ReservationListProps> = ({ bookings, onDelete }) => {
  return (
    <div className="reservation-list">
      {bookings.map(reservation => (
        <ReservationItem 
          key={reservation.id} 
          reservation={reservation} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default ReservationList;