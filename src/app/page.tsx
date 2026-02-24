"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Download,
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
  Code2,
  Server,
  GraduationCap,
  Award,
  Send,
  Calendar,
  Building2,
  FolderOpen,
  Sparkles,
  Zap,
  Target,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "next-themes";
import { useToast } from "@/hooks/use-toast";

// ============================================
// PERSONAL DATA - Extracted from Resume
// ============================================
const profileData = {
  name: "Uzair Fayyaz",
  title: "Software Engineer | Full Stack",
  specialization: "React & Node.js",
  tagline: "Shipping scalable healthcare and AI-powered products with secure, maintainable code",
  email: "uzairfayyaz01@gmail.com",
  phone: "+92 308-528-5488",
  location: "Islamabad, Pakistan",
  bio: `Software Engineer with 5+ years of frontend and 2+ years of backend experience. I build full-stack applications in React and Node.js, with a focus on regulated healthcare and AI integration. I've delivered HIPAA-aligned platforms, production LLM workflows, and reusable component libraries adopted across multiple products. I care about clean architecture, performance, and secure API design.`,
  resumeUrl: "/Uzair-Fayyaz-Cv.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/uzair-fayyaz",
    github: "https://github.com/uzairfayyaz",
  },
  stats: {
    yearsExperience: "5+",
    projectsCompleted: "20+",
    clientsSatisfied: "15+",
    technologies: "15+"
  }
};

// ============================================
// SKILLS DATA
// ============================================
const skillsData = [
  { 
    category: "Frontend Development", 
    icon: Code2,
    skills: [
      { name: "React.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Tailwind CSS", level: 92 },
    ]
  },
  { 
    category: "Backend Development", 
    icon: Server,
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 90 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "RESTful APIs", level: 92 },
    ]
  },
  { 
    category: "AI Integration", 
    icon: Sparkles,
    skills: [
      { name: "LangChain", level: 85 },
      { name: "OpenAI SDK", level: 88 },
      { name: "RAG Architectures", level: 82 },
      { name: "CrewAI", level: 78 },
      { name: "Prompt Engineering", level: 90 },
    ]
  },
  { 
    category: "Cloud & DevOps", 
    icon: Globe,
    skills: [
      { name: "AWS (S3, EC2)", level: 80 },
      { name: "Docker", level: 78 },
      { name: "Git", level: 95 },
      { name: "CI/CD Pipelines", level: 82 },
    ]
  }
];

// ============================================
// EXPERIENCE DATA
// ============================================
const experienceData = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Technology Rivers",
    location: "Islamabad, Pakistan",
    period: "2022 – Present",
    description: "Design and implement full-stack healthcare applications with React, TypeScript, Node.js, and PostgreSQL in HIPAA-aligned environments.",
    achievements: [
      "Shipped an AI-powered clinical insights engine that processes patient reports and improved diagnostic efficiency by 30%",
      "Architected and developed backend APIs and database schemas for complex clinical workflows",
      "Built a reusable React component library adopted across 5+ enterprise healthcare applications",
      "Shipped features for a healthcare professional networking platform with real-time peer consultation",
      "Reduced load times and bundle size through query tuning, code splitting, and state management improvements"
    ]
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "2020 – 2022",
    description: "Designed and deployed responsive web applications for international clients using React and Node.js.",
    achievements: [
      "Delivered 20+ responsive web applications for international clients on time and within scope",
      "Architected secure backends for e-commerce and health-tracking platforms",
      "Owned full project lifecycle from requirements and design through deployment and handoff",
      "Maintained high client satisfaction through clear communication and iterative delivery"
    ]
  },
  {
    id: 3,
    role: "Front End Developer",
    company: "KodeAlpha",
    location: "Remote",
    period: "2019 – 2020",
    description: "Developed hybrid mobile and web applications using Angular and Ionic Framework in an agile team.",
    achievements: [
      "Built responsive UI components and contributed to design-system consistency across products",
      "Delivered production-ready hybrid mobile applications for cross-platform deployment"
    ]
  }
];

// ============================================
// PROJECTS DATA
// ============================================
const projectsData = [
  {
    id: 1,
    title: "AI-Powered Clinical Insights Platform",
    description: "Full-stack system that ingests structured and unstructured medical data and surfaces contextual insights for clinicians. Includes document ingestion, validation, and secure API orchestration.",
    technologies: ["React", "TypeScript", "Node.js", "LangChain", "OpenAI", "PostgreSQL"],
    highlights: [
      "Shipped LLM-based reasoning workflows in a production full-stack architecture",
      "HIPAA-aligned data handling and access controls",
      "Drove 30% improvement in diagnostic efficiency in pilot usage"
    ],
    featured: true
  },
  {
    id: 2,
    title: "Professional Healthcare Networking Platform",
    description: "Domain-specific professional network for healthcare providers with real-time updates, secure messaging, and role-based access.",
    technologies: ["React", "Node.js", "PostgreSQL", "Socket.io", "JWT"],
    highlights: [
      "Built scalable frontend modules and REST APIs for high-traffic user flows",
      "Designed database schemas and indexes for real-time and search use cases",
      "Implemented RBAC and performance optimizations for sub-second response times"
    ],
    featured: true
  },
  {
    id: 3,
    title: "Enterprise Service Management Portal",
    description: "Full-stack portal for scheduling, reporting, and secure data workflows used by enterprise clients.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    highlights: [
      "Designed RESTful APIs encapsulating complex business rules",
      "Improved usability and maintainability with a modular React architecture",
      "Optimized state management and reduced re-renders for smoother UX"
    ],
    featured: true
  },
  {
    id: 4,
    title: "AI-Integrated Web Application",
    description: "Full-stack app with AI-driven content processing and decision-support features and an extensible pipeline for future models.",
    technologies: ["React", "Node.js", "OpenAI SDK", "MongoDB"],
    highlights: [
      "Implemented structured prompt pipelines and output validation",
      "Added backend validation and secure API routing",
      "Designed scalable architecture for additional AI workflows"
    ],
    featured: false
  }
];

// ============================================
// EDUCATION DATA
// ============================================
const educationData = [
  {
    degree: "BS Computer Science",
    school: "National University of Modern Languages (NUML)",
    location: "Islamabad",
    year: "2018",
    description: "Bachelor's degree with focus on software development, algorithms, and programming fundamentals."
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Punjab College of Information Technology",
    location: "Pakistan",
    year: "2014",
    description: "Pre-Engineering with focus on Mathematics, Physics, and Chemistry."
  }
];

// ============================================
// CERTIFICATIONS & ACHIEVEMENTS
// ============================================
const achievementsData = [
  { title: "HIPAA-Aligned Delivery", description: "Shipped healthcare applications in regulated environments with documented controls" },
  { title: "AI in Production", description: "Integrated LLM workflows into live systems with monitoring and guardrails" },
  { title: "Measured Impact", description: "Drove 30% efficiency gain in clinical diagnostics via AI-assisted insights" },
  { title: "Reusable Systems", description: "Built React component library adopted across 5+ enterprise applications" }
];

// ============================================
// ANIMATION VARIANTS
// ============================================
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// ============================================
// MAIN COMPONENT
// ============================================
export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast({
          title: "Error",
          description: (data.error as string) || "Failed to send message. Please try again.",
          variant: "destructive",
        });
        return;
      }
      setContactForm({ name: "", email: "", message: "" });
      toast({
        title: "Message sent",
        description: "Thank you! I'll get back to you soon.",
      });
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ];

  // Scroll-spy: update active section based on scroll position
  useEffect(() => {
    const sectionIds = ["about", "skills", "experience", "projects", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute("id");
          if (id && sectionIds.includes(id)) {
            setActiveSection(id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a 
              href="#"
              className="text-xl font-bold tracking-tight group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-primary">Uzair</span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">.dev</span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium"
                >
                  {item.label}
                </Button>
              ))}
              <Separator orientation="vertical" className="h-6 mx-2" />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="mr-1"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button size="sm" className="font-medium" asChild>
                <a href={profileData.resumeUrl} download>
                  <Download className="h-4 w-4 mr-2" />
                  Resume
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden py-4 border-t border-border"
              >
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={activeSection === item.id ? "secondary" : "ghost"}
                      className="justify-start"
                      onClick={() => scrollToSection(item.id)}
                    >
                      {item.label}
                    </Button>
                  ))}
                  <Button className="mt-2" asChild>
                    <a href={profileData.resumeUrl} download>
                      <Download className="h-4 w-4 mr-2" />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="text-center"
            >
              {/* Status Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for new opportunities
              </motion.div>

              {/* Name */}
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-4"
                variants={fadeInUp}
              >
                Hi, I&apos;m{" "}
                <span className="text-primary">{profileData.name}</span>
              </motion.h1>

              {/* Title */}
              <motion.p 
                className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-medium mb-4"
                variants={fadeInUp}
              >
                {profileData.title}
              </motion.p>

              {/* Specialization */}
              <motion.div 
                className="flex items-center justify-center gap-2 mb-6"
                variants={fadeInUp}
              >
                <Badge variant="secondary" className="text-sm py-1.5 px-3">
                  <Code2 className="h-4 w-4 mr-1.5" />
                  {profileData.specialization}
                </Badge>
                <Badge variant="outline" className="text-sm py-1.5 px-3">
                  <Sparkles className="h-4 w-4 mr-1.5" />
                  AI Integration
                </Badge>
              </motion.div>

              {/* Tagline */}
              <motion.p 
                className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10"
                variants={fadeInUp}
              >
                {profileData.tagline}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-wrap gap-4 justify-center mb-12"
                variants={fadeInUp}
              >
                <Button size="lg" onClick={() => scrollToSection("contact")} className="font-medium">
                  <Mail className="h-5 w-5 mr-2" />
                  Get in Touch
                </Button>
                <Button size="lg" variant="outline" onClick={() => scrollToSection("projects")} className="font-medium">
                  <FolderOpen className="h-5 w-5 mr-2" />
                  View Projects
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
                variants={fadeInUp}
              >
                {Object.entries(profileData.stats).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="bg-muted/50 rounded-xl p-4 border border-border/50"
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-primary">{value}</div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social Links */}
              <motion.div 
                className="flex items-center gap-4 mt-10 justify-center"
                variants={fadeInUp}
              >
                {Object.entries(profileData.social).map(([platform, url]) => (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all border border-border"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {platform === "github" && <Github className="h-5 w-5" />}
                    {platform === "linkedin" && <Linkedin className="h-5 w-5" />}
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="cursor-pointer text-muted-foreground hover:text-primary transition-colors"
                onClick={() => scrollToSection("about")}
              >
                <ChevronDown className="h-8 w-8" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">About Me</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Crafting <span className="text-primary">Digital Excellence</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Passionate about building impactful software solutions
                </p>
              </div>

              <Card className="max-w-4xl mx-auto border-border/50">
                <CardContent className="p-6 sm:p-8">
                  <div className="grid lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3">
                      <p className="text-muted-foreground leading-relaxed text-base mb-6">
                        {profileData.bio}
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Location</span>
                            <p className="font-medium text-foreground">{profileData.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Email</span>
                            <p className="font-medium text-foreground">{profileData.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Phone</span>
                            <p className="font-medium text-foreground">{profileData.phone}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-2">
                      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Award className="h-5 w-5 text-primary" />
                        Key Achievements
                      </h3>
                      <div className="space-y-3">
                        {achievementsData.map((achievement, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-3 rounded-lg bg-background border border-border/50"
                          >
                            <p className="font-medium text-sm">{achievement.title}</p>
                            <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">Skills</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Technical <span className="text-primary">Expertise</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  A comprehensive toolkit built through years of hands-on experience
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {skillsData.map((category, categoryIndex) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  >
                    <Card className="h-full border-border/50 hover:border-primary/20 transition-colors">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <category.icon className="h-4 w-4 text-primary" />
                          </div>
                          {category.category}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {category.skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex justify-between text-sm mb-1.5">
                              <span className="font-medium">{skill.name}</span>
                              <span className="text-muted-foreground">{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">Experience</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Professional <span className="text-primary">Journey</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Key roles and achievements throughout my career
                </p>
              </div>

              <div className="relative max-w-4xl mx-auto">
                {/* Timeline Line */}
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-1/2" />

                <div className="space-y-12">
                  {experienceData.map((exp, index) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`relative flex flex-col md:flex-row gap-8 ${
                        index % 2 === 0 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 mt-8 ring-4 ring-background" />

                      {/* Content */}
                      <Card className={`flex-1 ml-8 md:ml-0 border-border/50 hover:border-primary/20 transition-colors ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                        <CardHeader>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge variant="outline" className="flex items-center gap-1 text-xs">
                              <Calendar className="h-3 w-3" />
                              {exp.period}
                            </Badge>
                            <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                              <Building2 className="h-3 w-3" />
                              {exp.company}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl">{exp.role}</CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {exp.location}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground mb-4 text-sm">{exp.description}</p>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, achIndex) => (
                              <li key={achIndex} className="flex items-start gap-2 text-sm">
                                <Zap className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>

                      {/* Empty space for timeline alignment */}
                      <div className="hidden md:block flex-1" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">Projects</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Featured <span className="text-primary">Work</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Showcase of impactful projects I&apos;ve built
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {projectsData.filter(p => p.featured).map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="h-full"
                  >
                    <Card className="h-full flex flex-col border-border/50 hover:border-primary/30 transition-all hover:shadow-lg group">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                            <FolderOpen className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <CardDescription className="text-sm">{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <div className="mb-4 flex-1">
                          <p className="text-sm font-medium mb-2">Key Highlights:</p>
                          <ul className="space-y-1.5">
                            {project.highlights.map((highlight, hIndex) => (
                              <li key={hIndex} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <Target className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/50">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Other Projects */}
              {projectsData.filter(p => !p.featured).length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-semibold mb-6 text-center">Other Notable Projects</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {projectsData.filter(p => !p.featured).map((project) => (
                      <Card key={project.id} className="hover:shadow-md transition-shadow border-border/50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex items-center gap-2">
                            <FolderOpen className="h-4 w-4 text-primary" />
                            {project.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">Education</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Academic <span className="text-primary">Background</span>
                </h2>
              </div>

              <div className="max-w-3xl mx-auto space-y-6">
                {educationData.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-border/50">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <GraduationCap className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg">{edu.degree}</h3>
                              <Badge variant="outline">{edu.year}</Badge>
                            </div>
                            <p className="text-primary font-medium">{edu.school}</p>
                            <p className="text-sm text-muted-foreground">{edu.location}</p>
                            <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <Badge variant="secondary" className="mb-4">Contact</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Let&apos;s Work <span className="text-primary">Together</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Have a project in mind? I&apos;d love to hear from you.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <Card className="border-border/50">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
                      <div className="space-y-4">
                        <a 
                          href={`mailto:${profileData.email}`}
                          className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="font-medium">{profileData.email}</p>
                          </div>
                        </a>
                        <a 
                          href={`tel:${profileData.phone}`}
                          className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Phone</p>
                            <p className="font-medium">{profileData.phone}</p>
                          </div>
                        </a>
                        <div className="flex items-center gap-4 p-3 rounded-lg">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Location</p>
                            <p className="font-medium">{profileData.location}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Social Links */}
                  <Card className="border-border/50">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Connect Online</h3>
                      <div className="flex gap-3">
                        {Object.entries(profileData.social).map(([platform, url]) => (
                          <motion.a
                            key={platform}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all border border-border"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {platform === "github" && <Github className="h-5 w-5" />}
                            {platform === "linkedin" && <Linkedin className="h-5 w-5" />}
                          </motion.a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Send className="h-5 w-5 text-primary" />
                        Send a Message
                      </CardTitle>
                      <CardDescription>
                        I&apos;ll get back to you as soon as possible.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="name" className="text-sm font-medium mb-1.5 block">
                            Name
                          </label>
                          <Input
                            id="name"
                            placeholder="Your name"
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="text-sm font-medium mb-1.5 block">
                            Email
                          </label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="message" className="text-sm font-medium mb-1.5 block">
                            Message
                          </label>
                          <Textarea
                            id="message"
                            placeholder="Tell me about your project..."
                            rows={4}
                            value={contactForm.message}
                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full font-medium" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"
                              />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="font-semibold">{profileData.name}</p>
              <p className="text-sm text-muted-foreground">{profileData.title}</p>
            </div>
            <div className="flex items-center gap-4">
              {Object.entries(profileData.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {platform === "github" && <Github className="h-5 w-5" />}
                  {platform === "linkedin" && <Linkedin className="h-5 w-5" />}
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
