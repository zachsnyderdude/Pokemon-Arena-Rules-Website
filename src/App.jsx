import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { tabs } from "./tabs";
import { header } from "./classes";

// The side box. Each link is [title, subtitle, url].
const relatedLinks = [
  ["Bulbapedia", "Pokemon Wiki", "https://bulbapedia.bulbagarden.net/"],
  ["Pokemon Database", "Pokemon Info", "https://pokemondb.net/"],
  ["The Official Pokemon Website", "Everything Pokemon", "https://www.pokemon.com/"],
  ["Pokemon Center", "The Pokemon Store", "https://www.pokemoncenter.com/"],
  ["Play Pokemon Arena!", "How About Pokemon Arena!...?", "https://pokemon-arena-k721.onrender.com/"],
  ["Pokeos", "TCG Info", "https://www.pokeos.com/"],
];

// "!" in a file name works in a URL, but encodeURI keeps it safe if the name changes again.
const titleImage = encodeURI("/images/pokemonArena!Title.png");

function RelatedLinks() {
  return (
    // Big screens: pinned to the bottom-left corner. Its width and text grow with the screen
    //   (200px wide at most laptops, up to 300px on huge monitors), and its height is a little over half
    //   the screen but never less than 26rem, so the links never get squashed.
    // Smaller or short screens (phones, tablets, small laptops): it becomes a normal box at the bottom of the page.
    <aside
      className="fixed left-2 bottom-3 z-500 w-[clamp(200px,13vw,300px)] h-[max(56vh,26rem)] max-h-[calc(100vh-5rem)] overflow-y-auto
        flex flex-col justify-evenly px-1.5 py-2 text-red-500 text-[clamp(13px,0.85vw,17px)]
        border-[5px] border-black rounded-[15px] bg-[url(/images/aside1.webp)] bg-cover bg-center bg-no-repeat
        [-webkit-text-stroke:0.25px_black]
        max-[1279px]:static max-[1279px]:w-full max-[1279px]:max-w-[500px] max-[1279px]:mx-auto max-[1279px]:my-8
        max-[1279px]:h-auto max-[1279px]:max-h-none max-[1279px]:p-3 max-[1279px]:text-base
        [@media(max-height:560px)]:static [@media(max-height:560px)]:w-full [@media(max-height:560px)]:max-w-[500px]
        [@media(max-height:560px)]:mx-auto [@media(max-height:560px)]:my-8 [@media(max-height:560px)]:h-auto
        [@media(max-height:560px)]:max-h-none [@media(max-height:560px)]:p-3 [@media(max-height:560px)]:text-base"
    >
      {/* Trimmed copy of relatedLinksAside.png (just the words), so it fills the box width */}
      <img src="/images/aside/relatedLinksAside.png" alt="related links" className="block w-full max-w-[320px] mx-auto h-auto mb-1" />
      {relatedLinks.map(([title, subtitle, url]) => (
        <a key={title} href={url} target="_blank" rel="noopener noreferrer" className="block group py-0.5">
          <h2 className="text-[1.15em] leading-tight font-bold mt-2 group-hover:text-yellow-400 group-hover:underline">{title}</h2>
          <p className="text-[0.9em] leading-tight">{subtitle}</p>
        </a>
      ))}
    </aside>
  );
}

// This is the "Home" page. It sits inside the Navbar route (see main.jsx)
export default function App() {
  // On phones the tab buttons are one row you swipe sideways. Keep the chosen tab scrolled into view.
  const tabBar = useRef(null);
  const location = useLocation();
  useEffect(() => {
    const bar = tabBar.current;
    const current = bar?.querySelector('[aria-current="page"]');
    if (bar && current && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    // On big screens the page gets the same space on both sides as the Related Links box takes up,
    // so the content stays centered and never slides under the box.
    <main
      className="mx-auto w-full max-w-[1920px] px-3 pt-20
        min-[1280px]:px-[calc(clamp(200px,13vw,300px)+1.5rem)]"
    >
      <div>
        {/* Title area */}
        <section>
          <img src="/images/welcomeTo.png" alt="welcome to" className="block mx-auto mt-5 w-[min(55%,600px)] aspect-[1280/260] object-cover max-[850px]:w-[85%]" />

          <div className="relative mx-auto w-[min(80%,1000px)] max-[600px]:w-[95%]">
            {/* The picture has lots of empty space above and below the words, so crop it to just the words */}
            <img src={titleImage} alt="Pokemon Arena! title" className="block w-full aspect-[1280/260] object-cover" />
            <img
              src="/images/byZachSnyder.png"
              alt="by Zach Snyder"
              className="absolute right-[2%] -bottom-[14%] w-[min(32%,320px)] aspect-[900/180] object-cover -rotate-12"
            />
          </div>
        </section>

        <hr className="mx-auto mt-14 mb-8 w-[65%] border-t-[3px] border-black max-[700px]:mt-10 max-[700px]:mb-4" />

        {/* Table of contents */}
        <img src="/images/tableOfContents.png" alt="table of contents" className={`${header} mt-8`} />

        <section>
          {/* Wraps onto more rows on big screens; on phones it's one row you swipe sideways */}
          <nav
            ref={tabBar}
            className="relative flex flex-wrap justify-center gap-3 p-4 mx-auto w-full max-w-[1100px]
              bg-[#333] border-[3px] border-black rounded-[20px]
              max-[700px]:flex-nowrap max-[700px]:justify-start max-[700px]:overflow-x-auto max-[700px]:px-3 max-[700px]:pb-5
              max-[700px]:snap-x max-[700px]:[scrollbar-width:none]"
          >
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={`/home/${tab.path}`}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap snap-center px-5 py-2.5 max-[700px]:px-4 max-[700px]:py-2 rounded-full border-[3px] font-['Trebuchet_MS',Arial,sans-serif] text-[clamp(14px,1.5vw,17px)] font-bold
                  shadow-[0_4px_0_#000] transition duration-200 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#000] ${
                    isActive
                      ? "bg-[#FFCB05] text-[#2A75BB] border-[#2A75BB]"
                      : "bg-[#2A75BB] text-[#FFCB05] border-black hover:bg-[#E3350D] hover:text-white"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>

          {/* The Tab Content: react-router puts the chosen tab here */}
          <div id="tab-content" className="py-5 scroll-mt-24">
            <Outlet />
          </div>
        </section>
      </div>

      {/* Pinned to the bottom-left corner on big screens (so the page stays centered).
          On smaller screens it shows at the bottom of the page instead. */}
      <RelatedLinks />
    </main>
  );
}
