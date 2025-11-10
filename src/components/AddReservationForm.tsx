import React, { useState } from 'react';
import type { Reservation } from '../types';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import DatePicker, { registerLocale } from 'react-datepicker';
// Η ΔΙΟΡΘΩΣΗ: Χρήση named import { el }
import { el } from 'date-fns/locale/el'; 

registerLocale('el', el);

interface AddReservationFormProps {
  onAdd: (reservation: Omit<Reservation, 'id'>) => void;
}

// Custom Input Component για συμβατότητα με Bootstrap
const CustomDatePickerInput = React.forwardRef(({ value, onClick, placeholder }: any, ref: any) => (
  <Form.Control
    type="text"
    onClick={onClick}
    value={value}
    ref={ref}
    readOnly 
    placeholder={placeholder}
  />
));
CustomDatePickerInput.displayName = 'CustomDatePickerInput';


const calculateNights = (checkIn: string, checkOut: string): number => {
  const dateIn = new Date(checkIn);
  const dateOut = new Date(checkOut);
  
  dateIn.setHours(0, 0, 0, 0);
  dateOut.setHours(0, 0, 0, 0);

  const diffTime = dateOut.getTime() - dateIn.getTime();
  
  if (diffTime <= 0) {
      return 0;
  }
  
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
};

const formatDateToString = (date: Date): string => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


const AddReservationForm: React.FC<AddReservationFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [checkInDate, setCheckInDate] = useState<Date | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Date | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    setError('');
    
    if (!name.trim()) {
      setError('Το Όνομα είναι υποχρεωτικό.');
      return false;
    }
    if (!checkInDate || !checkOutDate) {
      setError('Οι ημερομηνίες Check-in και Check-out είναι υποχρεωτικές.');
      return false;
    }
    
    const checkInStr = formatDateToString(checkInDate);
    const checkOutStr = formatDateToString(checkOutDate);

    const nights = calculateNights(checkInStr, checkOutStr);
    
    if (nights <= 0) {
      setError('Η ημερομηνία Check-out πρέπει να είναι μετά την Check-in.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !checkInDate || !checkOutDate) { 
      return;
    }

    setLoading(true);
    setError('');

    try {
      const checkInStr = formatDateToString(checkInDate);
      const checkOutStr = formatDateToString(checkOutDate);
      
      const response = await fetch('https://randomuser.me/api/?inc=email');
      const data = await response.json();
      const randomEmail = data.results[0].email;
      
      const nights = calculateNights(checkInStr, checkOutStr);

      const newReservation: Omit<Reservation, 'id'> = {
        name,
        email: randomEmail,
        checkIn: checkInStr,
        checkOut: checkOutStr,
        nights,
      };

      onAdd(newReservation);

      setName('');
      setCheckInDate(null);
      setCheckOutDate(null);

    } catch (err) {
      console.error('Σφάλμα κατά την λήψη email:', err);
      setError('Αποτυχία λήψης email. Δοκιμάστε ξανά.');
    } finally {
      setLoading(false);
    }
  };

  return ( 
    <Form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light">
      {error && <Alert variant="danger" className="text-center">{error}</Alert>}
      
      <Row className="mb-3">
        {/* Όνομα */}
        <Form.Group as={Col} controlId="formName" xs={12}>
          <Form.Label>Όνομα</Form.Label>
          <Form.Control 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="John Doe" 
            disabled={loading} 
            required
          />
        </Form.Group>
      </Row>

      <Row className="mb-3">
        {/* Check In DatePicker */}
        <Form.Group as={Col} controlId="formCheckIn" xs={12} md={6}>
          <Form.Label>Check In</Form.Label>
          <DatePicker 
            selected={checkInDate} 
            onChange={(date: Date | null) => setCheckInDate(date)} 
            dateFormat="dd/MM/yyyy" 
            placeholderText="Επιλέξτε ημερομηνία"
            minDate={new Date()} 
            disabled={loading}
            locale="el"
            customInput={<CustomDatePickerInput placeholder="Ημερομηνία Check-in"/>} 
            withPortal // <-- ΚΡΙΣΙΜΟ
          />
        </Form.Group>
        
        {/* Check Out DatePicker */}
        <Form.Group as={Col} controlId="formCheckOut" xs={12} md={6}>
          <Form.Label>Check Out</Form.Label>
          <DatePicker 
            selected={checkOutDate} 
            onChange={(date: Date | null) => setCheckOutDate(date)} 
            dateFormat="dd/MM/yyyy" 
            placeholderText="Επιλέξτε ημερομηνία"
            minDate={checkInDate || new Date()} 
            disabled={loading}
            locale="el"
            customInput={<CustomDatePickerInput placeholder="Ημερομηνία Check-out"/>}
            withPortal // <-- ΚΡΙΣΙΜΟ
          />
        </Form.Group>
      </Row>

      {/* Κουμπί Υποβολής */}
      <Button variant="success" type="submit" disabled={loading} className="w-100 mt-2">
        {loading ? 'Προσθήκη...' : '➕ Προσθήκη Κράτησης'}
      </Button>
    </Form>
  );
};

export default AddReservationForm;