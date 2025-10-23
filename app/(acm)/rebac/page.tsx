import CodeExample from "@/components/code-example";
import Navbar from "@/components/navbar";
import acms from "@/constants/apis";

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

export default function page() {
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
          You can manage the REBAC configuration by clicking the Admin button in
          the upper-left corner.
        </span>
      </div>
      <div className="bg-base-200 rounded-none md:rounded-box p-6 space-y-4">
        <CodeExample code={code} />
      </div>
    </main>
  );
}
