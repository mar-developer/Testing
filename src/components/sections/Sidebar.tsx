import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { navItems } from "@/lib/data";
import type { Theme } from "@/hooks/useTheme";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SidebarProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      aria-label="Toggle theme"
      whileHover={{ rotate: -20, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-line-strong bg-chip text-text"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {theme === "light" ? (
            <Moon className="h-[18px] w-[18px]" />
          ) : (
            <Sun className="h-[18px] w-[18px]" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export function Sidebar({ theme, onToggleTheme }: SidebarProps) {
  return (
    <aside className="v3rail sticky top-0 z-40 self-start border-r border-line bg-rail-bg transition-colors duration-500">
      <div className="v3railinner flex h-full flex-col p-[clamp(20px,2vw,30px)]">
        {/* Brand */}
        <a href="#top" className="block no-underline">
          <div className="font-serif-display text-[22px] font-semibold leading-none text-text">
            MeiMei
            <br />
            <span className="railbrand-sub italic text-heading">Portfolio</span>
          </div>
        </a>

        {/* Nav */}
        <nav className="v3nav mt-[clamp(24px,4vh,52px)] flex flex-col gap-0.5">
          {navItems.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="group flex items-baseline gap-3 rounded-[10px] px-2.5 py-[9px] no-underline transition-colors duration-200 hover:bg-panel-hover"
            >
              <span className="font-head min-w-[20px] text-[11px] font-bold tracking-[0.08em] text-muted3">
                {n.no}
              </span>
              <span className="v3navlabel font-head text-[15px] font-semibold text-text">
                {n.label}
              </span>
            </a>
          ))}
        </nav>

        {/* Desktop footer: CTA + copyright + theme */}
        <div className="railfoot mt-auto flex flex-col gap-3.5 pt-[26px]">
          <Button asChild size="lg" className="w-full text-center">
            <a href="#contact">Book a call</a>
          </Button>
          <div className="flex items-center justify-between gap-2.5">
            <span className="text-xs text-muted3">© 2026 MeiMei</span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        {/* Mobile compact controls (shown < 980px via CSS) */}
        <div className="railmobilectl ml-auto items-center gap-2.5">
          <Button asChild size="sm" className="rounded-[10px]">
            <a href="#contact">Book a call</a>
          </Button>
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-[10px]",
              "border border-line-strong bg-chip text-text"
            )}
          >
            {theme === "light" ? (
              <Moon className="h-[18px] w-[18px]" />
            ) : (
              <Sun className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
