import { useAuthz } from "@/contexts/authz.context";
import { useState } from "react";

export default function ACL() {
  const { user, acl, setACL, setUser } = useAuthz();
  const [newResourceName, setNewResourceName] = useState("");
  const [newResourceType, setNewResourceType] = useState("post");

  const addNewResource = () => {
    if (newResourceName.trim() === "") return;

    const newId = `${newResourceType}-${Date.now()}`;
    setACL({
      ...acl,
      resources: [
        ...acl.resources,
        {
          id: newId,
          name: newResourceName,
          type: newResourceType,
          accessList: [],
        },
      ],
    });
    setNewResourceName("");
  };

  const togglePermission = (resourceId: string, permission: string) => {
    const updatedResources = acl.resources.map((resource) => {
      if (resource.id === resourceId) {
        const userEntry = resource.accessList.find(
          (entry) => entry.userId === user.id
        );

        if (userEntry) {
          const hasPermission = userEntry.permissions.includes(permission);
          const updatedPermissions = hasPermission
            ? userEntry.permissions.filter((p) => p !== permission)
            : [...userEntry.permissions, permission];

          if (updatedPermissions.length === 0) {
            return {
              ...resource,
              accessList: resource.accessList.filter(
                (entry) => entry.userId !== user.id
              ),
            };
          }

          const updatedAccessList = resource.accessList.map((entry) =>
            entry.userId === user.id
              ? { ...entry, permissions: updatedPermissions }
              : entry
          );
          return { ...resource, accessList: updatedAccessList };
        } else {
          return {
            ...resource,
            accessList: [
              ...resource.accessList,
              { userId: user.id, permissions: [permission] },
            ],
          };
        }
      }
      return resource;
    });

    setACL({ ...acl, resources: updatedResources });

    const existingPermission = user.acl_permissions.find(
      (p) => p.resourceId === resourceId
    );

    let updatedUserPermissions;

    if (existingPermission) {
      const hasPermission = existingPermission.permissions.includes(permission);
      const newPermissions = hasPermission
        ? existingPermission.permissions.filter((p) => p !== permission)
        : [...existingPermission.permissions, permission];

      if (newPermissions.length === 0) {
        updatedUserPermissions = user.acl_permissions.filter(
          (p) => p.resourceId !== resourceId
        );
      } else {
        updatedUserPermissions = user.acl_permissions.map((p) =>
          p.resourceId === resourceId
            ? { ...p, permissions: newPermissions }
            : p
        );
      }
    } else {
      updatedUserPermissions = [
        ...user.acl_permissions,
        { resourceId, permissions: [permission] },
      ];
    }

    setUser({ ...user, acl_permissions: updatedUserPermissions });
  };

  const hasPermission = (resourceId: string, permission: string) => {
    const resource = acl.resources.find((r) => r.id === resourceId);
    if (!resource) return false;

    const userEntry = resource.accessList.find(
      (entry) => entry.userId === user.id
    );
    return userEntry?.permissions.includes(permission) || false;
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2">
        <input
          type="text"
          className="input bg-base-200 input-bordered focus:outline-none w-full"
          placeholder="Resource Name"
          value={newResourceName}
          onChange={(e) => setNewResourceName(e.target.value)}
        />
        <select
          className="select bg-base-200 select-bordered focus:outline-none w-full sm:w-auto"
          value={newResourceType}
          onChange={(e) => setNewResourceType(e.target.value)}
        >
          <option value="post">Post</option>
          <option value="document">Document</option>
          <option value="folder">Folder</option>
        </select>
        <button
          className="btn btn-primary whitespace-nowrap"
          onClick={addNewResource}
        >
          Add Resource
        </button>
      </div>
      <div className="overflow-auto w-full max-h-[400px] rounded-lg bg-base-200">
        <table className="table">
          <thead>
            <tr>
              <th className="text-center">Resource</th>
              <th className="text-center">Type</th>
              {acl.permissions.map((permission) => (
                <th key={permission.action} className="text-center">
                  {permission.action}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {acl.resources.map((resource) => (
              <tr key={resource.id}>
                <td className="text-center">{resource.name}</td>
                <td className="text-center">
                  <span className="badge badge-primary inline-flex items-center leading-none">
                    {resource.type}
                  </span>
                </td>
                {acl.permissions.map((permission) => (
                  <td key={permission.action}>
                    <div className="flex items-center justify-center gap-2">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-primary checkbox-sm"
                        checked={hasPermission(resource.id, permission.action)}
                        onChange={() =>
                          togglePermission(resource.id, permission.action)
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
        <div className="flex flex-col gap-2">
          {user.acl_permissions
            .filter((p) => p.permissions.length > 0)
            .map((permission, idx) => {
              const resource = acl.resources.find(
                (r) => r.id === permission.resourceId
              );
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-base-100 rounded-md px-3 py-2"
                >
                  <div>
                    <span className="text-sm font-semibold">
                      {resource?.name}
                    </span>
                    <div className="flex gap-1 my-1">
                      {permission.permissions.map((perm) => (
                        <span
                          key={perm}
                          className="badge badge-primary inline-flex items-center leading-none"
                        >
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
