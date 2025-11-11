// src/app/nestedobject.module.ts
import { NgModule } from '@angular/core';

export const meeting = {
  title: 'Tech Strategy Discussion',
  schedule: {
    date: '2025-12-01',
    time: '4:30 PM',
    location: { city: 'Mumbai', room: 'Conference Hall A' }
  }
};

export const student = {
  name: 'Aisha Khan',
  grades: {
    subjects: [
      { name: 'Math', marks: 92 },
      { name: 'Science', marks: 88 }
    ],
    overall: 90
  }
};

export const employee = {
  id: 1024,
  info: {
    name: 'Rahul Sharma',
    position: 'Frontend Developer',
    department: { name: 'IT', floor: 3 }
  }
};

export const booking = {
  passenger: { name: 'Simran Kaur', age: 29 },
  trip: {
    from: 'Delhi',
    to: 'Paris',
    date: '2025-12-25',
    seat: { type: 'Business', number: '12B' }
  }
};

export const course = {
  title: 'Full Stack Web Development',
  duration: '6 months',
  instructor: {
    name: 'Vikram Patel',
    contact: { email: 'vikram@learnhub.com', phone: '9876543210' }
  }
};

export const order = {
  orderId: 'ORD-5487',
  customer: { name: 'Anjali Verma' },
  items: [
    { name: 'Laptop', price: 75000 },
    { name: 'Mouse', price: 1200 }
  ],
  total: 76200
};

export const playlist = {
  name: 'Chill Vibes',
  createdBy: 'Arnav',
  songs: [
    { title: 'Ocean Eyes', artist: 'Billie Eilish' },
    { title: 'Sunflower', artist: 'Post Malone' }
  ]
};

export const enrollment = {
  student: {
    id: 'ST-303',
    name: 'Divya Nair',
    year: 2,
    program: { name: 'B.Tech CSE', department: 'Computer Science' }
  },
  semester: 'Winter 2025',
  subjects: [
    { code: 'CS501', title: 'Data Structures', credits: 3 },
    { code: 'CS503', title: 'Operating Systems', credits: 4 }
  ],
  advisor: { name: 'Prof. Ajay Kumar', email: 'ajay@univ.edu' }
};

export const patientRecord = {
  patientId: 'PT-4523',
  name: 'Rajeev Mehta',
  age: 45,
  visit: {
    date: '2025-10-10',
    doctor: { name: 'Dr. Rakesh Sinha', department: 'Cardiology' },
    prescription: [
      { medicine: 'Aspirin', dosage: '75mg', frequency: 'Once Daily' },
      { medicine: 'Atorvastatin', dosage: '10mg', frequency: 'Night' }
    ]
  },
  insurance: { provider: 'MediCare', policyNo: 'MC-9988' }
};

export const transaction = {
  account: { holder: 'Farhan Ali', number: 'XXXX-7865' },
  details: {
    amount: 15000,
    type: 'Credit',
    date: '2025-11-09',
    branch: { name: 'Andheri', ifsc: 'SBIN0001234' }
  }
};

export const product = {
  name: 'Wireless Headphones',
  price: 4999,
  manufacturer: { brand: 'SoundMax', warranty: '1 year' },
  reviews: { rating: 4.5, total: 230 }
};

export const movie = {
  info: {
    title: 'Interstellar',
    director: { name: 'Christopher Nolan', country: 'UK' },
    release: { year: 2014, language: 'English' }
  }
};

export const shipment = {
  trackingId: 'TRK9845',
  destination: { city: 'Chennai', country: 'India' },
  status: { current: 'In Transit', lastUpdated: '2025-11-07' }
};

export const admission = {
  student: { name: 'Rohan Mehta', age: 19 },
  college: { name: 'IIT Bombay', course: 'B.Tech CSE' },
  session: { start: '2025-07-01', end: '2029-05-31' }
};

export const conference = {
  name: 'JSConf India',
  year: 2025,
  location: { city: 'Goa', venue: 'IT Convention Center' },
  speakers: [
    { name: 'Tanvi Singh', topic: 'Web Performance' },
    { name: 'Harish Nair', topic: 'Angular Best Practices' }
  ]
};

export const invoice = {
  invoiceNo: 'INV-2048',
  customer: { name: 'Pooja Desai', city: 'Ahmedabad' },
  billing: {
    items: [
      { name: 'Smartphone', price: 24000 },
      { name: 'Charger', price: 1500 }
    ],
    total: 25500
  },
  date: '2025-10-20'
};

export const orderNow = {
  orderId: 'ORD-7856',
  customer: { name: 'Ravi Kumar', location: 'Delhi' },
  items: [
    { name: 'Wireless Mouse', price: 899 },
    { name: 'Keyboard', price: 1299 }
  ],
  totalAmount: 2198,
  status: 'Delivered'
};

export const ticket = {
  passenger: { name: 'Neha Sharma', age: 29 },
  flight: {
    airline: 'Air India',
    number: 'AI-302',
    route: { from: 'Mumbai', to: 'Singapore' }
  },
  seat: '14B',
  date: '2025-12-04'
};

export const transactionBank = {
  txnId: 'TXN987654',
  sender: { name: 'Kiran Verma', account: 'SB-9820' },
  receiver: { name: 'Manoj Das', account: 'SB-7411' },
  amount: 5000,
  date: '2025-11-02'
};

export const productSell = {
  id: 'PRD-501',
  title: 'MacBook Air M3',
  specs: { processor: 'Apple M3', storage: '512GB SSD', color: 'Midnight' },
  price: 134999
};

export const guestBook = {
  bookingId: 'HTL-3342',
  guest: { name: 'Rekha Joshi', nights: 3 },
  hotel: { name: 'Blue Lagoon', city: 'Goa' },
  room: { type: 'Deluxe', number: 407 },
  checkIn: '2025-12-20'
};

export const cart = {
  user: { name: 'Simran Kaur' },
  items: [
    { name: 'T-shirt', quantity: 2, price: 799 },
    { name: 'Sneakers', quantity: 1, price: 2999 }
  ],
  total: 4597
};

export const restaurantOrder = {
  orderId: 'RES-9807',
  customer: { name: 'Pratik Deshmukh', table: 5 },
  items: [
    { name: 'Paneer Tikka', price: 320 },
    { name: 'Butter Naan', price: 60 }
  ],
  total: 380
};

export const classSchedule = {
  subject: 'Mathematics',
  teacher: { name: 'Mr. Rajesh', room: '201A' },
  time: { start: '10:00 AM', end: '11:00 AM' }
};

export const ecommerceOrder = {
  orderId: 'ORD-9999',
  customer: {
    name: 'Tanya Kapoor',
    contact: { email: 'tanya.kapoor@mail.com', phone: '9876543210' },
    address: { street: '45, Rosewood Apartments', city: 'Gurgaon', pin: 122002 }
  },
  items: [
    { name: 'iPhone 15', qty: 1, price: 79999 },
    { name: 'AirPods Pro', qty: 1, price: 24999 }
  ],
  payment: { mode: 'Credit Card', status: 'Paid' },
  delivery: { expected: '2025-11-12', status: 'Dispatched' }
};

@NgModule({})
export class NestedObjectModule {}
