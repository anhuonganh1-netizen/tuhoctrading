import Link from "next/link";

const COURSES = [
  {
    badge: "HOT",
    badgeColor: "bg-red-500 text-white",
    icon: "🎩",
    title: "Jesse Livermore",
    subtitle: "Khóa học 10 ngày",
    desc: "Từ tư duy nền tảng đến thực chiến TTCK Việt Nam. Pivot Point, Pyramiding, Market Key — áp dụng ngay vào HPG, FPT, VCB.",
    href: "/livermore",
    cta: "Học miễn phí ngay",
    color: "from-blue-600/20 to-indigo-600/10",
    border: "border-blue-500/40",
    tag: "10 ngày · Quiz mỗi ngày · VN + BTC + US",
    tagColor: "text-blue-400",
  },
  {
    badge: "AI",
    badgeColor: "bg-[var(--accent)] text-black",
    icon: "🧪",
    title: "AI Trading Lab",
    subtitle: "Chấm điểm biểu đồ",
    desc: "Upload ảnh phân tích của bạn — AI chấm theo 7 tiêu chí, chỉ ra điểm yếu và gợi ý cải thiện như một coach thực sự.",
    href: "/lab",
    cta: "Nộp bài phân tích",
    color: "from-yellow-500/20 to-orange-500/10",
    border: "border-yellow-500/40",
    tag: "Điểm tức thì · 7 tiêu chí · Mọi thị trường",
    tagColor: "text-yellow-400",
  },
  {
    badge: "AI",
    badgeColor: "bg-purple-500 text-white",
    icon: "👑",
    title: "Huyền Thoại Trading",
    subtitle: "Chat với legend",
    desc: "Trực tiếp hỏi Jesse Livermore, Mark Minervini, Stan Weinstein bằng tiếng Việt. AI đóng vai — trả lời đúng triết lý từng người.",
    href: "/legends",
    cta: "Vào phòng trò chuyện",
    color: "from-purple-600/20 to-pink-600/10",
    border: "border-purple-500/40",
    tag: "3 huyền thoại · Tiếng Việt · Không giới hạn",
    tagColor: "text-purple-400",
  },
  {
    badge: "MỚI",
    badgeColor: "bg-green-500 text-white",
    icon: "🎓",
    title: "Lộ Trình Học Tập",
    subtitle: "AI xây lộ trình riêng",
    desc: "Kiểm tra trình độ 5 câu — AI tự thiết kế lộ trình từ Nến Nhật cơ bản đến VCP Minervini nâng cao, phù hợp với bạn.",
    href: "/learn",
    cta: "Kiểm tra trình độ",
    color: "from-green-600/20 to-teal-600/10",
    border: "border-green-500/40",
    tag: "Beginner → Advanced · Quiz đầu vào",
    tagColor: "text-green-400",
  },
];

const LEGENDS = [
  { avatar: "🎩", name: "Jesse Livermore", style: "Pivot Points · Tape Reading", quote: "Thị trường không bao giờ sai. Chỉ có ý kiến con người mới sai." },
  { avatar: "👑", name: "Mark Minervini", style: "SEPA® · VCP Pattern",          quote: "Superperformance không đến từ may mắn. Đó là kết quả của quy trình kỷ luật." },
  { avatar: "📊", name: "Stan Weinstein", style: "Stage Analysis · MA 30W",       quote: "Mua Stage 2, bán Stage 3. Đơn giản vậy thôi." },
];

const STATS = [
  { value: "10",   label: "Ngày học Livermore",  icon: "📅" },
  { value: "3",    label: "Huyền thoại AI",       icon: "👑" },
  { value: "30+",  label: "Quiz thực chiến",      icon: "🎯" },
  { value: "24/7", label: "Học mọi lúc mọi nơi", icon: "⚡" },
];

const WHY_ITEMS = [
  { icon: "🇻🇳", title: "Tập trung TTCK Việt Nam", desc: "Tất cả ví dụ đều dùng HPG, FPT, VCB, MWG — cổ phiếu bạn thực sự giao dịch hàng ngày." },
  { icon: "🤖", title: "AI giải thích như coach", desc: "Không chỉ nói đúng/sai — AI phân tích TẠI SAO và gợi ý cụ thể bạn cần cải thiện điều gì." },
  { icon: "🎯", title: "Học đến đâu thực hành đến đó", desc: "Mỗi bài học có bài tập thực tế, quiz kiểm tra ngay, liên kết thẳng vào AI Lab để áp dụng." },
  { icon: "📈", title: "Từ nền tảng đến nâng cao", desc: "Từ Nến Nhật, S/R cơ bản đến Pivot Point Livermore, VCP Minervini, Stage Analysis Weinstein." },
];

const ROADMAP = [
  { step: "01", title: "Kiểm tra trình độ",        desc: "5 câu quiz — AI xếp loại Beginner/Intermediate/Advanced",       icon: "🎯", href: "/learn" },
  { step: "02", title: "Học Jesse Livermore",       desc: "10 ngày — từ tư duy đến kỹ thuật thực chiến TTCK Việt Nam",     icon: "🎩", href: "/livermore" },
  { step: "03", title: "Thực hành với AI Lab",      desc: "Upload biểu đồ thật, nhận điểm số và nhận xét chi tiết từ AI",  icon: "🧪", href: "/lab" },
  { step: "04", title: "Chat với Huyền Thoại",      desc: "Hỏi trực tiếp Livermore, Minervini, Weinstein bằng tiếng Việt", icon: "👑", href: "/legends" },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">

      {/* ═══ HERO ═══════════════════════════════════════════════════════ */}
      <section className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        {/* Glow background */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--accent)]/5 rounded-full blur-3xl" />
        </div>

        <div className="inline-flex items-center gap-2 bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] text-sm font-semibold px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse" />
          Powered by Claude AI · Miễn phí hoàn toàn
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          Tự Học Trading<br />
          <span className="text-[var(--accent)]">Từ A&nbsp;–&nbsp;Z</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-4 leading-relaxed">
          Nền tảng học trading duy nhất dạy từ <strong className="text-white">Jesse Livermore đến TTCK Việt Nam</strong> — có AI chấm bài, có huyền thoại trả lời câu hỏi.
        </p>
        <p className="text-gray-500 mb-12">Không cần kinh nghiệm · Học theo tốc độ của bạn · Hoàn toàn miễn phí</p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/livermore"
            className="bg-[var(--accent)] text-black font-extrabold px-10 py-4 rounded-2xl text-lg hover:opacity-90 transition-opacity shadow-lg shadow-[var(--accent)]/20"
          >
            🎩 Bắt đầu học Livermore
          </Link>
          <Link
            href="/learn"
            className="border border-[var(--border)] text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:border-[var(--accent)]/60 transition-colors"
          >
            Kiểm tra trình độ →
          </Link>
        </div>

        <p className="text-xs text-gray-600 mt-6">Đã có người đang học — tham gia ngay hôm nay</p>
      </section>

      {/* ═══ STATS ══════════════════════════════════════════════════════ */}
      <section className="border-y border-[var(--border)] bg-[var(--card)]">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className="text-3xl font-extrabold text-[var(--accent)]">{s.value}</div>
              <div className="text-gray-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ COURSES ════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-[var(--accent)] text-sm font-bold uppercase tracking-widest mb-3">Nội dung học</p>
          <h2 className="text-4xl font-extrabold mb-4">4 Phân Khu Học Tập</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">Từ lý thuyết kinh điển đến thực chiến với AI — tất cả trong một nền tảng.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {COURSES.map((c) => (
            <div key={c.title} className={`card p-7 bg-gradient-to-br ${c.color} border ${c.border} flex flex-col gap-4 hover:scale-[1.01] transition-transform`}>
              <div className="flex items-start justify-between">
                <span className="text-5xl">{c.icon}</span>
                <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${c.badgeColor}`}>{c.badge}</span>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">{c.subtitle}</div>
                <h3 className="text-2xl font-bold mb-2">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
              </div>
              <p className={`text-xs font-semibold ${c.tagColor}`}>{c.tag}</p>
              <Link
                href={c.href}
                className="mt-auto inline-block bg-white/10 hover:bg-white/20 transition-colors text-white font-bold text-sm px-6 py-3 rounded-xl w-fit"
              >
                {c.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ ROADMAP ════════════════════════════════════════════════════ */}
      <section className="border-y border-[var(--border)] bg-[var(--card)]">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[var(--accent)] text-sm font-bold uppercase tracking-widest mb-3">Lộ trình đề xuất</p>
            <h2 className="text-4xl font-extrabold mb-4">Bắt Đầu Từ Đây</h2>
            <p className="text-gray-400">4 bước để đi từ người mới đến trader có hệ thống</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {ROADMAP.map((r, i) => (
              <Link key={r.step} href={r.href} className="card p-5 hover:border-[var(--accent)]/40 transition-colors group">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-4xl font-extrabold text-[var(--accent)]/20 group-hover:text-[var(--accent)]/40 transition-colors leading-none">{r.step}</span>
                  {i < ROADMAP.length - 1 && (
                    <span className="hidden md:block text-gray-700 text-xs ml-auto">——→</span>
                  )}
                </div>
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-bold text-sm mb-2 text-white group-hover:text-[var(--accent)] transition-colors">{r.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{r.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LEGENDS PREVIEW ════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-[var(--accent)] text-sm font-bold uppercase tracking-widest mb-3">Huyền thoại trading</p>
          <h2 className="text-4xl font-extrabold mb-4">Học Từ Người Giỏi Nhất</h2>
          <p className="text-gray-400 text-lg">AI đóng vai — trả lời đúng triết lý và phong cách của từng huyền thoại</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {LEGENDS.map((l) => (
            <div key={l.name} className="card p-6 hover:border-gray-600 transition-colors">
              <div className="text-5xl mb-4">{l.avatar}</div>
              <h3 className="font-bold text-lg mb-1">{l.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{l.style}</p>
              <blockquote className="text-gray-300 text-sm italic border-l-2 border-[var(--accent)]/40 pl-3 leading-relaxed">
                "{l.quote}"
              </blockquote>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/legends"
            className="inline-block border border-[var(--border)] hover:border-[var(--accent)]/50 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            👑 Chat với huyền thoại ngay →
          </Link>
        </div>
      </section>

      {/* ═══ WHY ════════════════════════════════════════════════════════ */}
      <section className="border-t border-[var(--border)] bg-[var(--card)]">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold mb-4">Tại Sao Chọn Nền Tảng Này?</h2>
            <p className="text-gray-400">Được xây dựng dành riêng cho nhà đầu tư Việt Nam</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {WHY_ITEMS.map((w) => (
              <div key={w.title} className="flex gap-5">
                <div className="text-4xl flex-shrink-0 mt-1">{w.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{w.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BOTTOM ═════════════════════════════════════════════════ */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="card p-12 bg-gradient-to-br from-[var(--accent)]/10 to-blue-500/5 border-[var(--accent)]/30">
          <h2 className="text-4xl font-extrabold mb-4">
            Sẵn Sàng Tự Học Trading<br />
            <span className="text-[var(--accent)]">Từ A đến Z?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Bắt đầu từ khóa học Jesse Livermore — 10 ngày, mỗi ngày 15-20 phút, áp dụng ngay vào TTCK Việt Nam.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/livermore"
              className="bg-[var(--accent)] text-black font-extrabold px-10 py-4 rounded-2xl text-lg hover:opacity-90 transition-opacity shadow-lg shadow-[var(--accent)]/20"
            >
              🎩 Bắt đầu ngay — Miễn phí
            </Link>
            <Link
              href="/lab"
              className="border border-[var(--border)] text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:border-[var(--accent)]/60 transition-colors"
            >
              🧪 Thử AI Lab
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
