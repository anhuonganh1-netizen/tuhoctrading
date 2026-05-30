# TradingMasters – Trang Web Học Trading AI

## Tổng quan dự án

Website học trading tích hợp AI, xây dựng bằng Next.js 16 + Claude API (claude-sonnet-4-6).
Ba phân khu chính: AI Trading Lab (chấm điểm biểu đồ), Huyền Thoại (chat với legend), Lộ trình học.

## Stack kỹ thuật

- **Framework**: Next.js 16.2.6 (App Router, Turbopack)
- **AI**: @anthropic-ai/sdk ^0.100.1 · Model: `claude-sonnet-4-6`
- **Styling**: Tailwind CSS v4
- **Icons**: lucide-react
- **Language**: TypeScript 5
- **Deploy target**: Vercel

## Cấu trúc thư mục

```
app/
├── page.tsx              # Landing page – Hero + 3 feature cards + stats
├── layout.tsx            # Nav bar + footer dùng chung
├── globals.css           # CSS variables (dark theme)
│
├── lab/page.tsx          # AI Trading Lab – upload ảnh → Claude Vision chấm điểm
├── legends/page.tsx      # Huyền Thoại – chọn legend → chat interface
├── learn/page.tsx        # Lộ trình học – quiz 5 câu → AI xếp loại → roadmap
│
└── api/
    ├── analyze/route.ts  # POST /api/analyze – Claude Vision, JSON điểm 7 tiêu chí
    └── chat/route.ts     # POST /api/chat – Claude chat với persona legend
```

## Lệnh thường dùng

```bash
npm run dev      # Dev server tại http://localhost:3000
npm run build    # Build production + kiểm tra TypeScript
npm run start    # Chạy production build
```

## Biến môi trường

File `.env.local` (không commit):

```
ANTHROPIC_API_KEY=sk-ant-...
```

## Chi tiết tính năng

### 1. AI Trading Lab (`/lab`)

- Upload ảnh biểu đồ (PNG/JPG/WEBP) bằng drag-drop hoặc click
- Gọi `POST /api/analyze` với base64 image
- Claude Vision chấm theo 7 tiêu chí (tổng 10 điểm):
  - Nhận diện mô hình (2đ) · Hỗ trợ/Kháng cự (1.5đ) · Điểm vào lệnh (1.5đ)
  - Cắt lỗ SL (1.5đ) · Chốt lời TP (1đ) · Quản trị rủi ro (1.5đ) · Xu hướng (1đ)
- Claude trả về JSON thuần; route có strip markdown fence phòng ngừa
- Hiển thị: tổng điểm, progress bar từng tiêu chí, điểm mạnh/yếu, lời khuyên coach

### 2. Huyền Thoại (`/legends`)

Ba persona trong `api/chat/route.ts`:

| ID | Tên | Phong cách |
|----|-----|------------|
| `minervini` | Mark Minervini | SEPA®, VCP, cắt lỗ nhanh, thẳng thắn |
| `livermore` | Jesse Livermore | Tape reading, triết lý, pivot points |
| `weinstein` | Stan Weinstein | Stage Analysis, MA 30 tuần, điềm tĩnh |

- Multi-turn: messages history gửi kèm mỗi request
- Trả lời tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh

### 3. Lộ trình học (`/learn`)

- Quiz 5 câu PTKT cơ bản
- Tự động xếp loại: ≤1đ → Beginner · ≤3đ → Intermediate · ≥4đ → Advanced
- Mỗi cấp có 4 module định nghĩa trong `ROADMAPS` (tĩnh, chưa có backend)

## Design System

CSS variables trong `globals.css`:

```css
--background: #0d1117   /* nền chính */
--card:       #161b22   /* nền card */
--border:     #30363d
--accent:     #f0b429   /* màu vàng chính */
--green:      #3fb950
--red:        #f85149
```

Class `.card` dùng cho mọi container box.

## Hướng phát triển tiếp theo

- [ ] **Auth + lịch sử**: Supabase Auth + lưu ảnh/kết quả chấm theo user
- [ ] **TradingView widget**: Nhúng live chart BTC vào Lab (bỏ bước upload ảnh)
- [ ] **Click-on-chart quiz**: Học viên click điểm S/R trên chart thật, AI check tọa độ
- [ ] **Vector DB / RAG**: Nạp sách Minervini/Livermore vào Supabase pgvector cho Legends
- [ ] **Leaderboard**: Bảng xếp hạng điểm Lab theo tuần
- [ ] **Deploy**: Vercel – thêm `ANTHROPIC_API_KEY` vào Environment Variables
