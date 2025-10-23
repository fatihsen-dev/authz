import { ABAC } from "@/types/abac";
import { ACL } from "@/types/acl";
import { RBAC } from "@/types/rbac";
import { ReBAC } from "@/types/rebac";
import { User } from "@/types/user";
import { createContext, useContext } from "react";

export interface AuthzContext {
  user: User;
  setUser: (user: User) => void;
  rbac: RBAC;
  setRBAC: (rbac: RBAC) => void;
  rebac: ReBAC;
  setReBAC: (rebac: ReBAC) => void;
  abac: ABAC;
  setABAC: (abac: ABAC) => void;
  acl: ACL;
  setACL: (acl: ACL) => void;
}

export const initialState: AuthzContext = {
  user: {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    rbac_roles: ["viewer"],
    rebac_relations: [
      { resourceId: "post-1", relation: "viewer" },
      { resourceId: "post-2", relation: "viewer" },
    ],
    abac_attributes: {
      department: "engineering",
      level: 2,
      location: "US",
      isContractor: false,
    },
    acl_permissions: [
      { resourceId: "post-1", permissions: ["view"] },
      { resourceId: "post-2", permissions: ["view"] },
    ],
  },
  setUser: () => {},
  rbac: {
    roles: [
      {
        name: "admin",
        permissions: [
          "view:posts",
          "edit:posts",
          "delete:posts",
          "view:comments",
        ],
      },
      {
        name: "viewer",
        permissions: ["view:posts", "view:comments"],
      },
    ],
    permissions: [
      {
        action: "view:posts",
      },
      {
        action: "edit:posts",
      },
      {
        action: "delete:posts",
      },
      {
        action: "view:comments",
      },
    ],
  },
  setRBAC: () => {},
  rebac: {
    resources: [
      { id: "post-1", name: "Post 1", type: "post" },
      { id: "post-2", name: "Post 2", type: "post" },
    ],
    relations: [
      { name: "owner", description: "Owner of the resource" },
      { name: "editor", description: "Can edit the resource" },
      { name: "viewer", description: "Can view the resource" },
    ],
  },
  setReBAC: () => {},
  abac: {
    policies: [
      {
        id: "policy-1",
        name: "Engineering Full Access",
        conditions: [
          { attribute: "department", operator: "equals", value: "engineering" },
          { attribute: "level", operator: "greaterThan", value: 2 },
        ],
        action: "full:access",
        effect: "allow",
      },
      {
        id: "policy-2",
        name: "Contractor View Only",
        conditions: [
          { attribute: "isContractor", operator: "equals", value: true },
        ],
        action: "view:only",
        effect: "allow",
      },
    ],
    attributes: [
      { name: "department", type: "string" },
      { name: "level", type: "number" },
      { name: "location", type: "string" },
      { name: "isContractor", type: "boolean" },
    ],
  },
  setABAC: () => {},
  acl: {
    resources: [
      {
        id: "post-1",
        name: "Post 1",
        type: "post",
        accessList: [{ userId: "1", permissions: ["view"] }],
      },
      {
        id: "post-2",
        name: "Post 2",
        type: "post",
        accessList: [{ userId: "1", permissions: ["view"] }],
      },
    ],
    permissions: [{ action: "view" }, { action: "edit" }, { action: "delete" }],
  },
  setACL: () => {},
};

export const AuthzContext = createContext<AuthzContext>(initialState);
export const useAuthz = () => useContext<AuthzContext>(AuthzContext);
