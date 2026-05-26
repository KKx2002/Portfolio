"use client";

import { useState } from "react";
import { BlurFade } from "@/components/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Mail,
  Home as HomeIcon,
  FileText,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { IPodWidget } from "@/components/ipod-widget";
import { ProjectModal } from "@/components/project-modal";

const BLUR_FADE_DELAY = 0.04;

const DATA = {
  name: "Kaustubh Ravi Kulkarni",
  initials: "KK",
  url: "https://kaustubhkulkarni.com",
  location: "Bangalore, India",
  description:
    "Associate Technical PM turning data and technology into smarter product decisions.",
  summary:
    "I'm a Product Manager at [EaseOps](https://easeops.in), building healthcare SaaS products deployed across **63 enterprise hospitals** in India. I've shipped **2 products from 0→1** - Asset Management and Quality KPI modules. Previously, I worked on avionics display systems at SLN Technologies. Won **$2K at a hackathon** building FluentAI, an NLP conversation intelligence platform.",
  avatarUrl: "/avatar.png",
  contact: {
    email: "kaustubhkulkarnik2002@gmail.com",
    tel: "+91 73488 63213",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/kaustubhkulkarni",
        icon: () => (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
            <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
          </svg>
        ),
      },
      Email: {
        name: "Email",
        url: "mailto:kaustubhkulkarnik2002@gmail.com",
        icon: () => <Mail className="size-4" />,
      },
    },
  },
  work: [
    {
      company: "Mistry",
      href: "https://mistry.app",
      badges: [],
      location: "Hubli-Dharwad, India",
      title: "Founder",
      logoUrl: "/logos/mistry-icon.svg",
      start: "Mar 2026",
      end: "Present",
      description:
        "Building a construction materials e-commerce platform delivering cement, bricks, paint, sand & more to construction sites in 60 minutes. Features Pro membership with 30-day credit for contractors.",
    },
    {
      company: "EaseOps Technologies",
      href: "https://easeops.in",
      badges: [],
      location: "Bangalore, India",
      title: "Associate Technical Product Manager",
      logoUrl: "/logos/easeops-work.png",
      start: "Nov 2025",
      end: "Present",
      description:
        "Leading product development for healthcare SaaS platform. Shipped Asset Management and Quality Management modules with QR-based tracking, NABH compliance, and automated KPI calculations across 26 hospitals.",
    },
    {
      company: "SLN Technologies",
      href: "#",
      badges: [],
      location: "Bangalore, India",
      title: "Engineering Intern",
      logoUrl: "/logos/sln.png",
      start: "Feb 2025",
      end: "Oct 2025",
      description:
        "Developed real-time digital display interfaces for LUH avionics systems. Worked on embedded systems and display technologies for aviation applications.",
    },
  ],
  education: [
    {
      school: "KLE Technological University",
      href: "https://kletech.ac.in",
      degree: "B.Tech in Electronics & Communication Engineering",
      logoUrl: "/logos/kle.png",
      start: "2021",
      end: "2025",
      description: "",
    },
  ],
  skills: [
    "Product Discovery",
    "PRDs & Specs",
    "User Research",
    "Roadmapping",
    "A/B Testing",
    "SQL",
    "Python",
    "Data Visualization",
    "Product Analytics",
    "NLP",
    "LLM Applications",
    "Figma",
    "Jira",
    "Git/GitHub",
    "Notion",
  ],
  projects: [
    {
      title: "Mistry",
      href: "https://exquisite-gumdrop-0a1170.netlify.app/",
      dates: "2025 - Present",
      active: true,
      description:
        "Construction materials e-commerce platform delivering cement, bricks, paint, sand & more to construction sites in 60 minutes. Features trial packs and Pro membership with 30-day credit for contractors.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "E-commerce"],
      links: [],
      image: "/logos/mistry.png",
      stats: [
        { label: "Delivery Time", value: "60 min" },
        { label: "Product Categories", value: "10+" },
        { label: "Pro Credit", value: "30 days" },
      ],
      screenshots: [
        "/images/mistry/home.png",
        "/images/mistry/category.png",
        "/images/mistry/pro.png",
        "/images/mistry/cart.png",
      ],
      features: [
        "60-minute delivery to construction sites",
        "Trial packs for quality testing",
        "Pro membership with 30-day credit",
        "COD, UPI & credit payment options",
        "Live order tracking",
        "No minimum order requirement",
        "Authorized dealer sourcing",
      ],
    },
    {
      title: "EaseAssets",
      href: "https://my.easeasset.app/dashboard",
      dates: "Nov 2025 - Present",
      active: true,
      description:
        "Healthcare asset management platform with QR-based tracking, PM compliance monitoring, and NABH audit-ready reports. Reduced equipment downtime by 40%.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Healthcare SaaS"],
      links: [],
      image: "/logos/easeops.png",
      stats: [
        { label: "Hospitals Using", value: "63+" },
        { label: "Assets Tracked", value: "50K+" },
        { label: "Downtime Reduced", value: "40%" },
        { label: "PM Compliance", value: "95%" },
      ],
      screenshots: [
        "/images/home-dashboard.png",
        "/images/qr-scan.png",
        "/images/forms-list.png",
        "/images/breakdown-request.png",
        "/images/downtime-tracking.png",
      ],
      features: [
        "QR-based asset tracking & scanning",
        "Preventive maintenance scheduling",
        "Real-time breakdown alerts",
        "Warranty tracking & expiry alerts",
        "NABH audit-ready reports",
        "Asset lifecycle management",
        "Downtime analytics dashboard",
        "Multi-hospital deployment",
      ],
    },
    {
      title: "QMS",
      href: "#",
      dates: "Nov 2025 - Present",
      active: true,
      description:
        "Quality Management System with automated indicator tracking, sampling sessions, compliance analytics, and trend sparklines. Covers 40+ NABH indicators.",
      technologies: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Analytics"],
      links: [],
      image: "/logos/qms.svg",
      stats: [
        { label: "Quality Indicators", value: "40+" },
        { label: "Hospitals", value: "63+" },
        { label: "Sampling Sessions", value: "1000+" },
        { label: "Compliance Rate", value: "92%" },
      ],
      screenshots: [
        "/images/kpi-dashboard.png",
        "/images/kpi-indicators.png",
        "/images/kpi-sampling.png",
        "/images/kpi-results.png",
        "/images/kpi-trends.png",
        "/images/kpi-reports.png",
      ],
      features: [
        "40+ NABH quality indicators",
        "Automated KPI calculations",
        "Patient sampling sessions",
        "Mock drill management",
        "Document management system",
        "Trend analysis with sparklines",
        "Compliance status tracking",
        "Audit-ready reports",
      ],
    },
    {
      title: "FluentAI",
      href: "https://fluentai-coral.vercel.app/",
      dates: "2024",
      active: false,
      description:
        "NLP-powered conversation intelligence for real-time feedback and coaching. Won $2,000 at campus hackathon.",
      technologies: ["Python", "NLP", "AssemblyAI", "Machine Learning"],
      links: [],
      image: "/logos/fluentai.png",
      stats: [
        { label: "Hackathon Prize", value: "$2K" },
        { label: "Accuracy", value: "94%" },
      ],
      screenshots: [],
      features: [
        "Real-time speech analysis",
        "Conversation intelligence",
        "Feedback & coaching",
        "Language proficiency tracking",
      ],
    },
  ],
  hackathons: [
    {
      title: "FluentAI - Campus Hackathon",
      dates: "2024",
      location: "KLE Tech",
      description: "Built NLP conversation intelligence platform. Won $2,000 first prize.",
      image: "", // Add image later
      win: "$2K Winner",
    },
  ],
  certifications: [
    {
      name: "Google Project Management Professional",
      issuer: "Google / Coursera",
      logoUrl: "/logos/google.png",
    },
    {
      name: "Google Data Analytics Professional",
      issuer: "Google / Coursera",
      logoUrl: "/logos/google.png",
    },
  ],
  leadership: [
    {
      role: "Volunteer, Finance and Fundraising",
      organization: "Arms of Hope NGO",
      period: "2021 - 2023",
      description: "Ran fundraising campaigns that sponsored education for 37 underprivileged children.",
    },
    {
      role: "Captain, University Cricket Team",
      organization: "KLE Tech",
      period: "2023 - 2024",
      description: "Led the side through a competitive season, handling selection, strategy, and on-field decisions.",
    },
  ],
};

export default function Page() {
  const [selectedProject, setSelectedProject] = useState<typeof DATA.projects[0] | null>(null);

  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10 relative">
      {/* DJ Console - Desktop only */}
      <div className="hidden xl:block xl:fixed xl:top-20 xl:right-8 2xl:right-[calc(50%-620px)]">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <IPodWidget />
        </BlurFade>
      </div>

      <div className="mx-auto w-full max-w-2xl space-y-6 sm:space-y-8 px-4 sm:px-6 py-8 sm:py-12 md:py-24 pb-24 sm:pb-28">

        {/* Hero Section */}
        <section id="hero">
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:justify-between sm:gap-8">
            <div className="flex flex-col flex-1 space-y-3">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-6xl">
                  Hi, I&apos;m <span className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">{DATA.name.split(" ")[0]}</span> 👋
                </h1>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p className="max-w-[600px] text-muted-foreground text-base md:text-lg xl:text-xl">
                  {DATA.description}
                </p>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <Avatar className="size-36 sm:size-40 md:size-48 border shadow-xl">
                <AvatarImage src={DATA.avatarUrl} alt={DATA.name} />
                <AvatarFallback className="text-2xl sm:text-3xl">{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <h2 className="text-lg sm:text-xl font-bold mb-2">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <p className="prose prose-sm sm:prose dark:prose-invert max-w-full text-muted-foreground text-sm sm:text-base leading-relaxed">
              I&apos;m a Product Manager at <strong>EaseOps</strong>, building healthcare SaaS products deployed across <strong>63 enterprise hospitals</strong> in India. I&apos;ve shipped <strong>2 products from 0→1</strong> - Asset Management and Quality KPI modules. Previously, I worked on avionics display systems at SLN Technologies. Won <strong>$2K at a hackathon</strong> building FluentAI, an NLP conversation intelligence platform.
            </p>
          </BlurFade>
        </section>

        {/* Work Experience */}
        <section id="work">
          <div className="flex min-h-0 flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <h2 className="text-lg sm:text-xl font-bold">Work Experience</h2>
            </BlurFade>
            {DATA.work.map((work, id) => (
              <BlurFade key={work.company} delay={BLUR_FADE_DELAY * 7 + id * 0.05}>
                <div className="flex gap-3 sm:gap-4">
                  <Avatar className="size-10 sm:size-12 border bg-muted shrink-0">
                    <AvatarImage src={work.logoUrl} alt={work.company} className="object-contain" />
                    <AvatarFallback className="text-sm">{work.company[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-x-2">
                      <h3 className="font-semibold leading-none text-sm sm:text-base">{work.company}</h3>
                      <span className="text-xs sm:text-sm tabular-nums text-muted-foreground">
                        {work.start} - {work.end}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{work.title}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">{work.description}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <div className="flex min-h-0 flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 9}>
              <h2 className="text-lg sm:text-xl font-bold">Education</h2>
            </BlurFade>
            {DATA.education.map((edu, id) => (
              <BlurFade key={edu.school} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <div className="flex gap-3 sm:gap-4">
                  <Avatar className="size-10 sm:size-12 border bg-muted shrink-0">
                    <AvatarImage src={edu.logoUrl} alt={edu.school} className="object-contain" />
                    <AvatarFallback className="text-sm">{edu.school[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-x-2">
                      <h3 className="font-semibold leading-none text-sm sm:text-base">{edu.school}</h3>
                      <span className="text-xs sm:text-sm tabular-nums text-muted-foreground">
                        {edu.start} - {edu.end}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{edu.degree}</p>
                    {edu.description && (
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1">{edu.description}</p>
                    )}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 11}>
              <h2 className="text-lg sm:text-xl font-bold">Skills</h2>
            </BlurFade>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {DATA.skills.map((skill, id) => (
                <BlurFade key={skill} delay={BLUR_FADE_DELAY * 12 + id * 0.02}>
                  <Badge variant="secondary" className="text-xs sm:text-sm">{skill}</Badge>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* Music Section - Visible on mobile/tablet */}
        <section id="vibes" className="xl:hidden">
          <div className="flex flex-col items-center gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
              <Badge variant="secondary">Vibes</Badge>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 12.6}>
              <h2 className="text-xl sm:text-2xl font-bold text-center">what I&apos;m listening to</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 12.7}>
              <p className="text-sm text-muted-foreground text-center max-w-md">
                Put on a track and enjoy scrolling through my work.
              </p>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 12.8}>
              <IPodWidget />
            </BlurFade>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 13}>
              <h2 className="text-lg sm:text-xl font-bold">Projects</h2>
            </BlurFade>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DATA.projects.map((project, id) => (
                <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 14 + id * 0.05}>
                  <Card
                    className="flex flex-col overflow-hidden border hover:shadow-lg transition-all duration-300 h-full group cursor-pointer"
                    onClick={() => {
                      if (project.title === "FluentAI") {
                        window.open(project.href, "_blank");
                      } else {
                        setSelectedProject(project);
                      }
                    }}
                  >
                    {project.image ? (
                      <div className="relative w-full overflow-hidden bg-muted" style={{ height: '160px' }}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="w-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center text-muted-foreground text-xs sm:text-sm" style={{ height: '160px' }}>
                        <span className="text-2xl">🚀</span>
                      </div>
                    )}
                    <CardHeader className="px-3 sm:px-4 py-2 sm:py-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-sm sm:text-base">{project.title}</h3>
                        <span className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">{project.dates}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="px-3 sm:px-4 pb-3 sm:pb-4 pt-0 flex flex-col flex-1">
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 mb-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-auto">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-[10px] sm:text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathons */}
        <section id="hackathons">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 18}>
              <h2 className="text-lg sm:text-xl font-bold">Hackathons</h2>
            </BlurFade>
            <div className="relative ml-3 sm:ml-4 border-l border-dashed pl-5 sm:pl-6">
              {DATA.hackathons.map((hackathon, id) => (
                <BlurFade key={hackathon.title} delay={BLUR_FADE_DELAY * 19 + id * 0.05}>
                  <div className="relative pb-6 sm:pb-8 last:pb-0">
                    <div className="absolute -left-8 sm:-left-10 flex size-6 sm:size-8 items-center justify-center rounded-full border bg-background">
                      <span className="text-xs font-bold">✦</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-sm sm:text-base">{hackathon.title}</h3>
                        {hackathon.win && (
                          <Badge variant="default" className="text-[10px] sm:text-xs">{hackathon.win}</Badge>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">{hackathon.dates} • {hackathon.location}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{hackathon.description}</p>
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 20}>
              <h2 className="text-lg sm:text-xl font-bold">Certifications</h2>
            </BlurFade>
            {DATA.certifications.map((cert, id) => (
              <BlurFade key={cert.name} delay={BLUR_FADE_DELAY * 21 + id * 0.05}>
                <div className="flex gap-3 sm:gap-4 items-center">
                  <Avatar className="size-8 sm:size-10 border bg-muted shrink-0">
                    <AvatarImage src={cert.logoUrl} alt={cert.issuer} className="object-contain" />
                    <AvatarFallback className="text-xs">{cert.issuer[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h3 className="font-medium text-xs sm:text-sm">{cert.name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{cert.issuer}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 21.5}>
              <h2 className="text-lg sm:text-xl font-bold">Leadership</h2>
            </BlurFade>
            {DATA.leadership.map((item, id) => (
              <BlurFade key={item.role} delay={BLUR_FADE_DELAY * 21.6 + id * 0.05}>
                <Card className="p-3 sm:p-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="font-semibold text-sm sm:text-base">{item.role}</h3>
                      <span className="text-xs text-muted-foreground">{item.period}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{item.organization}</p>
                    <p className="text-xs sm:text-sm mt-1">{item.description}</p>
                  </div>
                </Card>
              </BlurFade>
            ))}
          </div>
        </section>

        {/* Gallery - Fun Section */}
        <section id="gallery">
          <div className="flex flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 22}>
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Not just code,</p>
                <h2 className="text-2xl sm:text-3xl font-bold">I&apos;m a cool guy too</h2>
              </div>
            </BlurFade>

            {/* Desktop Grid */}
            <BlurFade delay={BLUR_FADE_DELAY * 22.5}>
              <div className="hidden md:grid grid-cols-3 gap-3">
                <div className="space-y-3">
                  <div className="relative h-[250px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img1.png" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative h-[300px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img2.png" alt="" fill className="object-cover" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="relative h-[300px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img3.png" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative h-[250px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img4.png" alt="" fill className="object-cover" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="relative h-[250px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img5.jpg" alt="" fill className="object-cover" />
                  </div>
                  <div className="relative h-[300px] rounded-xl overflow-hidden">
                    <Image src="/gallery/img6.png" alt="" fill className="object-cover" />
                  </div>
                </div>
              </div>

              {/* Mobile Grid */}
              <div className="grid md:hidden grid-cols-2 gap-2">
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img1.png" alt="" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img2.png" alt="" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img3.png" alt="" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img4.png" alt="" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img5.jpg" alt="" fill className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src="/gallery/img6.png" alt="" fill className="object-cover" />
                </div>
              </div>
            </BlurFade>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 text-center px-2">
            <BlurFade delay={BLUR_FADE_DELAY * 23}>
              <Badge variant="secondary" className="text-xs sm:text-sm">Contact</Badge>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 24}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold tracking-tighter">
                Get in Touch
              </h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 25}>
              <p className="text-muted-foreground max-w-[600px] text-sm sm:text-base">
                Open to discussing product roles, healthcare tech, or interesting opportunities.
                Reach out at{" "}
                <a href={`mailto:${DATA.contact.email}`} className="text-primary hover:underline break-all">
                  {DATA.contact.email}
                </a>
              </p>
            </BlurFade>
          </div>
        </section>
      </div>

      {/* Bottom Dock */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-1 sm:gap-3 rounded-full border border-border/50 bg-background/90 backdrop-blur-xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-2xl">
          <Link
            href="#hero"
            className="p-2 sm:p-2.5 rounded-full hover:bg-muted transition-all hover:scale-110 active:scale-95"
            title="Home"
          >
            <HomeIcon className="size-4 sm:size-5" />
          </Link>

          <Link
            href="#projects"
            className="p-2 sm:p-2.5 rounded-full hover:bg-muted transition-all hover:scale-110 active:scale-95"
            title="Projects"
          >
            <FileText className="size-4 sm:size-5" />
          </Link>

          <div className="w-px h-5 sm:h-6 bg-border/50 mx-1" />

          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-2.5 rounded-full hover:bg-muted transition-all hover:scale-110 active:scale-95"
            title="LinkedIn"
          >
            <DATA.contact.social.LinkedIn.icon />
          </a>

          <a
            href={DATA.contact.social.Email.url}
            className="p-2 sm:p-2.5 rounded-full hover:bg-muted transition-all hover:scale-110 active:scale-95"
            title="Email"
          >
            <Mail className="size-4 sm:size-5" />
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}
