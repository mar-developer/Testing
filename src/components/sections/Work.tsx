import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";
import {
  projects,
  projectCategories,
  sortKeys,
  type SortKey,
} from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function Work() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("Newest");

  // Filter → search → sort. This is the interactive heart of the gallery;
  // the pipeline mirrors the source's renderVals() behavior.
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = projects.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q ||
          (p.title + " " + p.blurb + " " + p.category)
            .toLowerCase()
            .includes(q))
    );
    if (sort === "A–Z") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "Category") {
      list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    }
    return list;
  }, [category, search, sort]);

  return (
    <section
      id="work"
      className="relative border-b border-line bg-bg-soft px-[clamp(22px,4.5vw,80px)] py-[clamp(60px,8vw,110px)] transition-colors duration-500"
    >
      <Reveal className="mb-[clamp(28px,3.4vw,42px)]">
        <div className="font-head mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-heading">
          01 — Work
        </div>
        <h2 className="font-head m-0 text-[clamp(32px,5.4vw,54px)] font-extrabold leading-[0.98] tracking-[-0.02em] text-text">
          Selected <span className="text-heading">Projects</span>
        </h2>
        <p className="mt-3.5 max-w-[520px] text-pretty text-[clamp(15px,2vw,18px)] leading-[1.55] text-muted">
          Campaigns, lookbooks and product systems — filter by discipline or
          search for the exact build.
        </p>
      </Reveal>

      {/* Controls */}
      <Reveal className="mb-[clamp(22px,2.8vw,32px)] flex flex-wrap items-center justify-between gap-3.5">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "font-head cursor-pointer rounded-full border px-4 py-[9px] text-[13.5px] font-semibold transition-all duration-200",
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line-strong bg-panel text-muted hover:text-text"
                )}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted3" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects…"
              className="min-w-[200px] pl-10"
              aria-label="Search projects"
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger className="min-w-[140px]" aria-label="Sort projects">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortKeys.map((k) => (
                <SelectItem key={k} value={k}>
                  {k}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Reveal>

      {/* Gallery */}
      <motion.div layout className="v3gallery">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -5 }}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface shadow-card transition-colors hover:border-eyebrow-brd"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-img-card-bg">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/[0.16] bg-[rgba(10,15,36,0.7)] px-2.5 py-[5px] text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-[clamp(16px,1.8vw,20px)]">
                <h3 className="font-head m-0 mb-2 text-[16.5px] font-semibold leading-[1.25] text-text">
                  {p.title}
                </h3>
                <p className="m-0 mb-4 line-clamp-3 text-[13.5px] leading-[1.5] text-muted2">
                  {p.blurb}
                </p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {p.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-chip-brd bg-chip px-2.5 py-1 text-[11px] font-semibold text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="font-head mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-accent px-3 py-3 text-sm font-bold text-accent-ink no-underline transition-transform hover:-translate-y-0.5"
                >
                  View project <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="py-[clamp(40px,6vw,72px)] text-center text-base text-muted2">
          No projects match “{search}”. Try another search.
        </div>
      )}
    </section>
  );
}
