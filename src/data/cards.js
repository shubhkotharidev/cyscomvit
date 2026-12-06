// href: where each card links. Change these to your real destinations.
// cls: the card's grid placement and height (Tailwind classes).
export const cards = [
  {
    title: 'Monthly Highlights',
    text: 'Because the cyber world never sleeps — and neither do we. From threats to trends, from skills to stories — your cyber journey grows with every scroll. Welcome to this month’s edition.',
    img: '/images/highlights.webp',
    href: '/blogs',
    cls: 'md:col-span-2 h-[26rem] md:h-[38rem]',
  },
  {
    title: 'CTFs and Events',
    text: 'Not just a challenge, it’s a journey. Every event helps you grow, hack smarter, and think deeper. And the next one? Already on the way...',
    video: '/videos/ctfs.webm',
    href: '#journey',
    cls: 'md:row-span-2 h-[28rem] md:h-auto',
  },
  {
    title: 'Projects',
    text: 'Every project is a step forward in skill, creativity, and cybersecurity. Built, tested, and refined by our chapter.',
    video: '/videos/projects.webm',
    href: 'https://github.com/cyscomvit',
    external: true,
    cls: 'h-[24rem] md:h-[30rem]',
  },
  {
    title: 'Leaderboard',
    text: 'Each event shapes the leaderboard. Will the next flag push you higher?',
    img: '/images/leaderboard.webp',
    href: 'https://opensrc.cyscomvit.com',
    cls: 'h-[22rem] md:h-[25rem]',
  },
  {
    title: 'More Coming Soon.',
    light: true,
    cls: 'h-[20rem] md:h-[32rem]',
  },
  {
    title: 'Team',
    img: '/images/slide-1.webp',
    href: '/team',
    bottom: true,
    cls: 'h-[22rem] md:h-[32rem]',
  },
]