// Sample events, copied from Planning Center by hand for the preview.
// Later this list comes from a server function that reads the Planning Center
// API (the access token stays on the server) and filters by a kids category.

export const events = [
  {
    slug: 'family-ice-skating',
    title: 'Family Ministry Winter Ice Skating',
    month: 'DEC',
    day: '19',
    when: 'Saturday, December 19 · 5:30–7:30 PM',
    whenLines: ['Saturday, December 19', '5:30–7:30 PM'],
    place: 'Winter Lodge, Palo Alto',
    whereLines: ['Winter Lodge', '3009 Middlefield Rd', 'Palo Alto, CA 94306'],
    summary: 'Ice skating, fellowship and dinner for the whole family.',
    status: 'Free · Sign-up closes Dec 13, 9 PM',
    signUp: 'https://bereanmission.churchcenter.com/registrations/events/3930741',
    tile: 'disc-sun',
  },
  {
    slug: null,
    title: 'Berean Kids Christmas Performance',
    month: 'DEC',
    day: '6',
    when: '4 upcoming dates · next Sunday, December 6 · 1:00–2:30 PM',
    place: 'Berean Mission Church Office, Burlingame',
    summary: 'Our kids sing and perform to celebrate the birth of Christ.',
    status: 'Free · Sign-up open',
    signUp: 'https://bereanmission.churchcenter.com/registrations/events/3950105',
    tile: 'arch-tint',
  },
];
