// Facts shown on the site. Keep anything unconfirmed as a [BRACKET] placeholder.

export const links = {
  churchHome: 'https://www.bereanmission.com/',
  planVisit: 'https://www.bereanmission.com/in-person-service',
  familyRegistration: 'https://bereanmission.churchcenter.com/registrations/events/3183142',
  emailList: 'https://bereanmission.churchcenter.com/people/forms/1039707',
  worship: 'https://linktr.ee/berean.kids.worship',
  instagram: 'https://www.instagram.com/berean.kids/',
  email: 'mailto:info@bereanmission.com',
};

export const sunday = {
  time: 'Sundays, 10:00 AM',
  timeRange: 'Sundays, 10:00–11:30 AM',
  checkIn: 'Opens 9:50 AM, closes 10:20 AM',
  locationName: 'Mills High School',
  address: '400 Murchison Dr Millbrae, CA 94030',
  ages: 'Age 2 through 5th grade. Register once before your first Sunday.',
};

// Class names by level only (the number of classes changes each year).
// logo: a picture from classLogos.js (the life of Jesus, in order)
export const classes = [
  { name: 'Lower Pre-K', detail: 'Ages 2–4', logo: 'born' },
  { name: 'Upper Pre-K', detail: 'TK aged', logo: 'loaves' },
  { name: 'Kindergarten', detail: 'Kindergartners', logo: 'storm' },
  { name: 'Lower Elementary', detail: '1st–2nd grade', logo: 'cross' },
  { name: 'Upper Elementary', detail: '3rd–5th grade', logo: 'alive' },
];

export const openLinks = [
  { label: 'Song of the Month: I Believe', href: links.worship, shape: 'disc', tone: 'sun' },
  { label: 'Song Playlists and Music Videos', href: links.worship, shape: 'arch', tone: 'blue' },
  { label: 'Upcoming Events', href: '/events', shape: 'square', tone: 'navy' },
  { label: 'Serve in Sunday School', href: links.email, shape: 'disc', tone: 'sun' },
];

// Shown locked until parent sign-in exists.
export const parentOnly = [
  'Lessons: Lower Pre-K',
  'Lessons: Upper Pre-K & Kindergarten',
  'Lessons: Lower & Upper Elementary',
  "Message Your Child's Teacher",
  '[CLASS PHOTOS AND UPDATES]',
];
