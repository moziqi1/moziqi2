
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, ChevronLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react";
import { exam, getQuestionScore } from "../data/examQuestions";
import { useStore } from "../store";

export default function ExamPage() {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [timeLeft, setTimeLeft] = useState(exam.duration * 60);
  const {
    examInProgress,
    examStartTime,
    examAnswers,
    currentExamQuestionIndex,
    startExam,
    saveExamAnswer,
    setCurrentExamQuestionIndex,
    submitExam,
    clearExamState,
  } = useStore();

  const currentQuestion = exam.questions[currentExamQuestionIndex];

  useEffect(() => {
    if (examInProgress && examStartTime) {
      const elapsed = Math.floor((Date.now() - examStartTime) / 1000);
      const remaining = Math.max(0, exam.duration * 60 - elapsed);
      setTimeLeft(remaining);

      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            submitExam();
            navigate("/results");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [examInProgress, examStartTime, submitExam, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSubmit = () => {
    submitExam();
    navigate("/results");
  };

  if (!examInProgress) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Python基础能力达标测评
            </h1>
            <p className="text-gray-600 text-lg">
              检测你的Python基础水平，完成后获得详细分析
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">45</div>
                  <div className="text-sm text-blue-700">分钟</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">42</div>
                  <div className="text-sm text-purple-700">道题</div>
                </div>
                <div className="p-4 bg-green-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">100</div>
                  <div className="text-sm text-green-700">分满分</div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 space-y-3">
                <h3 className="font-bold text-gray-900">题型分布</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>单选题</span>
                    <span className="font-semibold">20题 × 2分 = 40分</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>多选题</span>
                    <span className="font-semibold">10题 × 3分 = 30分</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>判断题</span>
                    <span className="font-semibold">10题 × 1分 = 10分</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>编程题</span>
                    <span className="font-semibold">2题 × 10分 = 20分</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">⚠️ 注意事项</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• 考试中途请勿刷新或关闭页面</li>
                  <li>• 时间结束自动交卷</li>
                  <li>• 合格分数线：60分</li>
                </ul>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <button
                onClick={startExam}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
              >
                开始考试
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const userAnswer = examAnswers[currentQuestion.id];

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case "single":
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => saveExamAnswer(currentQuestion.id, idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  userAnswer === idx
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                    userAnswer === idx
                      ? "bg-blue-500 border-blue-500 text-white"
                      : "bg-white border-gray-300 text-gray-600"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case "multiple":
        const currentMultiAnswer = Array.isArray(userAnswer) ? userAnswer : [];
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, idx) => {
              const isSelected = currentMultiAnswer.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => {
                    const newAnswer = isSelected
                      ? currentMultiAnswer.filter((i) => i !== idx)
                      : [...currentMultiAnswer, idx];
                    saveExamAnswer(currentQuestion.id, newAnswer);
                  }}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                      isSelected
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-white border-gray-300 text-gray-600"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        );

      case "judge":
        return (
          <div className="flex gap-4">
            {[true, false].map((bool) => (
              <button
                key={String(bool)}
                onClick={() => saveExamAnswer(currentQuestion.id, bool)}
                className={`flex-1 py-6 rounded-xl border-2 text-xl font-bold transition-all ${
                  userAnswer === bool
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700"
                }`}
              >
                {bool ? "✓ 正确" : "✗ 错误"}
              </button>
            ))}
          </div>
        );

      case "fill":
      case "coding":
        return (
          <textarea
            value={userAnswer || ""}
            onChange={(e) => saveExamAnswer(currentQuestion.id, e.target.value)}
            placeholder={currentQuestion.type === "fill" ? "请填写答案..." : "请编写代码..."}
            className="w-full h-64 p-4 border-2 border-gray-200 rounded-xl font-mono text-sm focus:border-blue-400 focus:outline-none resize-none"
          />
        );

      default:
        return null;
    }
  };

  const typeLabels: Record<string, string> = {
    single: "单选题",
    multiple: "多选题",
    judge: "判断题",
    fill: "填空题",
    coding: "编程题"
  };

  return (
    <div className="min-h-screen relative z-10">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-xl font-bold text-gray-900">{exam.name}</h1>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
                timeLeft < 300 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
              }`}>
                <Clock className="w-5 h-5" />
                {formatTime(timeLeft)}
              </div>
            </div>
            <button
              onClick={() => setShowConfirm(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              交卷
            </button>
          </div>

          {/* Question Navigator */}
          <div className="mt-4 flex flex-wrap gap-2">
            {exam.questions.map((q, idx) => {
              const answered = examAnswers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentExamQuestionIndex(idx)}
                  className={`w-10 h-10 rounded-lg font-semibold text-sm transition-colors ${
                    idx === currentExamQuestionIndex
                      ? "bg-blue-600 text-white"
                      : answered
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                  {typeLabels[currentQuestion.type]}
                </span>
                <span className="text-sm text-gray-500">
                  本题 {getQuestionScore(currentQuestion)} 分
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                {currentExamQuestionIndex + 1}. {currentQuestion.title}
              </h2>
            </div>

            {renderQuestion()}
          </div>

          {/* Navigation */}
          <div className="px-8 py-6 border-t border-gray-100 bg-gray-50 flex justify-between">
            <button
              onClick={() => {
                if (currentExamQuestionIndex > 0) {
                  setCurrentExamQuestionIndex(currentExamQuestionIndex - 1);
                }
              }}
              disabled={currentExamQuestionIndex === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white text-gray-700 hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
              上一题
            </button>
            <button
              onClick={() => {
                if (currentExamQuestionIndex < exam.questions.length - 1) {
                  setCurrentExamQuestionIndex(currentExamQuestionIndex + 1);
                }
              }}
              disabled={currentExamQuestionIndex === exam.questions.length - 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700"
            >
              下一题
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Confirm Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">确认交卷？</h3>
            <p className="text-gray-600 mb-6">
              已回答 {Object.keys(examAnswers).length} / {exam.questions.length} 题
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                继续答题
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                确认交卷
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
