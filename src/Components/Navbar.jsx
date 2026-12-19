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
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const clickhandle = () => setIsVisible(!isVisible);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b px-4 sm:px-6 lg:px-8 select-none transition-all duration-300 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-xl border-white/10"
          : "bg-black/60 backdrop-blur-xl border-white/5"
      }`}
    >
      <div className="flex items-center gap-6">
        <a href="#" className="font-nagasaki text-2xl sm:text-3xl tracking-tight">
          JOHNY JOJI<span className="text-slate-400">.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {pages.map((page, index) => (
            <a
              key={page.name}
              href={page.path}
              className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {page.name}
            </a>
          ))}
        </div>
      </div>

      <div className="relative">
        <button
          onMouseEnter={clickhandle}
          onMouseLeave={clickhandle}
          className="px-5 py-2 text-sm font-emerland text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          Menu
        </button>
        {isVisible && (
          <div className="absolute right-0 top-full mt-2 w-40 p-3 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl">
            <ul className="flex flex-col gap-1">
              {pages.map((page, index) => (
                <li key={index}>
                  <a
                    href={page.path}
                    onClick={() => setIsVisible(false)}
                    className="block px-3 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                  >
                    {page.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}