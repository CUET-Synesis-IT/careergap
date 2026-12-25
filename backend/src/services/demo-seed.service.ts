import crypto from "node:crypto";
import type { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

export const DEMO_USER_EMAIL = "user@careergap.demo";
export const DEMO_REVIEWER_EMAIL = "reviewer@careergap.demo";
export const DEMO_ADMIN_EMAIL = "admin@careergap.demo";

export const PROTECTED_DEMO_EMAILS = [
  DEMO_USER_EMAIL,
  DEMO_REVIEWER_EMAIL,
  DEMO_ADMIN_EMAIL,
] as const;

export const CAREER_SEEDS = [
  {
    slug: "backend_engineer",
    name: "Backend Engineer (Node.js)",
    description:
      "Builds server-side applications, APIs, databases, distributed systems, and backend infrastructure.",
    profile: {
      skills: [
        { name: "Node.js", importance: "HIGH" },
        { name: "TypeScript", importance: "HIGH" },
        { name: "JavaScript", importance: "HIGH" },
        { name: "REST API", importance: "HIGH" },
        { name: "API Design", importance: "HIGH" },
        { name: "SQL", importance: "HIGH" },
        { name: "PostgreSQL", importance: "HIGH" },
        { name: "Database Design", importance: "HIGH" },
        { name: "Authentication & Authorization", importance: "HIGH" },
        { name: "System Design", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "Docker", importance: "MEDIUM" },
        { name: "Redis", importance: "MEDIUM" },
        { name: "Testing", importance: "MEDIUM" },
        { name: "Message Queues", importance: "MEDIUM" },
        { name: "Microservices", importance: "MEDIUM" },
        { name: "Linux", importance: "MEDIUM" },
        { name: "Backend Security", importance: "HIGH" },
      ],
    },
  },
  {
    slug: "frontend_engineer",
    name: "Frontend Engineer",
    description:
      "Builds responsive, accessible, performant, and interactive web applications.",
    profile: {
      skills: [
        { name: "JavaScript", importance: "HIGH" },
        { name: "TypeScript", importance: "HIGH" },
        { name: "React", importance: "HIGH" },
        { name: "Next.js", importance: "HIGH" },
        { name: "HTML", importance: "HIGH" },
        { name: "CSS", importance: "HIGH" },
        { name: "Responsive Design", importance: "HIGH" },
        { name: "Web Accessibility", importance: "HIGH" },
        { name: "State Management", importance: "HIGH" },
        { name: "REST API Integration", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "Testing", importance: "MEDIUM" },
        { name: "Tailwind CSS", importance: "MEDIUM" },
        { name: "Web Performance", importance: "MEDIUM" },
        { name: "Browser DevTools", importance: "MEDIUM" },
        { name: "UI Component Design", importance: "MEDIUM" },
      ],
    },
  },
  {
    slug: "ai_ml_engineer",
    name: "AI/ML Engineer",
    description:
      "Builds machine learning systems, AI applications, data pipelines, and model-powered software.",
    profile: {
      skills: [
        { name: "Python", importance: "HIGH" },
        { name: "Machine Learning", importance: "HIGH" },
        { name: "Deep Learning", importance: "HIGH" },
        { name: "PyTorch", importance: "HIGH" },
        { name: "Scikit-learn", importance: "HIGH" },
        { name: "NumPy", importance: "HIGH" },
        { name: "Pandas", importance: "HIGH" },
        { name: "Data Preprocessing", importance: "HIGH" },
        { name: "Model Evaluation", importance: "HIGH" },
        { name: "TensorFlow", importance: "MEDIUM" },
        { name: "SQL", importance: "MEDIUM" },
        { name: "Git", importance: "HIGH" },
        { name: "Docker", importance: "MEDIUM" },
        { name: "MLOps", importance: "HIGH" },
        { name: "Model Deployment", importance: "HIGH" },
        { name: "NLP", importance: "MEDIUM" },
        { name: "Computer Vision", importance: "MEDIUM" },
        { name: "Cloud AI Services", importance: "MEDIUM" },
      ],
    },
  },
  {
    slug: "devops_engineer",
    name: "DevOps Engineer",
    description:
      "Builds and maintains deployment pipelines, cloud infrastructure, automation, monitoring, and reliable systems.",
    profile: {
      skills: [
        { name: "Linux", importance: "HIGH" },
        { name: "Docker", importance: "HIGH" },
        { name: "Kubernetes", importance: "HIGH" },
        { name: "CI/CD", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "Cloud Computing", importance: "HIGH" },
        { name: "AWS", importance: "HIGH" },
        { name: "Terraform", importance: "HIGH" },
        { name: "Infrastructure as Code", importance: "HIGH" },
        { name: "Networking", importance: "HIGH" },
        { name: "Bash", importance: "MEDIUM" },
        { name: "Monitoring & Observability", importance: "HIGH" },
        { name: "Logging", importance: "MEDIUM" },
        { name: "System Design", importance: "HIGH" },
        { name: "DevOps Security", importance: "HIGH" },
        { name: "Azure", importance: "LOW" },
        { name: "Ansible", importance: "MEDIUM" },
        { name: "Prometheus", importance: "MEDIUM" },
      ],
    },
  },
  {
    slug: "data_engineer",
    name: "Data Engineer",
    description:
      "Builds data pipelines, data platforms, warehouses, transformation systems, and reliable data infrastructure.",
    profile: {
      skills: [
        { name: "Python", importance: "HIGH" },
        { name: "SQL", importance: "HIGH" },
        { name: "PostgreSQL", importance: "HIGH" },
        { name: "ETL", importance: "HIGH" },
        { name: "ELT", importance: "HIGH" },
        { name: "Data Pipelines", importance: "HIGH" },
        { name: "Data Warehousing", importance: "HIGH" },
        { name: "Data Modeling", importance: "HIGH" },
        { name: "Apache Spark", importance: "HIGH" },
        { name: "Apache Airflow", importance: "HIGH" },
        { name: "Data Transformation", importance: "HIGH" },
        { name: "Data Quality", importance: "HIGH" },
        { name: "Distributed Data Processing", importance: "MEDIUM" },
        { name: "Docker", importance: "MEDIUM" },
        { name: "Git", importance: "HIGH" },
        { name: "AWS", importance: "MEDIUM" },
        { name: "Kafka", importance: "MEDIUM" },
        { name: "Data Lake", importance: "MEDIUM" },
      ],
    },
  },
  {
    slug: "fullstack_engineer",
    name: "Full-Stack Engineer",
    description:
      "Designs and builds end-to-end web applications across frontend interfaces, backend APIs, databases, and cloud deployments.",
    profile: {
      skills: [
        { name: "JavaScript", importance: "HIGH" },
        { name: "TypeScript", importance: "HIGH" },
        { name: "React", importance: "HIGH" },
        { name: "Next.js", importance: "HIGH" },
        { name: "Node.js", importance: "HIGH" },
        { name: "Express.js", importance: "HIGH" },
        { name: "REST API", importance: "HIGH" },
        { name: "SQL", importance: "HIGH" },
        { name: "PostgreSQL", importance: "HIGH" },
        { name: "Authentication & Authorization", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "HTML", importance: "MEDIUM" },
        { name: "CSS", importance: "MEDIUM" },
        { name: "Tailwind CSS", importance: "MEDIUM" },
        { name: "Docker", importance: "MEDIUM" },
        { name: "Redis", importance: "MEDIUM" },
        { name: "Testing", importance: "MEDIUM" },
        { name: "CI/CD", importance: "LOW" },
      ],
    },
  },
  {
    slug: "mobile_engineer",
    name: "Mobile Engineer",
    description:
      "Builds cross-platform and native mobile applications with smooth UX, offline reliability, and store deployment.",
    profile: {
      skills: [
        { name: "React Native", importance: "HIGH" },
        { name: "Flutter", importance: "MEDIUM" },
        { name: "TypeScript", importance: "HIGH" },
        { name: "JavaScript", importance: "HIGH" },
        { name: "Mobile UI/UX", importance: "HIGH" },
        { name: "State Management", importance: "HIGH" },
        { name: "REST API Integration", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "iOS Development", importance: "MEDIUM" },
        { name: "Android Development", importance: "MEDIUM" },
        { name: "Local Storage", importance: "MEDIUM" },
        { name: "Push Notifications", importance: "MEDIUM" },
        { name: "App Performance", importance: "HIGH" },
        { name: "Testing", importance: "MEDIUM" },
        { name: "App Store Deployment", importance: "MEDIUM" },
        { name: "Authentication & Authorization", importance: "LOW" },
      ],
    },
  },
  {
    slug: "cloud_engineer",
    name: "Cloud Engineer",
    description:
      "Architects, provisions, secures, and optimizes scalable cloud infrastructure and managed services.",
    profile: {
      skills: [
        { name: "AWS", importance: "HIGH" },
        { name: "Cloud Architecture", importance: "HIGH" },
        { name: "Linux", importance: "HIGH" },
        { name: "Networking", importance: "HIGH" },
        { name: "Docker", importance: "HIGH" },
        { name: "Kubernetes", importance: "HIGH" },
        { name: "Terraform", importance: "HIGH" },
        { name: "IAM & Cloud Security", importance: "HIGH" },
        { name: "CI/CD", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "Monitoring & Observability", importance: "MEDIUM" },
        { name: "Serverless", importance: "MEDIUM" },
        { name: "Cost Optimization", importance: "MEDIUM" },
        { name: "Bash", importance: "MEDIUM" },
        { name: "Google Cloud", importance: "LOW" },
        { name: "Azure", importance: "LOW" },
      ],
    },
  },
  {
    slug: "qa_sdet_engineer",
    name: "QA / SDET Engineer",
    description:
      "Designs automated test suites, API and end-to-end tests, and quality pipelines to ensure reliable software releases.",
    profile: {
      skills: [
        { name: "Test Automation", importance: "HIGH" },
        { name: "Playwright", importance: "HIGH" },
        { name: "Cypress", importance: "MEDIUM" },
        { name: "Selenium", importance: "MEDIUM" },
        { name: "API Testing", importance: "HIGH" },
        { name: "JavaScript", importance: "HIGH" },
        { name: "TypeScript", importance: "HIGH" },
        { name: "Unit Testing", importance: "HIGH" },
        { name: "Integration Testing", importance: "HIGH" },
        { name: "Git", importance: "HIGH" },
        { name: "CI/CD", importance: "HIGH" },
        { name: "SQL", importance: "MEDIUM" },
        { name: "Performance Testing", importance: "MEDIUM" },
        { name: "Bug Tracking", importance: "MEDIUM" },
        { name: "Test Planning", importance: "HIGH" },
        { name: "Docker", importance: "LOW" },
      ],
    },
  },
  {
    slug: "cybersecurity_engineer",
    name: "Cybersecurity Engineer",
    description:
      "Protects applications, networks, and cloud systems through threat modeling, vulnerability management, and security engineering.",
    profile: {
      skills: [
        { name: "Network Security", importance: "HIGH" },
        { name: "Application Security", importance: "HIGH" },
        { name: "OWASP Top 10", importance: "HIGH" },
        { name: "Linux", importance: "HIGH" },
        { name: "Authentication & Authorization", importance: "HIGH" },
        { name: "Cryptography", importance: "MEDIUM" },
        { name: "Vulnerability Assessment", importance: "HIGH" },
        { name: "Penetration Testing", importance: "MEDIUM" },
        { name: "Cloud Security", importance: "HIGH" },
        { name: "SIEM", importance: "MEDIUM" },
        { name: "Incident Response", importance: "HIGH" },
        { name: "Threat Modeling", importance: "HIGH" },
        { name: "Python", importance: "MEDIUM" },
        { name: "Docker", importance: "LOW" },
        { name: "Git", importance: "MEDIUM" },
        { name: "Security Auditing", importance: "MEDIUM" },
      ],
    },
  },
] as const;

const SAMPLE_RESUME_TEXT = [
  "Alex Morgan",
  "Software Engineer | alex.morgan@example.com | github.com/alexmorgan",
  "",
  "SUMMARY",
  "Full-stack software engineer with 3 years of experience building scalable web applications and REST APIs using Node.js, TypeScript, React, Next.js, and PostgreSQL.",
  "",
  "TECHNICAL SKILLS",
  "Languages: TypeScript, JavaScript, SQL",
  "Backend: Node.js, Express.js, REST API, API Design, PostgreSQL, Database Design, Redis, Authentication & Authorization",
  "Frontend: React, Next.js, HTML, CSS, Tailwind CSS",
  "DevOps & Tools: Docker, Git, Linux, Testing",
  "",
  "EXPERIENCE",
  "Software Engineer — Acme Cloud Solutions (2023 - Present)",
  "- Designed and maintained REST APIs using Node.js, TypeScript, and Express.js serving 50k+ monthly active users.",
  "- Modeled PostgreSQL schemas and added Redis caching to reduce P95 endpoint latency by 40%.",
  "- Built responsive dashboard interfaces in React, Next.js, and Tailwind CSS.",
  "- Containerized microservices with Docker on Linux and implemented JWT authentication and role-based access control.",
  "- Wrote automated unit and integration tests and collaborated using Git workflows.",
  "",
  "EDUCATION",
  "B.Sc. in Computer Science and Engineering",
].join("\n");

export interface SeedDemoResult {
  careersCount: number;
  seededSampleAnalyses: boolean;
}

export async function seedDemoData(prisma: PrismaClient): Promise<SeedDemoResult> {
  for (const career of CAREER_SEEDS) {
    await prisma.career.upsert({
      where: { slug: career.slug },
      update: {
        name: career.name,
        description: career.description,
        profile: { skills: [...career.profile.skills] },
      },
      create: {
        slug: career.slug,
        name: career.name,
        description: career.description,
        profile: { skills: [...career.profile.skills] },
      },
    });
  }

  const demoUserHash = await bcrypt.hash("DemoUser123!", 10);
  const demoReviewerHash = await bcrypt.hash("DemoReviewer123!", 10);
  const demoAdminHash = await bcrypt.hash("DemoAdmin123!", 10);

  const demoUser = await prisma.user.upsert({
    where: { email: DEMO_USER_EMAIL },
    update: {
      name: "Demo Candidate",
      passwordHash: demoUserHash,
      role: "USER",
      isActive: true,
    },
    create: {
      name: "Demo Candidate",
      email: DEMO_USER_EMAIL,
      passwordHash: demoUserHash,
      role: "USER",
      isActive: true,
    },
  });

  const demoReviewer = await prisma.user.upsert({
    where: { email: DEMO_REVIEWER_EMAIL },
    update: {
      name: "Demo Reviewer",
      passwordHash: demoReviewerHash,
      role: "REVIEWER",
      isActive: true,
    },
    create: {
      name: "Demo Reviewer",
      email: DEMO_REVIEWER_EMAIL,
      passwordHash: demoReviewerHash,
      role: "REVIEWER",
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: DEMO_ADMIN_EMAIL },
    update: {
      name: "Demo Admin",
      passwordHash: demoAdminHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    create: {
      name: "Demo Admin",
      email: DEMO_ADMIN_EMAIL,
      passwordHash: demoAdminHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });

  const envAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envAdminPassword = process.env.ADMIN_PASSWORD;

  if (envAdminEmail && envAdminPassword && envAdminEmail !== DEMO_ADMIN_EMAIL) {
    const envAdminHash = await bcrypt.hash(envAdminPassword, 10);
    await prisma.user.upsert({
      where: { email: envAdminEmail },
      update: {
        name: "Super Admin",
        passwordHash: envAdminHash,
        role: "SUPER_ADMIN",
        isActive: true,
      },
      create: {
        name: "Super Admin",
        email: envAdminEmail,
        passwordHash: envAdminHash,
        role: "SUPER_ADMIN",
        isActive: true,
      },
    });
  }

  let seededSampleAnalyses = false;
  const existingAnalysisCount = await prisma.analysis.count({
    where: { userId: demoUser.id },
  });

  if (existingAnalysisCount === 0) {
    const [backendCareer, fullstackCareer] = await Promise.all([
      prisma.career.findUnique({ where: { slug: "backend_engineer" } }),
      prisma.career.findUnique({ where: { slug: "fullstack_engineer" } }),
    ]);

    if (backendCareer && fullstackCareer) {
      const textHash = crypto
        .createHash("sha256")
        .update(SAMPLE_RESUME_TEXT, "utf8")
        .digest("hex");

      const sampleResume = await prisma.resume.create({
        data: {
          userId: demoUser.id,
          fileName: "Alex_Morgan_Resume.pdf",
          text: SAMPLE_RESUME_TEXT,
          textHash,
        },
      });

      const extractedSkills = [
        "Node.js",
        "TypeScript",
        "JavaScript",
        "Express.js",
        "REST API",
        "API Design",
        "SQL",
        "PostgreSQL",
        "Database Design",
        "Authentication & Authorization",
        "Git",
        "Docker",
        "Redis",
        "Testing",
        "Linux",
        "React",
        "Next.js",
        "HTML",
        "CSS",
        "Tailwind CSS",
      ];

      const aiBackendMatched = [
        "Node.js",
        "TypeScript",
        "JavaScript",
        "REST API",
        "API Design",
        "SQL",
        "PostgreSQL",
        "Database Design",
        "Authentication & Authorization",
        "Git",
        "Docker",
        "Redis",
        "Testing",
        "Linux",
      ];
      const aiBackendMissing = [
        "System Design",
        "Message Queues",
        "Microservices",
        "Backend Security",
      ];
      const finalBackendMatched = [...aiBackendMatched, "Microservices"];
      const finalBackendMissing = [
        "System Design",
        "Message Queues",
        "Backend Security",
      ];

      const completedAnalysis = await prisma.analysis.create({
        data: {
          userId: demoUser.id,
          resumeId: sampleResume.id,
          careerId: backendCareer.id,
          extractedSkills,
          aiMatchPercentage: 77.78,
          aiMatchedSkills: aiBackendMatched,
          aiMissingSkills: aiBackendMissing,
          finalMatchPercentage: 83.33,
          finalMatchedSkills: finalBackendMatched,
          finalMissingSkills: finalBackendMissing,
          status: "COMPLETED",
        },
      });

      const completedTask = await prisma.reviewTask.create({
        data: {
          analysisId: completedAnalysis.id,
          status: "COMPLETED",
          lockedById: demoReviewer.id,
          completedAt: new Date(),
        },
      });

      await prisma.review.create({
        data: {
          reviewTaskId: completedTask.id,
          reviewerId: demoReviewer.id,
          originalMatchPercentage: 77.78,
          originalMatchedSkills: aiBackendMatched,
          originalMissingSkills: aiBackendMissing,
          finalMatchPercentage: 83.33,
          finalMatchedSkills: finalBackendMatched,
          finalMissingSkills: finalBackendMissing,
          comment:
            "Verified resume experience with containerized microservices; added Microservices to matched skills. Strong backend foundation—focus next on System Design, Message Queues, and Backend Security.",
        },
      });

      const fullstackMatched = [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "REST API",
        "SQL",
        "PostgreSQL",
        "Authentication & Authorization",
        "Git",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Docker",
        "Redis",
        "Testing",
      ];
      const fullstackMissing = ["CI/CD"];

      const pendingAnalysis = await prisma.analysis.create({
        data: {
          userId: demoUser.id,
          resumeId: sampleResume.id,
          careerId: fullstackCareer.id,
          extractedSkills,
          aiMatchPercentage: 94.44,
          aiMatchedSkills: fullstackMatched,
          aiMissingSkills: fullstackMissing,
          status: "REVIEW",
        },
      });

      await prisma.reviewTask.create({
        data: {
          analysisId: pendingAnalysis.id,
          status: "OPEN",
        },
      });

      seededSampleAnalyses = true;
    }
  }

  return {
    careersCount: CAREER_SEEDS.length,
    seededSampleAnalyses,
  };
}
