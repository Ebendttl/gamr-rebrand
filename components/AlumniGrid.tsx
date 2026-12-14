import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DEFAULT_POSITION, GRADUATES } from "@/src/data/alumni";
import { Mono } from "./Mono";

const TILE = "flex flex-col border border-line bg-surface";

function Label({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 px-3.5 py-3">
      <Mono size={10} tone="white">
        {children}
      </Mono>
    </div>
  );
}

/**
 * Alumni library: graduate portraits (role only on screen, name in the alt text), a placeholder for the next
 * portrait and a call to join. 2 columns on phones, 3 on tablets, 6 on desktop.
 */
export function AlumniGrid() {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-6">
      {GRADUATES.map((g) => (
        <li key={g.src} className={`group ${TILE}`}>
          <div className="relative aspect-[1/1] overflow-hidden bg-field">
            <Image
              src={g.src}
              alt={`${g.name}, ${g.role}`}
              fill
              sizes="(max-width: 760px) 50vw, (max-width: 1024px) 33vw, 200px"
              className="object-cover transition-[filter] duration-200 group-hover:brightness-110 motion-reduce:transition-none"
              style={{ objectPosition: g.position ?? DEFAULT_POSITION }}
            />
          </div>
          <Label>{g.role}</Label>
        </li>
      ))}
      <li className={TILE}>
        <div className="aspect-[1/1] bg-field bg-grid" aria-hidden="true" />
        <Label>Coming soon</Label>
      </li>
      <li className="flex">
        <Link
          href="/lab#programmes"
          className="flex w-full flex-col border border-blue bg-blue text-white transition-[filter] duration-200 hover:brightness-110 focus-visible:brightness-110 motion-reduce:transition-none"
        >
          <div className="flex aspect-[1/1] flex-col justify-end p-3.5">
            <span className="text-[20px] leading-[1.1] font-bold tracking-[-0.01em] text-white uppercase">Your profile next?</span>
          </div>
          <Label>Join the Lab →</Label>
        </Link>
      </li>
    </ul>
  );
}
