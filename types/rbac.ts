export interface RBAC {
  roles: Role[];
  permissions: Permission[];
}

export interface Role {
  name: string;
  permissions: Permission["action"][];
}

export interface Permission {
  action: string;
}
