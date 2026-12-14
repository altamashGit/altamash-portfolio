import { Cloud, Terminal, Monitor, Activity } from 'lucide-react';
import { CONFIG } from './config';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
  imageAlt?: string;
  category: 'AWS' | 'DevOps' | 'FullStack';
}

// Public assets must respect the GitHub Pages base path (/altamash-portfolio/).
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "SkillPulse — Three-Tier ECS Fargate Platform",
    description: "Cloud-native three-tier application on ECS Fargate across multiple AZs: ALB path-based routing (/ frontend Nginx, /api/* Go backend), RDS MySQL in isolated DB subnets, ACM HTTPS, Secrets Manager runtime injection, least-privilege IAM, CloudWatch logs, and GitHub Actions CI/CD with ECR image versioning and rolling updates.",
    tags: ["ECS Fargate", "ALB", "RDS MySQL", "Secrets Manager", "GitHub Actions"],
    githubUrl: "https://github.com/altamashGit/production-grade-ecs-devops",
    demoUrl: "https://skillpulse.altamash.cloud",
    image: asset("skillpulse-architecture.svg"),
    imageAlt: "SkillPulse architecture: ALB path routing to frontend and backend ECS Fargate services, RDS MySQL in private subnets, Secrets Manager",
    category: "AWS"
  },
  {
    id: 2,
    title: "QuickBite — Cloud-Native 3-Tier Food Ordering Platform",
    description: "Node.js, Express, and MongoDB application containerized with Docker and Docker Compose, served through Nginx on AWS EC2, with Prometheus metrics and Grafana dashboards for observability.",
    tags: ["Node.js", "MongoDB", "Docker Compose", "Nginx", "Prometheus", "Grafana"],
    githubUrl: CONFIG.GITHUB_PROFILE,
    image: asset("quickbite-architecture.svg"),
    imageAlt: "QuickBite architecture: Nginx reverse proxy, Node.js and Express API, MongoDB, Prometheus and Grafana monitoring on EC2",
    category: "FullStack"
  },
  {
    id: 3,
    title: "Static Website — S3, CloudFront, Route 53, Terraform",
    description: "Secure static hosting with a private S3 origin, CloudFront CDN, ACM HTTPS, Origin Access Control, Route 53 custom-domain routing, and automated file upload — fully provisioned with Terraform.",
    tags: ["S3", "CloudFront", "Route 53", "ACM", "Terraform"],
    githubUrl: "https://github.com/altamashGit/Terraform-AWS-IAC/tree/main/terraform-aws-s3-static-website-cloudfront-route53",
    image: asset("static-website-architecture.svg"),
    imageAlt: "Static website architecture: Route 53 to CloudFront with ACM HTTPS and Origin Access Control to a private S3 bucket, all provisioned by Terraform",
    category: "AWS"
  },
  {
    id: 4,
    title: "Native AWS CI/CD — CodeBuild to ECS Fargate",
    description: "Serverless pipeline built inside AWS: CodePipeline orchestration, CodeBuild Docker builds via buildspec, ECR image tagging, ECS Fargate deployment behind an ALB with ACM HTTPS and Route 53, IAM service roles instead of stored credentials, CloudWatch logging.",
    tags: ["CodeBuild", "CodePipeline", "ECR", "ECS Fargate", "IAM"],
    githubUrl: "https://github.com/altamashGit/aws_code_build_CI-CD_project",
    image: asset("codebuild-architecture.svg"),
    imageAlt: "Native AWS CI/CD architecture: GitHub to CodePipeline and CodeBuild, images to ECR, deployment to ECS Fargate behind an ALB",
    category: "DevOps"
  },
  {
    id: 5,
    title: "Serverless Container Deployment — ECR, ECS, ALB",
    description: "Containerized application deployed on ECS Fargate with images in Amazon ECR, ALB traffic distribution, security groups, IAM task execution roles, and rolling updates.",
    tags: ["Docker", "ECR", "ECS Fargate", "ALB", "IAM Roles"],
    githubUrl: "https://github.com/altamashGit/ECR-ECS-Project--aws-ecs-fargate-project-",
    image: asset("ecs-fargate-architecture.svg"),
    imageAlt: "Serverless container deployment: Docker image pushed to ECR, ECS Fargate service in private subnets behind an Application Load Balancer",
    category: "AWS"
  },
  {
    id: 6,
    title: "Terraform AWS Infrastructure as Code",
    description: "Five documented Terraform projects: S3 bucket deployment, remote backend with S3 + DynamoDB state locking, EC2 Nginx with user_data bootstrap, EC2 with AMI data sources, and the S3/CloudFront/Route 53 static website — each with architecture diagrams and deployment evidence.",
    tags: ["Terraform", "VPC", "EC2", "S3", "DynamoDB"],
    githubUrl: "https://github.com/altamashGit/Terraform-AWS-IAC",
    image: asset("terraform-architecture.svg"),
    imageAlt: "Terraform AWS IaC: VPC networking, EC2 with Nginx, S3 and DynamoDB remote state locking, S3 and CloudFront static hosting",
    category: "DevOps"
  },
  {
    id: 7,
    title: "Blue-Green Deployment — Elastic Beanstalk",
    description: "Zero-downtime release strategy with two environments — Blue (Python Flask, live) and Green (Node.js Express, new version) — validated separately, then cut over by swapping environment URLs at the DNS level, with instant rollback by swapping back.",
    tags: ["Elastic Beanstalk", "Blue-Green", "Flask", "Node.js", "IAM"],
    githubUrl: "https://github.com/altamashGit/aws-elastic-beanstalk-blue-green-deployment",
    image: asset("blue-green-architecture.svg"),
    imageAlt: "Blue-Green deployment on Elastic Beanstalk: blue Python Flask environment live, green Node.js environment tested, then environment URL swap with instant rollback",
    category: "AWS"
  },
  {
    id: 8,
    title: "DevSecOps Pipeline — GitHub Actions to EC2",
    description: "End-to-end pipeline for a Flask app: lint → test → artifact → Trivy image vulnerability scan → Docker push → manual approval gate (GitHub Environment protection) → deploy to AWS EC2. Non-root container user and secrets kept in GitHub Actions Secrets.",
    tags: ["GitHub Actions", "Trivy", "Docker", "EC2", "DevSecOps"],
    githubUrl: "https://github.com/altamashGit/DevSecOps-Git-Action-CI-CD",
    image: asset("devsecops-architecture.svg"),
    imageAlt: "DevSecOps pipeline: git push triggers lint and tests, Trivy image scan, manual approval gate, then Docker deployment to AWS EC2",
    category: "DevOps"
  },
  {
    id: 9,
    title: "More from GitHub & LinkedIn",
    description: "Secure Access to Private EC2 via OpenVPN (zero-trust style private access pattern), LAMP WordPress on EC2 with RDS MySQL, React + Django full-stack containerized with Nginx reverse proxy on Terraform-provisioned EC2, and Terraform multi-resource / AWS multi-region IaC (ongoing).",
    tags: ["OpenVPN", "WordPress", "React", "Django", "Terraform"],
    githubUrl: "https://github.com/altamashGit/AWS-OpenVPN-Private-EC2-Access",
    demoUrl: CONFIG.LINKEDIN_URL,
    category: "DevOps"
  }
];

export interface ExperienceItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  points: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    role: "DevOps Intern",
    organization: "Davine Technology",
    period: "Jul 2026 – Oct 2026",
    points: [
      "Containerized applications with Docker and multi-stage builds.",
      "Worked on CI/CD pipelines and Amazon ECR / ECS Fargate deployment concepts.",
      "Documentation and troubleshooting across cloud and container workloads."
    ],
    tags: ["Docker", "CI/CD", "Amazon ECR", "ECS Fargate", "Linux"]
  },
  {
    id: 2,
    role: "DevOps Community Volunteer",
    organization: "TrainWithShubham",
    period: "Apr 2025 – Present",
    points: [
      "Supporting 8,500+ learners in live sessions and community troubleshooting.",
      "Helping with AWS, Docker, Kubernetes, and Linux questions and hands-on labs."
    ],
    tags: ["AWS", "Docker", "Kubernetes (community troubleshooting)", "Linux"]
  }
];

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  detail?: string;
  verifyUrl: string;
  verifyLabel: string;
  featured?: boolean;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    detail: "SAA-C03 · Jul 2025",
    verifyUrl: "https://www.credly.com/badges/ef21bf9c-5a1f-426b-9028-bb160b8db17a/public_url",
    verifyLabel: "Verify on Credly",
    featured: true
  },
  {
    id: 2,
    title: "Docker Training Course for the Absolute Beginner",
    issuer: "KodeKloud",
    verifyUrl: "https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner?certificate_id=5c53b9ba-5fad-4399-b9a3-0f647599c10e",
    verifyLabel: "Verify Certificate"
  },
  {
    id: 3,
    title: "DevOps Prerequisite Course",
    issuer: "KodeKloud",
    verifyUrl: "https://kodekloud.com/courses/devops-pre-requisite-course?certificate_id=42750d73-b09a-49db-8396-8742541f70ac",
    verifyLabel: "Verify Certificate"
  },
  {
    id: 4,
    title: "Shell Scripts for Beginners",
    issuer: "KodeKloud",
    verifyUrl: "https://kodekloud.com/courses/shell-scripts-for-beginners?certificate_id=66ecfdd8-d9b9-405e-8faf-8589f283eb57",
    verifyLabel: "Verify Certificate"
  },
  {
    id: 5,
    title: "Git for Beginners",
    issuer: "KodeKloud",
    verifyUrl: "https://kodekloud.com/courses/git-for-beginners?certificate_id=62a2758b-85a6-48d5-9282-0b00276da260",
    verifyLabel: "Verify Certificate"
  },
  {
    id: 6,
    title: "Jenkins for Beginners",
    issuer: "KodeKloud",
    verifyUrl: "https://kodekloud.com/courses/jenkins-for-beginners?certificate_id=ea2fcf6f-3c5d-4b11-88e9-3f8eefe445c0",
    verifyLabel: "Verify Certificate"
  }
];

export const SKILLS = [
  {
    category: "Cloud (AWS)",
    icon: <Cloud className="w-5 h-5" />,
    items: ["EC2", "VPC", "IAM", "S3", "RDS MySQL", "ECS Fargate", "ECR", "ALB", "CloudFront", "Route 53", "CloudWatch", "Secrets Manager", "ACM"]
  },
  {
    category: "CI/CD & Automation",
    icon: <Terminal className="w-5 h-5" />,
    items: ["GitHub Actions", "AWS CodeBuild", "CodePipeline", "Jenkins (training)", "Terraform", "AWS CLI"]
  },
  {
    category: "Containers",
    icon: <Activity className="w-5 h-5" />,
    items: ["Docker", "Docker Compose", "Multi-stage builds", "ECS Exec", "Kubernetes (community troubleshooting)"]
  },
  {
    category: "Monitoring & OS",
    icon: <Monitor className="w-5 h-5" />,
    items: ["Prometheus", "Grafana", "CloudWatch Logs", "Linux (Ubuntu)", "Bash", "YAML", "Nginx", "TCP/IP"]
  }
];

export const SOCIAL_LINKS = {
  github: CONFIG.GITHUB_PROFILE,
  linkedin: CONFIG.LINKEDIN_URL,
  email: CONFIG.EMAIL,
  resume: CONFIG.RESUME_PATH
};
