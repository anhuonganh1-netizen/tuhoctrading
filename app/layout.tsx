import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tự Học Trading Từ A - Z",
  description: "Nền tảng tự học trading dành cho nhà đầu tư Việt Nam — Jesse Livermore, AI chấm biểu đồ, chat với huyền thoại. Miễn phí hoàn toàn.",
};

const NAV_LINKS = [
  { href: "/livermore", label: "🎩 Livermore",    highlight: true  },
  { href: "/lab",       label: "AI Lab",           highlight: false },
  { href: "/legends",   label: "Huyền Thoại",      highlight: false },
  { href: "/learn",     label: "Lộ Trình",         highlight: false },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased min-h-screen">

        {/* NAV */}
        <nav className="border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">📈</span>
              <div>
                <div className="font-extrabold text-base text-white leading-tight">Tự Học Trading</div>
                <div className="text-[10px] text-[var(--accent)] font-semibold leading-tight tracking-widest uppercase">Từ A – Z</div>
              </div>
            </Link>

            <div className="flex items-center gap-1 text-sm font-medium">
              {NAV_LINKS.map((l) =>
                l.highlight ? (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="bg-[var(--accent)]/10 border border-[var(--accent)]/40 text-[var(--accent)] hover:bg-[var(--accent)]/20 px-4 py-2 rounded-lg transition-colors font-semibold"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-gray-400 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    {l.label}
                  </Link>
                )
              )}
              <Link
                href="/lab"
                className="ml-2 bg-[var(--accent)] text-black text-sm py-2 px-5 rounded-lg font-bold hover:opacity-85 transition-opacity"
              >
                Bắt đầu →
              </Link>
            </div>
          </div>
        </nav>

        {children}

        {/* FOOTER */}
        <footer className="border-t border-[var(--border)] bg-[var(--card)] mt-0">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-4 gap-8 mb-10">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">📈</span>
                  <div>
                    <div className="font-extrabold text-white">Tự Học Trading Từ A - Z</div>
                    <div className="text-xs text-gray-500">Dành cho nhà đầu tư Việt Nam</div>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                  Nền tảng học trading miễn phí — từ tư duy Livermore đến kỹ thuật thực chiến trên TTCK Việt Nam, BTC và chứng khoán Mỹ.
                </p>
              </div>

              {/* Links */}
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Khóa học</div>
                <div className="space-y-2">
                  <Link href="/livermore" className="block text-sm text-gray-500 hover:text-white transition-colors">🎩 Jesse Livermore (10 ngày)</Link>
                  <Link href="/learn"     className="block text-sm text-gray-500 hover:text-white transition-colors">🎓 Lộ trình học tập</Link>
                  <Link href="/legends"   className="block text-sm text-gray-500 hover:text-white transition-colors">👑 Chat Huyền Thoại</Link>
                  <Link href="/lab"       className="block text-sm text-gray-500 hover:text-white transition-colors">🧪 AI Trading Lab</Link>
                </div>
              </div>

              {/* Legends */}
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Huyền thoại</div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">🎩 Jesse Livermore</p>
                  <p className="text-sm text-gray-500">👑 Mark Minervini</p>
                  <p className="text-sm text-gray-500">📊 Stan Weinstein</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-600">© 2026 Tự Học Trading Từ A - Z · Miễn phí · Dành cho nhà đầu tư Việt Nam</p>
              <p className="text-xs text-gray-700">Powered by <span className="text-[var(--accent)]">Claude AI</span> · Anthropic</p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
