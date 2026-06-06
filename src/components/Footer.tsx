import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { SITE } from "../data/projects";

const links = [
  { to: "/", label: "Giới thiệu" },
  { to: "/du-an", label: "Dự án" },
  { to: "/tong-ket", label: "Tổng kết" },
];

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="container-x py-16 text-center">
        <span className="chip">
          <Heart className="h-3.5 w-3.5" fill="currentColor" /> Cảm ơn bạn
        </span>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Cảm ơn đã <span className="gradient-text">ghé thăm!</span> 💗
        </h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Hy vọng bạn thấy hành trình AI và Công nghệ số của mình thú vị. Hẹn gặp lại nhé!
        </p>
        <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-block rounded-full border-2 border-ink px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-rose py-5 text-center text-sm font-bold uppercase tracking-wider text-white">
        © {SITE.year} {SITE.fullName} · {SITE.major}
      </div>
    </footer>
  );
}
