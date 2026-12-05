import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import ErrorPage from "./ErrorPage";
import Search, { useSearchJump } from "./Search";

// Each link is a Pokemon-styled picture. These are trimmed copies (in images/navbar/) of the
// 1280x720 originals, cut down to just the words so they can be shown big and readable.
const links = [
  { to: "/home", label: "Pokemon Arena!", image: "/images/navbar/pokemonArena!NavBar.png" },
  { to: "/pokemon-page", label: "Pokemon Page", image: "/images/navbar/pokemonPageNavBar.png" },
  { to: "/about", label: "About", image: "/images/navbar/about.png" },
  { to: "/contact", label: "Contact", image: "/images/navbar/contact.png" },
];

// One picture link. "imageClass" sets its size, which is different in the desktop bar and the phone menu.
function PictureLink({ link, imageClass, onClick }) {
  return (
    <NavLink
      to={link.to}
      onClick={onClick}
      className={({ isActive }) =>
        `block rounded-full px-1 py-0.5 transition duration-200 hover:-translate-y-0.5 hover:brightness-110 ${
          isActive ? "bg-white/15 ring-2 ring-[#FFCB05]" : ""
        }`
      }
    >
      <img src={encodeURI(link.image)} alt={link.label} className={`block w-auto ${imageClass}`} />
    </NavLink>
  );
}

// The Navbar route: draws the navbar and search bar, then shows the current page below it with <Outlet />.
//
// Computers (1024px wide and up): the links sit at the very top-left of the page and scroll away with it,
//   and the search bar stays pinned to the top-right corner.
// Phones and tablets: a bar stays pinned across the top with a menu button and the search bar.
//   The menu button opens the links.
export default function Navbar() {
  // Scrolls to the right spot after a search result is clicked.
  useSearchJump();

  // The phone menu remembers which page it was opened on, so it closes by itself when the page changes.
  const location = useLocation();
  const [menuOpenedOn, setMenuOpenedOn] = useState(null);
  const menuOpen = menuOpenedOn === location.pathname;
  const setMenuOpen = (open) => setMenuOpenedOn(open ? location.pathname : null);

  return (
    // "isolate" lets the background layer below sit behind everything without hiding it.
    // overflow-x-clip stops anything from making the page scroll sideways on phones.
    <div className="relative isolate min-h-screen overflow-x-clip">
      {/* The background picture. It's its own layer pinned to the screen, because phones
          (especially iPhones) don't support "background-attachment: fixed". */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-[url(/images/background.jpg)] bg-cover bg-center bg-no-repeat" />

      <header>
        {/* Computer navbar: at the very top of the page, scrolls away with it */}
        <nav className="absolute top-0 left-2 z-1000 max-[1023px]:hidden" aria-label="Main">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5 list-none bg-[#333] border-[3px] border-t-0 border-black rounded-b-[15px]">
            {links.map((link) => (
              <li key={link.to}>
                <PictureLink link={link} imageClass="h-[clamp(30px,3.4vw,46px)]" />
              </li>
            ))}
          </ul>
        </nav>

        {/* Search bar: pinned top-right on computers, full width across the top on phones (with the menu button) */}
        <div
          className="fixed top-0 right-2 z-1000 flex items-center gap-2 p-2 bg-[#333] border-[3px] border-t-0 border-black rounded-b-[15px]
            max-[1023px]:inset-x-0 max-[1023px]:rounded-none max-[1023px]:border-x-0 max-[1023px]:px-3"
        >
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="min-[1024px]:hidden shrink-0 grid place-items-center size-11 rounded-full border-[3px] border-black
              bg-[#E3350D] active:scale-95 transition"
          >
            {/* Three lines that turn into an X when the menu is open */}
            <span className="relative block w-5 h-3.5">
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-white transition ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-[3px] w-5 rounded bg-white transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-white transition ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>

          <div className="flex-1 min-w-0">
            <Search />
          </div>
        </div>

        {/* Phone menu: drops down under the top bar. Tapping the dark area behind it closes it. */}
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-998 bg-black/50 min-[1024px]:hidden" onClick={() => setMenuOpen(false)} />
            <nav
              aria-label="Main"
              className="fixed top-[63px] inset-x-0 z-999 min-[1024px]:hidden bg-[#333] border-b-[3px] border-black
                rounded-b-[15px] shadow-[0_6px_0_#000]"
            >
              <ul className="flex flex-col items-center gap-4 py-5 list-none">
                {links.map((link) => (
                  <li key={link.to}>
                    <PictureLink link={link} imageClass="h-10" onClick={() => setMenuOpen(false)} />
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}
      </header>

      {/* If a page crashes, show the error page instead of a blank screen */}
      <ErrorBoundary FallbackComponent={ErrorPage}>
        <Outlet />
      </ErrorBoundary>
    </div>
  );
}
