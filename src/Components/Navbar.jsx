import { useState, useEffect } from "react";

const pages = [
  { name: "Work", path: "#work" },
  { name: "About", path: "#about" },
  { name: "Contact", path: "#contact" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(document.documentElement.scrollTop > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const open = () => setIsVisible(true);
  const close = () => setIsVisible(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 h-[4em] backdrop-blur-xl px-6 flex justify-between items-center border-b select-none transition-all duration-300 ${
        isScrolled
          ? "bg-black/90 border-white/10"
          : "bg-black/60 border-white/5"
      }`}
    >
      <div className="flex items-center gap-8">
        <button
          onMouseEnter={open}
          onMouseLeave={close}
          onFocus={open}
          onBlur={close}
          className="px-5 py-3 text-sm font-emerland text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          Menu
        </button>

        <div className="hidden md:flex items-center gap-6">
          {pages.map((page) => (
            <a
              key={page.name}
              href={page.path}
              className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {page.name}
            </a>
          ))}
        </div>

        <a href="#" className="font-nagasaki text-4xl sm:text-5xl tracking-tight">
          JOHNY JOJI<span className="text-slate-400">.dev</span>
        </a>

        <div className="w-[4rem]" />
      </div>

      {isVisible && (
        <div className="absolute left-0 top-full mt-2 w-40 p-3 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl">
          <ul className="flex flex-col gap-1">
            {pages.map((page, index) => (
              <li key={index}>
                <a
                  href={page.path}
                  onClick={close}
                  className="block px-4 py-2 text-base font-medium text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                >
                  {page.name}
              </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
