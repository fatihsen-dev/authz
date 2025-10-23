export interface ACL {
  resources: ACLResource[];
  permissions: ACLPermission[];
}

export interface ACLResource {
  id: string;
  name: string;
  type: string;
  accessList: AccessEntry[];
}

export interface AccessEntry {
  userId: string;
  permissions: string[];
}

export interface ACLPermission {
  action: string;
}
