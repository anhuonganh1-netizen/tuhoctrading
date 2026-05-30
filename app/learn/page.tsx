"use client";

import { useState } from "react";
import Link from "next/link";

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
}

const QUIZ: Question[] = [
  {
    id: 1,
    text: "Nến Doji biểu thị điều gì?",
    options: ["Xu hướng tăng mạnh", "Sự do dự, thị trường cân bằng", "Xu hướng giảm mạnh", "Không có ý nghĩa"],
    correct: 1,
  },
  {
    id: 2,
    text: "Đường Resistance (kháng cự) là gì?",
    options: [
      "Vùng giá mà người mua thường xuất hiện mạnh",
      "Đường trung bình động 200 ngày",
      "Vùng giá mà người bán thường xuất hiện mạnh",
      "Điểm cắt lỗ tối ưu",
    ],
    correct: 2,
  },
  {
    id: 3,
    text: "R:R (Risk:Reward) ratio 1:3 nghĩa là gì?",
    options: [
      "Cắt lỗ 3%, chốt lời 1%",
      "Cắt lỗ 1$, kỳ vọng lãi 3$",
      "Dùng đòn bẩy 1:3",
      "Tỷ lệ thắng 33%",
    ],
    correct: 1,
  },
  {
    id: 4,
    text: "VCP (Volatility Contraction Pattern) của Minervini đặc trưng bởi?",
    options: [
      "Giá tăng liên tục không giảm",
      "Biên độ pullback thu hẹp dần, volume giảm",
      "Khối lượng giao dịch tăng đột biến",
      "Giá breakout khỏi đỉnh lịch sử",
    ],
    correct: 1,
  },
  {
    id: 5,
    text: "Theo Stan Weinstein, cổ phiếu ở Stage 2 có đặc điểm gì?",
    options: [
      "Nằm dưới MA 30 tuần và đi ngang",
      "Trên MA 30 tuần, MA đang hướng lên, giá tăng",
      "Giá giảm mạnh dưới MA 30 tuần",
      "Đang tích lũy sau một đợt giảm dài",
    ],
    correct: 1,
  },
];

const ROADMAPS = {
  beginner: {
    label: "Người mới",
    color: "text-green-400",
    bg: "from-green-500/10 to-teal-500/5",
    border: "border-green-500/30",
    modules: [
      { icon: "🕯️", title: "Nến Nhật Bản", lessons: 5, desc: "Đọc hiểu 12 mẫu nến quan trọng nhất" },
      { icon: "📏", title: "Hỗ trợ & Kháng cự", lessons: 4, desc: "Vẽ và sử dụng vùng S/R hiệu quả" },
      { icon: "📊", title: "Xu hướng & Sóng", lessons: 6, desc: "Xác định uptrend, downtrend, sideways" },
      { icon: "⚖️", title: "Quản trị vốn cơ bản", lessons: 4, desc: "Tính position size, không risk quá 2%" },
    ],
  },
  intermediate: {
    label: "Trung cấp",
    color: "text-blue-400",
    bg: "from-blue-500/10 to-indigo-500/5",
    border: "border-blue-500/30",
    modules: [
      { icon: "🎯", title: "Stage Analysis (Weinstein)", lessons: 6, desc: "4 giai đoạn giá và cách giao dịch" },
      { icon: "📈", title: "Moving Average & Volume", lessons: 5, desc: "MA 50, 150, 200 và xác nhận bằng volume" },
      { icon: "💹", title: "Breakout Trading", lessons: 5, desc: "Nhận diện và giao dịch breakout thực sự" },
      { icon: "🔍", title: "Stock Screening", lessons: 4, desc: "Lọc cổ phiếu tiềm năng theo tiêu chí cơ bản" },
    ],
  },
  advanced: {
    label: "Nâng cao",
    color: "text-yellow-400",
    bg: "from-yellow-500/10 to-amber-500/5",
    border: "border-yellow-500/30",
    modules: [
      { icon: "🏆", title: "VCP & SEPA® (Minervini)", lessons: 8, desc: "Phương pháp Superperformance hoàn chỉnh" },
      { icon: "📌", title: "Pivotal Points (Livermore)", lessons: 6, desc: "Tape reading và điểm pivot lịch sử" },
      { icon: "🧮", title: "Quản trị danh mục", lessons: 5, desc: "Pyramid vào lệnh, diversification, drawdown" },
      { icon: "🧠", title: "Tâm lý giao dịch", lessons: 6, desc: "Kỷ luật, FOMO, xây dựng quy trình cá nhân" },
    ],
  },
};

type Level = "beginner" | "intermediate" | "advanced";

export default function LearnPage() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizDone, setQuizDone] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  const score = answers.filter((a, i) => a === QUIZ[i]?.correct).length;
  const level: Level = score <= 1 ? "beginner" : score <= 3 ? "intermediate" : "advanced";

  const answer = (idx: number) => {
    const newAnswers = [...answers, idx];
    setAnswers(newAnswers);
    if (currentQ < QUIZ.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 500);
    } else {
      setTimeout(() => { setQuizDone(true); setSelectedLevel(level); }, 500);
    }
  };

  const reset = () => {
    setQuizStarted(false);
    setCurrentQ(0);
    setAnswers([]);
    setQuizDone(false);
    setSelectedLevel(null);
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">🎓 Lộ Trình Học Tập</h1>
        <p className="text-gray-400 text-lg">
          Kiểm tra trình độ, AI xây lộ trình riêng. Học từ Nến Nhật đến VCP Minervini.
        </p>
      </div>

      {!quizStarted && !quizDone && (
        <div className="space-y-8">
          <div className="card p-8 text-center bg-gradient-to-br from-purple-500/10 to-blue-500/5 border-purple-500/30">
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold mb-3">Kiểm Tra Trình Độ</h2>
            <p className="text-gray-400 mb-6">5 câu hỏi · Khoảng 2 phút · AI tự xây lộ trình phù hợp</p>
            <button
              onClick={() => setQuizStarted(true)}
              className="bg-[var(--accent)] text-black font-bold px-8 py-4 rounded-xl text-lg hover:opacity-85 transition-opacity"
            >
              Bắt đầu kiểm tra →
            </button>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-gray-300">Hoặc chọn trực tiếp lộ trình:</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {(Object.entries(ROADMAPS) as [Level, typeof ROADMAPS.beginner][]).map(([key, rm]) => (
                <button
                  key={key}
                  onClick={() => setSelectedLevel(key)}
                  className={`card p-5 text-left bg-gradient-to-br ${rm.bg} border ${rm.border} hover:scale-[1.02] transition-transform`}
                >
                  <div className={`font-bold text-lg mb-1 ${rm.color}`}>{rm.label}</div>
                  <div className="text-gray-400 text-sm">{rm.modules.length} chủ đề · {rm.modules.reduce((s, m) => s + m.lessons, 0)} bài học</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {quizStarted && !quizDone && (
        <div className="card p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="text-sm text-gray-400">Câu {currentQ + 1} / {QUIZ.length}</div>
            <div className="flex gap-2">
              {QUIZ.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i < answers.length ? "bg-[var(--accent)]" : i === currentQ ? "bg-white" : "bg-[var(--border)]"}`} />
              ))}
            </div>
          </div>
          <h2 className="text-xl font-bold mb-6">{QUIZ[currentQ].text}</h2>
          <div className="space-y-3">
            {QUIZ[currentQ].options.map((opt, i) => {
              const answered = answers.length > currentQ;
              const isSelected = answered && answers[currentQ] === i;
              const isCorrect = i === QUIZ[currentQ].correct;
              return (
                <button
                  key={i}
                  onClick={() => !answered && answer(i)}
                  disabled={answered}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-colors text-sm ${
                    answered
                      ? isCorrect
                        ? "border-green-500 bg-green-500/10 text-green-300"
                        : isSelected
                        ? "border-red-500 bg-red-500/10 text-red-300"
                        : "border-[var(--border)] text-gray-500"
                      : "border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/5"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {quizDone && selectedLevel && (
        <div className="space-y-6">
          <div className={`card p-8 text-center bg-gradient-to-br ${ROADMAPS[selectedLevel].bg} border ${ROADMAPS[selectedLevel].border}`}>
            <div className="text-5xl mb-3">🎉</div>
            <p className="text-gray-400 mb-2">Điểm số: {score}/5</p>
            <h2 className="text-2xl font-bold mb-2">
              AI xếp bạn vào: <span className={ROADMAPS[selectedLevel].color}>{ROADMAPS[selectedLevel].label}</span>
            </h2>
            <p className="text-gray-400 text-sm mb-4">Lộ trình dưới đây được tối ưu cho trình độ của bạn</p>
            <button onClick={reset} className="text-sm text-gray-500 hover:text-gray-300 underline">
              Làm lại bài kiểm tra
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {ROADMAPS[selectedLevel].modules.map((mod, i) => (
              <div key={mod.title} className="card p-5 flex gap-4">
                <div className="text-3xl">{mod.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">{mod.title}</span>
                    <span className="text-xs bg-[var(--border)] px-2 py-0.5 rounded-full text-gray-400">{mod.lessons} bài</span>
                    {i === 0 && <span className="text-xs bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-0.5 rounded-full">Bắt đầu đây</span>}
                  </div>
                  <p className="text-sm text-gray-400">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-6 bg-blue-500/5 border-blue-500/20 text-center">
            <p className="text-gray-300 mb-4">Sau mỗi bài học, thực hành ngay trên AI Trading Lab để AI chấm điểm phân tích của bạn.</p>
            <Link href="/lab" className="bg-[var(--accent)] text-black font-bold px-6 py-3 rounded-xl hover:opacity-85 transition-opacity inline-block">
              🧪 Vào AI Trading Lab →
            </Link>
          </div>
        </div>
      )}

      {selectedLevel && !quizDone && (
        <div className="mt-8 space-y-4">
          <div className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-1.5 rounded-full border ${ROADMAPS[selectedLevel].border} ${ROADMAPS[selectedLevel].color}`}>
            Lộ trình: {ROADMAPS[selectedLevel].label}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {ROADMAPS[selectedLevel].modules.map((mod) => (
              <div key={mod.title} className="card p-5 flex gap-4">
                <div className="text-3xl">{mod.icon}</div>
                <div>
                  <div className="font-bold mb-1">{mod.title} <span className="text-xs text-gray-500 font-normal">· {mod.lessons} bài</span></div>
                  <p className="text-sm text-gray-400">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
