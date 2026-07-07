import {
  Zap,
  Mail,
  FileText,
  Settings,
  Clock,
  Target,
  Download,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROBLEMS = [
  {
    title: "Manual grind",
    description: "Manually applying to hundreds of jobs eats up your entire day.",
  },
  {
    title: "Missed opportunities",
    description: "Newly posted jobs disappear before you even see them.",
  },
  {
    title: "Repetitive work",
    description: "Sending the same application over and over is exhausting.",
  },
  {
    title: "Hours wasted",
    description: "Spending hours every day on applications instead of interview prep.",
  },
  {
    title: "Low response rate",
    description: "Late applications get buried — recruiters never see your profile.",
  },
] as const;

export const SOLUTION_STEPS = [
  "Install the LetItApply application on your machine.",
  "Add your resume and professional details.",
  "Select preferred roles, locations, and work mode.",
  "Add your experience level and key skills.",
  "Connect your email for automated outreach.",
  "Click Start — and let the automation take over.",
  "The app continuously monitors newly posted jobs.",
  "Relevant openings are detected and applied to instantly.",
  "Professional application emails are generated and sent.",
  "Everything runs silently in the background.",
] as const;

export const FEATURES: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Target,
    title: "Automatic Job Applications",
    description: "Continuously applies to relevant jobs matching your preferences.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "New job postings are detected quickly, increasing your chances of being among the first applicants.",
  },
  {
    icon: Mail,
    title: "AI Email Generation",
    description: "Automatically generates professional, personalized application emails.",
  },
  {
    icon: FileText,
    title: "Resume Attachment",
    description: "Automatically attaches your latest resume to every application.",
  },
  {
    icon: Settings,
    title: "Custom Job Preferences",
    description:
      "Filter by role, location, experience, skills, and work mode — your rules, your way.",
  },
  {
    icon: Clock,
    title: "Runs in Background",
    description: "No manual work required. Set it up once and let it run 24/7.",
  },
  {
    icon: TrendingUp,
    title: "High Interview Potential",
    description:
      "Being among the earliest applicants improves visibility with recruiters.",
  },
  {
    icon: Download,
    title: "Easy Setup",
    description: "Download. Install. Configure once. Done.",
  },
];

export const HOW_IT_WORKS = [
  { step: 1, title: "Purchase", description: "Choose the plan that fits your needs." },
  { step: 2, title: "Download", description: "Get the application on your machine." },
  { step: 3, title: "Setup", description: "Configure preferences, resume, and email." },
  { step: 4, title: "Run", description: "Launch the app and let it work for you." },
  {
    step: 5,
    title: "Applications Sent",
    description: "Jobs are found and applied to automatically.",
  },
  {
    step: 6,
    title: "Interview Calls",
    description: "Receive interview invitations while you focus on prep.",
  },
] as const;

export const PRICING_PLANS = [
  {
    name: "DIY Plan",
    price: "₹199",
    period: "/month",
    description: "Best for developers who want full control.",
    features: [
      "Source Code",
      "Complete Setup Guide",
      "Documentation",
      "Installation Support",
      "Updates",
      "Email Support",
    ],
    cta: "Buy DIY Plan",
    popular: false,
  },
  {
    name: "Done For You",
    price: "₹249",
    period: "/month",
    description: "We handle everything so you can focus on interviews.",
    features: [
      "Everything in DIY",
      "Complete End-to-End Installation",
      "Configuration & Setup Assistance",
      "Priority Support",
      "Ongoing support until subscription ends",
    ],
    cta: "Get Started",
    popular: true,
  },
] as const;

export const WHY_CHOOSE = [
  "Early job applications",
  "Full automation",
  "Massive time savings",
  "Minimal effort required",
  "Easy one-time setup",
  "Professional AI emails",
  "Regular product updates",
  "Affordable pricing",
  "Dedicated support team",
] as const;

export const COMPARISON_ROWS = [
  { feature: "Hours Required", manual: "4–6 hrs/day", letitapply: "< 5 min setup" },
  { feature: "Applications Per Day", manual: "10–20", letitapply: "50–100+" },
  { feature: "Speed", manual: "Hours behind", letitapply: "Minutes after posting" },
  { feature: "Automation", manual: "None", letitapply: "Fully automated" },
  { feature: "Resume Handling", manual: "Manual attach", letitapply: "Auto-attached" },
  { feature: "Email Sending", manual: "Copy-paste", letitapply: "AI-generated" },
  { feature: "Consistency", manual: "Inconsistent", letitapply: "24/7 consistent" },
  {
    feature: "Interview Opportunity",
    manual: "Low visibility",
    letitapply: "Early applicant advantage",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Software Engineer",
    location: "Bangalore",
    quote:
      "I went from spending 4 hours a day on applications to zero. Got 3 interview calls in my first week with LetItApply.",
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    role: "Product Manager",
    location: "Mumbai",
    quote:
      "The automation is incredible. I was among the first applicants for roles I actually wanted. Worth every rupee.",
    avatar: "RM",
  },
  {
    name: "Ananya Reddy",
    role: "Data Analyst",
    location: "Hyderabad",
    quote:
      "Setup took 10 minutes. The Done For You plan was perfect — they installed everything and I just watched applications go out.",
    avatar: "AR",
  },
  {
    name: "Vikram Singh",
    role: "Full Stack Developer",
    location: "Pune",
    quote:
      "Finally a tool that understands job hunting in India. Professional emails, fast applications, real results.",
    avatar: "VS",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How does it work?",
    answer:
      "LetItApply runs on your machine, monitors job boards for new postings matching your preferences, and automatically submits applications with AI-generated emails and your resume attached.",
  },
  {
    question: "Is it safe?",
    answer:
      "Yes. Your data stays on your machine. We never store your credentials or personal information on external servers. You maintain full control.",
  },
  {
    question: "Can I customize job preferences?",
    answer:
      "Absolutely. You can filter by role, location, experience level, skills, work mode (remote/hybrid/onsite), and more.",
  },
  {
    question: "Can I stop anytime?",
    answer:
      "Yes. There are no long-term contracts. Cancel your subscription at any time and the application stops applying on your behalf.",
  },
  {
    question: "Do you provide support?",
    answer:
      "Yes. DIY plan includes email support. Done For You plan includes priority support with ongoing assistance throughout your subscription.",
  },
  {
    question: "Do you install everything?",
    answer:
      "With the Done For You plan, our team handles complete end-to-end installation, configuration, and setup assistance.",
  },
  {
    question: "Is the subscription monthly?",
    answer:
      "Yes. Both plans are billed monthly. You can upgrade, downgrade, or cancel at any time.",
  },
  {
    question: "How quickly does it apply?",
    answer:
      "LetItApply detects new job postings within minutes and submits applications automatically — often before most candidates even see the listing.",
  },
] as const;

export const TRUST_STATS = [
  { label: "Applications Submitted", value: 12500, suffix: "+" },
  { label: "Active Users", value: 2400, suffix: "+" },
  { label: "Interview Calls Generated", value: 890, suffix: "+" },
  { label: "Hours Saved", value: 48000, suffix: "+" },
] as const;

export const FOOTER_LINKS = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
