import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { tabs } from "./tabs";

// ---------------------------------------------------------------------------
// How the search works:
// 1. Every tab is turned into plain HTML once (renderToStaticMarkup) and every
//    paragraph, list item, heading and picture is saved as one search entry.
// 2. Typing in the box shows the entries that contain the words.
// 3. Clicking one opens that tab, then useSearchJump() (used in Navbar.jsx)
//    finds the same spot on the real page, scrolls to it and flashes it.
// So new text added to tabs.jsx is searchable automatically.
// ---------------------------------------------------------------------------

// The pages from the top navbar, so people can also search for them by name.
const pages = [
  { path: "/home", label: "Pokemon Arena! (Home)" },
  { path: "/pokemon-page", label: "Pokemon Page" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

// The tags that become search entries. They are also what we look for on the real page.
const SPOT_SELECTOR = "p, li, h1, h2, h3, img";
const INLINE_TAGS = new Set(["STRONG", "EM", "B", "I", "SPAN", "A", "BR"]);

// The text that belongs to this tag itself (not the text of a list nested inside it).
function ownText(el) {
  if (el.tagName === "IMG") return el.getAttribute("alt") || "";
  let text = "";
  for (const node of el.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) text += node.textContent;
    else if (node.nodeType === Node.ELEMENT_NODE && INLINE_TAGS.has(node.tagName)) text += " " + node.textContent;
  }
  return text.replace(/\s+/g, " ").trim();
}

// Every spot in a container, with "nth" counting repeats of the same text (e.g. several "Overview" headings).
function findSpots(container) {
  const seen = {};
  const spots = [];
  for (const el of container.querySelectorAll(SPOT_SELECTOR)) {
    const text = ownText(el);
    if (!text) continue;
    seen[text] = (seen[text] || 0) + 1;
    spots.push({ el, text, nth: seen[text] });
  }
  return spots;
}

// Built the first time someone clicks the search bar. react-dom/server is loaded only then,
// so it doesn't slow down the first page load.
let searchIndex = null;
async function buildSearchIndex() {
  if (searchIndex) return searchIndex;
  const { renderToStaticMarkup } = await import("react-dom/server");
  const index = [];
  for (const page of pages) {
    index.push({ to: page.path, where: "Page", text: page.label });
  }
  for (const tab of tabs) {
    const to = `/home/${tab.path}`;
    index.push({ to, where: "Tab", text: tab.label });
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(tab.element), "text/html");
    for (const { text, nth } of findSpots(doc.body)) {
      index.push({ to, where: tab.label, text, nth });
    }
  }
  searchIndex = index;
  return searchIndex;
}

// Show the matching part of the text in bold yellow.
function Highlighted({ text, query }) {
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i === -1) return text;
  // Long text gets cut down to the part around the match.
  const from = Math.max(0, i - 40);
  const to = Math.min(text.length, i + query.length + 60);
  return (
    <>
      {from > 0 && "…"}
      {text.slice(from, i)}
      <mark className="bg-transparent text-[#FFCB05] font-bold">{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length, to)}
      {to < text.length && "…"}
    </>
  );
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(searchIndex);
  const navigate = useNavigate();
  const boxRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2 || !index) return [];
    return index
      .filter((entry) => entry.text.toLowerCase().includes(q))
      .slice(0, 12);
  }, [query, index]);

  function loadIndex() {
    if (!index) buildSearchIndex().then(setIndex);
  }

  // Close the dropdown when clicking anywhere else.
  useEffect(() => {
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function go(entry) {
    setOpen(false);
    setQuery("");
    navigate(entry.to, { state: entry.nth ? { find: entry.text, nth: entry.nth } : { find: null } });
  }

  function onKeyDown(e) {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      go(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={boxRef} className="relative w-[340px] max-w-full max-[1023px]:w-full">
      <input
        type="search"
        value={query}
        placeholder="Search the rules…"
        aria-label="Search the site"
        onChange={(e) => {
          loadIndex();
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => {
          loadIndex();
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        className="w-full h-11 px-4 rounded-full border-[3px] border-black bg-white text-black
          font-['Trebuchet_MS',Arial,sans-serif] text-base outline-none focus:border-[#FFCB05]"
      />

      {showDropdown && (
        <ul
          className="absolute right-0 mt-2 w-[min(420px,95vw)] max-[1023px]:w-full max-h-[60vh] overflow-y-auto p-1.5 list-none
            bg-[#333] border-[3px] border-black rounded-[15px] font-['Trebuchet_MS',Arial,sans-serif] shadow-[0_6px_0_#000]"
        >
          {!index && <li className="px-3 py-2 text-white/70">Loading…</li>}
          {index && results.length === 0 && <li className="px-3 py-2 text-white/70">No results for “{query.trim()}”</li>}
          {results.map((entry, i) => (
            <li key={`${entry.to}-${entry.text}-${entry.nth}`}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => go(entry)}
                className={`w-full text-left px-3 py-2.5 rounded-[10px] cursor-pointer ${
                  i === active ? "bg-[#2A75BB]" : ""
                }`}
              >
                <span className="block text-xs uppercase tracking-wide text-[#E3350D] font-bold">{entry.where}</span>
                <span className="block text-sm text-white">
                  <Highlighted text={entry.text} query={query.trim()} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// After a search result is clicked, scroll to the matching spot and flash it.
export function useSearchJump() {
  const location = useLocation();
  useEffect(() => {
    const target = location.state;
    if (!target || !("find" in target)) return;

    // Wait one frame so the new tab is on the screen.
    const frame = requestAnimationFrame(() => {
      if (!target.find) {
        // A whole page or tab was picked: just go to its top.
        const tabContent = document.getElementById("tab-content");
        if (tabContent && location.pathname.startsWith("/home/")) {
          tabContent.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      const container = document.getElementById("tab-content");
      if (!container) return;
      const spot = findSpots(container).find((s) => s.text === target.find && s.nth === target.nth);
      if (!spot) return;
      spot.el.scrollIntoView({ behavior: "smooth", block: "center" });
      spot.el.classList.add("search-flash");
      setTimeout(() => spot.el.classList.remove("search-flash"), 2500);
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);
}
