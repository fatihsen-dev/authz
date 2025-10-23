"use client";

import CodeExample from "@/components/code-example";
import Navbar from "@/components/navbar";
import acms from "@/constants/apis";
import { useAuthz } from "@/contexts/authz.context";
import Image from "next/image";

const code = `
const user = { name: "jane", role: "manager", department: "HR" };
const resource = { owner: "john", type: "document", classification: "internal" };
const environment = { time: 16, location: "office" };

function canAccess(user, resource, action, environment) {
  if (
    user.department === "HR" &&
    resource.classification === "internal" &&
    action === "read" &&
    environment.time < 18
  ) {
    return true;
  }

  if (resource.owner === user.name) {
    return true;
  }

  return false;
}

console.log(canAccess(user, resource, "read", environment));   // true
console.log(canAccess(user, resource, "delete", environment)); // false
`.trim();

export default function Page() {
  const { user, abac } = useAuthz();

  function evaluatePolicy(policyId: string) {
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
  }

  function can(action: string) {
    return abac.policies.some(
      (policy) =>
        evaluatePolicy(policy.id) &&
        policy.effect === "allow" &&
        policy.action.includes(action)
    );
  }

  const posts = [
    {
      id: 1,
      title: "Post 1",
      content: "This is the content of post 1",
      image: "https://unsplash.it/id/10/1920/1080?grayscale",
      comments: [
        {
          id: 1,
          content: "This is the content of comment 1",
        },
        {
          id: 2,
          content: "This is the content of comment 2",
        },
      ],
    },
    {
      id: 2,
      title: "Post 2",
      content: "This is the content of post 2",
      image: "https://unsplash.it/id/20/1920/1080?grayscale",
      comments: [
        {
          id: 3,
          content: "This is the content of comment 3",
        },
      ],
    },
  ];

  const hasViewAccess = can("view") || can("full");
  const hasEditAccess = can("edit") || can("full");
  const hasDeleteAccess = can("delete") || can("full");

  return (
    <main>
      <Navbar title={acms.abac.name} />
      <div
        role="alert"
        className="alert alert-warning md:mb-5 rounded-none md:rounded-box"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 shrink-0 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <span>
          You can manage the ABAC configuration by clicking the Admin button in
          the upper-left corner.
        </span>
      </div>
      <div className="bg-base-200 rounded-none md:rounded-box p-6 space-y-4">
        <CodeExample code={code} />
        {hasViewAccess ? (
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-base-300 rounded-box p-6 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-1">{post.title}</h2>
                  <p className="text-base text-base-content">{post.content}</p>
                </div>
                <div className="flex items-center gap-2">
                  {hasEditAccess && (
                    <button className="btn btn-primary">Edit</button>
                  )}
                  {hasDeleteAccess && (
                    <button className="btn btn-error">Delete</button>
                  )}
                </div>
              </div>
              <Image
                src={post.image}
                alt={post.title}
                width={100}
                height={100}
                className="w-full aspect-16/6 object-cover object-center rounded-md"
              />
              {hasViewAccess && (
                <div className="space-y-2">
                  {post.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-base-100 rounded-md p-2"
                    >
                      <p className="text-sm text-base-content">
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center text-base-content">
            Your attributes do not match any policy that grants access.
          </div>
        )}
      </div>
    </main>
  );
}
