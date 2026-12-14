import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DEFAULT_OVERLAY, DEFAULT_POSITION, GRADUATES } from "@/src/data/alumni";
import { Icon } from "./Icon";
import { Mono } from "./Mono";

const TILE = "flex flex-col border border-line bg-surface";
/** Shared by the photo and the overlay: ease back to full colour on hover or keyboard focus, colour on touch. */
const EASE = "transition-[filter,opacity] duration-300 motion-reduce:transition-none";

/** Label area sized to the tallest label (a two-line name plus the role) so every tile in a row lines up. */
function Label({ children }: { children: ReactNode }) {
  return <div className="box-border flex min-h-[84px] flex-1 flex-col gap-1.5 px-3.5 py-4">{children}</div>;
}

/**
 * Alumni library: graduate portraits with name and role, a placeholder for the next portrait and a call to join.
 * Portraits sit in grayscale under a 10% shade until hovered or focused. 2 columns on phones, 3 on tablets, 6 on desktop.
 */
export function AlumniGrid() {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-6">
      {GRADUATES.map((g) => (
        <li key={g.src} tabIndex={0} className={`group ${TILE}`}>
          <div className="relative aspect-[1/1] overflow-hidden bg-field">
            <Image
              src={g.src}
              alt={`${g.name}, ${g.role}`}
              fill
              sizes="(max-width: 760px) 50vw, (max-width: 1024px) 33vw, 200px"
              className={`object-cover grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 [@media(hover:none)]:grayscale-0 ${EASE}`}
              style={{ objectPosition: g.position ?? DEFAULT_POSITION }}
            />
            <div
              aria-hidden="true"
              style={{ backgroundColor: `rgba(0, 0, 0, ${g.overlay ?? DEFAULT_OVERLAY})` }}
              className={`absolute inset-0 group-hover:opacity-0 group-focus-visible:opacity-0 [@media(hover:none)]:opacity-0 ${EASE}`}
            />
          </div>
          <Label>
            <span className="text-[14px] leading-[1.25] font-semibold text-white">{g.shortName}</span>
            <Mono size={10}>{g.role}</Mono>
          </Label>
        </li>
      ))}
      <li className={TILE}>
        <div className="flex aspect-[1/1] items-center justify-center bg-field bg-grid" aria-hidden="true">
          <Icon name="user" size={40} className="block text-line-strong" />
        </div>
        <Label>
          <Mono size={10}>Coming soon</Mono>
        </Label>
      </li>
      <li className="flex">
        <Link
          href="/lab#programmes"
          className="flex w-full flex-col border border-blue bg-blue text-white transition-[filter] duration-200 hover:brightness-110 focus-visible:brightness-110 motion-reduce:transition-none"
        >
          <div className="flex aspect-[1/1] flex-col justify-end p-3.5">
            <span className="text-[20px] leading-[1.1] font-bold tracking-[-0.01em] text-white uppercase">Your profile next?</span>
          </div>
          <Label>
            <Mono size={10} tone="white">
              Join the Lab →
            </Mono>
          </Label>
        </Link>
      </li>
    </ul>
  );
}
