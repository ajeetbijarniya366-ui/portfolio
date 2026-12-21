/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Empty strings = link/text abhi add nahi kiya gaya.
 * Jab aap links denge, bas yahan fill kar do — poori site automatically update ho jayegi.
 * Kabhi bhi kisi ko chala kar fake link mat dikhana; yahan khali rehne par
 * button "Soon" disabled state me dikhta hai (broken links nahi).
 */

export const profile = {
  name: 'Ajeet Bijarniya',
  initials: 'AJ',
  role: 'Full Stack Web Developer',
  location: 'Jaipur, India',
  intro:
    'I design and build fast, beautiful and reliable web products — from polished frontends to complete full stack applications.',
  // Email/Resume/social links: niche apni actual values daal dein.
  photoUrl: '', // optional: public/ me photo rakhein, e.g. '/ajeet.jpg'
  email: 'ajeetbijarniya366@gmail.com',
  resumeUrl: '', // e.g. '/Ajeet-Bijarniya-Resume.pdf' (file ko public/ me rakhein)
  contactEndpoint: '', // optional: apna form API endpoint (e.g. https://.../api/contact)
  socials: {
    github: 'https://github.com/ajeetbijarniya366-ui',
    linkedin: '',
    whatsapp: '',
    twitter: '',
    instagram: '',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const skills = [
  { name: 'HTML5', category: 'Markup', icon: 'code', level: 'Expert' },
  { name: 'CSS3', category: 'Styling', icon: 'palette', level: 'Expert' },
  { name: 'JavaScript', category: 'Language', icon: 'braces', level: 'Advanced' },
  { name: 'React.js', category: 'Frontend', icon: 'atom', level: 'Advanced' },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'wind', level: 'Advanced' },
  { name: 'Node.js', category: 'Backend', icon: 'server', level: 'Proficient' },
  { name: 'Express.js', category: 'Backend', icon: 'zap', level: 'Proficient' },
  { name: 'MongoDB', category: 'Database', icon: 'database', level: 'Proficient' },
  { name: 'Git & GitHub', category: 'Tooling', icon: 'git', level: 'Advanced' },
  { name: 'REST APIs', category: 'Integration', icon: 'plug', level: 'Advanced' },
]

/**
 * Projects — Cineverse aur Bynora pehle (client + recruiter friendly order).
 * demo / github khali hain: buttons "Soon" dikhenge, fake links nahi.
 */
export const projects = [
  {
    id: 'cineverse',
    title: 'Cineverse',
    tagline: 'Premium Movie Streaming Platform',
    description:
      'A cinematic streaming experience with rich movie discovery, sleek browsing and a dark, immersive interface built for modern audiences.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    mockup: 'cineverse',
    image: '/images/cineverse.png',
    accent: '#B6FF5C',
    demo: 'https://cineverse-ashen-three.vercel.app',
    github: '',
    featured: true,
  },
  {
    id: 'bynora',
    title: 'Bynora',
    tagline: 'Digital Solutions & Website Development Agency',
    description:
      'The digital home of a creative agency — crafted to turn ideas into powerful digital experiences with a bold, contemporary visual language.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    mockup: 'bynora',
    accent: '#C4FF8A',
    demo: 'https://bynora5.netlify.app/?utm_source=.com',
    github: '',
    featured: true,
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Website',
    tagline: 'Full-Stack Online Shopping Platform',
    description:
      'A complete shopping platform with product browsing, cart flow, orders and a clean responsive storefront experience.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    mockup: 'ecommerce',
    accent: '#8EE6FF',
    demo: '',
    github: '',
  },
  {
    id: 'attendance',
    title: 'Employee Attendance Management System',
    tagline: 'Modern Workforce Dashboard',
    description:
      'A structured dashboard for managing attendance records, teams and reports with clear data views and an efficient workflow.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    mockup: 'dashboard',
    accent: '#FFC98E',
    demo: '',
    github: '',
  },
  {
    id: 'luxe-stitch',
    title: 'Luxe Stitch Studio',
    tagline: 'Ladies Tailoring & Designer Wear',
    description:
      'An elegant boutique website for a ladies tailoring studio — refined typography, warm tones and a graceful showcase of designer wear.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    mockup: 'boutique',
    accent: '#F0C7D8',
    demo: '',
    github: '',
  },
  {
    id: 'crm',
    title: 'CRM System',
    tagline: 'Customer Relationship Management',
    description:
      'A clean, responsive CRM to manage customers, track interactions and organize daily workflows in one place.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    mockup: 'dashboard',
    accent: '#8EE6FF',
    demo: 'https://crm-system2.netlify.app/',
    github: '',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    tagline: 'Classic Game, Modern Interface',
    description:
      'An interactive turn-based Tic Tac Toe game with a crisp interface and restart option.',
    tech: ['React', 'JavaScript', 'CSS'],
    mockup: 'game',
    image: '/images/tic-tac-toe.png',
    accent: '#B6FF5C',
    demo: 'https://tac123.netlify.app/',
    github: '',
  },
  {
    id: 'weather',
    title: 'Weather App',
    tagline: 'Live Weather at a Glance',
    description:
      'A simple, responsive weather application that makes checking conditions quick and effortless.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    mockup: 'dashboard',
    image: '/images/weather.png',
    accent: '#8EE6FF',
    demo: 'https://weather-henna-one-24.vercel.app/',
    github: 'https://github.com/ajeetbijarniya366-ui/weather',
  },
  {
    id: 'cabs',
    title: 'Cabs Tour & Booking',
    tagline: 'Travel Booking Platform',
    description:
      'A travel-focused booking experience for planning trips and reserving cabs with an easy flow.',
    tech: ['React', 'JavaScript', 'CSS'],
    mockup: 'travel',
    accent: '#FFC98E',
    demo: 'https://cabs-tour-booking.vercel.app/',
    github: '',
  },
]

export const services = [
  {
    title: 'Website Development',
    description: 'End-to-end websites that look exceptional and perform flawlessly on every device.',
    icon: 'globe',
  },
  {
    title: 'Frontend Development',
    description: 'Pixel-accurate, interactive interfaces built with modern React and animation libraries.',
    icon: 'layout',
  },
  {
    title: 'Full Stack Development',
    description: 'Complete products — frontend, backend, databases and APIs working together seamlessly.',
    icon: 'layers',
  },
  {
    title: 'E-Commerce Development',
    description: 'Storefronts designed to convert, with smooth catalogue, cart and checkout experiences.',
    icon: 'bag',
  },
  {
    title: 'Responsive Web Design',
    description: 'Adaptive layouts that feel native on mobile, tablet and large desktop screens.',
    icon: 'mobile',
  },
  {
    title: 'Website Redesign',
    description: 'A fresh, modern identity for existing websites — better design, speed and usability.',
    icon: 'refresh',
  },
]

/**
 * Timeline — phase-based, no invented job titles, dates or client achievements.
 */
export const journey = [
  {
    phase: 'Phase 01',
    title: 'The Foundation',
    description: 'Started with HTML, CSS and JavaScript — learning how the web actually works, one detail at a time.',
  },
  {
    phase: 'Phase 02',
    title: 'Modern Frontend',
    description: 'Moved into React, Tailwind CSS and motion design, focusing on polished interfaces and smooth interactions.',
  },
  {
    phase: 'Phase 03',
    title: 'Going Full Stack',
    description: 'Added Node.js, Express, MongoDB and REST APIs — building complete applications, not just screens.',
  },
  {
    phase: 'Phase 04',
    title: 'Products & Agency Work',
    description: 'Built Cineverse and Bynora, shaping ideas into real products with a strong focus on visual quality.',
  },
  {
    phase: 'Phase 05',
    title: 'Commerce & Systems',
    description: 'Delivered an e-commerce platform, an attendance management system and a boutique brand website.',
  },
  {
    phase: 'Phase 06',
    title: 'Freelance & Beyond',
    description: 'Continuing to build for businesses and teams — responsive, fast and thoughtfully crafted web experiences.',
  },
]

export const bynora = {
  headline: 'Turning Ideas Into Powerful Digital Experiences.',
  description:
    'Bynora is a digital agency focused on premium websites and modern digital experiences for businesses that want to stand out.',
  services: ['Website Development', 'Brand & Digital Design', 'Frontend Engineering', 'Full Stack Solutions'],
  website: 'https://bynora5.netlify.app/?utm_source=.com',
}
