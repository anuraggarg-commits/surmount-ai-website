// Central site configuration. Update placeholder URLs / emails marked TODO.

import anuragPhoto from '../assets/Anurag pic.jpg'

export type NavLink = {
  label: string
  to: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Offerings', to: '/offerings' },
  { label: 'Founders', to: '/founders' },
]

export type Tool = {
  id: string
  name: string
  command: string
  tagline: string
  problem: string
  solution: string
  features: string[]
  stack: string[]
  repoUrl: string
}

export const TOOLS: Tool[] = [
  {
    id: 'env-doctor',
    name: 'env-doctor',
    command: '$ npx env-doctor --scan',
    tagline: 'Diagnose and fix cross-stack CUDA / ML library conflicts.',
    problem:
      'MLOps pipelines break constantly from mismatched CUDA, driver, and ML library versions across machines and stages.',
    solution:
      'env-doctor scans your environment, pinpoints the exact version conflicts, and prescribes a reproducible fix before training ever starts.',
    features: [
      'Detects CUDA / cuDNN / driver mismatches',
      'Maps framework ↔ CUDA compatibility',
      'Actionable, reproducible remediation steps',
      'Runs in CI to catch drift early',
    ],
    stack: ['Python', 'CUDA', 'PyTorch', 'TensorFlow'],
    repoUrl: 'https://github.com/surmount-ai/env-doctor', // TODO: confirm repo URL
  },
  {
    id: 'auto-anchor',
    name: 'Auto Anchor',
    command: '$ auto-anchor init',
    tagline: 'Agentic CI/CD setup, end to end.',
    problem:
      'Standing up production CI/CD — infra, pipelines, cloud wiring — is slow, manual, and error-prone for most teams.',
    solution:
      'Auto Anchor uses agentic AI to scaffold a complete CI/CD pipeline end to end: provisioning, pipeline config, and deployment wiring generated for your stack.',
    features: [
      'Agentic end-to-end pipeline generation',
      'Infra-as-code output you can review',
      'Cloud + orchestrator aware',
      'From zero to deployable in minutes',
    ],
    stack: ['AWS', 'Terraform', 'Jenkins', 'Google ADK'],
    repoUrl: 'https://github.com/surmount-ai/auto-anchor', // TODO: confirm repo URL
  },
]

export const CONTACT = {
  email: 'anurag.garg75@gmail.com', // TODO: confirm email
  linkedin: 'https://www.linkedin.com/company/surmount-ai', // TODO: confirm URL
  github: 'https://github.com/surmount-ai', // TODO: confirm URL
}

// Web3Forms access key — powers the contact form's background email delivery.
// This key is PUBLIC by design (it only authorizes sending TO the registered
// inbox), so it is safe in client code.
//
// Registered to anurag.garg75@gmail.com. A VITE_WEB3FORMS_ACCESS_KEY in a
// .env file overrides this hardcoded fallback if present.
export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '6c49c414-9141-41d4-9b8f-e3ed7acf03a6'

export type FounderRole = {
  title: string
  company: string
}

export type Founder = {
  name: string
  role: string
  initials: string
  photo?: string
  location: string
  tagline: string
  bio: string[]
  expertise: string[]
  credentials: string[]
  experience: FounderRole[]
  linkedin: string
}

export const FOUNDERS: Founder[] = [
  {
    name: 'Anurag Garg',
    role: 'Founder · Digital Business Transformation',
    initials: 'AG',
    photo: anuragPhoto,
    location: 'Bangalore, India',
    tagline: 'Global Digital Delivery and IT Solutions Leader',
    bio: [
      'Anurag has over 27 years of IT experience, leading large teams and guiding clients through their digital business transformation journeys across BFSI, Travel & Hospitality, Retail, and Auto.',
      'As Vice President, Digital at Hexaware, he led large digital and software practices — driving strategy, delivery, and management through innovation. He built winning teams from scratch around Hi-Tech and digital web content management platforms, marketing transformation, and user-experience journeys, delivered through globally distributed models at Hexaware and Publicis Sapient.',
      'He brings an engineering mindset and deep cloud capability, with hands-on Adobe and Sitecore WCM product customizations and digital-experience implementations. Over six years of on-site work with client stakeholders across the USA and Europe shape how he bridges strategy and execution.',
    ],
    expertise: [
      'Digital Portfolio Management',
      'Solutions & Global Delivery',
      'P&L & Customer Delight',
      'Building Winning Teams',
      'Agile Program Delivery',
      'AEM Content Platforms',
      'Adobe Analytics & Campaign',
      'Cloud Implementations',
    ],
    credentials: [
      'B.Tech, IIT (BHU)',
      'EGMP, IIM Bangalore',
      'AWS Certified Solutions Architect',
      'Oracle Certified Gen AI Professional',
    ],
    experience: [
      { title: 'Vice President, Digital', company: 'Hexaware' },
      { title: 'Director, Program Management', company: 'Publicis Sapient' },
      { title: 'Sr. Program Director', company: 'Ness Digital Engineering' },
      { title: 'Practice Director', company: 'Wipro Digital' },
    ],
    linkedin: 'http://linkedin.com/in/anurag-garg-2354b8', // TODO: confirm Anurag's personal LinkedIn URL
  },
]
