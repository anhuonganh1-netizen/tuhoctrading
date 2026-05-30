"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface AnalysisResult {
  score: number;
  summary: string;
  criteria: {
    name: string;
    score: number;
    max: number;
    comment: string;
    status: "good" | "warning" | "bad";
  }[];
  strengths: string[];
  weaknesses: string[];
  recommendation: string;
}

const CRITERIA_ICONS: Record<string, string> = {
  "Nhận diện mô hình": "📊",
  "Vùng Hỗ trợ / Kháng cự": "📏",
  "Điểm vào lệnh": "🎯",
  "Cắt lỗ (Stop Loss)": "🛡️",
  "Chốt lời (Take Profit)": "💰",
  "Quản trị rủi ro": "⚖️",
  "Xu hướng tổng thể": "📈",
};

export default function LabPage() {
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn file ảnh (PNG, JPG, WEBP)");
      return;
    }
    setImageFile(file);
    setError(null);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const analyze = async () => {
    if (!imageFile || !image) return;
    setLoading(true);
    setError(null);
    try {
      const base64 = image.split(",")[1];
      const mediaType = imageFile.type as "image/jpeg" | "image/png" | "image/webp" | "image/gif";
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64, mediaType }),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Lỗi phân tích");
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = (s: number, max = 10) => {
    const pct = s / max;
    if (pct >= 0.75) return "text-[var(--green)]";
    if (pct >= 0.5) return "text-[var(--accent)]";
    return "text-[var(--red)]";
  };

  const statusIcon = (s: "good" | "warning" | "bad") =>
    s === "good" ? "✅" : s === "warning" ? "⚠️" : "❌";

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">🧪 AI Trading Lab</h1>
        <p className="text-gray-400 text-lg">
          Upload ảnh phân tích biểu đồ của bạn. AI sẽ chấm điểm theo 7 tiêu chí như một huấn luyện viên thực sự.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload panel */}
        <div className="space-y-5">
          <div
            className={`card p-2 cursor-pointer transition-colors ${
              dragging ? "border-[var(--accent)]" : "hover:border-gray-500"
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            {image ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                <Image src={image} alt="Chart preview" fill className="object-contain" />
              </div>
            ) : (
              <div className="aspect-video flex flex-col items-center justify-center text-gray-500 gap-3 rounded-lg border-2 border-dashed border-[var(--border)]">
                <div className="text-5xl">📸</div>
                <div className="text-center">
                  <p className="font-semibold text-gray-300">Kéo thả hoặc click để upload</p>
                  <p className="text-sm mt-1">Ảnh biểu đồ BTC / XAUUSD / cổ phiếu</p>
                </div>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </div>

          {image && (
            <button
              onClick={analyze}
              disabled={loading}
              className="w-full bg-[var(--accent)] text-black font-bold py-4 rounded-xl text-lg hover:opacity-85 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span> AI đang phân tích...
                </span>
              ) : (
                "🔍 Phân Tích Biểu Đồ"
              )}
            </button>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Guide */}
          <div className="card p-5 space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400">Tiêu chí chấm điểm</h3>
            {Object.entries(CRITERIA_ICONS).map(([name, icon]) => (
              <div key={name} className="flex items-center gap-2 text-sm text-gray-300">
                <span>{icon}</span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Result panel */}
        <div>
          {!result && !loading && (
            <div className="card p-8 h-full flex flex-col items-center justify-center text-center text-gray-500 gap-4">
              <div className="text-6xl">📋</div>
              <p className="font-semibold text-gray-300">Kết quả phân tích sẽ hiển thị ở đây</p>
              <p className="text-sm">Upload ảnh và nhấn "Phân Tích Biểu Đồ" để bắt đầu</p>
            </div>
          )}

          {loading && (
            <div className="card p-8 h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="text-5xl animate-bounce">🤖</div>
              <p className="font-semibold">AI đang đọc biểu đồ...</p>
              <p className="text-sm text-gray-400">Thường mất 10–20 giây</p>
              <div className="w-full bg-[var(--border)] rounded-full h-2 mt-2">
                <div className="bg-[var(--accent)] h-2 rounded-full animate-pulse w-2/3" />
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-5">
              {/* Overall score */}
              <div className="card p-6 text-center bg-gradient-to-br from-yellow-500/10 to-orange-500/5">
                <p className="text-gray-400 text-sm mb-2">Điểm tổng</p>
                <div className={`text-7xl font-black ${scoreColor(result.score)}`}>
                  {result.score}<span className="text-3xl text-gray-500">/10</span>
                </div>
                <p className="mt-3 text-gray-300 text-sm leading-relaxed">{result.summary}</p>
              </div>

              {/* Criteria */}
              <div className="card p-5 space-y-4">
                <h3 className="font-bold">Chi tiết từng tiêu chí</h3>
                {result.criteria.map((c) => (
                  <div key={c.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium flex items-center gap-2">
                        {CRITERIA_ICONS[c.name] || "📌"} {c.name}
                        <span className="ml-1">{statusIcon(c.status)}</span>
                      </span>
                      <span className={`text-sm font-bold ${scoreColor(c.score, c.max)}`}>
                        {c.score}/{c.max}
                      </span>
                    </div>
                    <div className="w-full bg-[var(--border)] rounded-full h-1.5 mb-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          c.status === "good" ? "bg-[var(--green)]" : c.status === "warning" ? "bg-[var(--accent)]" : "bg-[var(--red)]"
                        }`}
                        style={{ width: `${(c.score / c.max) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400">{c.comment}</p>
                  </div>
                ))}
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card p-4 bg-green-500/5 border-green-500/20">
                  <h4 className="font-bold text-[var(--green)] text-sm mb-3">✅ Điểm mạnh</h4>
                  <ul className="space-y-2">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="text-xs text-gray-300">{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="card p-4 bg-red-500/5 border-red-500/20">
                  <h4 className="font-bold text-[var(--red)] text-sm mb-3">❌ Cần cải thiện</h4>
                  <ul className="space-y-2">
                    {result.weaknesses.map((w, i) => (
                      <li key={i} className="text-xs text-gray-300">{w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommendation */}
              <div className="card p-5 bg-blue-500/5 border-blue-500/20">
                <h4 className="font-bold text-blue-400 text-sm mb-2">💡 Khuyến nghị từ AI Coach</h4>
                <p className="text-sm text-gray-300 leading-relaxed">{result.recommendation}</p>
              </div>

              <button
                onClick={() => { setResult(null); setImage(null); setImageFile(null); }}
                className="w-full border border-[var(--border)] text-gray-400 py-3 rounded-xl text-sm hover:border-gray-500 transition-colors"
              >
                Phân tích biểu đồ khác
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
