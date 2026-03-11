export interface FoodItem {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export interface BusRoute {
  routeNo: string;
  destination: string;
  morningTime: string;
  eveningTime: string;
  stops: string[];
}

export interface PortalLink {
  name: string;
  url: string;
  description: string;
  icon: string;
}

export const WEEKLY_MENU: FoodItem[] = [
  { day: 'Monday', breakfast: 'Idly, Vada, Chutney', lunch: 'Rice, Dal, Veg Curry, Curd', snacks: 'Samosa, Tea', dinner: 'Rice, Sambar, Fry, Sweet' },
  { day: 'Tuesday', breakfast: 'Puri, Curry', lunch: 'Rice, Rasam, Paneer Curry, Curd', snacks: 'Biscuits, Coffee', dinner: 'Rice, Dal, Veg Fry' },
  { day: 'Wednesday', breakfast: 'Dosa, Ginger Chutney', lunch: 'Veg Biryani, Raitha', snacks: 'Mirchi Bajji, Tea', dinner: 'Rice, Sambar, Egg Curry' },
  { day: 'Thursday', breakfast: 'Upma, Chutney', lunch: 'Rice, Dal, Leafy Veg Curry, Curd', snacks: 'Onion Pakoda, Tea', dinner: 'Rice, Rasam, Veg Fry' },
  { day: 'Friday', breakfast: 'Pongal, Chutney', lunch: 'Rice, Dal, Potato Fry, Curd', snacks: 'Cake, Milk', dinner: 'Rice, Sambar, Veg Curry' },
  { day: 'Saturday', breakfast: 'Mysore Bajji', lunch: 'Rice, Rasam, Veg Curry, Curd', snacks: 'Fruit, Tea', dinner: 'Rice, Dal, Veg Fry' },
  { day: 'Sunday', breakfast: 'Special Dosa', lunch: 'Chicken Biryani / Veg Special', snacks: 'Special Snack', dinner: 'Rice, Sambar, Veg Fry' },
];

export const BUS_ROUTES: BusRoute[] = [
  { routeNo: '101', destination: 'Guntur Main', morningTime: '07:30 AM', eveningTime: '04:45 PM', stops: ['Lodge', 'Market', 'Station'] },
  { routeNo: '102', destination: 'Vijayawada', morningTime: '07:15 AM', eveningTime: '05:00 PM', stops: ['Benz Circle', 'PNBS', 'Gollapudi'] },
  { routeNo: '103', destination: 'Tenali', morningTime: '07:45 AM', eveningTime: '04:30 PM', stops: ['Market', 'Bus Stand'] },
  { routeNo: '104', destination: 'Narasaraopet', morningTime: '07:00 AM', eveningTime: '05:15 PM', stops: ['Clock Tower', 'Main Road'] },
];

export const PORTAL_LINKS: PortalLink[] = [
  { name: 'Student Portal', url: 'http://160.187.169.12/student/', description: 'Access your academic records and attendance.', icon: 'User' },
  { name: 'Exam Cell', url: 'https://vignan.ac.in/timetables.php', description: 'Check exam schedules and timetables.', icon: 'FileText' },
  { name: 'Student Result', url: 'https://www.vignan.ac.in/Academics/Assessments', description: 'View your semester and internal results.', icon: 'GraduationCap' },
  { name: 'VIMS Portal', url: 'https://vims.vignan.ac.in', description: 'Vignan Information Management System.', icon: 'Database' },
  { name: 'Google Gemini', url: 'https://gemini.google.com', description: 'Access AI assistance for your studies.', icon: 'Sparkles' },
];
