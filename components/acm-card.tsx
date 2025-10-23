"use client";

import { Acm } from "@/constants/apis";
import Link from "next/link";

interface Props {
  acm: Acm;
}

export default function AcmCard({ acm }: Props) {
  return (
    <div className="card bg-base-200 shadow-xl rounded-none md:rounded-box not-first:border-t not-first:border-base-300 md:border-none">
      <div className="card-body gap-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
              {acm.name}
            </h2>
          </div>
          <Link href={acm.href} className="btn btn-primary">
            Page
          </Link>
        </div>
        <div className="collapse bg-base-100 border-base-300 border">
          <input type="checkbox" />
          <div className="collapse-title font-semibold">More Details</div>
          <div className="collapse-content text-sm space-y-2">
            <div className="bg-base-300 p-4 rounded-lg">
              <p className="text-base text-base-content">{acm.description}</p>
            </div>
            <div className="bg-base-300 p-4 rounded-lg space-y-2">
              <h3 className="text-lg font-bold">Real-World Examples</h3>
              <ul className="list-disc list-inside">
                {acm.real_world_examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
