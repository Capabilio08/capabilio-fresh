"use client";

import { useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";

/** Header search: on the Faculty pages it finds staff, everywhere else it finds students. */
export function OrgHeaderSearch() {
  const router = useRouter();
  const onFaculty = usePathname().startsWith("/org/faculty");
  const label = onFaculty ? "Search faculty" : "Search students";
  return (
    <form
      role="search"
      className="relative hidden min-w-0 lg:block"
      onSubmit={(e) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(`${onFaculty ? "/org/faculty" : "/org/students"}${q ? `?q=${encodeURIComponent(q)}` : ""}`);
      }}
    >
      <span className="sr-only">{label}</span>
      <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--m-muted)]" aria-hidden="true" />
      <input key={String(onFaculty)} name="q" type="search" aria-label={label} placeholder={onFaculty ? "Search faculty" : "Search students"} className="ws-pill h-9 w-52 rounded-full border-0 bg-transparent pl-9 pr-3 text-[13px] text-[var(--m-ink)] outline-none placeholder:text-[var(--m-muted)] focus-visible:ring-2 focus-visible:ring-[var(--m-accent)] xl:w-64" />
    </form>
  );
}
