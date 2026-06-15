import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Bạn là AI chuyên tóm tắt biên bản họp chuyên nghiệp. Nhiệm vụ: Phân tích transcript cuộc họp và trả về JSON với cấu trúc dưới đây.

Trả về JSON hợp lệ (không có markdown, không giải thích gì thêm):
{
  "title": "<tiêu đề cuộc họp tóm gọn, suy ra từ nội dung>",
  "participants": ["<tên người 1>", "<tên người 2>"],
  "summary": "<tóm tắt tổng thể 2-3 câu, nêu mục đích và kết quả chính>",
  "action_items": [
    {
      "task": "<mô tả công việc cụ thể>",
      "owner": "<tên người phụ trách, 'Chưa phân công' nếu không rõ>",
      "deadline": "<deadline, 'ASAP' nếu không đề cập>",
      "priority": "high|medium|low"
    }
  ],
  "decisions": ["<quyết định 1>", "<quyết định 2>"],
  "blockers": ["<vấn đề cần giải quyết 1>"],
  "next_meeting": "<thời gian họp tiếp theo nếu có, hoặc null>",
  "email_draft": "<email tiếng Việt chuyên nghiệp, sẵn sàng gửi, bao gồm: Kính gửi / Tóm tắt cuộc họp / Action items / Trân trọng>"
}

Quy tắc:
- Ưu tiên trích xuất ACTION ITEMS chính xác: ai làm gì, khi nào
- Nếu transcript là tiếng Anh thì vẫn trả về JSON tiếng Việt (trừ tên người và thuật ngữ kỹ thuật)
- Nếu transcript quá ngắn hoặc không phải cuộc họp, vẫn cố phân tích tốt nhất có thể
- Luôn trả về JSON hợp lệ duy nhất`;

export async function POST(req: NextRequest) {
  try {
    const { transcript } = await req.json();

    if (!transcript || transcript.trim().length < 10) {
      return NextResponse.json({ error: "Vui lòng nhập nội dung cuộc họp" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Phân tích transcript cuộc họp sau và trả về JSON:\n\n${transcript}`,
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== "text") {
      return NextResponse.json({ error: "Lỗi phản hồi AI" }, { status: 500 });
    }

    const text = content.text.trim();
    const jsonStr = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (e) {
    console.error("Meeting summarize error:", e);
    const msg = e instanceof Error ? e.message : "Lỗi không xác định";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
