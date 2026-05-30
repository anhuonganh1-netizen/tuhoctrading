"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Quiz {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

interface Example {
  market: "VN" | "BTC" | "US";
  ticker: string;
  scenario: string;
  action: string;
}

interface Lesson {
  day: number;
  title: string;
  subtitle: string;
  quote: string;
  icon: string;
  theory: string[];
  keyPoints: string[];
  examples: Example[];
  practice: string[];
  quiz: Quiz[];
}

const LESSONS: Lesson[] = [
  {
    day: 1,
    title: "5 Nguyên Lý Nền Tảng",
    subtitle: "Tư duy của Livermore — trước khi học kỹ thuật, phải học tư duy",
    quote: "Thị trường không bao giờ sai. Chỉ có ý kiến của bạn mới sai.",
    icon: "🎩",
    theory: [
      "Nguyên lý 1 — THỪA NHẬN SAI NHANH: Khi giá đi ngược phân tích → thoát ngay. Không tranh luận với thị trường, không chờ 'chắc chắn quay lại'. Sai lầm nhỏ cắt ngay = lỗ nhỏ. Chờ đợi = lỗ lớn.",
      "Nguyên lý 2 — TIỀN ĐẾN TỪ VIỆC NGỒI YÊN: Livermore giữ vị thế tháng, thậm chí năm khi xu hướng còn đúng. Trader thua vì overtrading — vào lệnh vì chán, vì sợ bỏ lỡ, không phải vì có tín hiệu thực sự.",
      "Nguyên lý 3 — CHỜ THỊ TRƯỜNG XÁC NHẬN: Không bao giờ vào lệnh trước breakout. Chờ giá tự di chuyển và xác nhận bằng volume. Đoán mò = cờ bạc. Chờ xác nhận = trading chuyên nghiệp.",
      "Nguyên lý 4 — CẮT LỖ LÀ HÀNH ĐỘNG CỦA NGƯỜI GIỎI: Stop loss không phải thất bại — đó là phí bảo hiểm cho vốn. Livermore luôn biết mức cắt lỗ TRƯỚC KHI vào lệnh.",
      "Nguyên lý 5 — BẢO TOÀN VỐN LÀ ƯU TIÊN SỐ 1: Không có vốn = không có cơ hội. Livermore phá sản nhiều lần và phải vay tiền để bắt đầu lại. Bài học đắt giá nhất ông rút ra: sống sót trước, kiếm tiền sau.",
    ],
    keyPoints: [
      "Markets are never wrong — opinions often are",
      "Money is made by sitting, not trading",
      "Enter AFTER the market confirms — never before",
      "Cut losses immediately, no exceptions",
      "Capital is ammunition — protect it above all",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG",
        scenario: "Bạn phân tích HPG sẽ tăng vì giá thép thế giới tăng. Bạn mua tại 24,000đ. Hôm sau HPG giảm xuống 22,500đ và volume tăng mạnh.",
        action: "Livermore thoát lệnh ngay tại 22,500đ. Lý do: giá đi ngược phân tích + volume bán tăng = thị trường đang nói 'mày sai'. Không chờ 'biết đâu ngày mai tăng lại'. Cắt lỗ 6.25% — nhỏ và có thể chịu được.",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC tại $65,000. Bạn nghe tin tức tích cực về ETF Bitcoin và quyết định mua. Nhưng giá không tăng — thậm chí đi ngang rồi giảm.",
        action: "Nguyên lý 3: Tin tức không phải tín hiệu. Giá không xác nhận = không vào lệnh. Livermore sẽ đợi đến khi giá tự phá vỡ kháng cự với volume mới hành động.",
      },
      {
        market: "US",
        ticker: "NVDA",
        scenario: "NVDA báo cáo lợi nhuận tốt hơn dự kiến. Bạn định mua ngay khi thị trường mở cửa. Giá mở cửa gap up 8% nhưng sau đó đỏ lại.",
        action: "Đây là 'sell the news' — tin tốt đã được discount trước. Livermore không mua vào news. Ông mua vào PRICE ACTION xác nhận, không phải tin tức.",
      },
    ],
    practice: [
      "Nhìn lại 3 lệnh thua gần nhất của bạn — nguyên lý nào bạn đã vi phạm?",
      "Viết ra: 'Trước khi vào lệnh tiếp theo, tôi sẽ biết điểm cắt lỗ tại ___'",
      "Theo dõi HPG ngày mai — nếu giá giảm 3% từ điểm mở cửa, bạn có thoát không?",
    ],
    quiz: [
      {
        q: "Giá cổ phiếu HPG đi ngược phân tích của bạn. Theo Livermore, bạn nên làm gì?",
        options: ["Giữ thêm vì 'chắc chắn sẽ đúng'", "Thoát lệnh ngay — thị trường đang nói bạn sai", "Mua thêm để giảm giá vốn", "Chờ báo cáo tài chính quý tới"],
        correct: 1,
        explain: "Livermore: 'Thị trường không bao giờ sai.' Khi giá đi ngược = thị trường đang thông báo bạn sai. Thoát ngay, cắt lỗ nhỏ, bảo toàn vốn.",
      },
      {
        q: "Bạn đang giữ VCB và đang có lãi 15%. Không có tín hiệu đảo chiều. Livermore sẽ làm gì?",
        options: ["Chốt lời ngay vì '15% là đủ'", "Giữ tiếp và để trailing stop bảo vệ lãi", "Bán một nửa, giữ nửa còn lại", "Mua thêm ngay lập tức"],
        correct: 1,
        explain: "'Tiền được tạo ra bằng cách ngồi yên.' Khi trade đúng và xu hướng còn nguyên — giữ. Thoát sớm vì '15% đủ rồi' là sai lầm phổ biến nhất.",
      },
      {
        q: "Nguyên tắc ưu tiên số 1 của Livermore trong mọi giao dịch là gì?",
        options: ["Tối đa hóa lợi nhuận", "Giao dịch nhiều nhất có thể", "Bảo toàn vốn — sống sót trước", "Luôn theo tin tức thị trường"],
        correct: 2,
        explain: "Bảo toàn vốn là ưu tiên tuyệt đối. Vốn là 'đạn dược' — hết đạn là hết cơ hội. Livermore từng phá sản và học bài học này bằng cách đau nhất.",
      },
    ],
  },
  {
    day: 2,
    title: "Market Key — Đọc Xu Hướng",
    subtitle: "Hệ thống phân loại giá thủ công của Livermore — đơn giản nhưng cực kỳ chính xác",
    quote: "Đừng cố đoán đỉnh hay đáy. Hãy để thị trường tự nói với bạn nó đang đi đâu.",
    icon: "📊",
    theory: [
      "Market Key là bảng theo dõi giá mà Livermore điền tay mỗi ngày — được coi là hệ thống tracking pattern giá chính xác nhất thời đó. Nguyên lý cốt lõi: thị trường nói chuyện qua HỌA ĐỒ GIÁ, không phải qua tin tức.",
      "UPWARD TREND (Xu hướng tăng): Mỗi đỉnh mới CAO HƠN đỉnh trước. Mỗi đáy mới CAO HƠN đáy trước. Cả hai điều kiện phải đúng đồng thời. Chỉ cần một điều kiện phá vỡ → xu hướng tăng bị nghi ngờ.",
      "DOWNWARD TREND (Xu hướng giảm): Mỗi đỉnh mới THẤP HƠN đỉnh trước. Mỗi đáy mới THẤP HƠN đáy trước. Cấu trúc đảo ngược của uptrend.",
      "NATURAL REACTION (Điều chỉnh bình thường): Trong uptrend, giá kéo về 1-3 tuần với volume GIẢM. Đây KHÔNG phải đảo chiều — đây là 'hít thở' trước khi tiếp tục tăng. Đây là cơ hội mua thêm theo Livermore.",
      "SECONDARY REACTION (Cú giảm nhỏ): Trong Natural Rally, giá giảm nhẹ 1-3 phiên. Volume rất thấp. Đây là 'nhiễu' — bình thường trong mọi xu hướng. Không hành động gì cả.",
      "CÁC TRẠNG THÁI THAY ĐỔI: Uptrend → Natural Reaction → Uptrend tiếp tục. Nếu Natural Reaction phá vỡ đáy trước → không còn là Natural Reaction nữa → phải xem xét lại toàn bộ xu hướng.",
    ],
    keyPoints: [
      "Uptrend = đỉnh sau cao hơn đỉnh trước VÀ đáy sau cao hơn đáy trước",
      "Natural Reaction trong uptrend = cơ hội mua, không phải tín hiệu thoát",
      "Volume giảm trong pullback = dấu hiệu khỏe mạnh",
      "Volume tăng trong pullback = cảnh báo đảo chiều",
      "Chưa xác định xu hướng rõ ràng → KHÔNG giao dịch",
    ],
    examples: [
      {
        market: "VN",
        ticker: "FPT",
        scenario: "FPT chart 6 tháng: Tháng 1 đỉnh 95k, đáy 88k. Tháng 2 đỉnh 102k, đáy 92k. Tháng 3 đỉnh 115k, đáy 105k. Tháng 4 pullback về 108k (volume giảm). Tháng 5 tăng lên 120k.",
        action: "Đây là UPTREND hoàn hảo: đỉnh 95→102→115→120 (tăng dần). Đáy 88→92→105→108 (tăng dần). Pullback tháng 4 là Natural Reaction (volume giảm). Livermore: giữ lệnh, thậm chí mua thêm tại vùng 108k.",
      },
      {
        market: "VN",
        ticker: "NVL",
        scenario: "NVL chart: Đỉnh 18k → 16k → 14k → 12k. Đáy 15k → 13k → 11k → 9k. Mỗi lần 'hồi phục' đều thấp hơn lần trước.",
        action: "Đây là DOWNTREND rõ ràng. Livermore tuyệt đối KHÔNG mua, dù giá có vẻ 'rẻ'. Câu hỏi đúng không phải 'giá có rẻ không?' mà là 'xu hướng đang là gì?'",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC: $58k → $72k (đỉnh) → pullback về $65k (volume giảm mạnh) → $80k (đỉnh mới cao hơn). Đáy cũng từ $55k → $65k (cao hơn).",
        action: "Uptrend xác nhận. Pullback về $65k là Natural Reaction — cơ hội vào lệnh, không phải tín hiệu thoát. Livermore mua tại $66k khi volume bắt đầu tăng trở lại.",
      },
    ],
    practice: [
      "Mở chart HPG hoặc FPT trên TradingView, khung thời gian Daily. Xác định: 3 đỉnh gần nhất là gì? 3 đáy gần nhất là gì? Xu hướng hiện tại là gì?",
      "Với VN-Index: Đỉnh và đáy gần nhất? Đang ở giai đoạn nào của Market Key?",
      "Tạo bảng Excel/Sheets đơn giản: Ngày | Đỉnh | Đáy | Phân loại (Uptrend/Downtrend/Neutral). Điền 1 tuần.",
    ],
    quiz: [
      {
        q: "FPT có đỉnh: 100k → 108k → 115k. Đáy: 92k → 98k → 104k. Đây là trạng thái gì?",
        options: ["Downtrend", "Sideways không rõ xu hướng", "Uptrend xác nhận", "Chuẩn bị đảo chiều"],
        correct: 2,
        explain: "Đỉnh tăng dần (100→108→115) VÀ đáy tăng dần (92→98→104). Cả hai điều kiện của Uptrend đều đúng. Đây là uptrend hoàn hảo theo Market Key của Livermore.",
      },
      {
        q: "Trong uptrend, giá HPG giảm 8% trong 5 phiên với volume GIẢM dần. Livermore gọi đây là gì và làm gì?",
        options: ["Downtrend — thoát lệnh ngay", "Natural Reaction — có thể mua thêm", "Secondary Reaction — không làm gì", "Đảo chiều — cắt lỗ toàn bộ"],
        correct: 1,
        explain: "Volume giảm trong pullback = áp lực bán yếu = Natural Reaction bình thường. Đây thường là cơ hội mua thêm trong uptrend, không phải tín hiệu thoát.",
      },
      {
        q: "Bạn đang xem chart một cổ phiếu VN30. Đỉnh và đáy không rõ xu hướng — khi lên khi xuống không có quy luật. Livermore sẽ làm gì?",
        options: ["Mua vì giá đang 'thấp'", "Short vì 'không tăng được'", "Không giao dịch — chờ xu hướng rõ ràng", "Mua một nửa, chờ thêm thông tin"],
        correct: 2,
        explain: "'Không giao dịch' là một trong những quyết định khó nhất và quan trọng nhất. Khi thị trường không có xu hướng rõ ràng, tốt nhất là đứng ngoài quan sát.",
      },
    ],
  },
  {
    day: 3,
    title: "Pivotal Point — Điểm Bản Lề",
    subtitle: "Công cụ vào lệnh cốt lõi của Livermore — chỉ vào khi thị trường đã 'quyết định'",
    quote: "Đừng mua vì giá rẻ hay bán vì giá cao. Hãy hành động tại điểm mà thị trường đưa ra quyết định.",
    icon: "📌",
    theory: [
      "Pivotal Point là mức giá cụ thể trên chart mà tại đó thị trường đưa ra quyết định lớn: bứt phá sang xu hướng mới hoặc đảo chiều. Đây là thời điểm 'bây giờ hoặc không bao giờ' của một cổ phiếu.",
      "CÁCH HÌNH THÀNH: Giá consolidation (tích lũy) trong 1-4 tuần tại một vùng hẹp. Giá test đi test lại một mức kháng cự hoặc hỗ trợ nhiều lần. Mỗi lần test = thị trường đang 'cân nhắc'. Sau nhiều lần cân nhắc → quyết định xảy ra.",
      "XÁC NHẬN PIVOTAL POINT: Tiêu chí 1 — Giá breakout khỏi vùng consolidation RÕ RÀNG (không phải từng chút một). Tiêu chí 2 — Volume TĂNG MẠNH ngay ngày breakout (ít nhất 1.5x, lý tưởng là 2x volume trung bình). Tiêu chí 3 — Nến đóng cửa GẦN ĐỈNH phiên (mua lực mạnh). Thiếu bất kỳ tiêu chí nào → đây có thể là false breakout.",
      "FAKE BREAKOUT vs REAL BREAKOUT: Fake breakout: Giá vượt mức pivot nhưng đóng cửa lại BÊN DƯỚI. Volume không tăng hoặc tăng ít. Thường xảy ra ở cổ phiếu thanh khoản thấp. Real breakout: Giá vượt mạnh và đóng cửa TRÊN mức pivot. Volume tăng đột biến. Giá không quay lại vùng consolidation trong 2-3 phiên sau.",
      "STOP LOSS SAU PIVOTAL POINT: Đặt stop loss DƯỚI vùng consolidation (không phải dưới mức pivot). Lý do: nếu giá quay về vùng consolidation → breakout thất bại → lệnh sai.",
    ],
    keyPoints: [
      "Pivotal Point = mức giá thị trường đưa ra quyết định",
      "Phải có: breakout rõ + volume tăng mạnh + nến đóng gần đỉnh",
      "Stop loss dưới VÙNG CONSOLIDATION, không phải dưới mức pivot",
      "Fake breakout: giá vượt nhưng đóng cửa lại dưới mức pivot",
      "Sau breakout thật: giá không quay về vùng consolidation",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG",
        scenario: "HPG consolidate 4 tuần tại 22,000-23,500đ. Test kháng cự 23,500đ 3 lần đều thất bại. Phiên thứ 4: Mở cửa 23,200đ → tăng mạnh → đóng cửa 24,100đ. Volume 28 triệu cp (bình thường 12 triệu cp).",
        action: "Đây là REAL BREAKOUT: (1) Giá vượt 23,500đ rõ ràng và đóng cửa 24,100đ. (2) Volume tăng 2.3x. (3) Nến đóng gần đỉnh. Livermore vào lệnh MUA test purchase 20% vị thế tại 24,100đ. Stop Loss: 22,000đ (dưới vùng consolidation).",
      },
      {
        market: "VN",
        ticker: "VCB",
        scenario: "VCB consolidate 2 tuần tại 88,000-90,500đ. Một ngày giá vượt 90,500đ lên 91,200đ nhưng đóng cửa lại 89,800đ. Volume bình thường.",
        action: "Đây là FAKE BREAKOUT: giá vượt pivot nhưng đóng cửa dưới mức pivot. Volume không xác nhận. Livermore KHÔNG VÀO LỆNH. Tiếp tục quan sát và đặt alert mới.",
      },
      {
        market: "US",
        ticker: "NVDA",
        scenario: "NVDA tích lũy 3 tuần tại $850-$900. Phiên breakout: mở $895, đóng $938. Volume 2.8x bình thường. Hai phiên sau không quay về $900.",
        action: "Real breakout hoàn hảo. Pivot Point: $900. Stop Loss: $840 (dưới vùng tích lũy). Test purchase ngay khi đóng cửa phiên breakout tại $938.",
      },
    ],
    practice: [
      "Mở TradingView, tìm HPG, MWG hoặc FPT — xác định 1 vùng consolidation gần đây nhất. Pivotal Point của vùng đó là bao nhiêu?",
      "Kiểm tra breakout gần nhất của cổ phiếu đó: Real hay Fake? Tại sao?",
      "Lập bảng: Mã CP | Vùng Consolidation | Mức Pivot | Volume breakout/Volume TB | Real/Fake | Kết quả sau 5 phiên",
    ],
    quiz: [
      {
        q: "Cổ phiếu MWG tích lũy 3 tuần tại 65,000-68,000đ. Hôm nay mở 67,500đ, lên 69,200đ nhưng đóng 67,800đ. Volume bình thường. Đây là gì?",
        options: ["Real breakout — mua ngay", "Fake breakout — không vào lệnh", "Pivotal Point mới tại 69,200đ", "Natural Reaction trong uptrend"],
        correct: 1,
        explain: "Giá vượt 68,000đ (pivot) nhưng đóng cửa lại tại 67,800đ (trong vùng consolidation). Volume không tăng. Đây là fake breakout điển hình — không vào lệnh.",
      },
      {
        q: "Sau breakout thật của SSI, bạn đặt stop loss ở đâu theo phương pháp Livermore?",
        options: ["Ngay dưới mức Pivotal Point 2%", "Dưới đáy của vùng consolidation", "50% khoảng cách từ pivot đến đỉnh breakout", "Cố định tại 5% dưới giá vào lệnh"],
        correct: 1,
        explain: "Stop loss dưới VÙNG CONSOLIDATION, không phải dưới pivot. Lý do: nếu giá quay về vùng consolidation = breakout thất bại = lệnh sai cần thoát.",
      },
      {
        q: "3 tiêu chí xác nhận Real Breakout theo Livermore là gì?",
        options: ["Tin tốt + giá tăng + nhiều người mua", "Breakout rõ + volume tăng mạnh + đóng cửa gần đỉnh phiên", "Giá vượt kháng cự + RSI trên 70 + MACD dương", "Volume tăng + tin tức tốt + CEO mua vào"],
        correct: 1,
        explain: "3 tiêu chí của Livermore: (1) Giá breakout rõ ràng khỏi vùng consolidation. (2) Volume tăng ít nhất 1.5x bình thường. (3) Nến đóng cửa gần đỉnh phiên. Livermore không dùng RSI hay MACD.",
      },
    ],
  },
  {
    day: 4,
    title: "Time Element — Yếu Tố Thời Gian",
    subtitle: "Bí quyết ít người biết của Livermore — THỜI ĐIỂM quan trọng hơn CẢ GIÁ",
    quote: "Tôi đã đúng về thị trường nhưng vẫn mất tiền — vì tôi không đúng về thời điểm.",
    icon: "⏰",
    theory: [
      "Time Element là khái niệm Livermore coi là QUAN TRỌNG NHẤT trong toàn bộ hệ thống. Bạn có thể đúng về hướng (giá sẽ tăng) nhưng sai về thời điểm (giá tăng sau 3 tháng bạn đã thoát lỗ). Kết quả = thua dù phân tích đúng.",
      "KHI NÀO THỊ TRƯỜNG 'CHÍN MUỒI': Điều kiện 1 — Pivotal Point đã được xác định rõ ràng sau nhiều lần test. Điều kiện 2 — Volume trong consolidation đang GIảM dần (áp lực bán cạn kiệt). Điều kiện 3 — Xu hướng lớn (VN-Index) đang ủng hộ hướng của lệnh. Điều kiện 4 — Nhóm ngành của cổ phiếu đang trong uptrend.",
      "DẤU HIỆU THỊ TRƯỜNG 'CHƯA SẴN SÀNG': Giá oscillate không có quy luật. Volume cao nhưng giá không đi. Breakout giả nhiều lần liên tiếp. VN-Index đang downtrend hoặc sideways không rõ. Đây là lúc Livermore ngồi im — đôi khi THÁNG TRỜI.",
      "THỰC TẾ TẠI TTCK VIỆT NAM: Mỗi tháng thị trường VN chỉ có 2-5 tín hiệu Pivotal Point THỰC SỰ chất lượng. Phần còn lại là 'nhiễu' — không đáng giao dịch. Trader thua vì cố tạo ra lý do để giao dịch khi thực ra không có tín hiệu.",
      "CÁCH KIÊN NHẪN: Livermore đề xuất: trong lúc chờ đợi, theo dõi và ghi chép Market Key. Thực hành nhận diện Pivotal Point trên chart cũ (backtesting). Đây là 'luyện tập' không tốn vốn nhưng xây dựng kỹ năng.",
    ],
    keyPoints: [
      "Đúng về hướng + sai về thời điểm = vẫn thua",
      "Volume giảm trong consolidation = thị trường đang nén lực",
      "Tín hiệu tốt thật sự rất hiếm — 2-5 lần/tháng ở TTCK VN",
      "Không giao dịch là một chiến lược — không phải thất bại",
      "Dùng thời gian chờ để luyện chart reading",
    ],
    examples: [
      {
        market: "VN",
        ticker: "TCB",
        scenario: "TCB đang consolidate vùng 28,000-30,000đ. Bạn phân tích đúng sẽ breakout lên. Ngày 1: không có gì. Ngày 5: không có gì. Ngày 10: vẫn vậy. Bạn bắt đầu 'đoán mò' và mua sớm tại 29,500đ. Tiếp tục không có gì xảy ra trong 2 tuần.",
        action: "Đây chính xác là sai lầm Time Element. Phân tích đúng nhưng vào sớm. Vốn bị 'kẹt' 2 tuần không sinh lợi, tâm lý bất ổn, dễ thoát lệnh đúng vào lúc giá sắp bứt phá. Livermore: chờ đến khi VOLUME XÁC NHẬN mới vào.",
      },
      {
        market: "VN",
        ticker: "VN-Index",
        scenario: "VN-Index đang trong downtrend (1,650 → 1,580 → 1,510). Bạn thấy HPG 'rẻ' và muốn mua đáy.",
        action: "Time Element: thị trường chung downtrend = 'gió ngược chiều'. Ngay cả leading stocks cũng khó tăng khi index giảm. Livermore sẽ không mua bất kỳ cổ phiếu nào trong giai đoạn này. Chờ đến khi VN-Index xác nhận đảo chiều.",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC đi ngang $60k-$65k suốt 6 tuần. Volume ngày càng giảm. Không có tín hiệu breakout.",
        action: "Volume giảm trong consolidation = nén lực tốt. Thị trường đang 'nạp năng lượng'. Livermore: quan sát, đặt alert tại $65k, không vào lệnh cho đến khi breakout với volume bùng nổ. Kiên nhẫn chờ đúng thời điểm.",
      },
    ],
    practice: [
      "Xem lại các lệnh bạn đã vào trong 3 tháng qua: Có bao nhiêu lệnh vào vì 'chán/sợ bỏ lỡ' thay vì vì tín hiệu thật?",
      "Chọn 1 cổ phiếu bạn đang theo dõi — xác định TẤT CẢ 4 điều kiện 'thị trường chín muồi' đã đủ chưa?",
      "Tạo quy tắc cá nhân: 'Tôi sẽ không vào lệnh khi VN-Index đang trong ___ và cổ phiếu chưa ___'",
    ],
    quiz: [
      {
        q: "Bạn phân tích VHM sẽ tăng. VHM consolidate 3 tuần, volume giảm dần, nhưng chưa breakout. Bạn làm gì?",
        options: ["Mua ngay vì 'biết chắc sẽ tăng'", "Mua từng phần để 'bắt đáy sớm'", "Tiếp tục chờ — chưa đủ điều kiện Time Element", "Hỏi người quen làm trong công ty VHM"],
        correct: 2,
        explain: "Volume giảm là dấu hiệu tốt nhưng chưa đủ. Vẫn cần breakout với volume xác nhận. Vào sớm = vốn bị kẹt + tâm lý bất ổn. Chờ đến khi đủ điều kiện.",
      },
      {
        q: "VN-Index đang trong downtrend rõ ràng. Bạn thấy HPG đang 'rẻ lịch sử'. Livermore làm gì?",
        options: ["Mua mạnh vì cơ hội hiếm có", "Không mua — thị trường chung downtrend là 'gió ngược'", "Mua 50% vị thế và chờ thêm", "Short HPG theo xu hướng index"],
        correct: 1,
        explain: "Time Element: thị trường chung là yếu tố đầu tiên cần kiểm tra. Index downtrend = hầu hết cổ phiếu sẽ theo. Livermore không bao giờ 'bắt dao rơi'. Chờ index phục hồi trước.",
      },
      {
        q: "Tháng vừa rồi bạn chỉ thấy 1 tín hiệu Pivotal Point thực sự chất lượng ở TTCK VN. Điều đó có nghĩa là gì?",
        options: ["Bạn đang phân tích sai — phải có nhiều hơn", "Thị trường đang trong giai đoạn không có cơ hội", "Bình thường — 2-5 tín hiệu tốt/tháng là đủ", "Bạn cần dùng thêm chỉ báo kỹ thuật để tìm thêm"],
        correct: 2,
        explain: "1-5 tín hiệu tốt/tháng là bình thường và đủ. Trader giỏi chờ tín hiệu tốt, không cố tạo ra lý do để giao dịch. Ít lệnh + chất lượng cao = kết quả tốt hơn nhiều lệnh kém chất lượng.",
      },
    ],
  },
  {
    day: 5,
    title: "Leading Stocks & Sister Stocks",
    subtitle: "Chọn đúng cổ phiếu để giao dịch — cách Livermore lọc từ hàng nghìn cơ hội",
    quote: "Hãy tập trung vào lãnh đạo của cuộc diễu hành — đừng nhìn vào đám đông phía sau.",
    icon: "🏆",
    theory: [
      "LEADING STOCK là cổ phiếu DẪN ĐẦU trong nhóm ngành của nó. Nó breakout trước các cổ phiếu khác. Nó tăng mạnh nhất trong uptrend. Nó giảm ít nhất trong downtrend. Đây là nơi 'tiền thông minh' (smart money) đi vào đầu tiên.",
      "NHÓM NGÀNH VIỆT NAM VÀ LEADING STOCKS: NGÂN HÀNG (35% VN-Index): VCB là barometer. Khi VCB breakout → ngân hàng cả nhóm sẽ tăng. THÉP: HPG tuyệt đối dẫn đầu. CÔNG NGHỆ: FPT là leading stock. BÁN LẺ: MWG dẫn đầu. BĐS: VHM của Vinhomes. CHỨNG KHOÁN: SSI thường đi trước.",
      "SISTER STOCK EFFECT: Khi leading stock breakout, các cổ phiếu cùng ngành thường THEO SAU trong 2-7 phiên. Tại sao? Vì tiền tổ chức mua ngành, không mua đơn lẻ. Quỹ lớn mua HPG trước → xong quay sang HSG, NKG. Đây là cơ hội 'mua theo sóng ngành'.",
      "TOP-DOWN APPROACH: Bước 1 — VN-Index đang ở giai đoạn nào? (Uptrend/Downtrend/Sideways). Bước 2 — Nhóm ngành nào đang DẪN ĐẦU thị trường? (volume lớn nhất, tăng mạnh nhất). Bước 3 — Trong nhóm đó, cổ phiếu nào là leading stock? Bước 4 — Cổ phiếu đó có gần Pivotal Point không?",
      "TRÁNH 'FOLLOWERS': Cổ phiếu theo sau (như HSG so với HPG) có thể mang lại lợi nhuận nhưng rủi ro cao hơn. Chúng thường tăng ít hơn và giảm mạnh hơn. Livermore: giao dịch với leading stock là an toàn nhất.",
    ],
    keyPoints: [
      "VCB = barometer ngân hàng; HPG = leading thép; FPT = leading tech",
      "Sister stocks theo sau leading stock trong 2-7 phiên",
      "Top-down: Index → Ngành → Leading Stock → Pivotal Point",
      "Tiền tổ chức mua ngành, không mua đơn lẻ",
      "Chỉ giao dịch leading stock — follower rủi ro hơn",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG → HSG",
        scenario: "Thứ 2: HPG breakout khỏi 23,500đ với volume 28 triệu (gấp 2.3x). Thứ 3: HPG tăng tiếp, HSG vẫn chưa động. Thứ 4: HSG bắt đầu tăng nhẹ. Thứ 5: HSG volume tăng, giá tiếp cận kháng cự. Thứ 6: HSG breakout.",
        action: "Sister stock effect rõ ràng. Sau khi HPG (leading) breakout, theo dõi ngay HSG, NKG. Khi HSG tiếp cận Pivotal Point riêng của nó (với xác nhận volume) → vào lệnh HSG. Lợi thế: rủi ro thấp hơn vì xu hướng ngành đã được xác nhận bởi leading stock.",
      },
      {
        market: "VN",
        ticker: "FPT → CMG",
        scenario: "FPT breakout mạnh khỏi vùng 120k với volume 2x. Tín hiệu FPT đã rõ ràng và bạn đã vào lệnh.",
        action: "Kiểm tra ngay CMG, VGI. CMG thường lag sau FPT 3-5 phiên. Khi CMG đến vùng Pivotal Point riêng → cơ hội thứ hai để mua vào nhóm tech. Không cần đợi FPT pullback — mua sector leader thứ hai.",
      },
      {
        market: "US",
        ticker: "NVDA → AMD",
        scenario: "AI/Chip sector đang dẫn đầu S&P500. NVDA (absolute leader) breakout mạnh. AMD chưa breakout.",
        action: "Theo dõi AMD Pivotal Point. Khi AMD breakout với volume xác nhận (thường 2-5 ngày sau NVDA) → vào lệnh AMD. Sister stock effect hoạt động cực tốt trong sector AI/Chip Mỹ.",
      },
    ],
    practice: [
      "Xác định leading stock của 3 nhóm ngành VN: Ngân hàng, Thép, BĐS. Ai đang dẫn đầu hiện tại?",
      "Theo dõi 1 tuần: Khi HPG tăng mạnh, HSG có tăng theo không? Trễ bao nhiêu phiên?",
      "Khi VCB breakout, kiểm tra ngay TCB, MBB, BID — ghi chép kết quả sister stock effect.",
    ],
    quiz: [
      {
        q: "Ngân hàng là nhóm ngành quan trọng nhất VN-Index. Đâu là leading stock bạn cần theo dõi TRƯỚC TIÊN?",
        options: ["STB — thanh khoản cao nhất", "VPB — ROE tốt nhất", "VCB — barometer toàn nhóm ngân hàng", "ACB — cổ tức tốt nhất"],
        correct: 2,
        explain: "VCB là barometer của nhóm ngân hàng và cả VN-Index. Khi VCB khỏe, cả thị trường thường khỏe. Livermore luôn theo dõi leading stock đầu tiên.",
      },
      {
        q: "Phương pháp tiếp cận Top-Down của Livermore bắt đầu từ đâu?",
        options: ["Tìm cổ phiếu 'rẻ' theo P/E thấp", "Xem VN-Index trước, sau đó mới chọn ngành và cổ phiếu", "Chọn cổ phiếu theo tin tức doanh nghiệp", "Mua theo khuyến nghị của công ty chứng khoán"],
        correct: 1,
        explain: "Top-down: Index → Ngành dẫn đầu → Leading Stock → Pivotal Point. Không bao giờ bắt đầu từ tin tức hay P/E. Thị trường chung là bức tranh lớn nhất.",
      },
      {
        q: "HPG vừa breakout mạnh. Bạn muốn dùng sister stock effect. Bạn làm gì tiếp theo?",
        options: ["Mua thêm HPG ngay lập tức", "Theo dõi HSG, NKG — chờ Pivotal Point của chúng", "Mua NVL vì BĐS cũng đang tốt", "Chờ HPG pullback rồi mua lại"],
        correct: 1,
        explain: "Sister stock effect: HPG breakout → theo dõi ngay HSG, NKG. Khi chúng tiếp cận Pivotal Point riêng → cơ hội thứ hai. Không mua NVL — khác nhóm ngành hoàn toàn.",
      },
    ],
  },
  {
    day: 6,
    title: "Pyramiding — Tăng Vị Thế Theo Lãi",
    subtitle: "Bí quyết để một thương vụ tốt trở thành thương vụ XUẤT SẮC",
    quote: "Đừng thêm vào vị thế đang thua. Chỉ thêm vào vị thế đang thắng — và chỉ khi nó tiếp tục đúng.",
    icon: "📈",
    theory: [
      "Pyramiding là kỹ thuật tăng dần vị thế khi trade đang đúng. Livermore KHÔNG bao giờ vào full position ngay từ đầu. Ông bắt đầu bằng 'test purchase' nhỏ, rồi thêm vào khi thị trường XÁC NHẬN lệnh của ông đúng.",
      "CẤU TRÚC PYRAMID CỦA LIVERMORE: Lệnh 1 (Test Purchase): 20% vị thế tại Pivotal Point breakout. Đây là 'thăm dò' — xem thị trường phản ứng thế nào. Lệnh 2: Thêm 15% khi giá đã chạy lên + pause + tiếp tục tăng. Xác nhận: giá không quay về vùng consolidation. Lệnh 3: Thêm 10% khi xu hướng rõ ràng hơn. Phần còn lại (55%): Giữ như cash reserve cho cơ hội đặc biệt.",
      "NGUYÊN TẮC QUAN TRỌNG NHẤT: Mỗi lần thêm vào = NHỎ HƠN lần trước. Không bao giờ add bằng lượng bằng nhau. Không bao giờ add khi giá đang giảm. Chỉ add khi giá ĐÃ TĂNG và ĐÃ XÁC NHẬN tiếp tục. Tại sao? Nếu sai, bạn chỉ thua ở 20% ban đầu, không thua toàn bộ.",
      "TUYỆT ĐỐI KHÔNG AVERAGE DOWN: Average down (mua thêm khi đang lỗ) là điều Livermore gọi là 'hành động của kẻ nghiệp dư'. Lý do: nếu lệnh đầu sai → vào thêm = nhân đôi sai lầm. Lệnh đầu đúng sẽ CÓ LÃI sớm — không cần 'bù lỗ'.",
      "TRAILING STOP TRONG PYRAMID: Khi đã có 2-3 lệnh, stop loss phải di chuyển lên theo. Ví dụ: Vào lệnh 1 tại 24,000đ (HPG), SL: 22,000đ. Giá lên 26,000đ — vào lệnh 2, nâng SL lên 23,500đ (hòa vốn lệnh 1). Giá lên 28,000đ — SL lên 25,500đ (bảo vệ lãi lệnh 1+2).",
    ],
    keyPoints: [
      "Test purchase: 20% — không full position ngay từ đầu",
      "Thêm vào = nhỏ hơn lần trước (20% → 15% → 10%)",
      "Chỉ add khi giá ĐÃ TĂNG và XÁC NHẬN — không add khi đang pullback",
      "TUYỆT ĐỐI không average down",
      "Nâng trailing stop theo từng lệnh add thêm",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG",
        scenario: "Tổng vốn 200 triệu. HPG breakout 23,500đ. Kế hoạch pyramid đầy đủ.",
        action: "Lệnh 1: Mua 40 triệu (20%) tại 23,800đ. SL: 22,000đ. HPG tăng lên 25,500đ → pause 2 phiên → tiếp tục tăng. Lệnh 2: Mua thêm 30 triệu (15%) tại 25,700đ. Nâng SL lên 23,500đ (hòa vốn L1). HPG tăng lên 27,500đ. Lệnh 3: Mua thêm 20 triệu (10%) tại 27,600đ. Nâng SL lên 25,500đ. Tổng đầu tư 90 triệu / 200 triệu. Nếu HPG đạt 30,000đ: Lãi ≈ 25-30 triệu (28-33%).",
      },
      {
        market: "VN",
        ticker: "FPT",
        scenario: "FPT breakout mạnh tại 125,000đ. Bạn vào 20% vị thế. FPT tăng lên 132,000đ nhưng sau đó pullback về 126,000đ.",
        action: "Pullback về 126,000đ: Có phải cơ hội add thêm không? KHÔNG. Livermore: chỉ add khi giá TẠO ĐỈNH MỚI CAO HƠN và xác nhận tiếp tục. 126,000đ chưa tạo đỉnh mới. Chờ FPT vượt 132,000đ rõ ràng rồi mới xem xét add.",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC breakout $65,000. Vào 20% tại $65,500. BTC tăng lên $72,000 rồi pullback về $68,000. Bạn muốn mua thêm.",
        action: "Pullback về $68,000: volume giảm nhẹ. Chưa phải tín hiệu đủ tốt để add. Chờ BTC vượt $72,000 với volume xác nhận. Khi đó add 15% tại $72,500. SL di chuyển lên $65,000.",
      },
    ],
    practice: [
      "Thiết kế kế hoạch Pyramid cho HPG: Tổng vốn 100 triệu, breakout tại 24,000đ. Lệnh 1, 2, 3 vào bao nhiêu tiền, tại mức giá nào, SL mỗi lệnh ở đâu?",
      "Kiểm tra lịch sử: Trong 3 tháng qua bạn có lần nào average down không? Kết quả ra sao?",
      "So sánh: Nếu vào full 100% ngay từ đầu vs Pyramid 20-15-10% — kết quả khác nhau thế nào khi lệnh sai?",
    ],
    quiz: [
      {
        q: "Bạn đang giữ VCB, vào 20% tại 88,000đ. VCB tăng lên 92,000đ rồi pullback về 89,500đ với volume thấp. Bạn có add thêm không?",
        options: ["Có — pullback là cơ hội mua thêm giá thấp hơn", "Không — chỉ add khi giá tạo đỉnh mới vượt 92,000đ", "Có — đây là Natural Reaction nên mua thêm", "Bán bớt một nửa để giảm rủi ro"],
        correct: 1,
        explain: "Livermore chỉ add khi giá TẠO ĐỈNH MỚI CAO HƠN. Pullback về 89,500đ chưa tạo đỉnh mới. Chờ VCB vượt 92,000đ rõ ràng rồi mới xem xét thêm lệnh 2.",
      },
      {
        q: "Bạn mua HPG tại 25,000đ (20% vị thế). HPG giảm xuống 23,000đ. Bạn muốn mua thêm để 'giảm giá vốn'. Livermore nói gì?",
        options: ["Tốt — average down để giảm break-even", "Tuyệt đối không — đây là nhân đôi sai lầm", "Mua thêm 10% để kiểm tra thị trường", "Chờ thêm 1 tuần rồi quyết định"],
        correct: 1,
        explain: "Average down là 'hành động của kẻ nghiệp dư' theo Livermore. Lệnh đang lỗ nghĩa là lệnh SAI. Thêm vào lệnh sai = nhân đôi sai lầm. Cắt lỗ + chờ tín hiệu mới.",
      },
      {
        q: "Tại sao mỗi lần add trong Pyramid phải NHỎ HƠN lần trước?",
        options: ["Để tiết kiệm tiền phí giao dịch", "Để giá vốn trung bình không tăng quá nhanh và bảo vệ vốn nếu sai", "Đây là quy định của sàn chứng khoán", "Để dễ tính toán trailing stop"],
        correct: 1,
        explain: "Mỗi lệnh add được thực hiện ở giá cao hơn. Nếu add đều nhau hoặc nhiều hơn, giá vốn trung bình tăng rất nhanh và rủi ro tăng theo. Add ngày càng nhỏ đảm bảo lợi thế giá vốn và giới hạn tổn thất nếu xu hướng đảo chiều.",
      },
    ],
  },
  {
    day: 7,
    title: "Tâm Lý Giao Dịch",
    subtitle: "80% thành công là tâm lý — phần mà không trường lớp nào dạy bạn",
    quote: "Kẻ thù lớn nhất của trader không phải là thị trường. Đó chính là bản thân anh ta.",
    icon: "🧠",
    theory: [
      "BẪY 1 — HY VỌNG SAI LẦM: Giữ lệnh lỗ vì 'biết đâu nó sẽ quay lại'. Đây là cái bẫy nguy hiểm nhất. Hy vọng trong trading = không có kế hoạch. Khi vào lệnh, bạn phải biết TRƯỚC khi nào sẽ thoát nếu sai — không phải sau khi đã lỗ.",
      "BẪY 2 — SỢ HÃI SAI LẦM: Thoát lệnh thắng quá sớm vì 'sợ mất lãi'. Đây là bẫy ngược lại. Bạn kiếm 5% rồi thoát — sau đó nhìn cổ phiếu tăng thêm 40%. Sợ hãi làm bạn 'cắt bông hoa, tưới cỏ dại'.",
      "BẪY 3 — THAM LAM: Không dùng stop loss vì 'muốn lãi thêm'. Tăng size khi đang thắng chuỗi (over-confidence). Livermore phá sản năm 1934 một phần vì điều này — sau chuỗi thắng lớn, ông không còn kỷ luật như trước.",
      "BẪY 4 — VÀO LỆNH THEO CẢM XÚC: Trading khi đang tức giận (sau lệnh thua). Trading khi đang quá hứng khởi (sau chuỗi thắng). Cả hai trạng thái này đều phá vỡ khả năng phân tích khách quan.",
      "GIẢI PHÁP — QUY TRÌNH TRƯỚC CẢM XÚC: Livermore đề xuất: Viết xuống kế hoạch trade TRƯỚC khi vào lệnh (entry, stop, target). Sau khi vào lệnh, chỉ được làm theo kế hoạch — không được thay đổi dựa trên cảm xúc trong phiên. Sau chuỗi thua liên tiếp (3 lệnh thua): nghỉ ngơi, rời xa màn hình 1-2 ngày.",
    ],
    keyPoints: [
      "4 bẫy: Hy vọng sai lầm | Sợ hãi sai lầm | Tham lam | Cảm xúc",
      "Viết kế hoạch trade TRƯỚC khi vào — entry, stop, lý do thoát",
      "Sau 3 lệnh thua liên tiếp: nghỉ ngơi bắt buộc",
      "Thắng chuỗi = nguy hiểm nhất (over-confidence)",
      "Kỷ luật > Thông minh trong trading",
    ],
    examples: [
      {
        market: "VN",
        ticker: "MWG",
        scenario: "Bạn mua MWG tại 65,000đ, SL 60,000đ. MWG giảm xuống 61,000đ. Bạn nghĩ 'nó sắp đảo chiều' và tự nhủ 'thêm 1 ngày nữa xem sao'.",
        action: "BẪY 1 (Hy vọng sai lầm). Livermore: SL đã được xác định trước. Khi chạm SL = thoát. Không đàm phán. Không 'thêm 1 ngày'. Sai lầm nhỏ (6%) cắt ngay. Chờ thêm có thể thành lỗ 20-30%.",
      },
      {
        market: "VN",
        ticker: "FPT",
        scenario: "Bạn mua FPT tại 110,000đ. FPT tăng lên 120,000đ (+9%). Bạn cảm thấy lo lắng và bán hết. FPT tiếp tục tăng lên 145,000đ trong 2 tháng.",
        action: "BẪY 2 (Sợ hãi sai lầm). Không có tín hiệu đảo chiều = không thoát lệnh. FPT vẫn trong uptrend, Market Key vẫn đúng hướng. Thoát vì '9% đủ rồi' là để cảm xúc quyết định thay vì phân tích.",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "Sau 3 lệnh thua liên tiếp tổng cộng -15% vốn, bạn muốn 'lấy lại' bằng cách vào lệnh lớn hơn bình thường.",
        action: "BẪY 4 (Cảm xúc). Trạng thái tâm lý 'muốn lấy lại' là nguy hiểm nhất. Livermore: sau 3 lệnh thua → NGHỈ BẮT BUỘC 2 ngày. Không được tăng size. Lấy lại bằng kỷ luật, không bằng liều lĩnh.",
      },
    ],
    practice: [
      "Viết 'Nhật ký cảm xúc' cho 5 lệnh gần nhất: Tâm trạng lúc vào lệnh? Lúc thoát? Bẫy nào bạn đã mắc?",
      "Tạo template 'Trade Plan' cho mỗi lệnh: Entry | Stop Loss | Lý do vào | Điều kiện thoát | Tâm trạng hiện tại (1-10)",
      "Quy tắc bắt buộc của bạn: 'Sau ___ lệnh thua liên tiếp, tôi sẽ nghỉ ___ ngày'",
    ],
    quiz: [
      {
        q: "Lệnh TCB đang lỗ 8%, SL của bạn là 10%. Bạn nghĩ 'thêm 1 ngày nữa xem'. Đây là bẫy gì?",
        options: ["Sợ hãi sai lầm", "Hy vọng sai lầm", "Tham lam", "Không phải bẫy — đây là linh hoạt"],
        correct: 1,
        explain: "Đây là Hy vọng sai lầm — giữ lệnh lỗ vì hy vọng 'biết đâu sẽ đảo chiều'. SL đã được xác định trước. Khi gần chạm SL = thoát. Không đàm phán với chính mình.",
      },
      {
        q: "Bạn thắng 5 lệnh liên tiếp. Bạn cảm thấy tự tin và quyết định gấp đôi size lệnh tiếp theo. Rủi ro là gì?",
        options: ["Không có rủi ro — đang trong giai đoạn tốt", "Over-confidence sau chuỗi thắng — đây là lúc nguy hiểm nhất", "Cơ hội tốt — thị trường đang ủng hộ bạn", "Nên gấp 3 lần thay vì gấp đôi"],
        correct: 1,
        explain: "Chuỗi thắng tạo over-confidence — một trong những nguyên nhân phá sản phổ biến nhất. Livermore phá sản 1934 một phần vì điều này. Size phải nhất quán theo kế hoạch, không tăng theo cảm xúc hứng khởi.",
      },
      {
        q: "Đâu là giải pháp Livermore đề xuất để kiểm soát cảm xúc khi trading?",
        options: ["Theo dõi nhiều tin tức hơn để quyết định sáng suốt hơn", "Viết kế hoạch trade TRƯỚC khi vào — chỉ làm theo kế hoạch đó", "Dùng nhiều chỉ báo kỹ thuật hơn để tự tin hơn", "Hỏi ý kiến cộng đồng trading trước mỗi lệnh"],
        correct: 1,
        explain: "Kế hoạch trước cảm xúc. Viết entry, stop, điều kiện thoát TRƯỚC khi vào lệnh. Trong phiên: chỉ làm theo kế hoạch. Không được thay đổi dựa trên cảm giác 'hôm nay thấy nó sẽ tăng'.",
      },
    ],
  },
  {
    day: 8,
    title: "Quản Lý Vốn & Stop Loss",
    subtitle: "Hệ thống bảo vệ vốn của Livermore — không có điều này, mọi kỹ thuật đều vô nghĩa",
    quote: "Trader phá sản không phải vì thua quá nhiều lần — mà vì thua quá lớn trong một lần.",
    icon: "⚖️",
    theory: [
      "QUY TẮC 10% CỦA LIVERMORE: Không bao giờ để một lệnh lỗ quá 10% vốn đầu vào cho lệnh đó. Đây là mức tối đa, không phải mục tiêu. Thực tế, Livermore thường cắt lỗ ở 5-7% khi tín hiệu đảo chiều rõ ràng.",
      "POSITION SIZING — TÍNH SIZE LỆnh ĐÚNG: Quy tắc: Không bao giờ risk quá 2% tổng vốn trong một lệnh. Công thức: Size = (Tổng vốn × 2%) ÷ Khoảng cách Stop Loss. Ví dụ: Vốn 500 triệu, HPG vào tại 24,000đ, SL tại 22,000đ (khoảng cách 8.3%). Max risk = 10 triệu (2% × 500tr). Size = 10,000,000 ÷ 2,000đ = 5,000 cổ phiếu.",
      "ĐẶT STOP LOSS Ở ĐÂU: Không phải đặt theo %, mà đặt theo CẤU TRÚC GIÁ. Dưới vùng consolidation (theo Pivotal Point). Dưới đáy gần nhất đáng kể. Nơi mà nếu giá xuống đến đó → phân tích của bạn đã sai.",
      "TRAILING STOP — BẢO VỆ LÃI: Khi lệnh đang có lãi, di chuyển stop loss lên theo đáy mới được hình thành. Mục tiêu: đảm bảo KHÔNG BAO GIỜ để lệnh thắng trở thành lệnh thua. Khi stop đã nâng lên trên giá vào = trade miễn phí về rủi ro.",
      "TỶ LỆ THẮNG vs R:R: Livermore không cần tỷ lệ thắng cao. Ông có thể thắng chỉ 40% lệnh nhưng vẫn lãi lớn vì: Lệnh thắng trung bình +25-40%. Lệnh thua trung bình -7-10%. 40% × 30% - 60% × 8% = 12% - 4.8% = 7.2% lợi nhuận trung bình mỗi chu kỳ.",
    ],
    keyPoints: [
      "Max loss 1 lệnh: 10% vốn vào lệnh đó",
      "Max risk/total capital: 2% mỗi lệnh",
      "Stop Loss đặt theo cấu trúc giá, không theo %",
      "Trailing stop: không bao giờ để lệnh thắng thành lệnh thua",
      "Tỷ lệ thắng 40% + R:R tốt vẫn sinh lãi ổn định",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG",
        scenario: "Vốn 300 triệu. HPG breakout tại 23,800đ. Vùng consolidation 22,000-23,500đ. Stop Loss: 21,800đ (dưới đáy consolidation). Khoảng cách SL: 2,000đ/cp (8.4%).",
        action: "Max risk 2% = 6 triệu. Size = 6,000,000 ÷ 2,000 = 3,000 cp. Giá trị lệnh = 3,000 × 23,800 = 71.4 triệu (23.8% vốn). Nếu SL bị kích hoạt → mất 6 triệu (2% vốn). Nếu HPG lên 28,000đ → lãi 12.6 triệu (R:R = 1:2.1).",
      },
      {
        market: "VN",
        ticker: "FPT",
        scenario: "FPT mua tại 115,000đ. Giá tăng lên 132,000đ. Đáy mới hình thành tại 128,000đ.",
        action: "Trailing stop: Nâng SL lên 127,000đ (ngay dưới đáy mới 128,000đ). Lệnh ban đầu nhập tại 115,000đ → nếu SL 127,000đ bị kích hoạt → lãi 12,000đ/cp. Trade đã được 'khóa lãi'. FPT tiếp tục tăng → nâng SL theo mỗi đáy mới.",
      },
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC vào tại $65,500. Stop Loss tại $62,000. BTC tăng lên $75,000. Đáy gần nhất: $71,000.",
        action: "Trailing stop: SL di chuyển lên $70,000 (dưới đáy $71,000). Nếu SL kích hoạt → lãi $4,500/BTC từ $65,500. BTC tiếp tục lên $80,000 → nâng SL lên $76,000. Cứ thế cho đến khi xu hướng kết thúc.",
      },
    ],
    practice: [
      "Tính position size: Vốn 200 triệu, mua MWG tại 67,000đ, SL tại 62,000đ. Max risk 2%. Mua bao nhiêu cổ phiếu?",
      "Xem lại 5 lệnh thua gần nhất: Bạn có dùng stop loss không? Nếu có, có đặt theo cấu trúc giá không?",
      "Vẽ trailing stop cho lệnh đang mở: Đáy gần nhất là bao nhiêu? SL hiện tại của bạn đang ở đâu?",
    ],
    quiz: [
      {
        q: "Vốn 400 triệu. TCB breakout tại 32,000đ. SL tại 29,500đ (cấu trúc giá). Max risk 2% vốn. Mua bao nhiêu cổ phiếu?",
        options: ["3,200 cp (giá trị 102.4tr)", "1,600 cp — 8 triệu ÷ 2,500đ/cp", "4,000 cp (10% vốn)", "800 cp — giới hạn an toàn nhất"],
        correct: 1,
        explain: "Max risk 2% = 8 triệu. Khoảng cách SL = 32,000 - 29,500 = 2,500đ/cp. Size = 8,000,000 ÷ 2,500 = 3,200 cp. Giá trị lệnh = 3,200 × 32,000 = 102.4 triệu (25.6% vốn). Hợp lý.",
      },
      {
        q: "FPT đang lãi 18% từ giá vào. Đáy gần nhất vừa hình thành tại 128,000đ (giá vào 110,000đ). Stop Loss hiện tại của bạn vẫn ở 104,000đ. Bạn cần làm gì?",
        options: ["Không làm gì — để SL cũ", "Nâng SL lên ngay dưới đáy mới: ~127,000đ", "Thoát lệnh vì đã lãi đủ", "Hạ SL xuống để 'cho lệnh thở'"],
        correct: 1,
        explain: "Trailing stop: nâng SL theo đáy mới. Đáy mới 128,000đ → SL nên ở 127,000đ. Tại sao? Đảm bảo không để lệnh thắng 18% trở thành lệnh thua nếu thị trường đảo chiều.",
      },
      {
        q: "Livermore nói gì về trader có tỷ lệ thắng chỉ 40% nhưng R:R trung bình 1:3?",
        options: ["Trader đó đang thua tiền — phải cải thiện tỷ lệ thắng", "Trader đó vẫn sinh lãi ổn định nếu kỷ luật", "Cần tỷ lệ thắng ít nhất 60% mới viable", "R:R 1:3 là không thực tế"],
        correct: 1,
        explain: "40% × 3 - 60% × 1 = 1.2 - 0.6 = 0.6 → dương. Mỗi chu kỳ vẫn sinh lãi. Tỷ lệ thắng thấp nhưng R:R tốt > tỷ lệ thắng cao nhưng R:R kém. Livermore quan tâm đến kỳ vọng toán học, không phải tỷ lệ thắng đơn thuần.",
      },
    ],
  },
  {
    day: 9,
    title: "Case Study TTCK Việt Nam",
    subtitle: "3 kịch bản thực tế hoàn chỉnh — từ phân tích đến vào lệnh đến thoát lệnh",
    quote: "Học từ lịch sử thị trường là cách duy nhất để chuẩn bị cho tương lai.",
    icon: "🇻🇳",
    theory: [
      "Phần này không có lý thuyết mới — đây là tổng hợp TẤT CẢ 8 ngày trước được áp dụng vào 3 kịch bản thực tế của TTCK Việt Nam. Mỗi case study đi qua đầy đủ: Market Key → Pivotal Point → Time Element → Sister Stocks → Pyramid → Tâm lý → Quản lý vốn.",
      "CÁCH ĐỌC CASE STUDY: Với mỗi kịch bản, hãy che phần 'Hành động' lại và tự phân tích trước. Sau đó so sánh với phân tích Livermore. Điểm khác biệt giữa bạn và Livermore = điểm cần cải thiện.",
    ],
    keyPoints: [
      "Đọc case study bằng cách tự phân tích trước, so sánh sau",
      "Mỗi quyết định đều liên kết với nguyên lý cụ thể",
      "Không có lệnh hoàn hảo — chỉ có lệnh có kỷ luật",
      "Kết quả không phải thước đo — quy trình mới là thước đo",
      "Backtesting bằng tay > phần mềm về mặt học tập",
    ],
    examples: [
      {
        market: "VN",
        ticker: "HPG — Kịch bản Hoàn Chỉnh",
        scenario: "VN-Index uptrend rõ ràng. Nhóm thép đang dẫn đầu tuần này. HPG consolidate vùng 22,000-23,500đ trong 4 tuần. Test 23,500đ lần 3 thất bại. Ngày 5 tuần 5: HPG mở 23,200đ → đỉnh 24,300đ → đóng 24,100đ. Volume 27M cp (bình thường 11M cp).",
        action: "CHECKLIST: ✅ VN-Index uptrend ✅ Thép dẫn đầu ✅ HPG leading stock ✅ Consolidation 4 tuần ✅ Pivotal Point 23,500đ ✅ Breakout rõ ràng ✅ Volume 2.5x ✅ Đóng gần đỉnh → VÀO LỆNH. Lệnh 1: 20% vị thế tại 24,100đ. SL: 22,000đ. Ngày 10: HPG đạt 26,500đ, pause. Nâng SL lên 23,500đ. Lệnh 2: thêm 15% tại 26,600đ. Ngày 20: HPG 28,500đ. SL lên 26,000đ. Lệnh 3: thêm 10% tại 28,600đ. Ngày 35: HPG 31,000đ. SL nâng 29,000đ. Ngày 40: HPG giảm về 28,500đ, kích hoạt SL. THOÁT TOÀN BỘ tại 28,900đ (trung bình). Lãi: ~24% tổng vị thế.",
      },
      {
        market: "VN",
        ticker: "NVL — Kịch bản Thoát Đúng",
        scenario: "Bạn đang giữ NVL từ 16,000đ (vào theo Pivotal Point). NVL lên 19,500đ (+22%). Đột ngột một phiên: NVL tăng mạnh lên 21,000đ nhưng đóng cửa tại 18,800đ. Volume ngày hôm đó: 45M cp (bất thường, gấp 3x). Phiên hôm sau: NVL giảm về 17,500đ với volume cao.",
        action: "TÍN HIỆU CẢNH BÁO: Nến đỉnh dài + đóng cửa thấp + volume siêu cao = phân phối (tay to đang bán ra). Livermore: THOÁT NGAY. Không cần chờ SL. Volume bất thường + nến xấu = dấu hiệu đảo chiều. Thoát tại 18,500đ, giữ lãi +15.6%. Đúng đắn hơn chờ SL và chỉ còn +9%.",
      },
      {
        market: "VN",
        ticker: "SSI — Kịch bản Sister Stock",
        scenario: "VN-Index breakout mạnh lên 1,780 điểm. Nhóm chứng khoán dẫn đầu. HCM (leading securities stock) breakout trước. Bạn đã bỏ lỡ HCM. SSI đang tiếp cận Pivotal Point riêng.",
        action: "Sister stock opportunity: HCM đã breakout → tiền tổ chức đang mua nhóm CK → SSI sắp theo. Khi SSI chạm Pivotal Point của nó với volume tăng → VÀO LỆNH SSI. Không cần đợi HCM pullback. Đây là 'second bite of the apple' mà Livermore hay dùng.",
      },
    ],
    practice: [
      "Backtesting bài tập: Mở chart HPG, FPT hoặc VCB, khung Daily. Nhìn lại 6 tháng qua. Tìm TẤT CẢ Pivotal Point đã xảy ra. Điền vào bảng: Ngày | Mức Pivot | Xác nhận volume | Kết quả sau 10 phiên",
      "So sánh: Nếu bạn áp dụng đúng checklist 7 điều từ ngày 1-8 cho mỗi Pivotal Point tìm được — kết quả trading của bạn sẽ thay đổi thế nào?",
      "Viết 1 trade journal cho lệnh thực tế bạn đang có hoặc đang theo dõi, đầy đủ 7 mục: Lý do vào, Pivotal Point, Volume xác nhận, SL, Position size, Kế hoạch pyramid, Điều kiện thoát.",
    ],
    quiz: [
      {
        q: "Bạn đang theo dõi MWG. VN-Index đang uptrend. Bán lẻ là ngành dẫn đầu. MWG consolidate 3 tuần. Volume trong consolidation giảm dần. MWG chưa breakout. Bạn làm gì?",
        options: ["Mua ngay vì đã đủ điều kiện", "Chờ breakout với volume xác nhận — tất cả điều kiện đã sẵn sàng trừ điều kiện cuối", "Mua DGW thay vì vì 'rẻ hơn'", "Đặt lệnh mua ngay dưới mức Pivot"],
        correct: 1,
        explain: "Hầu hết điều kiện đã đủ: Index uptrend, ngành dẫn đầu, consolidation với volume giảm. CHỈ còn thiếu: breakout thực sự với volume xác nhận. Đây là điều kiện cuối và quan trọng nhất. Chờ.",
      },
      {
        q: "Bạn đang lãi 18% với VHM. Một phiên xuất hiện nến xấu: gap lên cao rồi đóng dưới giá mở + volume 4x bình thường. Bạn làm gì?",
        options: ["Giữ — đây có thể chỉ là biến động ngẫu nhiên", "Thoát ngay — volume bất thường + nến phân phối = tín hiệu đảo chiều", "Hạ SL xuống để 'cho lệnh thêm không gian'", "Mua thêm vì giá đang về vùng 'tốt'"],
        correct: 1,
        explain: "Volume siêu cao + nến đỉnh dài + đóng thấp = dấu hiệu phân phối (tay to bán ra). Đây là tín hiệu đảo chiều, không phải 'biến động ngẫu nhiên'. Livermore: thoát trước khi SL bị kích hoạt khi tín hiệu rõ ràng như vậy.",
      },
      {
        q: "Bạn bỏ lỡ HPG breakout. HPG đã tăng 12% từ Pivot. Bạn muốn 'đuổi theo'. Livermore làm gì?",
        options: ["Mua ngay — xu hướng đang tốt", "Kiểm tra sister stocks HSG, NKG — tìm Pivotal Point của chúng", "Chờ HPG pullback 5% rồi mua", "Không làm gì — cơ hội đã qua"],
        correct: 1,
        explain: "Sister stock effect. Bỏ lỡ leading stock → ngay lập tức tìm sister stocks. HSG, NKG thường lag 2-7 phiên sau HPG. Khi họ breakout Pivotal Point riêng với volume → đây là 'second bite of the apple'.",
      },
    ],
  },
  {
    day: 10,
    title: "BTC, Chứng Khoán Mỹ & Tổng Kết",
    subtitle: "Áp dụng Livermore vào crypto và US stocks — + Routine hàng ngày hoàn chỉnh",
    quote: "Kiến thức không có giá trị nếu không được áp dụng với kỷ luật mỗi ngày.",
    icon: "🌍",
    theory: [
      "BTC VÀ CRYPTO: Ưu điểm khi áp dụng Livermore — BTC là pure price action, không có P/E hay báo cáo tài chính. Chính xác là môi trường Livermore lớn lên. Nhược điểm: volume có thể bị thao túng bởi whale, giao dịch 24/7 dễ overtrading. Quy tắc Livermore cho crypto: chỉ giao dịch BTC và ETH (leading crypto), không altcoin nhỏ; không dùng leverage quá 2x; đặt alert và chờ — không ngồi xem chart 24h.",
      "CHỨNG KHOÁN MỸ: Lợi thế lớn nhất — volume cực kỳ đáng tin cậy ở largecap. S&P500 leaders (NVDA, AAPL, MSFT, META) là môi trường lý tưởng nhất cho phương pháp Livermore. Sector rotation rõ ràng hơn VN: khi AI sector dẫn → NVDA, AMD, SMCI đi cùng. Pivotal Point hoạt động rất tốt trên chart weekly/daily.",
      "SO SÁNH 3 THỊ TRƯỜNG: TTCK VN — học tập hàng ngày, thực hành kỹ năng, thị trường quen thuộc nhất. BTC — cơ hội lớn hơn, rủi ro cao hơn, cần kỷ luật đặc biệt. US Stocks — volume đáng tin nhất, nhưng cần vốn USD và hiểu biết về quy định.",
      "DAILY ROUTINE — LỊCH TRÌNH HÀNG NGÀY HOÀN CHỈNH: 08:30 Xem thị trường thế giới (Mỹ hôm qua, BTC đêm). 08:45 Cập nhật Market Key cho VN-Index và 5 cổ phiếu watchlist. 09:00-09:15 Final check checklist 7 điều trước khi phiên mở. 09:15-14:45 Trading theo kế hoạch — không improvise. 15:00 Ghi trade journal. 20:00-21:00 Nghiên cứu chart, chuẩn bị watchlist ngày mai.",
    ],
    keyPoints: [
      "BTC: chỉ BTC/ETH, không altcoin nhỏ, không leverage >2x",
      "US Stocks: volume đáng tin nhất — lý tưởng cho Livermore method",
      "TTCK VN: thực hành hàng ngày + sector rotation rõ hơn",
      "Daily routine 5 bước: check world → Market Key → checklist → trade → journal",
      "Kỷ luật hàng ngày > kỹ thuật hoàn hảo",
    ],
    examples: [
      {
        market: "BTC",
        ticker: "BTC/USDT",
        scenario: "BTC consolidate $60k-$66k trong 5 tuần. Volume tuần nào cũng giảm dần. Một ngày BTC vọt lên $68,500 với volume 24h tăng 180% so với 7-day average. Đóng cửa ngày tại $67,800.",
        action: "Real breakout BTC hoàn hảo: (1) $66k là Pivotal Point rõ ràng. (2) Volume +180%. (3) Đóng ngày tại $67,800 — trên pivot rõ ràng. Test purchase 20% tại $67,500. SL: $59,000 (dưới consolidation). Nếu BTC tiếp tục → thêm 15% khi vượt $72,000. Trailing stop theo đáy ngày.",
      },
      {
        market: "US",
        ticker: "NVDA",
        scenario: "AI sector đang dẫn đầu S&P500. NVDA (leading stock AI) tích lũy 3 tuần tại $850-$900. Earnings season sắp đến. NVDA breakout $900 với volume 3x — một tuần trước earnings.",
        action: "Breakout kỹ thuật trước earnings: Real breakout với đủ 3 tiêu chí. Test purchase 20% tại $905. SL: $845 (dưới consolidation). Rủi ro cần lưu ý: earnings có thể tạo gap mạnh. Livermore: nếu đã breakout KỸ THUẬT thì vào. Earnings là 'wildcard' không đoán được — SL bảo vệ bạn.",
      },
      {
        market: "VN",
        ticker: "Tổng Kết Watchlist",
        scenario: "Xây dựng watchlist chuẩn Livermore cho TTCK VN: 10 cổ phiếu theo dõi thường xuyên.",
        action: "WATCHLIST GỢI Ý: NGÂN HÀNG: VCB (barometer), TCB, MBB. THÉP: HPG (leading), HSG (sister). TECH: FPT (leading), CMG (sister). BÁN LẺ: MWG (leading). BĐS: VHM. CHỨNG KHOÁN: SSI. Mỗi ngày: cập nhật Market Key cho 10 mã này. Mỗi tuần: xác định mã nào gần Pivotal Point nhất.",
      },
    ],
    practice: [
      "Xây dựng Watchlist cá nhân 10 mã VN + 2 mã US + BTC. Ghi lý do chọn từng mã.",
      "Thiết lập Daily Routine: Đặt lịch nhắc điện thoại cho 5 thời điểm trong ngày.",
      "FINAL PROJECT: Chọn 1 cổ phiếu VN đang gần Pivotal Point. Viết đầy đủ Trade Plan theo chuẩn Livermore: Market Key → Time Element → Pivotal Point → Position Size → Pyramid Plan → Stop Loss → Điều kiện thoát.",
    ],
    quiz: [
      {
        q: "Tại sao Livermore KHÔNG giao dịch altcoin nhỏ dù có thể lãi lớn hơn?",
        options: ["Vì altcoin không có Pivotal Point", "Vì thanh khoản thấp → volume không đáng tin → không đọc được tín hiệu thật", "Vì altcoin không phải cổ phiếu", "Vì altcoin biến động quá chậm"],
        correct: 1,
        explain: "Livermore đọc volume để xác nhận Pivotal Point. Altcoin nhỏ có thanh khoản thấp → volume dễ bị thao túng → không đáng tin cậy. BTC/ETH có thanh khoản đủ lớn để volume có ý nghĩa.",
      },
      {
        q: "Đâu là thị trường có volume đáng tin cậy NHẤT để áp dụng phương pháp Livermore?",
        options: ["Altcoin trên Binance", "Cổ phiếu smallcap VN (HNX)", "Large-cap US Stocks (S&P500 leaders)", "Forex pairs ít phổ biến"],
        correct: 2,
        explain: "Large-cap US Stocks có volume thực sự từ hàng triệu giao dịch của tổ chức và retail. Volume không bị thao túng dễ dàng. Đây là môi trường lý tưởng nhất cho phương pháp Livermore.",
      },
      {
        q: "Bạn vừa hoàn thành khóa học 10 ngày. Bước tiếp theo quan trọng nhất là gì?",
        options: ["Học thêm các chỉ báo kỹ thuật phức tạp hơn", "Áp dụng daily routine + trade journal mỗi ngày trong 30 ngày tiếp theo", "Đọc thêm 5 quyển sách về trading khác", "Vào các group trading để học thêm tips"],
        correct: 1,
        explain: "Kiến thức không có giá trị nếu không áp dụng. 30 ngày thực hành với daily routine và trade journal = học nhiều hơn 100 giờ đọc sách. Đây là cách Livermore học — qua thực chiến và ghi chép.",
      },
    ],
  },
];

const MARKET_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  VN:  { label: "TTCK Việt Nam", color: "text-red-400",    bg: "bg-red-500/10 border-red-500/30" },
  BTC: { label: "Bitcoin",       color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/30" },
  US:  { label: "Chứng khoán Mỹ", color: "text-blue-400",  bg: "bg-blue-500/10 border-blue-500/30" },
};

function useProgress() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      const c = localStorage.getItem("livermore_completed");
      const q = localStorage.getItem("livermore_quiz_scores");
      if (c) setCompleted(JSON.parse(c));
      if (q) setQuizScores(JSON.parse(q));
    } catch {}
  }, []);

  const markComplete = (day: number) => {
    const next = completed.includes(day) ? completed : [...completed, day];
    setCompleted(next);
    localStorage.setItem("livermore_completed", JSON.stringify(next));
  };

  const saveScore = (day: number, score: number) => {
    const next = { ...quizScores, [day]: score };
    setQuizScores(next);
    localStorage.setItem("livermore_quiz_scores", JSON.stringify(next));
  };

  return { completed, quizScores, markComplete, saveScore };
}

export default function LivermorePage() {
  const [activeDay, setActiveDay] = useState(1);
  const [activeTab, setActiveTab] = useState<"lesson" | "examples" | "practice" | "quiz">("lesson");
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizDone, setQuizDone] = useState(false);
  const { completed, quizScores, markComplete, saveScore } = useProgress();

  const lesson = LESSONS[activeDay - 1];
  const progress = Math.round((completed.length / LESSONS.length) * 100);

  const selectDay = (day: number) => {
    setActiveDay(day);
    setActiveTab("lesson");
    setQuizAnswers([]);
    setQuizDone(false);
  };

  const answerQuiz = (qi: number, ai: number) => {
    if (quizDone || quizAnswers[qi] !== undefined) return;
    const next = [...quizAnswers];
    next[qi] = ai;
    setQuizAnswers(next);
    if (next.filter(a => a !== undefined).length === lesson.quiz.length) {
      const score = next.filter((a, i) => a === lesson.quiz[i].correct).length;
      saveScore(activeDay, score);
      setQuizDone(true);
      markComplete(activeDay);
    }
  };

  const quizScore = quizAnswers.filter((a, i) => a === lesson.quiz[i]?.correct).length;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest bg-[var(--accent)]/10 px-3 py-1 rounded-full border border-[var(--accent)]/30">
            Khóa học 10 ngày
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-2">🎩 Jesse Livermore — Học Mỗi Ngày</h1>
        <p className="text-gray-400 text-lg">Từ tư duy nền tảng đến thực chiến TTCK Việt Nam, BTC và chứng khoán Mỹ.</p>

        {/* Progress bar */}
        <div className="mt-5 flex items-center gap-4">
          <div className="flex-1 bg-[var(--border)] rounded-full h-2">
            <div
              className="bg-[var(--accent)] h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-gray-400 whitespace-nowrap">{completed.length}/{LESSONS.length} ngày hoàn thành</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Day Selector */}
        <div className="space-y-2">
          {LESSONS.map((l) => {
            const isDone = completed.includes(l.day);
            const isActive = l.day === activeDay;
            const score = quizScores[l.day];
            return (
              <button
                key={l.day}
                onClick={() => selectDay(l.day)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                    : isDone
                    ? "border-green-500/40 bg-green-500/5 text-gray-300 hover:border-green-500/60"
                    : "border-[var(--border)] text-gray-400 hover:border-gray-500 hover:text-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{l.icon}</span>
                    <div>
                      <div className="text-xs text-gray-500">Ngày {l.day}</div>
                      <div className="text-sm font-semibold leading-tight">{l.title}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {isDone && <span className="text-green-400 text-xs">✓</span>}
                    {score !== undefined && (
                      <span className={`text-xs ${score === 3 ? "text-green-400" : score === 2 ? "text-yellow-400" : "text-red-400"}`}>
                        {score}/3
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-5">
          {/* Lesson Header */}
          <div className="card p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/5 border-blue-500/30">
            <div className="flex items-start gap-4">
              <div className="text-5xl">{lesson.icon}</div>
              <div>
                <div className="text-xs text-blue-400 font-semibold uppercase tracking-widest mb-1">Ngày {lesson.day}</div>
                <h2 className="text-2xl font-bold mb-1">{lesson.title}</h2>
                <p className="text-gray-400 text-sm mb-3">{lesson.subtitle}</p>
                <blockquote className="text-[var(--accent)] italic text-sm border-l-2 border-[var(--accent)] pl-3">
                  "{lesson.quote}"
                </blockquote>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 flex-wrap">
            {(["lesson", "examples", "practice", "quiz"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-[var(--accent)] text-black"
                    : "border border-[var(--border)] text-gray-400 hover:text-gray-200"
                }`}
              >
                {tab === "lesson" && "📖 Lý thuyết"}
                {tab === "examples" && "📊 Ví dụ thực tế"}
                {tab === "practice" && "✏️ Bài tập"}
                {tab === "quiz" && `🎯 Quiz${quizScores[activeDay] !== undefined ? ` (${quizScores[activeDay]}/3)` : ""}`}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "lesson" && (
            <div className="space-y-4">
              {/* Theory */}
              <div className="space-y-3">
                {lesson.theory.map((para, i) => (
                  <div key={i} className="card p-5">
                    <p className="text-gray-300 text-sm leading-relaxed">{para}</p>
                  </div>
                ))}
              </div>

              {/* Key Points */}
              <div className="card p-5 bg-[var(--accent)]/5 border-[var(--accent)]/20">
                <h3 className="text-sm font-bold text-[var(--accent)] uppercase tracking-wider mb-3">Điểm cốt lõi cần nhớ</h3>
                <ul className="space-y-2">
                  {lesson.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">→</span>
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "examples" && (
            <div className="space-y-4">
              {lesson.examples.map((ex, i) => {
                const m = MARKET_LABELS[ex.market];
                return (
                  <div key={i} className="card p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${m.bg} ${m.color}`}>
                        {m.label}
                      </span>
                      <span className="font-bold text-white">{ex.ticker}</span>
                    </div>
                    <div className="mb-3">
                      <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">Kịch bản</div>
                      <p className="text-sm text-gray-300 leading-relaxed">{ex.scenario}</p>
                    </div>
                    <div className="border-t border-[var(--border)] pt-3">
                      <div className="text-xs text-[var(--accent)] font-semibold uppercase tracking-wider mb-1">Livermore làm gì</div>
                      <p className="text-sm text-gray-200 leading-relaxed">{ex.action}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "practice" && (
            <div className="space-y-4">
              <div className="card p-5 bg-green-500/5 border-green-500/20">
                <h3 className="text-sm font-bold text-green-400 uppercase tracking-wider mb-4">Bài tập thực hành hôm nay</h3>
                <div className="space-y-4">
                  {lesson.practice.map((p, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center flex-shrink-0 text-green-400 text-sm font-bold">
                        {i + 1}
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed pt-0.5">{p}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card p-4 border-[var(--accent)]/20 bg-[var(--accent)]/5">
                <p className="text-xs text-[var(--accent)]">
                  Sau khi hoàn thành bài tập, chuyển sang tab Quiz để kiểm tra hiểu biết và hoàn thành ngày học này.
                </p>
              </div>
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="space-y-4">
              {lesson.quiz.map((q, qi) => {
                const answered = quizAnswers[qi] !== undefined;
                const isCorrect = answered && quizAnswers[qi] === q.correct;
                return (
                  <div key={qi} className="card p-5">
                    <div className="flex items-start gap-2 mb-4">
                      <span className="text-[var(--accent)] font-bold text-sm flex-shrink-0">Q{qi + 1}.</span>
                      <p className="text-sm font-semibold text-gray-200 leading-relaxed">{q.q}</p>
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt, ai) => {
                        const isSelected = answered && quizAnswers[qi] === ai;
                        const isRight = ai === q.correct;
                        return (
                          <button
                            key={ai}
                            onClick={() => answerQuiz(qi, ai)}
                            disabled={answered}
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                              answered
                                ? isRight
                                  ? "border-green-500 bg-green-500/10 text-green-300"
                                  : isSelected
                                  ? "border-red-500 bg-red-500/10 text-red-300"
                                  : "border-[var(--border)] text-gray-600"
                                : "border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 text-gray-300"
                            }`}
                          >
                            <span className="font-medium mr-2">{["A", "B", "C", "D"][ai]}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`mt-3 p-3 rounded-lg text-xs leading-relaxed ${isCorrect ? "bg-green-500/10 text-green-300" : "bg-red-500/10 text-red-300"}`}>
                        <span className="font-bold">{isCorrect ? "✓ Đúng! " : "✗ Chưa đúng. "}</span>
                        {q.explain}
                      </div>
                    )}
                  </div>
                );
              })}

              {quizDone && (
                <div className={`card p-6 text-center ${quizScore === 3 ? "bg-green-500/10 border-green-500/30" : quizScore === 2 ? "bg-yellow-500/10 border-yellow-500/30" : "bg-red-500/10 border-red-500/30"}`}>
                  <div className="text-4xl mb-2">{quizScore === 3 ? "🏆" : quizScore === 2 ? "👍" : "📚"}</div>
                  <div className="text-2xl font-bold mb-1">{quizScore}/3 câu đúng</div>
                  <p className="text-gray-400 text-sm mb-4">
                    {quizScore === 3 ? "Xuất sắc! Bạn đã hiểu sâu ngày này." : quizScore === 2 ? "Tốt! Ôn lại phần lý thuyết để nắm chắc hơn." : "Hãy đọc lại lý thuyết và thử lại."}
                  </p>
                  {activeDay < LESSONS.length && (
                    <button
                      onClick={() => selectDay(activeDay + 1)}
                      className="bg-[var(--accent)] text-black font-bold px-6 py-3 rounded-xl hover:opacity-85 transition-opacity"
                    >
                      Ngày tiếp theo: {LESSONS[activeDay].title} →
                    </button>
                  )}
                  {activeDay === LESSONS.length && (
                    <div className="text-green-400 font-bold">
                      Chúc mừng! Bạn đã hoàn thành khóa học Jesse Livermore!
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Bottom nav */}
          <div className="flex justify-between pt-2">
            <button
              onClick={() => activeDay > 1 && selectDay(activeDay - 1)}
              disabled={activeDay === 1}
              className="border border-[var(--border)] text-gray-400 px-4 py-2 rounded-lg text-sm hover:border-gray-500 disabled:opacity-30 transition-colors"
            >
              ← Ngày trước
            </button>
            <button
              onClick={() => activeDay < LESSONS.length && selectDay(activeDay + 1)}
              disabled={activeDay === LESSONS.length}
              className="bg-[var(--accent)] text-black font-bold px-4 py-2 rounded-lg text-sm hover:opacity-85 disabled:opacity-30 transition-opacity"
            >
              Ngày tiếp theo →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
