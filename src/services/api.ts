export interface Domain {
  id: number;
  title: string;
  description: string;
  tags: string[];
}

const MOCK_DOMAINS: Domain[] = [
  {
    id: 1,
    title: "Explore All",
    description: "Explore everything from code to creativity, management to media, and more.",
    tags: ["Explore everything"]
  },
  {
    id: 2,
    title: "Translation Internship",
    description: "Step into your career with verified internships in the field of Translation.",
    tags: ["GENERAL2"],
  },
  {
    id: 3,
    title: "Content Writing Internship",
    description: "Step into your career with verified internships in the field of Content Writing.",
    tags: ["GENERAL1"],
  },
  {
    id: 4,
    title: "Commerce",
    description: "Step into your career with verified internships in the field of Commerce.",
    tags: ["MCOM", "BCOM"],
  },
  {
    id: 5,
    title: "General",
    description: "Step into your career with verified internships in the field of General.",
    tags: ["GENERAL"],
  },
  {
    id: 6,
    title: "Arts, Science & Humanities",
    description: "Step into your career with verified internships in the field of Arts, Science & Humanities.",
    tags: ["MSC", "BSC", "MCA", "BCA", "MA", "BA"],
  },
  {
    id: 7,
    title: "Management",
    description: "Step into your career with verified internships in the field of Management and Business.",
    tags: ["MBA", "BBA"],
  },
  {
    id: 8,
    title: "Engineering",
    description: "Step into your career with verified technology and engineering internships.",
    tags: ["B.TECH", "M.TECH"],
  },
  {
    id: 9,
    title: "Design & UX",
    description: "Step into your career with verified internships in Design, UI, and UX fields.",
    tags: ["B.DES", "M.DES", "Figma"],
  }
];

export async function getDomains(): Promise<Domain[]> {
  // Simulate API call to the provided endpoint
  try {
    const response = await fetch('https://prod.internify.cloud/api/domains');
    
    // If we get an error (like 502), we throw to our catch block which returns mock data
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn("API check failed, falling back to mock data:", error);
    
    // Simulate natural network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return MOCK_DOMAINS;
  }
}
