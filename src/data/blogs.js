// HOW TO ADD A NEW WEEKLY BLOG
// ─────────────────────────────────────────────────────────────────
// 1. Drop your PDF  →  cyscom/public/blogs/your-filename.pdf
// 2. Drop a cover   →  cyscom/public/blog-covers/your-cover.webp  (optional)
// 3. Add a new entry AT THE TOP of the array below (newest first).
//    Use the next id in sequence, set pdf to '/blogs/your-filename.pdf'.
// ─────────────────────────────────────────────────────────────────

export const blogs = [
  {
    id: 1,
    title: 'Threatflix 01',
    cover: '/blog-covers/threatflix-cover.webp',   // optional — leave '' for gradient placeholder
    date: '2027-10-27',                    // YYYY-MM-DD
    pdf:  '/blogs/threatflix-01.pdf',          // path inside /public
  },
  {
    id: 2,
    title: 'Threatflix 02',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-11-01',
    pdf:  '/blogs/threatflix-02.pdf',
  },
  {
    id: 3,
    title: 'Threatflix 03',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-11-07',
    pdf:  '/blogs/threatflix-03.pdf',
  },
  {
    id: 4,
    title: 'Threatflix 04',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-12-06',
    pdf:  '/blogs/threatflix-04.pdf',
  },
    {
    id: 5,
    title: 'Threatflix 05',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-12-11',
    pdf:  '/blogs/threatflix-05.pdf',
  },
  {
    id: 6,
    title: 'Threatflix 06',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-12-14',
    pdf:  '/blogs/threatflix-06.pdf',
  },
  {
    id: 7,
    title: 'Threatflix 07',
    cover: '/blog-covers/threatflix-cover.webp',
    date: '2026-12-27',
    pdf:  '/blogs/threatflix-07.pdf',
  },
]
