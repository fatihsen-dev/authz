"use client";

import { AuthzContext, initialState } from "@/contexts/authz.context";
import { ABAC } from "@/types/abac";
import { ACL } from "@/types/acl";
import { RBAC } from "@/types/rbac";
import { ReBAC } from "@/types/rebac";
import { User } from "@/types/user";
import { useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function AuthzProvider({ children }: Props) {
  const [authz, setAuthz] = useState<AuthzContext>(initialState);

  const setRBAC = (rbac: RBAC) => {
    setAuthz((prev) => ({ ...prev, rbac }));
  };

  const setUser = (user: User) => {
    setAuthz((prev) => ({ ...prev, user }));
  };

  const setReBAC = (rebac: ReBAC) => {
    setAuthz((prev) => ({ ...prev, rebac }));
  };

  const setABAC = (abac: ABAC) => {
    setAuthz((prev) => ({ ...prev, abac }));
  };

  const setACL = (acl: ACL) => {
    setAuthz((prev) => ({ ...prev, acl }));
  };

  const value = {
    ...authz,
    setRBAC,
    setUser,
    setReBAC,
    setABAC,
    setACL,
  };

  return (
    <AuthzContext.Provider value={value}>{children}</AuthzContext.Provider>
  );
}
