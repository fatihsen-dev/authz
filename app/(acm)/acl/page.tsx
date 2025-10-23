"use client";

import CodeExample from "@/components/code-example";
import Navbar from "@/components/navbar";
import acms from "@/constants/apis";
import { useAuthz } from "@/contexts/authz.context";
import Image from "next/image";

const code = `
const acl = {
  "documents/report.pdf": {
    "user_1": ["read"],
    "admin": ["read", "write", "delete"]
  },
  "users": {
    "admin": ["create", "delete", "update"]
  }
};

function canAccess(user, resource, action) {
  const permissions = acl[resource]?.[user] || [];
  return permissions.includes(action);
}

console.log(canAccess("user_1", "documents/report.pdf", "read")); // true
console.log(canAccess("user_1", "documents/report.pdf", "write")); // false
console.log(canAccess("admin", "users", "delete")); // true
`.trim();

export default function Page() {
  const { user, acl } = useAuthz();

  function can(resourceId: string, action: string) {
    const resource = acl.resources.find((r) => r.id === resourceId);
    if (!resource) return false;

    const userEntry = resource.accessList.find(
      (entry) => entry.userId === user.id
    );
    return userEntry?.permissions.includes(action) || false;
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
      <Navbar title={acms.acl.name} />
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
          You can manage the ACL configuration by clicking the Admin button in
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
            You do not have access to view any posts in the ACL.
          </div>
        )}
      </div>
    </main>
  );
}
