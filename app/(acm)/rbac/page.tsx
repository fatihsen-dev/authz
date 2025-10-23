"use client";

import CodeExample from "@/components/code-example";
import Navbar from "@/components/navbar";
import acms from "@/constants/apis";
import { useAuthz } from "@/contexts/authz.context";
import Image from "next/image";

const code = `
const roles = {
  admin: ["create_user", "delete_user", "view_reports"],
  editor: ["edit_content", "view_reports"],
  viewer: ["view_reports"]
};

const users = {
  john: ["admin"],
  jane: ["editor"],
  sam: ["viewer"]
};

function can(user, permission) {
  const userRoles = users[user] || [];
  for (const role of userRoles) {
    const permissions = roles[role] || [];
    if (permissions.includes(permission)) return true;
  }
  return false;
}

console.log(can("john", "delete_user")); // true
console.log(can("jane", "create_user"));  // false
console.log(can("sam", "view_reports"));  // true
`.trim();

export default function Page() {
  const { user, rbac } = useAuthz();

  function can(permission: string) {
    const userRoles = user.rbac_roles || [];
    for (const role of userRoles) {
      const permissions =
        rbac.roles.find((r) => r.name === role)?.permissions || [];
      if (permissions.includes(permission)) return true;
    }
    return false;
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

  return (
    <main>
      <Navbar title={acms.rbac.name} />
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
          You can manage the RBAC configuration by clicking the Admin button in
          the upper-left corner.
        </span>
      </div>
      <div className="bg-base-200 rounded-none md:rounded-box p-6 space-y-4">
        <CodeExample code={code} />
        {can("view:posts") ? (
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
                  {can("edit:posts") && (
                    <button className="btn btn-primary">Edit</button>
                  )}
                  {can("delete:posts") && (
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
              {can("view:comments") && (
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
            You are not have{" "}
            <span className="font-bold text-primary">(view:posts)</span>{" "}
            permission.
          </div>
        )}
      </div>
    </main>
  );
}
