"use client";

import { Undo2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  title: string;
}

export default function Navbar({ title }: Props) {
  const router = useRouter();

  return (
    <nav className="bg-base-200 card md:mb-5 rounded-none md:rounded-box border-b border-base-300 md:border-none">
      <div className="card-body flex flex-row justify-between items-center">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold">{title}</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.back()}
            className="btn btn-primary btn-square"
          >
            <Undo2 size={16} />
          </button>
        </div>
      </div>
    </nav>
  );
}
