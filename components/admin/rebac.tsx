import { useAuthz } from "@/contexts/authz.context";
import { X } from "lucide-react";
import { useState } from "react";

export default function ReBAC() {
  const { user, rebac, setReBAC, setUser } = useAuthz();
  const [newResourceName, setNewResourceName] = useState("");
  const [newResourceType, setNewResourceType] = useState("post");

  const addNewResource = () => {
    if (newResourceName.trim() === "") return;

    const newId = `${newResourceType}-${Date.now()}`;
    setReBAC({
      ...rebac,
      resources: [
        ...rebac.resources,
        { id: newId, name: newResourceName, type: newResourceType },
      ],
    });
    setNewResourceName("");
  };

  const toggleRelation = (resourceId: string, relation: string) => {
    const existingRelation = user.rebac_relations.find(
      (r) => r.resourceId === resourceId && r.relation === relation
    );

    if (existingRelation) {
      setUser({
        ...user,
        rebac_relations: user.rebac_relations.filter(
          (r) => !(r.resourceId === resourceId && r.relation === relation)
        ),
      });
    } else {
      setUser({
        ...user,
        rebac_relations: [...user.rebac_relations, { resourceId, relation }],
      });
    }
  };

  const hasRelation = (resourceId: string, relation: string) => {
    return user.rebac_relations.some(
      (r) => r.resourceId === resourceId && r.relation === relation
    );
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
              {rebac.relations.map((relation) => (
                <th key={relation.name} className="text-center">
                  {relation.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rebac.resources.map((resource) => (
              <tr key={resource.id}>
                <td className="text-center">{resource.name}</td>
                <td className="text-center">
                  <span className="badge badge-primary inline-flex items-center leading-none">
                    {resource.type}
                  </span>
                </td>
                {rebac.relations.map((relation) => (
                  <td key={relation.name}>
                    <div className="flex items-center justify-center gap-2">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-primary checkbox-sm"
                        checked={hasRelation(resource.id, relation.name)}
                        onChange={() =>
                          toggleRelation(resource.id, relation.name)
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
          {user.rebac_relations.map((relation, idx) => {
            const resource = rebac.resources.find(
              (r) => r.id === relation.resourceId
            );
            return (
              <div
                key={idx}
                className="flex items-center justify-between bg-base-100 rounded-md px-3 py-2"
              >
                <span className="text-sm">
                  <span className="font-semibold">{relation.relation}</span> of{" "}
                  {resource?.name}
                </span>
                <button
                  className="btn btn-xs btn-error"
                  onClick={() =>
                    toggleRelation(relation.resourceId, relation.relation)
                  }
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
