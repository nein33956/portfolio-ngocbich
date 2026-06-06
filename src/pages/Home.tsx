import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Target,
  Rocket,
  CheckCircle2,
  Calendar,
  FolderKanban,
} from "lucide-react";
import Aurora from "../components/Aurora";
import Reveal from "../components/Reveal";
import { projects, SITE } from "../data/projects";
import { getIcon } from "../lib/icons";

const stats = [
  { big: "6", lbl: "Dự án thực hành", icon: FolderKanban },
  { big: "100%", lbl: "Bài đã nộp", icon: CheckCircle2 },
  { big: "12+", lbl: "Công cụ & AI", icon: Sparkles },
  { big: "2026", lbl: "Năm hoàn thành", icon: Calendar },
];

const goals = [
  {
    icon: Target,
    title: "Mục tiêu học tập",
    body: "Nắm vững năng lực số nền tảng phục vụ học tập & nghiên cứu dược học: quản lý tài liệu khoa học, tra cứu thông tin đáng tin cậy, sử dụng AI hiệu quả và có đạo đức.",
  },
  {
    icon: Rocket,
    title: "Định hướng phát triển",
    body: "Trở thành dược sĩ biết tận dụng công nghệ số: ứng dụng AI hỗ trợ học tập & tra cứu dược, đảm bảo an toàn dữ liệu và liêm chính học thuật.",
  },
];

const portfolioGoals = [
  "Thể hiện các kỹ năng số đã học qua 6 dự án thực hành cụ thể.",
  "Lưu trữ sản phẩm cá nhân có hệ thống, dễ truy cập & chia sẻ.",
  "Ghi lại quá trình tự học và sự tiến bộ về năng lực số.",
  "Phản ánh tư duy học thuật: minh bạch nguồn, dùng AI có trách nhiệm.",
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
        <Aurora />
        <div className="container-x text-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="chip"><Sparkles className="h-3.5 w-3.5" /> Portfolio cá nhân · Môn AI và Công nghệ số</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mx-auto mt-7 max-w-5xl font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-ink sm:text-[3.5rem] lg:text-6xl"
          >
            Mình là <br />
            <span className="gradient-text">{SITE.fullName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            Sinh viên <b className="text-brand-700">{SITE.major}</b>, mê công nghệ và sự gọn gàng.
            Đây là nơi mình khoe hành trình làm chủ <b className="text-brand-700">AI &amp; công nghệ số</b> —
            từ quản lý dữ liệu, tra cứu thông tin đến ứng dụng AI có trách nhiệm. 💗
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.19 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <Link to="/du-an" className="btn-primary">Khám phá 6 dự án <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/tong-ket" className="btn-outline">Tổng kết hành trình</Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.lbl} className="card-surface p-5 text-center">
                <s.icon className="mx-auto h-5 w-5 text-brand-600" />
                <div className="mt-2 font-display text-3xl font-extrabold text-ink">{s.big}</div>
                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-muted">{s.lbl}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== GIỚI THIỆU — thẻ hồ sơ hồng ===== */}
      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Về mình</span>
            <h2 className="mt-2 max-w-2xl font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Đôi nét giới thiệu
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
              Mình là {SITE.fullName}, sinh viên {SITE.major}. Là người gọn gàng và yêu sự rõ ràng,
              với mình môn AI và Công nghệ số là cơ hội rèn một phong cách làm việc số: chỉn chu,
              hiệu quả và có trách nhiệm.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Thẻ hồ sơ */}
            <Reveal>
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-rose p-6 text-white shadow-glow">
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15 blur-2xl" />
                <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/20 font-display text-lg font-extrabold backdrop-blur">
                  {initials(SITE.fullName)}
                </div>
                <h3 className="relative mt-4 font-display text-xl font-extrabold leading-tight">{SITE.fullName}</h3>
                <p className="relative mt-1 text-xs text-white/85">{SITE.major}</p>
                <p className="relative text-xs text-white/85">{SITE.school}</p>
                <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
                  {SITE.hobbies.split(",").map((h) => (
                    <span key={h} className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur">
                      {h.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 2 thẻ mục tiêu */}
            {goals.map((g, i) => (
              <Reveal key={g.title} delay={(i + 1) * 0.08}>
                <div className="card-surface h-full p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-ink">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MỤC TIÊU PORTFOLIO ===== */}
      <section className="py-16">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="kicker">Mục tiêu Portfolio</span>
              <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
                Vì sao mình làm <span className="gradient-text">Portfolio</span> này?
              </h2>
              <p className="mt-4 text-ink-soft">
                Đây là nơi mình tổng hợp, hệ thống hóa kết quả học tập và thể hiện sự trưởng thành về
                năng lực số trong suốt môn học.
              </p>
            </div>
            <div className="space-y-3">
              {portfolioGoals.map((g, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-4">
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-sm text-ink-soft">{g}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREVIEW DỰ ÁN ===== */}
      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker="Dự án nổi bật" title="6 năng lực · 6 dự án" />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.08}>
                  <Link
                    to={`/du-an/${p.slug}`}
                    className="card-surface group relative flex h-full flex-col overflow-hidden p-6 transition-all hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-glow"
                  >
                    <span className="pointer-events-none absolute -right-1 -top-4 font-display text-8xl font-extrabold text-brand-50 transition-colors group-hover:text-brand-100">
                      {String(p.id).padStart(2, "0")}
                    </span>
                    <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-ink text-white transition-colors group-hover:bg-brand-600">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="relative mt-5 text-[10px] font-bold uppercase tracking-wider text-brand-600">{p.task}</span>
                    <h3 className="relative mt-1 font-display text-xl font-extrabold text-ink">{p.title}</h3>
                    <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.short}</p>
                    <span className="relative mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-700 transition-all group-hover:gap-2.5">
                      Xem chi tiết <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link to="/du-an" className="btn-primary"><FolderKanban className="h-4 w-4" /> Xem tất cả dự án</Link>
          </div>
        </div>
      </section>

      {/* ===== Cam kết ===== */}
      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-rose p-10 text-center text-white shadow-glow sm:p-14">
              <ShieldCheck className="mx-auto h-12 w-12" />
              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Cam kết liêm chính học thuật</h2>
              <p className="mx-auto mt-3 max-w-2xl text-white/90">
                Toàn bộ Portfolio được thực hiện trung thực. Mọi nội dung tham khảo và công cụ AI đều
                được ghi nguồn rõ ràng ở từng dự án.
              </p>
              <p className="mt-5 font-display text-lg font-bold italic">— {SITE.fullName}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function initials(name: string) {
  const parts = name.replace(/\[|\]/g, "").trim().split(/\s+/);
  if (parts.length < 2) return (parts[0]?.slice(0, 2) || "NB").toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <span className="kicker">{kicker}</span>
      <h2 className="mt-2 font-display text-4xl font-extrabold text-ink sm:text-5xl">{title}</h2>
      <div className="rule mx-auto mt-4 w-24" />
    </div>
  );
}
