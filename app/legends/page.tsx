"use client";

import { useState, useRef, useEffect } from "react";

interface Legend {
  id: string;
  name: string;
  era: string;
  style: string;
  quote: string;
  avatar: string;
  color: string;
  bg: string;
  border: string;
  books: string[];
}

const LEGENDS: Legend[] = [
  {
    id: "minervini",
    name: "Mark Minervini",
    era: "1990s – Nay",
    style: "SEPA® – Specific Entry Point Analysis",
    quote: "Superperformance không đến từ may mắn. Đó là kết quả của quy trình kỷ luật.",
    avatar: "👑",
    color: "text-yellow-400",
    bg: "from-yellow-500/10 to-amber-500/5",
    border: "border-yellow-500/30",
    books: ["Trade Like a Stock Market Wizard", "Think & Trade Like a Champion"],
  },
  {
    id: "livermore",
    name: "Jesse Livermore",
    era: "1900 – 1940",
    style: "Tape Reading & Trend Following",
    quote: "Thị trường không bao giờ sai. Ý kiến con người mới hay sai.",
    avatar: "🎩",
    color: "text-blue-400",
    bg: "from-blue-500/10 to-indigo-500/5",
    border: "border-blue-500/30",
    books: ["Reminiscences of a Stock Operator", "How to Trade in Stocks"],
  },
  {
    id: "weinstein",
    name: "Stan Weinstein",
    era: "1970s – Nay",
    style: "Stage Analysis – 4 giai đoạn giá",
    quote: "Mua cổ phiếu đang bắt đầu Stage 2, bán khi Stage 3 bắt đầu.",
    avatar: "📊",
    color: "text-green-400",
    bg: "from-green-500/10 to-teal-500/5",
    border: "border-green-500/30",
    books: ["Secrets for Profiting in Bull and Bear Markets"],
  },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SAMPLE_QUESTIONS: Record<string, string[]> = {
  minervini: [
    "Tiêu chí SEPA để chọn cổ phiếu là gì?",
    "Khi nào nên cắt lỗ theo phương pháp của bạn?",
    "VCP (Volatility Contraction Pattern) là gì?",
  ],
  livermore: [
    "Tại sao bạn luôn trade theo xu hướng?",
    "Bạn xác định điểm pivot như thế nào?",
    "Sai lầm lớn nhất trong giao dịch là gì?",
  ],
  weinstein: [
    "Làm sao nhận biết cổ phiếu đang ở Stage 2?",
    "Moving average nào quan trọng nhất?",
    "Khi nào nên thoát vị thế theo Stage Analysis?",
  ],
};

export default function LegendsPage() {
  const [selectedLegend, setSelectedLegend] = useState<Legend | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectLegend = (legend: Legend) => {
    setSelectedLegend(legend);
    setMessages([
      {
        role: "assistant",
        content: `Chào mừng! Tôi là ${legend.name}. ${legend.quote}\n\nHãy hỏi tôi bất cứ điều gì về trading, thị trường, hay chiến lược của tôi. Tôi sẽ trả lời theo đúng quan điểm và kinh nghiệm thực chiến của mình.`,
      },
    ]);
    setInput("");
  };

  const sendMessage = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || !selectedLegend || loading) return;
    const userMsg: Message = { role: "user", content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          legendId: selectedLegend.id,
          messages: [...messages, userMsg],
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Xin lỗi, có lỗi kết nối. Vui lòng thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">👑 Huyền Thoại Trading</h1>
        <p className="text-gray-400 text-lg">
          Chat trực tiếp với AI đóng vai các nhà giao dịch huyền thoại. Học chiến lược từ chính "họ".
        </p>
      </div>

      {!selectedLegend ? (
        /* Legend selection */
        <div className="grid md:grid-cols-3 gap-6">
          {LEGENDS.map((legend) => (
            <button
              key={legend.id}
              onClick={() => selectLegend(legend)}
              className={`card p-6 text-left bg-gradient-to-br ${legend.bg} border ${legend.border} hover:scale-[1.02] transition-transform cursor-pointer`}
            >
              <div className="text-5xl mb-4">{legend.avatar}</div>
              <h3 className={`text-xl font-bold mb-1 ${legend.color}`}>{legend.name}</h3>
              <p className="text-gray-400 text-sm mb-2">{legend.era} · {legend.style}</p>
              <blockquote className="text-gray-300 text-sm italic border-l-2 border-gray-600 pl-3 mb-4">
                "{legend.quote}"
              </blockquote>
              <div className="space-y-1">
                {legend.books.map((b) => (
                  <div key={b} className="text-xs text-gray-500">📚 {b}</div>
                ))}
              </div>
              <div className={`mt-5 ${legend.color} font-semibold text-sm`}>
                Vào phòng trò chuyện →
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* Chat interface */
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="space-y-4">
            <div className={`card p-5 bg-gradient-to-br ${selectedLegend.bg} border ${selectedLegend.border}`}>
              <div className="text-4xl mb-3">{selectedLegend.avatar}</div>
              <h3 className={`font-bold text-lg ${selectedLegend.color}`}>{selectedLegend.name}</h3>
              <p className="text-gray-400 text-sm">{selectedLegend.style}</p>
            </div>

            <div className="card p-4">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">Câu hỏi gợi ý</p>
              <div className="space-y-2">
                {SAMPLE_QUESTIONS[selectedLegend.id].map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="w-full text-left text-xs text-gray-300 bg-[var(--background)] hover:bg-[var(--border)] px-3 py-2 rounded-lg transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedLegend(null)}
              className="w-full border border-[var(--border)] text-gray-400 py-2 rounded-lg text-sm hover:border-gray-500 transition-colors"
            >
              ← Chọn huyền thoại khác
            </button>
          </div>

          {/* Chat */}
          <div className="lg:col-span-2 card flex flex-col" style={{ height: "600px" }}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className="text-2xl flex-shrink-0 mt-0.5">
                    {msg.role === "assistant" ? selectedLegend.avatar : "🧑‍💻"}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "assistant"
                        ? "bg-[var(--background)] text-gray-200"
                        : "bg-[var(--accent)] text-black font-medium"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3">
                  <div className="text-2xl">{selectedLegend.avatar}</div>
                  <div className="bg-[var(--background)] px-4 py-3 rounded-2xl text-sm text-gray-400">
                    <span className="animate-pulse">Đang trả lời...</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-[var(--border)] p-4 flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={`Hỏi ${selectedLegend.name}...`}
                className="flex-1 bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                disabled={loading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="bg-[var(--accent)] text-black font-bold px-5 py-3 rounded-xl hover:opacity-85 transition-opacity disabled:opacity-40"
              >
                Gửi
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
