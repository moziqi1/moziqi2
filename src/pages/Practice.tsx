
import { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, BookOpen, Code, Calculator, GitBranch, Database, Code2, Package } from "lucide-react";
import { practiceQuestions, getQuestionsByChapter, Question } from "../data/practiceQuestions";
import { chapters } from "../data/learningData";
import { useStore } from "../store";

export default function Practice() {
  const [showAnswer, setShowAnswer] = useState(false);
  const {
    currentChapter,
    currentQuestionIndex,
    practiceAnswers,
    setCurrentChapter,
    setCurrentQuestionIndex,
    savePracticeAnswer,
  } = useStore();

  // 图标映射
  const iconMap: Record<string, React.ElementType> = {
    Code,
    Calculator,
    GitBranch,
    Database,
    Code2,
    Package
  };

  const chapterQuestions = getQuestionsByChapter(currentChapter);
  const currentQuestion = chapterQuestions[currentQuestionIndex];
  const userAnswer = practiceAnswers[currentQuestion?.id || ""];
  const isAnswered = userAnswer !== undefined;

  const isCorrect = (question: Question, answer: any) => {
    if (question.type === "multiple") {
      const userArr = Array.isArray(answer) ? answer : [];
      return userArr.length === question.answer.length &&
        userArr.every((a) => question.answer.includes(a));
    }
    return answer === question.answer;
  };

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case "single":
        return (
          <div className="space-y-3">
            {question.options?.map((option, idx) => (
              <button
                  key={idx}
                  onClick={() => {
                    savePracticeAnswer(question.id, idx);
                    setShowAnswer(true);
                  }}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all option-btn ${
                    isAnswered
                      ? idx === question.answer
                        ? "border-green-500 bg-green-50"
                        : idx === userAnswer
                        ? "border-red-500 bg-red-50"
                        : "border-gray-200 bg-gray-50"
                      : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                  }`}
                >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    isAnswered
                      ? idx === question.answer
                        ? "bg-green-500 text-white"
                        : idx === userAnswer
                        ? "bg-red-500 text-white"
                        : "bg-gray-200 text-gray-500"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isAnswered && idx === question.answer && (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  )}
                  {isAnswered && idx === userAnswer && idx !== question.answer && (
                    <XCircle className="w-6 h-6 text-red-500" />
                  )}
                </div>
              </button>
            ))}
          </div>
        );

      case "multiple":
        const currentMultiAnswer = Array.isArray(userAnswer) ? userAnswer : [];
        return (
          <div className="space-y-3">
            {question.options?.map((option, idx) => {
              const isSelected = currentMultiAnswer.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => {
                    const newAnswer = isSelected
                      ? currentMultiAnswer.filter((i) => i !== idx)
                      : [...currentMultiAnswer, idx];
                    savePracticeAnswer(question.id, newAnswer);
                  }}
                  disabled={isAnswered && showAnswer}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all option-btn ${
                    showAnswer
                      ? question.answer.includes(idx)
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 bg-gray-50"
                      : isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                      showAnswer
                        ? question.answer.includes(idx)
                          ? "bg-green-500 border-green-500 text-white"
                          : "bg-gray-200 border-gray-200 text-gray-500"
                        : isSelected
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-white border-gray-300 text-gray-600"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="flex-1">{option}</span>
                    {showAnswer && question.answer.includes(idx) && (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    )}
                  </div>
                </button>
              );
            })}
            {!showAnswer && (
              <button
                onClick={() => setShowAnswer(true)}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold transition-colors btn-hover"
              >
                确认答案
              </button>
            )}
          </div>
        );

      case "judge":
        return (
          <div className="flex gap-4">
            {[true, false].map((bool) => (
              <button
                  key={String(bool)}
                  onClick={() => {
                    savePracticeAnswer(question.id, bool);
                    setShowAnswer(true);
                  }}
                  disabled={isAnswered}
                  className={`flex-1 py-6 rounded-xl border-2 text-xl font-bold transition-all option-btn ${
                    isAnswered
                      ? bool === question.answer
                        ? "border-green-500 bg-green-50 text-green-700"
                        : bool === userAnswer
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-gray-200 bg-gray-50 text-gray-400"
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
          <div className="space-y-4">
            <textarea
              value={userAnswer || ""}
              onChange={(e) => savePracticeAnswer(question.id, e.target.value)}
              placeholder={question.type === "fill" ? "请填写答案..." : "请编写代码..."}
              className="w-full h-48 p-4 border-2 border-gray-200 rounded-xl font-mono text-sm focus:border-blue-400 focus:outline-none resize-none"
            />
            <button
              onClick={() => setShowAnswer(true)}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold transition-colors btn-hover"
            >
              查看答案
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen relative z-10 py-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">没有找到题目</p>
        </div>
      </div>
    );
  }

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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">在线练习</h1>
          
          {/* Chapter Selector */}
          <div className="flex flex-wrap gap-2">
            {chapters.map((chapter) => {
              const IconComponent = iconMap[chapter.icon];
              return (
                <button
                  key={chapter.id}
                  onClick={() => {
                    setCurrentChapter(chapter.id);
                    setShowAnswer(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors btn-hover ${
                    currentChapter === chapter.id
                      ? `bg-gradient-to-r from-${chapter.color}-600 to-${chapter.color}-700 text-white`
                      : `bg-white text-gray-600 hover:bg-gray-100`
                  }`}
                >
                  {IconComponent && <IconComponent className="w-4 h-4" />}
                  第{chapter.id}章
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Progress */}
          <div className="px-8 py-4 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                第 {currentQuestionIndex + 1} 题 / 共 {chapterQuestions.length} 题
              </span>
              <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                {typeLabels[currentQuestion.type]}
              </span>
            </div>
            <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{
                  width: `${((currentQuestionIndex + 1) / chapterQuestions.length) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Question Content */}
          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {currentQuestion.title}
              </h2>
              <p className="text-sm text-gray-500">
                知识点：{currentQuestion.knowledgePoint}
              </p>
            </div>

            {renderQuestion(currentQuestion)}

            {/* Answer Explanation */}
            {showAnswer && (
              <div className={`mt-8 rounded-xl p-6 border-2 ${
                isCorrect(currentQuestion, userAnswer)
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-start gap-3 mb-4">
                  {isCorrect(currentQuestion, userAnswer) ? (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-green-900 text-lg">回答正确！</h3>
                        <p className="text-green-700">太棒了，继续保持</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-red-900 text-lg">回答错误</h3>
                        <p className="text-red-700">没关系，看看解析吧</p>
                      </div>
                    </>
                  )}
                </div>

                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">正确答案</h4>
                  {currentQuestion.type === "single" && (
                    <p className="text-gray-700 font-mono">
                      {String.fromCharCode(65 + (currentQuestion.answer as number))}. {currentQuestion.options?.[currentQuestion.answer as number]}
                    </p>
                  )}
                  {currentQuestion.type === "multiple" && (
                    <p className="text-gray-700 font-mono">
                      {(currentQuestion.answer as number[]).map((i) => String.fromCharCode(65 + i)).join(", ")}
                    </p>
                  )}
                  {currentQuestion.type === "judge" && (
                    <p className="text-gray-700 font-mono">
                      {currentQuestion.answer ? "正确" : "错误"}
                    </p>
                  )}
                  {(currentQuestion.type === "fill" || currentQuestion.type === "coding") && (
                    <pre className="text-gray-700 font-mono text-sm whitespace-pre-wrap">
                      {currentQuestion.answer as string}
                    </pre>
                  )}
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">解析</h4>
                  <p className="text-gray-700">{currentQuestion.explanation}</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="px-8 py-6 border-t border-gray-100 bg-gray-50 flex justify-between">
            <button
              onClick={() => {
                if (currentQuestionIndex > 0) {
                  setCurrentQuestionIndex(currentQuestionIndex - 1);
                  setShowAnswer(false);
                }
              }}
              disabled={currentQuestionIndex === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-white text-gray-700 hover:bg-gray-100 btn-hover"
            >
              <ChevronLeft className="w-5 h-5" />
              上一题
            </button>
            <button
              onClick={() => {
                if (currentQuestionIndex < chapterQuestions.length - 1) {
                  setCurrentQuestionIndex(currentQuestionIndex + 1);
                  setShowAnswer(false);
                }
              }}
              disabled={currentQuestionIndex === chapterQuestions.length - 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-gradient-to-r from-blue-600 to-blue-700 text-white btn-hover"
            >
              下一题
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
