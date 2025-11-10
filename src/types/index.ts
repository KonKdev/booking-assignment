
export interface Reservation { 
  id: string; 
  name: string; 
  email: string; 
  checkIn: string; 
  checkOut: string; 
  nights: number; 
}

// Ελέγξτε αν έχετε γράψει 'export default interface Reservation'
// Αν ναι, αλλάξτε το σε απλό 'export interface Reservation'