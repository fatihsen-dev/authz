"use client";

import { AuthzContext, initialState } from "@/contexts/authz.context";
import { RBAC } from "@/types/rbac";
import { User } from "@/types/user";
import { useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function AuthzProvider({ children }: Props) {
  const [authz, setAuthz] = useState<AuthzContext>(initialState);

  const setRBAC = (rbac: RBAC) => {
    setAuthz({ ...authz, rbac });
  };

  const setUser = (user: User) => {
    setAuthz({ ...authz, user });
  };

  const value = {
    ...authz,
    setRBAC,
    setUser,
  };

  return (
    <AuthzContext.Provider value={value}>{children}</AuthzContext.Provider>
  );
}
