"use client";

import CodeExample from "@/components/code-example";
import Navbar from "@/components/navbar";
import acms from "@/constants/apis";
import { useAuthz } from "@/contexts/authz.context";
import Image from "next/image";

const code = `
const relationships = [
  { user: "john", resource: "doc_1", relation: "owner" },
  { user: "jane", resource: "doc_1", relation: "viewer" },
  { user: "sam", resource: "project_2", relation: "member" }
];

const relationPermissions = {
  owner: ["read", "write", "delete"],
  viewer: ["read"],
  member: ["read", "comment"]
};

function canAccess(user, resource, action) {
  const relation = relationships.find(r => r.user === user && r.resource === resource);
  if (!relation) return false;

  const permissions = relationPermissions[relation.relation] || [];
  return permissions.includes(action);
}

console.log(canAccess("john", "doc_1", "delete")); // true (owner)
console.log(canAccess("jane", "doc_1", "write"));   // false (viewer)
console.log(canAccess("sam", "project_2", "comment")); // true (member)
`.trim();

export default function Page() {
  const { user } = useAuthz();

  function hasRelation(resourceId: string, relation: string) {
    return user.rebac_relations.some(
      (r) => r.resourceId === resourceId && r.relation === relation
    );
  }

  function can(resourceId: string, action: string) {
    if (action === "view") {
      return (
        hasRelation(resourceId, "owner") ||
        hasRelation(resourceId, "editor") ||
        hasRelation(resourceId, "viewer")
      );
    }
    if (action === "edit") {
      return (
        hasRelation(resourceId, "owner") || hasRelation(resourceId, "editor")
      );
    }
    if (action === "delete") {
      return hasRelation(resourceId, "owner");
    }
    return false;
  }

  const posts = [
    {
      id: "post-1",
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
      id: "post-2",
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

  const visiblePosts = posts.filter((post) => can(post.id, "view"));

  return (
    <main>
      <Navbar title={acms.rebac.name} />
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
          You can manage the ReBAC configuration by clicking the Admin button in
          the upper-left corner.
        </span>
      </div>
      <div className="bg-base-200 rounded-none md:rounded-box p-6 space-y-4">
        <CodeExample code={code} />
        {visiblePosts.length > 0 ? (
          visiblePosts.map((post) => (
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
                  {can(post.id, "edit") && (
                    <button className="btn btn-primary">Edit</button>
                  )}
                  {can(post.id, "delete") && (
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
              {can(post.id, "view") && (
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
            You do not have any relation to view posts.
          </div>
        )}
      </div>
    </main>
  );
}
