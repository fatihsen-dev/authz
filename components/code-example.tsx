"use client";

import CodeBlock from "./code-block";

interface Props {
  code: string;
}

export default function CodeExample({ code }: Props) {
  const open = () => {
    const modal = document.getElementById(
      "code-example-modal"
    ) as HTMLDialogElement;
    if (!modal) return;
    modal.showModal();
  };

  return (
    <>
      <button onClick={open} className="btn btn-primary w-full">
        Source Code
      </button>
      <dialog id="code-example-modal" className="modal p-5 items-start">
        <div className="modal-box max-w-[calc(56rem-2.5rem)] w-full bg-base-200">
          <CodeBlock lang="ts">{code}</CodeBlock>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}
