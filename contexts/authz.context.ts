import { RBAC } from "@/types/rbac";
import { User } from "@/types/user";
import { createContext, useContext } from "react";

export interface AuthzContext {
  user: User;
  setUser: (user: User) => void;
  rbac: RBAC;
  setRBAC: (rbac: RBAC) => void;
}

export const initialState: AuthzContext = {
  user: {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    rbac_roles: ["viewer"],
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
};

export const AuthzContext = createContext<AuthzContext>(initialState);
export const useAuthz = () => useContext<AuthzContext>(AuthzContext);
