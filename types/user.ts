export interface User {
  id: string;
  name: string;
  email: string;
  rbac_roles: string[];
  rebac_relations: Array<{ resourceId: string; relation: string }>;
  abac_attributes: Record<string, string | number | boolean>;
  acl_permissions: Array<{ resourceId: string; permissions: string[] }>;
}
