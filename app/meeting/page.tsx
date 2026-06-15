"use client";

import { useState } from "react";

interface ActionItem {
  task: string;
  owner: string;
  deadline: string;
  priority: "high" | "medium" | "low";
}

interface MeetingResult {
  title: string;
  participants: string[];
  summary: string;
  action_items: ActionItem[];
  decisions: string[];
  blockers: string[];
  next_meeting: string | null;
  email_draft: string;
}

const SAMPLE_TRANSCRIPT = `Họp ngày 14/6/2026 – Team Product & Dev

Thành phần: Minh (PM), Lan (Dev Lead), Hùng (Designer), Tuấn (QA)

Minh: Chào mọi người. Hôm nay họp về tiến độ sprint 3 và kế hoạch ra mắt tính năng thanh toán.

Lan: Sprint 3 đang ổn, backend API xong 80%. Còn lại phần tích hợp payment gateway, dự kiến xong thứ 4 tuần này.

Hùng: UI màn hình thanh toán đã hoàn thiện, đang chờ Lan để test tích hợp.

Tuấn: Tôi cần Lan giao môi trường staging trước thứ 3 để bắt đầu test.

Minh: Quyết định: Ra mắt tính năng thanh toán vào ngày 20/6. Lan cần bàn giao staging cho Tuấn trước thứ 3 (16/6). Hùng sẽ làm bộ ảnh marketing trước ngày 18/6. Tuấn hoàn thiện báo cáo test trước 19/6.

Lan: Vấn đề: Chưa có sandbox key từ VNPay, tôi sẽ liên hệ họ hôm nay.

Minh: OK mọi người. Họp lại thứ 5 (19/6) lúc 9h để review kết quả test.`;

const PRIORITY_CONFIG = {
  high: { label: "Cao", className: "bg-red-500/15 text-red-400 border border-red-500/30" },
  medium: { label: "TB", className: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30" },
  low: { label: "Thấp", className: "bg-green-500/15 text-green-400 border border-green-500/30" },
};

export default function MeetingPage() {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MeetingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTab, setActiveTab] = useState<"summary" | "email">("summary");

  const summarize = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Lỗi phân tích");
      const data = await res.json();
      setResult(data);
      setActiveTab("summary");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = async () => {
    if (!result?.email_draft) return;
    await navigator.clipboard.writeText(result.email_draft);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const loadSample = () => {
    setTranscript(SAMPLE_TRANSCRIPT);
    setResult(null);
    setError(null);
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">🎙️</span>
          <h1 className="text-4xl font-bold">AI Meeting Summarizer</h1>
        </div>
        <p className="text-gray-400 text-lg">
          Dán transcript cuộc họp vào → AI tự động tóm tắt, trích xuất action items, quyết định và soạn email sẵn.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* LEFT – Input */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-gray-300">Transcript / Nội dung cuộc họp</label>
            <button
              onClick={loadSample}
              className="text-xs text-[var(--accent)] hover:underline"
            >
              Dùng ví dụ mẫu →
            </button>
          </div>

          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Dán transcript cuộc họp vào đây...&#10;&#10;Có thể là: ghi chú cuộc họp, transcript từ Zoom/Google Meet, email họp, hay bất kỳ nội dung thảo luận nào."
            className="w-full h-80 card p-4 text-sm text-gray-200 placeholder-gray-600 resize-none focus:outline-none focus:border-[var(--accent)] transition-colors"
          />

          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>{transcript.length} ký tự</span>
            {transcript.length > 0 && (
              <button onClick={() => { setTranscript(""); setResult(null); }} className="hover:text-gray-400 transition-colors">
                Xóa
              </button>
            )}
          </div>

          <button
            onClick={summarize}
            disabled={loading || !transcript.trim()}
            className="w-full bg-[var(--accent)] text-black font-bold py-4 rounded-xl text-lg hover:opacity-85 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin inline-block">⏳</span> AI đang phân tích...
              </span>
            ) : (
              "✨ Tóm Tắt Cuộc Họp"
            )}
          </button>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* How it works */}
          <div className="card p-5 space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400">AI trích xuất tự động</h3>
            {[
              ["📋", "Tóm tắt tổng thể cuộc họp"],
              ["✅", "Action items – ai làm gì, khi nào"],
              ["🔨", "Quyết định đã được đưa ra"],
              ["⚠️", "Vấn đề / blockers cần giải quyết"],
              ["📧", "Email biên bản sẵn sàng gửi"],
            ].map(([icon, text]) => (
              <div key={text} className="flex items-center gap-2 text-sm text-gray-300">
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT – Result */}
        <div>
          {!result && !loading && (
            <div className="card p-8 h-full flex flex-col items-center justify-center text-center text-gray-500 gap-4">
              <div className="text-6xl">📋</div>
              <p className="font-semibold text-gray-300">Kết quả sẽ hiển thị ở đây</p>
              <p className="text-sm">Dán transcript và nhấn Tóm Tắt để bắt đầu</p>
            </div>
          )}

          {loading && (
            <div className="card p-8 h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="text-5xl animate-bounce">🤖</div>
              <p className="font-semibold">AI đang đọc và phân tích...</p>
              <p className="text-sm text-gray-400">Thường mất 5–15 giây</p>
              <div className="w-full bg-[var(--border)] rounded-full h-2 mt-2">
                <div className="bg-[var(--accent)] h-2 rounded-full animate-pulse w-1/2" />
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              {/* Title + participants */}
              <div className="card p-5">
                <h2 className="text-lg font-bold text-white mb-2">{result.title}</h2>
                {result.participants.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {result.participants.map((p) => (
                      <span key={p} className="text-xs bg-white/5 border border-[var(--border)] px-2 py-1 rounded-full text-gray-300">
                        👤 {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-1 card p-1">
                {(["summary", "email"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                      activeTab === tab
                        ? "bg-[var(--accent)] text-black"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab === "summary" ? "📋 Tóm tắt" : "📧 Email sẵn"}
                  </button>
                ))}
              </div>

              {activeTab === "summary" && (
                <div className="space-y-4">
                  {/* Summary */}
                  <div className="card p-5 bg-blue-500/5 border-blue-500/20">
                    <h3 className="font-bold text-blue-400 text-sm mb-2">📝 Tổng quan</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{result.summary}</p>
                    {result.next_meeting && (
                      <p className="text-xs text-[var(--accent)] mt-3">🗓️ Họp tiếp theo: {result.next_meeting}</p>
                    )}
                  </div>

                  {/* Action items */}
                  {result.action_items.length > 0 && (
                    <div className="card p-5">
                      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                        ✅ Action Items
                        <span className="text-xs bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-0.5 rounded-full font-normal">
                          {result.action_items.length} việc
                        </span>
                      </h3>
                      <div className="space-y-3">
                        {result.action_items.map((item, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-white/3 rounded-lg border border-[var(--border)]">
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-200 font-medium">{item.task}</p>
                              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                                <span className="text-xs text-gray-400">👤 {item.owner}</span>
                                <span className="text-xs text-gray-400">📅 {item.deadline}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${PRIORITY_CONFIG[item.priority]?.className}`}>
                                  {PRIORITY_CONFIG[item.priority]?.label}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Decisions */}
                  {result.decisions.length > 0 && (
                    <div className="card p-5 bg-green-500/5 border-green-500/20">
                      <h3 className="font-bold text-[var(--green)] text-sm mb-3">🔨 Quyết định</h3>
                      <ul className="space-y-2">
                        {result.decisions.map((d, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2">
                            <span className="text-[var(--green)] mt-0.5">•</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Blockers */}
                  {result.blockers.length > 0 && (
                    <div className="card p-5 bg-red-500/5 border-red-500/20">
                      <h3 className="font-bold text-[var(--red)] text-sm mb-3">⚠️ Vấn đề cần giải quyết</h3>
                      <ul className="space-y-2">
                        {result.blockers.map((b, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2">
                            <span className="text-[var(--red)] mt-0.5">•</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "email" && (
                <div className="card p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">📧 Email biên bản sẵn sàng gửi</h3>
                    <button
                      onClick={copyEmail}
                      className="text-xs bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] px-3 py-1.5 rounded-lg hover:bg-[var(--accent)]/20 transition-colors font-semibold"
                    >
                      {copiedEmail ? "✅ Đã copy!" : "📋 Copy email"}
                    </button>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 border border-[var(--border)]">
                    <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                      {result.email_draft}
                    </pre>
                  </div>
                </div>
              )}

              <button
                onClick={() => { setResult(null); setTranscript(""); }}
                className="w-full border border-[var(--border)] text-gray-400 py-3 rounded-xl text-sm hover:border-gray-500 transition-colors"
              >
                Tóm tắt cuộc họp khác
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
