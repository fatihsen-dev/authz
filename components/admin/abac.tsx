import { useAuthz } from "@/contexts/authz.context";
import { useState } from "react";

export default function ABAC() {
  const { user, abac, setUser } = useAuthz();
  const [editingAttribute, setEditingAttribute] = useState<string | null>(null);
  const [attributeValue, setAttributeValue] = useState<string>("");

  const handleAttributeEdit = (attributeName: string) => {
    setEditingAttribute(attributeName);
    const currentValue = user.abac_attributes[attributeName];
    setAttributeValue(String(currentValue));
  };

  const handleAttributeSave = () => {
    if (!editingAttribute) return;

    const attribute = abac.attributes.find((a) => a.name === editingAttribute);
    if (!attribute) return;

    let parsedValue: string | number | boolean;
    if (attribute.type === "number") {
      parsedValue = Number(attributeValue);
    } else if (attribute.type === "boolean") {
      parsedValue = attributeValue === "true";
    } else {
      parsedValue = attributeValue;
    }

    setUser({
      ...user,
      abac_attributes: {
        ...user.abac_attributes,
        [editingAttribute]: parsedValue,
      },
    });
    setEditingAttribute(null);
    setAttributeValue("");
  };

  const evaluatePolicy = (policyId: string) => {
    const policy = abac.policies.find((p) => p.id === policyId);
    if (!policy) return false;

    return policy.conditions.every((condition) => {
      const userValue = user.abac_attributes[condition.attribute];

      switch (condition.operator) {
        case "equals":
          return userValue === condition.value;
        case "notEquals":
          return userValue !== condition.value;
        case "greaterThan":
          return Number(userValue) > Number(condition.value);
        case "lessThan":
          return Number(userValue) < Number(condition.value);
        case "contains":
          return String(userValue).includes(String(condition.value));
        default:
          return false;
      }
    });
  };

  return (
    <div className="space-y-2">
      <div className="overflow-auto w-full max-h-[200px] rounded-lg bg-base-200">
        <table className="table">
          <thead>
            <tr>
              <th className="text-center">Policy</th>
              <th className="text-center">Conditions</th>
              <th className="text-center">Action</th>
              <th className="text-center">Effect</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {abac.policies.map((policy) => {
              const matches = evaluatePolicy(policy.id);
              return (
                <tr key={policy.id}>
                  <td className="text-center font-semibold">{policy.name}</td>
                  <td className="text-center">
                    <div className="flex flex-wrap gap-1 items-center justify-center">
                      {policy.conditions.map((condition, idx) => (
                        <span
                          key={idx}
                          className="badge badge-sm badge-neutral inline-flex items-center leading-none whitespace-nowrap"
                        >
                          {condition.attribute} {condition.operator}{" "}
                          {String(condition.value)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="text-center">
                    <span className="badge badge-primary inline-flex items-center leading-none">
                      {policy.action}
                    </span>
                  </td>
                  <td className="text-center">
                    <span
                      className={`badge inline-flex items-center leading-none ${
                        policy.effect === "allow"
                          ? "badge-success"
                          : "badge-error"
                      }`}
                    >
                      {policy.effect}
                    </span>
                  </td>
                  <td className="text-center">
                    {matches ? (
                      <span className="badge badge-success inline-flex items-center leading-none">
                        Match
                      </span>
                    ) : (
                      <span className="badge badge-ghost inline-flex items-center leading-none">
                        No Match
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="rounded-lg bg-base-200 px-4 py-3">
        <h3 className="font-bold text-lg">{user.name}</h3>
        <div className="divider my-1"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {abac.attributes.map((attribute) => (
            <div
              key={attribute.name}
              className="bg-base-100 rounded-md px-3 py-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{attribute.name}:</span>
                {editingAttribute === attribute.name ? (
                  <div className="flex items-center gap-1">
                    <input
                      type={attribute.type === "number" ? "number" : "text"}
                      className="input input-xs bg-base-200 w-20"
                      value={attributeValue}
                      onChange={(e) => setAttributeValue(e.target.value)}
                    />
                    <button
                      className="btn btn-xs btn-success"
                      onClick={handleAttributeSave}
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-primary">
                      {String(user.abac_attributes[attribute.name])}
                    </span>
                    <button
                      className="btn btn-xs btn-ghost"
                      onClick={() => handleAttributeEdit(attribute.name)}
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
