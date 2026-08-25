import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/site";
import { Icon } from "./Icon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_24px_rgba(10,10,13,0.08)]" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="clip-cut flex h-11 w-11 items-center justify-center bg-navy-950">
            <Icon name="Flame" size={20} className="text-flame-500" strokeWidth={2.25} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-navy-950">PGS</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-500">
              Power &amp; Gas Storage
            </span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `group flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-navy-950" : "text-navy-500 hover:text-navy-950"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isActive ? "bg-flame-500 scale-100" : "scale-0 bg-flame-500 group-hover:scale-75"
                    }`}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <NavLink
            to="/contact"
            className="clip-cut group inline-flex items-center gap-2 bg-navy-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-flame-600"
          >
            Nous contacter
            <Icon name="ArrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
          </NavLink>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-navy-950 lg:hidden"
          aria-label="Ouvrir le menu"
        >
          <Icon name={open ? "X" : "Menu"} size={24} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-navy-950/10 lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4">
              {nav.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-md px-4 py-3 text-base font-semibold transition-colors ${
                      isActive ? "bg-navy-950/5 text-navy-950" : "text-navy-500"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`h-1.5 w-1.5 rounded-full bg-flame-500 ${isActive ? "opacity-100" : "opacity-0"}`} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className="clip-cut mt-2 inline-flex items-center justify-center gap-2 bg-navy-950 px-5 py-3 text-sm font-bold text-white"
              >
                Nous contacter
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
