import React, { useState, useCallback } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import AddReservationForm from './components/AddReservationForm';
import ReservationList from './components/ReservationList';
import type { Reservation } from './types';
import './App.css'; // Φορτώνουμε το Global CSS

// 1. Αρχικά Δεδομένα
// Τα δεδομένα κρατούνται in-memory, όπως ζητήθηκε
const initialBookings: Reservation[] = [
  { 
    id: '1', 
    name: 'John Doe', 
    email: 'john@abc.com', 
    checkIn: '2023-05-14', 
    checkOut: '2023-05-17', 
    nights: 3 
  },
  { 
    id: '2', 
    name: 'Adams Family', 
    email: 'adf@creepy.com', 
    checkIn: '2023-05-18', 
    checkOut: '2023-05-22', 
    nights: 4 
  },
  { 
    id: '3', 
    name: 'Darth Vader', 
    email: 'ceo@empire.org', 
    checkIn: '2023-06-01', 
    checkOut: '2023-06-05', 
    nights: 4 
  },
];

// 2. Η Κύρια Συνιστώσα (Component)
const App: React.FC = () => {
    const [bookings, setBookings] = useState<Reservation[]>(initialBookings);

    // 3. Λειτουργία Προσθήκης Κράτησης
    const handleAddReservation = useCallback((newReservation: Omit<Reservation, 'id'>) => {
        // Δημιουργία τυχαίου ID για in-memory χρήση
        const reservationWithId: Reservation = {
            ...newReservation,
            id: Date.now().toString(),
        };
        // Προσθήκη της νέας κράτησης στην αρχή της λίστας
        setBookings(prevBookings => [reservationWithId, ...prevBookings]);
    }, []);

    // 4. Λειτουργία Διαγραφής Κράτησης
    const handleDeleteReservation = useCallback((id: string) => {
        setBookings(prevBookings => prevBookings.filter(booking => booking.id !== id));
    }, []);

    return (
        // Χρησιμοποιούμε Container για να δώσουμε σταθερό κεντρικό πλάτος (fluid="md")
        <Container fluid="md"> 
            
            {/* Κεντρικός Τίτλος */}
            <h1 className="app-header text-center mt-4">
                Διαχείριση Κρατήσεων Διαμερίσματος
            </h1>
            
            <Row className="justify-content-center">
                <Col xs={12} md={8} lg={6}> 
                    {/* Φόρμα Προσθήκης */}
                    <div className="mb-4">
                        <h2 className="fs-5 text-success">➕ Προσθήκη Κράτησης</h2>
                        <AddReservationForm onAdd={handleAddReservation} />
                    </div>
                </Col>
            </Row>

            <Row className="justify-content-center mt-4">
                <Col xs={12} md={10} lg={8}>
                    {/* Λίστα Κρατήσεων */}
                    <h2 className="fs-5 text-primary">📋 Υπάρχουσες Κρατήσεις ({bookings.length})</h2>
                    
                    {bookings.length === 0 ? (
                        <Alert variant="info" className="text-center">
                            Δεν υπάρχουν καταχωρημένες κρατήσεις.
                        </Alert>
                    ) : (
                        <ReservationList bookings={bookings} onDelete={handleDeleteReservation} />
                    )}
                </Col>
            </Row>

        </Container>
    );
};

export default App;