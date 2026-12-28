// All portfolio content lives here. Edit this file to update the site.
import pythonCertificateFile from "@/assets/python-certificate.pdf.asset.json";
import pythonCertificatePreview from "@/assets/python-certificate-preview.jpg.asset.json";
import profilePhoto from "@/assets/samia-profile.jpg.asset.json";

export const profile = {
  firstName: "Samia Jannat",
  lastName: "Mommy",
  fullName: "Samia Jannat Mommy",
  logo: "S. Mommy",
  title: "Aspiring AI Engineer",
  position: "Computer Science and Engineering Student",
  university: "Independent University, Bangladesh (IUB)",
  location: "Dhaka, Bangladesh",
  email: "jannatmommysamia@gmail.com",
  phone: "01947603656",
  phoneHref: "tel:+8801947603656",
  github: "https://github.com/samiamommi25",
  linkedin: "https://linkedin.com/in/samia-jannat-mommy",
  headline: "Exploring Artificial Intelligence and its real-world applications.",
  intro:
    "Hello! I'm Samia Jannat Mommy, a Computer Science and Engineering student at Independent University, Bangladesh. I am passionate about Artificial Intelligence and its real-world applications. I enjoy exploring programming and software development while working toward my dream of becoming an AI Engineer.",
  /** Set to an image URL to replace the photo placeholder. */
  photoUrl: profilePhoto.url as string | null,
  heroTags: ["Python", "Java", "JavaFX", "OOP"],
  stats: [
    { value: "3.55", label: "CGPA out of 4.00" },
    { value: "2028", label: "Expected graduation" },
    { value: "IUB", label: "BSc in CSE" },
  ],
};

export const about = [
  "I am a motivated Computer Science and Engineering undergraduate at Independent University, Bangladesh, with a strong interest in Artificial Intelligence, Machine Learning, programming and software development.",
  "I am curious by nature and dedicated to learning. Every course, project and experiment is a step toward my ambition of developing innovative technology solutions that make a real difference.",
];

export const education = [
  {
    school: "Independent University, Bangladesh",
    degree: "BSc in Computer Science and Engineering",
    details: ["Expected Graduation: 2028", "CGPA: 3.55/4.00"],
  },
  {
    school: "Muminunnisa Govt. Women's College, Mymensingh",
    degree: "HSC",
    details: ["GPA: 5.00/5.00", "Board: Mymensingh"],
  },
  {
    school: "Janat Model High School, Sylhet",
    degree: "SSC and JSC",
    details: ["GPA: 5.00/5.00", "Board: Sylhet"],
  },
  {
    school: "1 No. Model Government Primary School, Sylhet",
    degree: "PSC",
    details: ["GPA: 5.00/5.00", "Board: Sylhet"],
  },
];

export const skillGroups = [
  { title: "Programming Languages", items: ["Python", "Java"] },
  {
    title: "Programming Concepts",
    items: ["Data Structures", "Algorithms", "File Handling", "Object-Oriented Programming (OOP)"],
  },
  { title: "Technologies", items: ["JavaFX", "FXML"] },
  {
    title: "Development Tools",
    items: ["Visual Studio Code", "Google Colab", "GitHub", "IntelliJ IDEA", "Scene Builder"],
  },
];

export type Project = {
  name: string;
  subtitle: string;
  status: string;
  description: string;
  technologies: string[];
  features: string[];
};

export const projects: Project[] = [
  {
    name: "BUS Terminal",
    subtitle: "Bus Ticket Booking and Management System",
    status: "Currently Working On",
    description:
      "A desktop-based bus ticket booking and management system designed to simplify transportation booking operations.",
    technologies: ["Java", "JavaFX", "FXML", "Scene Builder"],
    features: [
      "Interactive user interface",
      "Seat selection and ticket booking",
      "Route management",
      "Booking records management",
    ],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  /** Optional, e.g. "March 2026". */
  issueDate?: string;
  /** Optional preview image shown on the card. */
  thumbnailUrl?: string;
  /** The original certificate (image or PDF) opened by "View Certificate". */
  fileUrl?: string;
};

// To add a certificate, add one more entry to this list.
export const certificates: Certificate[] = [
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan · Coursera",
    issueDate: "June 21, 2025",
    thumbnailUrl: pythonCertificatePreview.url,
    fileUrl: pythonCertificateFile.url,
  },
];

export const goals = {
  summary:
    "My ambition is to become an AI Engineer. These are the areas I am interested in and actively working to learn more about.",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "AI-powered applications",
    "Software Development",
    "Real-world technological innovation",
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
