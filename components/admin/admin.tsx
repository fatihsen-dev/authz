"use client";

import { UserStar } from "lucide-react";
import ABAC from "./abac";
import ACL from "./acl";
import RBAC from "./rbac";
import REBAC from "./rebac";

export default function Admin() {
  const open = () => {
    const modal = document.getElementById("admin-modal") as HTMLDialogElement;

    if (!modal) return;

    modal.showModal();
  };

  return (
    <>
      <button
        onClick={open}
        className="btn btn-primary btn-square fixed z-10 bottom-5 left-5 lg:top-5 lg:absolute lg:left-0 lg:-translate-x-full"
      >
        <UserStar size={16} />
      </button>
      <dialog id="admin-modal" className="modal p-5 items-start">
        <div className="modal-box max-w-[calc(56rem-2.5rem)] w-full bg-base-200">
          <h3 className="font-bold text-xl md:text-2xl">Admin</h3>
          <div className="divider mt-1"></div>
          <div className="tabs tabs-lift">
            <input
              type="radio"
              name="my_tabs_3"
              className="tab"
              aria-label="RBAC"
              defaultChecked
            />
            <div className="tab-content bg-base-100 border-base-300 p-6">
              <RBAC />
            </div>

            <input
              type="radio"
              name="my_tabs_3"
              className="tab"
              aria-label="ABAC"
            />
            <div className="tab-content bg-base-100 border-base-300 p-6">
              <ABAC />
            </div>

            <input
              type="radio"
              name="my_tabs_3"
              className="tab"
              aria-label="REBAC"
            />
            <div className="tab-content bg-base-100 border-base-300 p-6">
              <REBAC />
            </div>

            <input
              type="radio"
              name="my_tabs_3"
              className="tab"
              aria-label="ACL"
            />
            <div className="tab-content bg-base-100 border-base-300 p-6">
              <ACL />
            </div>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}
