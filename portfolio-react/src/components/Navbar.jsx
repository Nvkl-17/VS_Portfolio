import { Link, NavLink } from "react-router-dom";
import { PAGES, RESUME } from "../data.js";
import { asset } from "../utils.js";

export default function Navbar() {
  return (
    <header className="nav">
      <Link className="logo" to="/">{"> PORTFOLIO"}</Link>
      <nav>
        {PAGES.map((p) => (
          <NavLink key={p} to={p === "home" ? "/" : `/${p}`} end className={({ isActive }) => (isActive ? "active" : "")}>
            {p}
          </NavLink>
        ))}
      </nav>
      <a className="btn lime sm" href={asset(RESUME)} download="Vithya_Sri_R_Resume.pdf">Resume ⬇</a>
      <div className="win" aria-hidden="true"><i /><i /><i /></div>
    </header>
  );
}
