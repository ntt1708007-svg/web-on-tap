import { useState, useEffect } from 'react';
import StudyWorkspace from './components/TreeView/StudyWorkspace';
import UsagiCompanion from './components/UsagiGame/UsagiCompanion';
import { generateStudyData } from './services/geminiService';
import { mockStudyData } from './data/mockData';
import './App.css';

function App() {
  // Danh sách bài học lưu trong localStorage
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem('usagi_lessons');
    return saved ? JSON.parse(saved) : [mockStudyData];
  });
  const [activeIndex, setActiveIndex] = useState(0);

  // State cho hộp thoại tạo bài bằng AI
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [textInput, setTextInput] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('usagi_lessons', JSON.stringify(lessons));
  }, [lessons]);

  const currentLesson = lessons[activeIndex] || mockStudyData;

  const handleGenerate = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);
    localStorage.setItem('gemini_api_key', apiKey);

    try {
      const newLesson = await generateStudyData({ apiKey, textInput, pdfFile });
      const updated = [newLesson, ...lessons];
      setLessons(updated);
      setActiveIndex(0);
      setIsUploadOpen(false);
      setTextInput('');
      setPdfFile(null);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-shell">
      {/* Thanh điều hướng trên cùng */}
      <nav className="global-navbar">
        <div className="brand-box">
          <span className="brand-logo">🐰 Usagi Study</span>
          <select
            className="lesson-select"
            value={activeIndex}
            onChange={(e) => setActiveIndex(Number(e.target.value))}
          >
            {lessons.map((item, idx) => (
              <option key={item.id || idx} value={idx}>
                📚 {item.subjectTitle}
              </option>
            ))}
          </select>
        </div>

        <button className="primary-btn" onClick={() => setIsUploadOpen(true)}>
          ✨ + Tải tài liệu / Tạo cây AI
        </button>
      </nav>

      {/* Khu vực làm việc chính (TV 1: Cây + Tóm tắt) */}
      <div className="main-content">
        <StudyWorkspace data={currentLesson} />
      </div>

      {/* Nhân vật Usagi & Mini-game ôn tập (TV 2) */}
      <UsagiCompanion
        quizList={currentLesson.quiz}
        isLoading={isLoading}
        subjectTitle={currentLesson.subjectTitle}
      />

      {/* Hộp thoại tải tài liệu & nhập Gemini API Key (TV 3) */}
      {isUploadOpen && (
        <div className="modal-backdrop">
          <div className="upload-modal">
            <div className="modal-header">
              <h3>✨ Tạo sơ đồ cây & câu hỏi từ tài liệu</h3>
              <button className="close-btn" onClick={() => setIsUploadOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleGenerate} className="upload-form">
              <label className="form-label">
                1. Gemini API Key (lấy miễn phí tại aistudio.google.com)
                <input
                  type="password"
                  className="text-input"
                  placeholder="Dán mã AIzaSy... vào đây"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  required
                />
              </label>

              <label className="form-label">
                2. Chọn file PDF bài giảng (tùy chọn)
                <input
                  type="file"
                  accept="application/pdf"
                  className="file-input"
                  onChange={(e) => setPdfFile(e.target.files[0] || null)}
                />
              </label>

              <label className="form-label">
                3. Hoặc dán đoạn văn bản / ghi chú bài học
                <textarea
                  rows="5"
                  className="text-area"
                  placeholder="Dán nội dung chương học vào đây nếu không dùng file PDF..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                />
              </label>

              {errorMsg && <div className="error-box">⚠️ {errorMsg}</div>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setIsUploadOpen(false)}
                  disabled={isLoading}
                >
                  Hủy
                </button>
                <button type="submit" className="primary-btn" disabled={isLoading}>
                  {isLoading ? '🐰 Usagi đang tóm tắt...' : 'Tạo sơ đồ ngay 🚀'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;