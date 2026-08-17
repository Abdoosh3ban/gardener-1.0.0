export interface Stat {
  label: string;
  value: string;
  change: string;
  tone: 'success' | 'warning' | 'neutral';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  status: 'Active' | 'Seasonal' | 'Paused';
}

export interface Appointment {
  id: string;
  customer: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

export interface Customer {
  id: string;
  name: string;
  property: string;
  plan: string;
  lastVisit: string;
  balance: string;
  status: 'Active' | 'Follow up' | 'New';
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
