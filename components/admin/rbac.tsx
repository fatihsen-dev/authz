import { useAuthz } from "@/contexts/authz.context";
import { Plus, X } from "lucide-react";
import { useState } from "react";

export default function RBAC() {
  const { user, rbac, setRBAC, setUser } = useAuthz();
  const [newRoleName, setNewRoleName] = useState("");

  const handlePermissionChange = (
    roleName: string,
    permissionAction: string
  ) => {
    setRBAC({
      ...rbac,
      roles: rbac.roles.map((role) =>
        role.name === roleName
          ? {
              ...role,
              permissions: role.permissions.includes(permissionAction)
                ? role.permissions.filter((p) => p !== permissionAction)
                : [...role.permissions, permissionAction],
            }
          : role
      ),
    });
  };

  const addNewRole = () => {
    if (newRoleName.trim() === "") return;

    if (rbac.roles.some((role) => role.name === newRoleName)) return;

    setRBAC({
      ...rbac,
      roles: [...rbac.roles, { name: newRoleName, permissions: [] }],
    });
    setNewRoleName("");
  };

  const toggleRole = (roleName: string) => {
    setUser({
      ...user,
      rbac_roles: user.rbac_roles.includes(roleName)
        ? user.rbac_roles.filter((role) => role !== roleName)
        : [...user.rbac_roles, roleName],
    });
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2">
        <input
          type="text"
          className="input bg-base-200 input-bordered focus:outline-none w-full"
          placeholder="Role Name"
          value={newRoleName}
          onChange={(e) => setNewRoleName(e.target.value)}
        />
        <button
          className="btn btn-primary whitespace-nowrap"
          onClick={addNewRole}
        >
          Add Role
        </button>
      </div>
      <div className="overflow-auto w-full max-h-[400px] rounded-lg bg-base-200">
        <table className="table">
          <thead>
            <tr>
              <th className="text-center">Role Name</th>
              {rbac.permissions.map((permission) => (
                <th key={permission.action} className="text-center">
                  {permission.action}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rbac.roles.map((role) => (
              <tr key={role.name}>
                <td className="text-center">{role.name}</td>
                {rbac.permissions.map((permission) => (
                  <td key={permission.action}>
                    <div className="flex items-center justify-center gap-2">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-primary checkbox-sm"
                        checked={role.permissions.includes(permission.action)}
                        onChange={() =>
                          handlePermissionChange(role.name, permission.action)
                        }
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-lg bg-base-200 px-4 py-3">
        <h3 className="font-bold text-lg">{user.name}</h3>
        <div className="divider my-1"></div>
        <div className="flex flex-wrap items-center gap-2">
          {rbac.roles.map((role) => (
            <button
              key={role.name}
              className="btn btn-neutral"
              onClick={() => toggleRole(role.name)}
            >
              {role.name}{" "}
              {user.rbac_roles.includes(role.name) ? (
                <X size={16} className="text-red-500" />
              ) : (
                <Plus size={16} className="text-green-500" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
