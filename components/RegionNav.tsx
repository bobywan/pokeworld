import Link from "next/link";
import { RegionLabel } from "@/components/RegionLabel";
import { cn } from "@/lib/cn";
import { REGIONS, type Region } from "@/lib/constants";

type Props = {
  current: Region;
};

export function RegionNav({ current }: Props) {
  return (
    <nav
      aria-label="Régions"
      className="-mx-4 overflow-x-auto px-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex gap-1.5">
        {REGIONS.map((region) => {
          const isActive = region.slug === current.slug;
          return (
            <li key={region.slug} className="shrink-0">
              <Link
                href={`/?region=${region.slug}`}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-badge px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-150 active:scale-95",
                  isActive
                    ? "bg-text-primary text-white shadow-sm"
                    : "bg-surface-muted text-text-secondary hover:bg-surface-border",
                )}
              >
                <RegionLabel name={region.name} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
