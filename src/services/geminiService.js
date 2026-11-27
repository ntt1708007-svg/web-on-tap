// Chuyển file PDF sang chuỗi Base64 để gửi trực tiếp cho Gemini API
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result.split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function generateStudyData({ apiKey, textInput, pdfFile }) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error("Vui lòng nhập Gemini API Key trước khi tạo bài học.");
  }
  if (!textInput?.trim() && !pdfFile) {
    throw new Error("Vui lòng tải lên một file PDF hoặc dán nội dung tài liệu.");
  }

  const prompt = `
Bạn là trợ lý học tập thông minh. Hãy phân tích tài liệu được cung cấp và trả về DUY NHẤT một đối tượng JSON hợp lệ (không bọc trong markdown \`\`\`json) theo đúng cấu trúc sau:
{
  "subjectTitle": "Tên chủ đề ngắn gọn của tài liệu",
  "treeData": {
    "id": "node-1",
    "title": "Khái niệm trung tâm",
    "shortNote": "Ghi chú cực ngắn (dưới 12 từ)",
    "summary": "Giải thích chi tiết dễ hiểu (2-3 câu)",
    "sourceRef": "Mục 1",
    "children": [
      {
        "id": "node-1-1",
        "title": "Nhánh con",
        "shortNote": "Tóm tắt ý chính hoặc công thức bọc trong dấu $...$",
        "summary": "Giải thích chi tiết nhánh con",
        "sourceRef": "Mục 1.1",
        "children": []
      }
    ]
  },
  "quiz": [
    {
      "question": "Câu hỏi trắc nghiệm ôn tập bám sát tài liệu?",
      "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
      "correctIndex": 0,
      "explanation": "Giải thích ngắn gọn vì sao đáp án này đúng."
    }
  ]
}

Yêu cầu bắt buộc:
- Cây kiến thức có 2 đến 3 cấp (gốc -> nhánh chính -> nút lá), mỗi cấp 2-4 nhánh.
- Nếu có công thức toán/lý/hóa, dùng cú pháp LaTeX bọc trong một cặp dấu $ (ví dụ: $E = mc^2$).
- Tạo đúng 4 câu hỏi trắc nghiệm trong mảng "quiz", "correctIndex" là số nguyên từ 0 đến 3.
- Toàn bộ nội dung viết bằng tiếng Việt rõ ràng, súc tích.
`;

  const parts = [{ text: prompt }];

  if (pdfFile) {
    const base64Data = await fileToBase64(pdfFile);
    parts.push({
      inline_data: {
        mime_type: "application/pdf",
        data: base64Data
      }
    });
  }

  if (textInput?.trim()) {
    parts.push({
      text: `Nội dung tài liệu cần tóm tắt:\n${textInput.trim()}`
    });
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.3
        }
      })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result?.error?.message || "Lỗi kết nối Gemini API. Kiểm tra lại API Key.");
  }

  const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("AI không trả về dữ liệu. Hãy thử lại với tài liệu ngắn hơn.");
  }

  // Làm sạch chuỗi JSON phòng trường hợp AI vẫn bọc markdown
  const cleanJson = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
  const parsed = JSON.parse(cleanJson);

  return {
    id: `lesson-${Date.now()}`,
    ...parsed
  };
}