// Replace each entry with real names, roles, and photo paths.
// `photo` can be a path inside /public (e.g. '/team/alice.webp') or a full URL.
// Leave `photo` as null / empty string to show the initial-based fallback avatar.

export const board = [
  {
    id: 1,
    name: 'Nihara',
    role: 'President',
    photo: '/team/nihara.webp',
  },
  {
    id: 2,
    name: 'Krish',
    role: 'Vice President',
    photo: '/team/krish.webp',
  },
  {
    id: 3,
    name: 'Chitwan',
    role: 'Secretary',
    photo: '/team/chitwan.webp',
  },
]

export const cabinet = [
  {
    dept: 'EOC',
    members: [
      { id: 15, name: 'Shruthi', role: 'EOC', photo: '/team/shruthi.webp' },
      { id: 16, name: 'Advika', role: 'EOC', photo: '/team/advika.webp' },
      { id: 17, name: 'Gargi', role: 'EOC', photo: '/team/gargi.webp' },
    ],
  },
  {
    dept: 'Tech',
    members: [
      { id: 6, name: 'Dibyadipan', role: 'Tech Lead', photo: '/team/dibya.webp' },
      { id: 7, name: 'Guhan', role: 'Tech Lead', photo: '/team/guhan.webp' },
    ],
  },
  {
    dept: 'Web Dev',
    members: [
      { id: 4, name: 'Shubh', role: 'Web Dev Lead', photo: '/team/shubh.webp' },
      { id: 5, name: 'Anayy', role: 'Web Dev Lead', photo: '/team/anay.webp' },
    ],
  },
  {
    dept: 'Design',
    members: [
      { id: 8,  name: 'Navya', role: 'Design Lead', photo: '/team/navya.webp' },
      { id: 9,  name: 'Saksham', role: 'Design Lead', photo: '/team/saksham.webp' },
    ],
  },
  {
    dept: 'Social Media',
    members: [
      { id: 10, name: 'Yukti', role: 'Social Media Lead', photo: '/team/yukti.webp' },
      { id: 11, name: 'Yuvashree', role: 'Social Media Lead', photo: '' },
    ],
  },
  {
    dept: 'Management',
    members: [
      { id: 12, name: 'Joeliyn', role: 'Management Lead', photo: '/team/joeliyn.webp' },
      { id: 13, name: 'Deepakshi', role: 'Management Lead', photo: '' },
      { id: 14, name: 'Suraj', role: 'Management Lead', photo: '' },
    ],
  },
]
