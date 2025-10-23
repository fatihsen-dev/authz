export interface Acm {
  name: string;
  href: string;
  api: string;
  description: string;
  real_world_examples: string[];
}

const acms: Record<string, Acm> = {
  rbac: {
    name: "RBAC (Role-Based Access Control)",
    href: "/rbac",
    api: "/api/rbac",
    description:
      "Users are assigned roles, and roles define what actions are allowed. Access decisions are made based on the user’s role.",
    real_world_examples: [
      "Salesforce",
      "SAP ERP",
      "GitHub (organization roles)",
      "AWS IAM (basic role usage)",
    ],
  },
  abac: {
    name: "ABAC (Attribute-Based Access Control)",
    href: "/abac",
    api: "/api/abac",
    description:
      "Access is determined dynamically based on attributes of the user, the resource, the action, and the environment (context). Very flexible and policy-driven.",
    real_world_examples: [
      "AWS IAM (policies with conditions)",
      "Microsoft Azure RBAC + policies",
      "Okta",
      "Google Cloud IAM",
      "Banking/Financial System Entrypoints",
    ],
  },
  rebac: {
    name: "REBAC (Relationship-Based Access Control)",
    href: "/rebac",
    api: "/api/rebac",
    description:
      "Access is determined by the relationship between a user and a resource, not just roles or permissions. Common in social networks and collaborative platforms.",
    real_world_examples: [
      "Google Drive",
      "Facebook",
      "LinkedIn",
      "Slack",
      "Discord",
    ],
  },
  acl: {
    name: "ACL (Access Control List)",
    href: "/acl",
    api: "/api/acl",
    description:
      "Specifies, for each resource, which users or roles have which permissions. Permissions are tied directly to the resource rather than roles.",
    real_world_examples: [
      "Linux/Windows File System",
      "Dropbox",
      "Apache Web Server",
    ],
  },
};

export default acms;
