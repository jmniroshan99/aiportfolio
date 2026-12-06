export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  crop: { x: number; y: number; width: number; height: number };
}

// Original files are preserved. Crops only control CSS presentation.
export const media = {
  portfolio: { src: '/images/portfolio-preview.webp', alt: 'Actual desktop screenshot of JM Niroshan portfolio showing the headline, project interfaces, and internship availability', width: 1440, height: 950, crop: { x: 0, y: 0, width: 1440, height: 950 } },
  portrait: { src: '/images/jm-niroshan-profile.webp', alt: 'JM Niroshan, wearing glasses and a white shirt', width: 1920, height: 1080, crop: { x: 783, y: 251, width: 355, height: 355 } },
  govcare: { src: '/images/govcare-dashboard.webp', alt: 'Supplied GovCare development screenshot showing the administrative activity dashboard; displayed figures are unverified', width: 1920, height: 1080, crop: { x: 0, y: 33, width: 1920, height: 997 } },
  tenuli: { src: '/images/tenuli-repair-dashboard.webp', alt: 'Tenuli Auto Care repair dashboard from the public repository, labeled synthetic local verification with demonstration billing and job-cost data', width: 1440, height: 2035, crop: { x: 0, y: 0, width: 1440, height: 1000 } },
  insuredrive: { src: '/images/insuredrive-sign-in.webp', alt: 'InsureDrive sign-in screen with biometric, password, and account-switching options', width: 716, height: 1599, crop: { x: 0, y: 72, width: 716, height: 1451 } },
  tailorpro: { src: '/images/tailorpro-sign-in.webp', alt: 'TailorPro ERP sign-in screen with email, password, and fingerprint entry controls', width: 716, height: 1599, crop: { x: 0, y: 72, width: 716, height: 1451 } },
  fihst: { src: '/images/fihst-inventory.webp', alt: 'FIHST Students’ Union inventory dashboard with equipment cards and Dashboard, Scan, Inventory, and History navigation', width: 716, height: 1599, crop: { x: 0, y: 72, width: 716, height: 1451 } },
} satisfies Record<string, PortfolioImage>;

export const screenshotCopy = {
  portfolio: { label: 'AI DEVELOPER PORTFOLIO', title: 'Built with purpose.', detail: 'The actual homepage captured from this portfolio build.', caption: 'Actual screenshot of the portfolio homepage in its dark theme.' },
  tenuli: { label: 'WORKSHOP & RENTAL OPERATIONS', title: 'Tenuli Auto Care', detail: 'Repair billing, job costs, and workshop status in one workspace.', caption: 'Public-repository screenshot ? Synthetic local verification data. Figures are demonstration records, not live business metrics.' },
  govcare: { label: 'ADMINISTRATIVE WORKSPACE', title: 'GovCare', detail: 'An overview of hospital activity and operational workflows.', caption: 'Supplied development screenshot. On-screen figures and institution labels are not verified deployment or impact claims.' },
  insuredrive: { label: 'ACCOUNT ACCESS', title: 'A clear way in.', detail: 'Biometric and password entry options in the supplied InsureDrive interface.', caption: 'Supplied interface screenshot. A mobile-sized view does not establish a released native app or verified biometric integration.' },
  fihst: { label: 'INVENTORY AT A GLANCE', title: 'Items. Status. Next steps.', detail: 'Equipment availability and a direct path to scan, inventory, and history.', caption: 'Supplied interface screenshot. Displayed equipment counts are not independently verified operational metrics.' },
} as const;
