import { useEffect } from 'react';

const PAGE_SEO = {
  home: {
    title: 'Divyayatra Social Foundation | Empowering Communities in Varanasi',
    description: 'Registered Section 8 NGO empowering rural communities in Varanasi & UP through Education, Healthcare, Agriculture, Women Empowerment & Citizen Grievances.',
  },
  about: {
    title: 'About Us | Divyayatra Social Foundation',
    description: 'Learn about Divyayatra Social Foundation’s leadership, mission, 12A & 80G registrations, and vision for community empowerment in Varanasi.',
  },
  complaint: {
    title: 'Submit Grievance | Divyayatra Social Foundation',
    description: 'Submit your confidential citizen grievance directly to Divyayatra Social Foundation directors for swift support and resolution.',
  },
  'dept-education': {
    title: 'Education Department | Divyayatra Social Foundation',
    description: 'Providing scholarships, books, and coaching to underprivileged students across rural Varanasi.',
  },
  'dept-health': {
    title: 'Health Department | Divyayatra Social Foundation',
    description: 'Organizing free medical check-up camps, medicine distribution, and healthcare awareness in remote villages.',
  },
  'dept-environment': {
    title: 'Environment Department | Divyayatra Social Foundation',
    description: 'Driving tree plantation drives, clean Ganga initiatives, and environmental sustainability in Uttar Pradesh.',
  },
  'dept-agriculture-development': {
    title: 'Agriculture Development Department | Divyayatra Social Foundation',
    description: 'Supporting small farmers with organic farming techniques, seed distribution, and modern agricultural training.',
  },
  'dept-social-reform': {
    title: 'Social Reform Department | Divyayatra Social Foundation',
    description: 'Campaigning against social evils, promoting equality, legal awareness, and community harmony.',
  },
  'dept-women-empowerment': {
    title: 'Women Empowerment Department | Divyayatra Social Foundation',
    description: 'Vocational skill training, self-help groups, and financial independence programs for rural women.',
  },
  director: {
    title: 'Director Portal | Divyayatra Social Foundation',
    description: 'Secure access portal for foundation directors to review citizen grievances and manage operations.',
  },
};

export function updatePageSeo(pageKey) {
  const seo = PAGE_SEO[pageKey] || PAGE_SEO.home;
  document.title = seo.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', seo.description);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', seo.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', seo.description);
}

export function useSeo(pageKey) {
  useEffect(() => {
    updatePageSeo(pageKey);
  }, [pageKey]);
}
