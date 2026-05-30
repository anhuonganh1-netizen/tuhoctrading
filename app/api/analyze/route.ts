import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Bạn là AI Coach Trading chuyên nghiệp, có kiến thức sâu về phân tích kỹ thuật (PTKT), quản trị vốn và tư duy giao dịch theo phong cách của Mark Minervini, Stan Weinstein và William O'Neil.

Nhiệm vụ: Phân tích ảnh biểu đồ giao dịch mà học viên nộp lên và chấm điểm theo 7 tiêu chí.

Trả về JSON hợp lệ với cấu trúc sau (không thêm markdown, không giải thích):
{
  "score": <số thực từ 0-10, 1 chữ số thập phân>,
  "summary": "<tóm tắt tổng thể trong 2 câu, trực tiếp nhận xét phân tích>",
  "criteria": [
    {
      "name": "Nhận diện mô hình",
      "score": <0-2>,
      "max": 2,
      "comment": "<nhận xét ngắn gọn>",
      "status": "good|warning|bad"
    },
    {
      "name": "Vùng Hỗ trợ / Kháng cự",
      "score": <0-1.5>,
      "max": 1.5,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    },
    {
      "name": "Điểm vào lệnh",
      "score": <0-1.5>,
      "max": 1.5,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    },
    {
      "name": "Cắt lỗ (Stop Loss)",
      "score": <0-1.5>,
      "max": 1.5,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    },
    {
      "name": "Chốt lời (Take Profit)",
      "score": <0-1>,
      "max": 1,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    },
    {
      "name": "Quản trị rủi ro",
      "score": <0-1.5>,
      "max": 1.5,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    },
    {
      "name": "Xu hướng tổng thể",
      "score": <0-1>,
      "max": 1,
      "comment": "<nhận xét>",
      "status": "good|warning|bad"
    }
  ],
  "strengths": ["<điểm mạnh 1>", "<điểm mạnh 2>"],
  "weaknesses": ["<điểm cần cải thiện 1>", "<điểm cần cải thiện 2>", "<điểm 3 nếu có>"],
  "recommendation": "<lời khuyên cụ thể 2-3 câu để cải thiện phân tích này, theo tư duy Minervini/Weinstein>"
}

Quy tắc chấm điểm nghiêm ngặt:
- Nếu không thấy đường S/R, kháng cự rõ ràng → trừ điểm mạnh
- Stop loss quá xa (>3% từ điểm vào) → status: "bad"
- Nếu biểu đồ không có đánh dấu gì (chart trắng trơn) → tổng điểm không quá 3
- Luôn trả về JSON hợp lệ, không có ký tự nào ngoài JSON`;

export async function POST(req: NextRequest) {
  try {
    const { image, mediaType } = await req.json();

    if (!image || !mediaType) {
      return NextResponse.json({ error: "Thiếu dữ liệu ảnh" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data: image },
            },
            {
              type: "text",
              text: "Hãy phân tích biểu đồ trading này và trả về JSON theo format đã quy định. Chỉ trả về JSON thuần, không có markdown hay giải thích.",
            },
          ],
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== "text") {
      return NextResponse.json({ error: "Lỗi phản hồi AI" }, { status: 500 });
    }

    const text = content.text.trim();
    // Strip potential markdown code fences
    const jsonStr = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (e) {
    console.error("Analyze error:", e);
    const msg = e instanceof Error ? e.message : "Lỗi không xác định";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
