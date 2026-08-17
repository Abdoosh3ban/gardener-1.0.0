import type { Activity, Appointment, Customer, Service, Stat } from '../types/common';

export const APP_NAME = 'Gardener';

export const publicNavItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Profile', href: '/profile' },
];

export const dashboardNavItems = [
  'Dashboard',
  'Customers',
  'Services',
  'Appointments',
  'Plants',
  'Reports',
  'Settings',
];

export const services: Service[] = [
  {
    id: 'landscaping',
    title: 'Landscape Design',
    description: 'Full garden planning, planting schedules, soil preparation, and outdoor layout design.',
    image: '/images/service-1.jpg',
    price: '$240',
    status: 'Active',
  },
  {
    id: 'pruning',
    title: 'Pruning and Care',
    description: 'Seasonal pruning, trimming, plant health reviews, and long-term growth management.',
    image: '/images/service-2.jpg',
    price: '$120',
    status: 'Active',
  },
  {
    id: 'irrigation',
    title: 'Irrigation Systems',
    description: 'Water-efficient irrigation installation, maintenance, and drainage optimization.',
    image: '/images/service-3.jpg',
    price: '$310',
    status: 'Seasonal',
  },
  {
    id: 'maintenance',
    title: 'Garden Maintenance',
    description: 'Recurring visits for mowing, cleaning, fertilizing, pest checks, and plant replacement.',
    image: '/images/service-4.jpg',
    price: '$180',
    status: 'Active',
  },
  {
    id: 'green-tech',
    title: 'Green Technology',
    description: 'Smart timers, moisture tracking, low-water planting, and sustainable garden upgrades.',
    image: '/images/service-5.jpg',
    price: '$390',
    status: 'Active',
  },
  {
    id: 'urban-gardens',
    title: 'Urban Gardens',
    description: 'Balcony, rooftop, and compact-space gardening for homes, offices, and hospitality venues.',
    image: '/images/service-6.jpg',
    price: '$150',
    status: 'Seasonal',
  },
];

export const stats: Stat[] = [
  { label: 'Active clients', value: '1,248', change: '+12.5%', tone: 'success' },
  { label: 'Bookings this week', value: '86', change: '+8.1%', tone: 'success' },
  { label: 'Open follow-ups', value: '19', change: '5 urgent', tone: 'warning' },
  { label: 'Monthly revenue', value: '$48.2k', change: '+15.4%', tone: 'success' },
];

export const appointments: Appointment[] = [
  {
    id: 'apt-1001',
    customer: 'Maya Green',
    service: 'Landscape Design',
    date: 'Aug 18',
    time: '09:30 AM',
    location: 'Maple Residence',
    status: 'Confirmed',
  },
  {
    id: 'apt-1002',
    customer: 'Oliver Stone',
    service: 'Irrigation Systems',
    date: 'Aug 18',
    time: '12:00 PM',
    location: 'Cedar Office Park',
    status: 'Pending',
  },
  {
    id: 'apt-1003',
    customer: 'Noah Brooks',
    service: 'Garden Maintenance',
    date: 'Aug 19',
    time: '03:15 PM',
    location: 'Northview Villa',
    status: 'Confirmed',
  },
];

export const customers: Customer[] = [
  {
    id: 'cus-01',
    name: 'Maya Green',
    property: 'Residential garden',
    plan: 'Premium monthly',
    lastVisit: 'Aug 12, 2026',
    balance: '$0',
    status: 'Active',
  },
  {
    id: 'cus-02',
    name: 'Cedar Office Park',
    property: 'Commercial landscape',
    plan: 'Enterprise care',
    lastVisit: 'Aug 10, 2026',
    balance: '$540',
    status: 'Follow up',
  },
  {
    id: 'cus-03',
    name: 'Noah Brooks',
    property: 'Rooftop garden',
    plan: 'Seasonal visits',
    lastVisit: 'Aug 4, 2026',
    balance: '$120',
    status: 'New',
  },
];

export const activities: Activity[] = [
  {
    id: 'act-01',
    title: 'New booking created',
    description: 'Maya Green booked Landscape Design for tomorrow morning.',
    time: '12 min ago',
  },
  {
    id: 'act-02',
    title: 'Service report uploaded',
    description: 'The Cedar Office Park irrigation report is ready for review.',
    time: '48 min ago',
  },
  {
    id: 'act-03',
    title: 'Customer note added',
    description: 'Northview Villa requested drought-tolerant plant recommendations.',
    time: '2 hrs ago',
  },
];
