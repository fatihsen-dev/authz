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
      <dialog id="admin-modal" className="modal p-2 md:p-5 items-start">
        <div className="modal-box max-w-full md:max-w-[calc(56rem-2.5rem)] w-full bg-base-200 p-3 md:p-6 max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-5rem)] flex flex-col">
          <h3 className="font-bold text-lg md:text-xl lg:text-2xl">Admin</h3>
          <div className="divider mt-1 mb-2"></div>
          <div className="shrink-0">
            <div className="tabs tabs-lifted">
              <input
                type="radio"
                name="my_tabs_3"
                className="tab"
                aria-label="RBAC"
                defaultChecked
              />
              <div className="tab-content bg-base-100 border-base-300 p-3 md:p-6 rounded-box overflow-y-auto max-h-[calc(100vh-12rem)] md:max-h-[calc(100vh-15rem)]">
                <RBAC />
              </div>

              <input
                type="radio"
                name="my_tabs_3"
                className="tab"
                aria-label="ABAC"
              />
              <div className="tab-content bg-base-100 border-base-300 p-3 md:p-6 rounded-box overflow-y-auto max-h-[calc(100vh-12rem)] md:max-h-[calc(100vh-15rem)]">
                <ABAC />
              </div>

              <input
                type="radio"
                name="my_tabs_3"
                className="tab"
                aria-label="REBAC"
              />
              <div className="tab-content bg-base-100 border-base-300 p-3 md:p-6 rounded-box overflow-y-auto max-h-[calc(100vh-12rem)] md:max-h-[calc(100vh-15rem)]">
                <REBAC />
              </div>

              <input
                type="radio"
                name="my_tabs_3"
                className="tab"
                aria-label="ACL"
              />
              <div className="tab-content bg-base-100 border-base-300 p-3 md:p-6 rounded-box overflow-y-auto max-h-[calc(100vh-12rem)] md:max-h-[calc(100vh-15rem)]">
                <ACL />
              </div>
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
