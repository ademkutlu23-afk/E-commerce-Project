import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import facebookFirstBar from "../assets/facebookfirstbar.svg";
import instagramFirstBar from "../assets/instagramfirstbar.svg";
import youtubeFirstBar from "../assets/youtubefirstbar.svg";
import twitterFirstBar from "../assets/twitterfirstbar.svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const user = useSelector((state) => state.client.user);
  const location = useLocation();
  const loginLink = { pathname: "/login", state: { from: location } };

  useEffect(() => {
    if (!user.email || !window.crypto?.subtle) return;

    let active = true;
    const email = user.email.trim().toLowerCase();
    const bytes = new TextEncoder().encode(email);
    window.crypto.subtle.digest("SHA-256", bytes).then((buffer) => {
      const hash = Array.from(new Uint8Array(buffer), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
      if (active) setAvatar({ email: user.email, url: `https://gravatar.com/avatar/${hash}?s=64&d=mp` });
    }).catch(() => {});

    return () => { active = false; };
  }, [user.email]);

  return (
    <header>
      <div className="hidden min-h-[58px] w-full bg-[#252B42] text-white md:flex">
        <div className="mx-auto flex w-full max-w-[1292px] items-center justify-between px-6 text-xs font-bold md:px-0">
          <div className="flex items-center gap-5">
            <p>(225) 555-0118</p>
            <p>michelle.rivera@example.com</p>
          </div>

          <p>Follow Us and get a chance to win 80% off</p>

          <div className="flex items-center gap-3">
            <p>Follow Us:</p>
            <img src={instagramFirstBar} alt="Instagram" className="h-4 w-4" />
            <img src={facebookFirstBar} alt="Facebook" className="h-4 w-4" />
            <img src={youtubeFirstBar} alt="YouTube" className="h-4 w-4" />
            <img src={twitterFirstBar} alt="Twitter" className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1292px] flex-wrap items-center justify-between px-6 py-5 md:px-0">
        <Link className="text-2xl font-bold text-[#252B42]" to="/">
          Bandage
        </Link>

        <nav
          onClick={() => setMenuOpen(false)}
          className={`${
            menuOpen ? "flex" : "hidden"
          } order-3 mt-6 w-full flex-col items-center gap-5 text-sm font-bold text-[#737373] md:order-none md:mt-0 md:flex md:w-auto md:flex-row md:gap-6 md:text-sm`}
        >
          <Link to="/">Home</Link>
          <Link to="/shop" className="flex items-center gap-1">
            Shop
            <ChevronDown size={12} />
          </Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/team">Team</Link>
          {!user.email && (
            <div className="flex gap-3 md:hidden">
              <Link to={loginLink}>Login</Link>
              <Link to="/signup">Register</Link>
            </div>
          )}
        </nav>

        <div className="flex items-center gap-4 text-[#23A6F0] md:gap-4">
          {user.email ? (
            <div className="flex items-center gap-2 text-sm font-bold">
              {avatar?.email === user.email ? (
                <img src={avatar.url} alt="" className="size-7 rounded-full" />
              ) : <User size={17} />}
              <span className="max-w-24 truncate md:max-w-40">{user.name || user.email}</span>
            </div>
          ) : (
            <div className="hidden items-center gap-2 text-sm font-bold md:flex">
              <User size={17} />
              <Link to={loginLink}>Login</Link>
              <span>/</span>
              <Link to="/signup">Register</Link>
            </div>
          )}

          <button type="button" aria-label="Ara">
            <Search className="size-6 md:size-[18px]" />
          </button>

          <Link to="/cart" className="flex items-center gap-1" aria-label="Sepet">
            <ShoppingCart className="size-6 md:size-[18px]" />
            <span className="hidden text-xs md:inline">1</span>
          </Link>

          <Link
            to="/favorites"
            className="hidden items-center gap-1 md:flex"
            aria-label="Favoriler"
          >
            <Heart size={18} />
            <span className="text-xs">1</span>
          </Link>

          <button
            type="button"
            className="md:hidden"
            aria-label="Menüyü aç veya kapat"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
