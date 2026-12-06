// Single source for the /trust page. Keep every "in-place" claim true:
// only mark a control in place once it is live in production.
export type ControlStatus = "in-place" | "in-progress" | "planned";

export const TRUST_REVIEWED = "2 December 2026";

export const TRUST_COMPLIANCE: { name: string; status: ControlStatus; detail: string }[] = [
  {
    name: "SOC 2",
    status: "in-progress",
    detail:
      "Controls mapped to the AICPA Trust Services Criteria (Security). Independent audit planned.",
  },
  {
    name: "ISO/IEC 27001:2022",
    status: "in-progress",
    detail:
      "Controls mapped to Annex A. Information security management system being documented. Certification planned.",
  },
  {
    name: "Australian Privacy Principles",
    status: "in-place",
    detail:
      "Privacy Policy published under the Privacy Act 1988 (Cth), with Notifiable Data Breaches handling.",
  },
  {
    name: "AWS infrastructure",
    status: "in-place",
    detail:
      "Our hosting provider holds SOC 1, SOC 2, SOC 3 and ISO 27001 reports and IRAP assessments for AWS Sydney.",
  },
];

export type TrustControl = { name: string; status: ControlStatus; detail: string };
export type TrustControlGroup = {
  id: "infrastructure" | "product" | "data" | "organisation";
  title: string;
  controls: TrustControl[];
};

export const TRUST_CONTROL_GROUPS: TrustControlGroup[] = [
  {
    id: "infrastructure",
    title: "Infrastructure security",
    controls: [
      {
        name: "Australian data residency",
        status: "in-place",
        detail: "Deal data, documents and backups stored in AWS Sydney (ap-southeast-2).",
      },
      {
        name: "Encryption in transit",
        status: "in-place",
        detail:
          "TLS 1.2 or higher with HSTS from your browser to our edge, and on every call to AWS and third-party services.",
      },
      {
        name: "Encryption at rest",
        status: "in-place",
        detail: "AES-256 for the database, document storage and job queues.",
      },
      {
        name: "Private network",
        status: "in-place",
        detail:
          "The database has no public address, and application servers accept traffic only from our internal load balancer behind CloudFront.",
      },
      {
        name: "Encryption inside the private network",
        status: "planned",
        detail:
          "Extending TLS from our edge to the application servers, which today runs over the AWS network inside our private network.",
      },
      {
        name: "Secrets management",
        status: "in-place",
        detail: "Credentials held in AWS Secrets Manager, never in source code.",
      },
      {
        name: "Keyless deployments",
        status: "in-place",
        detail:
          "Releases deploy through short-lived GitHub OIDC credentials, with no stored cloud keys.",
      },
      {
        name: "Container vulnerability scanning",
        status: "in-place",
        detail: "Every application image is scanned when it is built.",
      },
      {
        name: "Web application firewall",
        status: "in-place",
        detail: "Managed attack rules, IP reputation and sign-in rate limits at the edge.",
      },
      {
        name: "Cloud audit logging and threat detection",
        status: "in-place",
        detail:
          "Tamper-evident AWS activity logs, threat detection and configuration monitoring with alerts.",
      },
    ],
  },
  {
    id: "product",
    title: "Product security",
    controls: [
      {
        name: "Role-based access",
        status: "in-place",
        detail: "Access by rooftop and role, with Global and Local Admin roles.",
      },
      {
        name: "Dealer data isolation",
        status: "in-place",
        detail: "Each dealer group sees only its own rooftops, deals and staff.",
      },
      {
        name: "Multi-factor authentication available",
        status: "in-place",
        detail:
          "Authenticator-app (TOTP) MFA with single-use backup codes for every staff account.",
      },
      {
        name: "MFA required for all staff",
        status: "in-progress",
        detail: "Making MFA mandatory, starting with administrators.",
      },
      {
        name: "Brute-force protection",
        status: "in-place",
        detail:
          "bcrypt password hashing, a 12-character minimum and temporary lockout after repeated failures.",
      },
      {
        name: "Session security",
        status: "in-place",
        detail: "Short-lived sessions, revoked on password change or deactivation.",
      },
      {
        name: "Security audit trail",
        status: "in-place",
        detail:
          "Sign-ins, MFA changes, password resets and admin access changes logged and kept 12 months.",
      },
      {
        name: "Automated testing on every change",
        status: "in-place",
        detail: "More than 850 automated backend checks run before each release.",
      },
      {
        name: "Independent penetration test",
        status: "planned",
        detail: "External test of the application and infrastructure.",
      },
    ],
  },
  {
    id: "data",
    title: "Data and privacy",
    controls: [
      {
        name: "Daily backups",
        status: "in-place",
        detail: "Automated daily database backups with point-in-time recovery.",
      },
      {
        name: "Long-term backups",
        status: "in-place",
        detail: "Monthly backups kept 12 months in a separate backup vault.",
      },
      {
        name: "Document retention",
        status: "in-place",
        detail: "Deal documents generally deleted after 30 days.",
      },
      {
        name: "Customer data deletion on exit",
        status: "planned",
        detail: "Documented deletion of a dealer group's data when it leaves, with confirmation.",
      },
      {
        name: "Data classification",
        status: "planned",
        detail: "Classification and handling rules for customer and personal data.",
      },
      {
        name: "Restore testing",
        status: "planned",
        detail: "Recovery from backup tested and recorded at least yearly.",
      },
    ],
  },
  {
    id: "organisation",
    title: "Organisational security",
    controls: [
      {
        name: "Change management",
        status: "in-place",
        detail: "Every change goes through a pull request with automated checks before release.",
      },
      {
        name: "Information security policies",
        status: "in-progress",
        detail: "Access control, change, incident, backup and vendor policies being written.",
      },
      {
        name: "Incident response plan",
        status: "in-progress",
        detail: "Documented response, customer notification and Notifiable Data Breaches steps.",
      },
      {
        name: "Subprocessor register",
        status: "in-place",
        detail: "Published below and kept current.",
      },
      {
        name: "Access reviews",
        status: "planned",
        detail: "Quarterly review of who can reach production, code and customer data.",
      },
      {
        name: "Business continuity and disaster recovery",
        status: "planned",
        detail: "Continuity plan with a yearly test.",
      },
      {
        name: "Security awareness training",
        status: "planned",
        detail: "Yearly training for everyone with system access.",
      },
    ],
  },
];

export const TRUST_SUBPROCESSORS: { name: string; purpose: string; data: string }[] = [
  {
    name: "Amazon Web Services",
    purpose: "Application hosting, database, document storage and backups (Sydney)",
    data: "All platform data",
  },
  {
    name: "Microsoft 365",
    purpose: "Contract-of-sale mailbox intake and customer emails, when enabled for a dealer group",
    data: "Contracts and customer contact details",
  },
  {
    name: "ClickSend",
    purpose: "Customer SMS for the document portal (optional add-on)",
    data: "Customer name and mobile number",
  },
  {
    name: "DocuSign",
    purpose: "Electronic signing (optional add-on)",
    data: "Documents sent for signature",
  },
  { name: "GitHub", purpose: "Source code and release pipeline", data: "No customer data" },
  {
    name: "Anthropic",
    purpose: "AI research for SynoraDrive's own sales prospecting",
    data: "Public business information about prospective dealerships, no deal data",
  },
  { name: "Vercel", purpose: "Hosting for this website", data: "Website visits" },
  {
    name: "Supabase",
    purpose: "Storage for website demo and contact enquiries",
    data: "Details you submit in website forms",
  },
  {
    name: "Lovable",
    purpose: "Delivery of website enquiry notification emails",
    data: "Details you submit in website forms",
  },
  {
    name: "Microsoft Azure",
    purpose: "Separate demonstration environment",
    data: "Fictitious demo data only",
  },
];

export function trustSummary() {
  const all = TRUST_CONTROL_GROUPS.flatMap((g) => g.controls);
  return {
    total: all.length,
    inPlace: all.filter((c) => c.status === "in-place").length,
    inProgress: all.filter((c) => c.status === "in-progress").length,
    planned: all.filter((c) => c.status === "planned").length,
  };
}
