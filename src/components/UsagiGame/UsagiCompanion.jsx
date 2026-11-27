import { useState, useEffect } from 'react';

// Hình vẽ vector Usagi biểu cảm động theo trạng thái
function UsagiAvatar({ mood }) {
  return (
    <svg viewBox="0 0 120 130" className={`usagi-svg mood-${mood}`}>
      {/* Tai trái & phải */}
      <ellipse cx="42" cy="34" rx="11" ry="28" fill="#FFFDF7" stroke="#334155" strokeWidth="3.5" transform="rotate(-10 42 34)" />
      <ellipse cx="42" cy="35" rx="5" ry="18" fill="#FBCFE8" transform="rotate(-10 42 35)" />
      <ellipse cx="78" cy="34" rx="11" ry="28" fill="#FFFDF7" stroke="#334155" strokeWidth="3.5" transform="rotate(10 78 34)" />
      <ellipse cx="78" cy="35" rx="5" ry="18" fill="#FBCFE8" transform="rotate(10 78 35)" />

      {/* Đầu */}
      <ellipse cx="60" cy="84" rx="38" ry="33" fill="#FFFDF7" stroke="#334155" strokeWidth="3.5" />

      {/* Má hồng */}
      <ellipse cx="37" cy="88" rx="7" ry="4.5" fill="#F9A8D4" opacity="0.8" />
      <ellipse cx="83" cy="88" rx="7" ry="4.5" fill="#F9A8D4" opacity="0.8" />

      {/* Mắt & Miệng theo trạng thái */}
      {mood === 'happy' ? (
        <>
          <path d="M 41 78 Q 46 71 51 78" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 69 78 Q 74 71 79 78" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 52 88 Q 60 100 68 88 Z" fill="#FB7185" stroke="#334155" strokeWidth="2.5" />
        </>
      ) : mood === 'sad' ? (
        <>
          <line x1="41" y1="74" x2="50" y2="80" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="50" y1="74" x2="41" y2="80" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="70" y1="74" x2="79" y2="80" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="79" y1="74" x2="70" y2="80" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 53 93 Q 60 86 67 93" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === 'loading' ? (
        <>
          <circle cx="46" cy="77" r="4" fill="#334155" />
          <circle cx="74" cy="77" r="4" fill="#334155" />
          <circle cx="60" cy="90" r="4.5" fill="none" stroke="#334155" strokeWidth="3" />
        </>
      ) : (
        <>
          <circle cx="46" cy="77" r="4.5" fill="#334155" />
          <circle cx="47.5" cy="75.5" r="1.5" fill="#FFFFFF" />
          <circle cx="74" cy="77" r="4.5" fill="#334155" />
          <circle cx="75.5" cy="75.5" r="1.5" fill="#FFFFFF" />
          <path d="M 54 87 Q 57 91 60 87 Q 63 91 66 87" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function UsagiCompanion({ quizList = [], isLoading = false, subjectTitle }) {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [carrots, setCarrots] = useState(() => Number(localStorage.getItem('usagi_carrots') || 0));
  const [mood, setMood] = useState('idle');
  const [bubbleText, setBubbleText] = useState('Yaha! Bấm vào mình để ôn bài nhé!');

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsQuizOpen(false);
  }, [subjectTitle]);

  useEffect(() => {
    if (isLoading) {
      setMood('loading');
      setBubbleText('Unaaa... Đang đọc tài liệu và vẽ cây cho bạn đây!');
    } else {
      setMood('idle');
      setBubbleText('Sẵn sàng rồi! Bấm vào mình để làm quiz kiếm cà rốt nào!');
    }
  }, [isLoading]);

  const currentQ = quizList[currentIndex];

  const handleChooseAnswer = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);

    if (optIdx === currentQ.correctIndex) {
      const nextCarrots = carrots + 10;
      setCarrots(nextCarrots);
      localStorage.setItem('usagi_carrots', String(nextCarrots));
      setMood('happy');
      setBubbleText('Yaha!! Chính xác! +10 củ cà rốt 🥕');
    } else {
      setMood('sad');
      setBubbleText('Ura... Chưa đúng rồi, xem giải thích bên dưới nhé!');
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setMood('idle');
    if (currentIndex + 1 < quizList.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
      setIsQuizOpen(false);
      setBubbleText('Hoàn thành vòng ôn tập! Giỏi quá đi!');
    }
  };

  return (
    <>
      {/* Góc linh vật Usagi nổi ở góc dưới phải */}
      <div className="usagi-dock">
        <div className="usagi-bubble" onClick={() => setIsQuizOpen(true)}>
          <div className="usagi-stats">🥕 {carrots} điểm</div>
          <p>{bubbleText}</p>
        </div>

        <button
          className="usagi-trigger"
          onClick={() => setIsQuizOpen((prev) => !prev)}
          title="Mở thử thách cùng Usagi"
        >
          <UsagiAvatar mood={mood} />
        </button>
      </div>

      {/* Hộp thoại câu hỏi trắc nghiệm */}
      {isQuizOpen && (
        <div className="modal-backdrop">
          <div className="quiz-modal">
            <div className="modal-header">
              <div>
                <span className="quiz-tag">🐰 Thử thách Usagi • 🥕 {carrots}</span>
                <h3>{subjectTitle}</h3>
              </div>
              <button className="close-btn" onClick={() => setIsQuizOpen(false)}>✕</button>
            </div>

            {!currentQ ? (
              <p className="empty-msg">Bài học này chưa có câu hỏi trắc nghiệm.</p>
            ) : (
              <div className="quiz-body">
                <div className="quiz-progress">
                  Câu {currentIndex + 1} / {quizList.length}
                </div>
                <p className="quiz-question">{currentQ.question}</p>

                <div className="quiz-options">
                  {currentQ.options.map((opt, idx) => {
                    let btnClass = 'quiz-opt-btn';
                    if (selectedOption !== null) {
                      if (idx === currentQ.correctIndex) btnClass += ' correct';
                      else if (idx === selectedOption) btnClass += ' wrong';
                    }
                    return (
                      <button
                        key={idx}
                        className={btnClass}
                        onClick={() => handleChooseAnswer(idx)}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="quiz-feedback">
                    <p><strong>Giải thích:</strong> {currentQ.explanation}</p>
                    <button className="primary-btn" onClick={handleNextQuestion}>
                      {currentIndex + 1 < quizList.length ? 'Câu tiếp theo →' : 'Hoàn thành 🎉'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}