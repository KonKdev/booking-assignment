

import React from 'react';
import type { Reservation } from '../types';
import { Card, Button, Row, Col } from 'react-bootstrap';

interface ReservationItemProps {
  reservation: Reservation;
  onDelete: (id: string) => void;
}

const ReservationItem: React.FC<ReservationItemProps> = ({ reservation, onDelete }) => {
  const { id, name, email, checkIn, checkOut, nights } = reservation;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('el-GR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
  };

  const handleDelete = () => {
    if (window.confirm(`Είστε σίγουροι ότι θέλετε να ακυρώσετε την κράτηση για τον/την ${name};`)) {
      onDelete(id);
    }
  };

  return (
    // Χρησιμοποιούμε Card για μια καθαρή, mobile-friendly κάρτα
    <Card className="mb-3 border-start border-5 border-primary">
      <Card.Body>
        <Row className="align-items-center">
          {/* Λεπτομέρειες Κράτησης (Col 1-9) */}
          <Col xs={12} md={9}>
            <Card.Title className="mb-1 text-primary">👤 {name}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">📧 {email}</Card.Subtitle>
            
            {/* Ημερομηνίες & Διανυκτερεύσεις */}
            <div className="d-flex flex-column flex-md-row gap-3 mt-3">
              <span>
                **Check In:** {formatDate(checkIn)}
              </span> 
              <span>
                **Check Out:** {formatDate(checkOut)}
              </span>
              <span className="text-success fw-bold">
                🌙 Διανυκτερεύσεις: {nights}
              </span>
            </div>
          </Col>

          {/* Κουμπί Διαγραφής (Col 10-12) */}
          <Col xs={12} md={3} className="mt-3 mt-md-0 d-grid">
            <Button 
              variant="danger" 
              onClick={handleDelete}
            >
              ❌ Ακύρωση
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default ReservationItem;