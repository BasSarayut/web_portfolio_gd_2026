/* ==========================================================
   PROJECT DATA
   Easily editable array of portfolio projects.
   Replace images/descriptions with real content later.
   ========================================================== */

const projects = [
  {
    id: 'aurora-branding',
    title: 'Aurora Branding',
    category: 'Branding',
    description: 'Complete brand identity system for a wellness startup, including logo design, color palette, typography, and brand guidelines.',
    brief: 'Aurora needed a fresh, calming identity that communicates trust and wellness to their target audience of health-conscious millennials.',
    tools: ['Adobe Illustrator', 'Figma', 'Photoshop'],
    year: '2025',
    client: 'Aurora Wellness Co.',
    color: '#3AB7BF',
    images: [
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80',
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80',
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&q=80',
  },
  {
    id: 'neon-nights-poster',
    title: 'Neon Nights Poster',
    category: 'Print',
    description: 'A series of vibrant, neon-inspired event posters designed for a music festival, featuring striking typography and electric color combinations.',
    brief: 'Create a set of eye-catching posters that capture the energy and excitement of a three-day electronic music festival.',
    tools: ['Photoshop', 'Illustrator'],
    year: '2025',
    client: 'Neon Nights Festival',
    color: '#F2B8B5',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
      'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
  },
  {
    id: 'minimal-ui-kit',
    title: 'Minimal UI Kit',
    category: 'Digital',
    description: 'A comprehensive UI component library with over 200 elements designed for modern SaaS applications, following atomic design principles.',
    brief: 'Design a scalable, accessible UI kit that development teams can easily adopt for rapid product development.',
    tools: ['Figma', 'Sketch'],
    year: '2024',
    client: 'DesignLab Studio',
    color: '#223a5e',
    images: [
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&q=80',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=600&q=80',
  },
  {
    id: 'botanical-packaging',
    title: 'Botanical Packaging',
    category: 'Packaging',
    description: 'Elegant packaging design for a premium organic skincare line, featuring hand-drawn botanical illustrations and a refined color palette.',
    brief: 'Create luxurious yet eco-conscious packaging for an organic skincare brand targeting premium retail environments.',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    year: '2024',
    client: 'Verdant Botanics',
    color: '#3AB7BF',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80',
  },
  {
    id: 'flux-magazine',
    title: 'Flux Magazine',
    category: 'Print',
    description: 'Editorial design for a contemporary art and culture magazine, featuring bold layouts, experimental typography, and vivid photography.',
    brief: 'Redesign a quarterly art magazine to appeal to younger audiences while maintaining editorial credibility.',
    tools: ['InDesign', 'Photoshop', 'Lightroom'],
    year: '2024',
    client: 'Flux Media',
    color: '#F2B8B5',
    images: [
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
      'https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80',
  },
  {
    id: 'wave-app-design',
    title: 'Wave App Design',
    category: 'Digital',
    description: 'Mobile app interface design for a meditation and mindfulness application, with fluid animations and a calming visual language.',
    brief: 'Design an immersive mobile experience that helps users build daily meditation habits through beautiful, distraction-free interfaces.',
    tools: ['Figma', 'After Effects', 'Principle'],
    year: '2025',
    client: 'Wave Mindfulness',
    color: '#223a5e',
    images: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=800&q=80',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
  },
];

/* All unique categories for filter UI */
export const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default projects;
