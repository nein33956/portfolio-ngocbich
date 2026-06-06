import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import Aurora from "../components/Aurora";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { getIcon } from "../lib/icons";

export default function Projects() {
  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden pt-32 pb-10 sm:pt-40">
        <Aurora />
        <div className="container-x text-center">
          <Reveal>
            <span className="chip"><Sparkles className="h-3.5 w-3.5" /> Trang Dự án</span>
            <h1 className="mt-4 font-display text-6xl font-extrabold leading-[0.95] tracking-tight text-ink sm:text-7xl">
              Tập hợp <span className="gradient-text">6 dự án</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-ink-soft">
              Mỗi dự án trình bày đầy đủ: mục tiêu, yêu cầu đề bài, minh chứng đã nộp và phần trích
              nguồn AI minh bạch. Bấm vào để xem chi tiết nha! 💗
            </p>
          </Reveal>
        </div>
      </section>

      {/* List bold */}
      <section className="pb-16">
        <div className="container-x">
          <div className="mx-auto max-w-4xl space-y-4">
            {projects.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.06}>
                  <Link
                    to={`/du-an/${p.slug}`}
                    className="card-surface group flex items-center gap-5 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-glow sm:gap-7 sm:p-6"
                  >
                    <span className="font-display text-5xl font-extrabold leading-none text-brand-100 transition-colors group-hover:text-brand-300 sm:text-7xl">
                      {String(p.id).padStart(2, "0")}
                    </span>
                    <span className="hidden h-12 w-12 flex-none place-items-center rounded-xl bg-ink text-white transition-colors group-hover:bg-brand-600 sm:grid">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">{p.task}</span>
                      <h3 className="font-display text-lg font-extrabold text-ink sm:text-2xl">{p.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-ink-soft sm:line-clamp-1">{p.short}</p>
                      <div className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
                        {p.tools.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-brand-100 text-brand-700 transition-all group-hover:bg-brand-600 group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
