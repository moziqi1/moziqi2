
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trophy, CheckCircle, XCircle, ArrowLeft, BookOpen } from "lucide-react";
import { exam, getQuestionScore } from "../data/examQuestions";
import { useStore } from "../store";

export default function Results() {
  const navigate = useNavigate();
  const [selectedResult, setSelectedResult] = useState<string | null>(null);
  const { examResults, clearExamState } = useStore();

  const latestResult = examResults[0];

  const handleRetake = () => {
    clearExamState();
    navigate("/exam");
  };

  if (!latestResult) {
    return (
      <div className="min-h-screen relative z-10 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">还没有考试记录</h2>
          <p className="text-gray-600 mb-6">参加一次考试来检测你的Python水平</p>
          <button
            onClick={() => navigate("/exam")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            开始考试
          </button>
        </div>
      </div>
    );
  }

  const displayResult = selectedResult
    ? examResults.find(r => r.id === selectedResult)
    : latestResult;

  if (!displayResult) return null;

  const getQuestion = (id: string) => exam.questions.find(q => q.id === id);

  const isCorrect = (questionId: string) => {
    const q = getQuestion(questionId);
    if (!q) return false;
    const userAnswer = displayResult.answers[questionId];

    if (q.type === "multiple") {
      const userArr = Array.isArray(userAnswer) ? userAnswer : [];
      return userArr.length === q.answer.length &&
        userArr.every((a: number) => q.answer.includes(a));
    }
    return userAnswer === q.answer;
  };

  const typeLabels: Record<string, string> = {
    single: "单选题",
    multiple: "多选题",
    judge: "判断题",
    fill: "填空题",
    coding: "编程题"
  };

  return (
    <div className="min-h-screen relative z-10 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回首页
          </button>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className={`p-8 text-center ${
            displayResult.pass ? "bg-gradient-to-r from-green-500 to-emerald-500" : "bg-gradient-to-r from-orange-500 to-red-500"
          } text-white`}>
            <Trophy className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2">
              {displayResult.score} / {displayResult.totalScore}
            </h1>
            <p className="text-xl opacity-90 mb-4">
              {displayResult.pass ? "🎉 恭喜你通过考试！" : "💪 继续努力，再试一次！"}
            </p>
            <div className="text-sm opacity-80">
              {new Date(displayResult.timestamp).toLocaleString("zh-CN")}
            </div>
          </div>

          <div className="p-8 grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-3xl font-bold text-green-600">
                {exam.questions.length - displayResult.wrongQuestions.length}
              </div>
              <div className="text-sm text-green-700">答对题</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <div className="text-3xl font-bold text-red-600">
                {displayResult.wrongQuestions.length}
              </div>
              <div className="text-sm text-red-700">答错题</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600">
                {Math.round((displayResult.score / displayResult.totalScore) * 100)}%
              </div>
              <div className="text-sm text-blue-700">正确率</div>
            </div>
          </div>

          {/* Weak Points */}
          {displayResult.weakPoints.length > 0 && (
            <div className="px-8 pb-8">
              <h3 className="font-bold text-gray-900 mb-4">📌 薄弱知识点</h3>
              <div className="flex flex-wrap gap-2">
                {displayResult.weakPoints.map((point, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="px-8 pb-8 flex gap-4">
            <button
              onClick={handleRetake}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              重新考试
            </button>
          </div>
        </div>

        {/* History */}
        {examResults.length > 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">考试历史</h3>
            </div>
            <div className="p-6 space-y-3">
              {examResults.slice(1).map((result) => (
                <button
                  key={result.id}
                  onClick={() => setSelectedResult(selectedResult === result.id ? null : result.id)}
                  className="w-full p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">
                        {result.score} / {result.totalScore}
                        {result.pass ? " ✓" : " ✗"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(result.timestamp).toLocaleString("zh-CN")}
                      </div>
                    </div>
                    <div className="text-gray-400">查看详情 →</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Wrong Questions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">错题解析</h3>
          </div>

          <div className="p-6 space-y-8">
            {displayResult.wrongQuestions.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600">太棒了！全对！</p>
              </div>
            ) : (
              displayResult.wrongQuestions.map((questionId, idx) => {
                const q = getQuestion(questionId);
                if (!q) return null;
                const userAnswer = displayResult.answers[questionId];

                return (
                  <div key={questionId} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <XCircle className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-semibold px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                            {typeLabels[q.type]}
                          </span>
                          <span className="text-sm text-gray-500">
                            {getQuestionScore(q)} 分
                          </span>
                        </div>
                        <h4 className="font-semibold text-gray-900">
                          {q.title}
                        </h4>
                      </div>
                    </div>

                    {(q.type === "single" || q.type === "multiple") && q.options && (
                      <div className="mb-4 space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isCorrect = q.type === "multiple"
                            ? q.answer.includes(optIdx)
                            : q.answer === optIdx;
                          const isUserAnswer = q.type === "multiple"
                            ? Array.isArray(userAnswer) && userAnswer.includes(optIdx)
                            : userAnswer === optIdx;

                          return (
                            <div
                              key={optIdx}
                              className={`p-3 rounded-lg border-2 ${
                                isCorrect
                                  ? "border-green-300 bg-green-50"
                                  : isUserAnswer
                                  ? "border-red-300 bg-red-50"
                                  : "border-gray-200 bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono">{String.fromCharCode(65 + optIdx)}.</span>
                                <span>{opt}</span>
                                {isCorrect && <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />}
                                {isUserAnswer && !isCorrect && <XCircle className="w-4 h-4 text-red-600 ml-auto" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.type === "judge" && (
                      <div className="mb-4 flex gap-4">
                        {[true, false].map((bool) => (
                          <div
                            key={String(bool)}
                            className={`flex-1 p-4 rounded-lg border-2 text-center ${
                              bool === q.answer
                                ? "border-green-300 bg-green-50"
                                : bool === userAnswer
                                ? "border-red-300 bg-red-50"
                                : "border-gray-200 bg-gray-50"
                            }`}
                          >
                            {bool ? "✓ 正确" : "✗ 错误"}
                          </div>
                        ))}
                      </div>
                    )}

                    {(q.type === "fill" || q.type === "coding") && (
                      <div className="mb-4 space-y-3">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">你的答案</div>
                          <pre className="p-3 bg-gray-100 rounded-lg text-sm font-mono whitespace-pre-wrap">
                            {userAnswer || "(未作答)"}
                          </pre>
                        </div>
                        <div>
                          <div className="text-sm text-green-700 mb-1">正确答案</div>
                          <pre className="p-3 bg-green-50 border border-green-200 rounded-lg text-sm font-mono whitespace-pre-wrap">
                            {q.answer}
                          </pre>
                        </div>
                      </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">解析</h5>
                      <p className="text-blue-800">{q.explanation}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
