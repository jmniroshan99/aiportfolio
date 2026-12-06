export interface Course {
  id: string;
  title: string;
  provider: string;
  platform: string;
  status: 'In progress' | 'Completed';
  focus: string[];
  icon: 'google' | 'aws';
  progress?: number;
  credential?: string;
}

// Add a course or a verified progress/credential here; components need no edits.
export const courses: Course[] = [
  { id: 'gke', title: 'Getting Started with Google Kubernetes Engine', provider: 'Google Cloud', platform: 'Coursera', status: 'In progress', icon: 'google', focus: ['Containers', 'Kubernetes', 'Cloud infrastructure', 'Application deployment'] },
  { id: 'aws', title: 'AWS Fundamentals Specialization', provider: 'Amazon Web Services', platform: 'Coursera', status: 'In progress', icon: 'aws', focus: ['AWS fundamentals', 'Cloud services', 'Security', 'Cloud architecture'] },
];

export interface Certification {
  title: string;
  provider: string;
  platform?: string;
  year: string;
  logo?: string;
  credential?: string;
}

export const certifications: Certification[] = [
  { title: 'Healthcare Data Security, Privacy, and Compliance', provider: 'Johns Hopkins University', platform: 'Coursera', year: '2026', logo: '/providers/johns-hopkins.png' },
  { title: 'Introduction to Healthcare', provider: 'Stanford Online', platform: 'Coursera', year: '2026', logo: '/providers/stanford.ico' },
  { title: 'Medical Terminology I', provider: 'Rice University', platform: 'Coursera', year: '2026', logo: '/providers/rice.ico' },
  { title: 'Free SQL Course', provider: 'Intellipaat', year: '2023', logo: '/providers/intellipaat.ico' },
];

export const learningAreas = ['Python & machine learning', 'Explainable artificial intelligence', 'Docker & containerization', 'Healthcare interoperability & FHIR R4', 'Cloud-based application development'];

export const leadership = [
  { title: 'Committee Member', organization: "Students’ Union · Faculty of Indigenous Health Sciences and Technology", description: 'Contribute to the planning and coordination of student union activities.', skills: ['Teamwork', 'Coordination', 'Responsibility'] },
  { title: 'Batch Representative', organization: 'Health Information and Communication Technology · Year 3, Semester 1', description: 'Represent the batch as a point of contact between students and faculty.', skills: ['Communication', 'Decision-making under pressure', 'Critical-situation management'] },
];

export const researchStages = [
  { id: 'data', title: 'Healthcare data', subtitle: 'Patient · Visit · Queue', status: 'Implemented workflows', icon: 'data', detail: 'Electronic patient records, hospital visits, and queue/token workflows form the operational foundation of GovCare. Data privacy and role-based access inform the workflow design.' },
  { id: 'services', title: 'Backend services', subtitle: 'Spring Boot · PostgreSQL', status: 'Implemented stack', icon: 'services', detail: 'A REST API connects the React interface to PostgreSQL. Authorization and database migrations support consistent records and evolving workflows.' },
  { id: 'research', title: 'AI & interoperability', subtitle: 'CKD · XAI · FHIR R4', status: 'Ongoing research', icon: 'research', detail: 'CKD decision-support integration, explainable AI, and FHIR R4-oriented mapping are research and development areas. A clinically validated model or full FHIR conformance is not claimed.' },
  { id: 'interface', title: 'Clinical interface', subtitle: 'Review · Explain · Decide', status: 'Conceptual research flow', icon: 'interface', detail: 'The proposed decision-support flow would present interpretable research output alongside records for clinician review. This flow is conceptual; it does not provide autonomous diagnosis or treatment recommendations.' },
] as const;
