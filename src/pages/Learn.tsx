
import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle, Copy, Check, Code, Calculator, GitBranch, Database, Code2, Package } from "lucide-react";
import { chapters } from "../data/learningData";
import { useStore } from "../store";

export default function Learn() {
  const [expandedChapters, setExpandedChapters] = useState<number[]>([1]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const { completedSections, markSectionComplete } = useStore();

  // 图标映射
  const iconMap: Record<string, React.ElementType> = {
    Code,
    Calculator,
    GitBranch,
    Database,
    Code2,
    Package
  };

  const toggleChapter = (chapterId: number) => {
    setExpandedChapters((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen relative z-10 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Python基础学习中心
          </h1>
          <p className="text-gray-600 text-lg">
            6大核心章节，从零开始系统学习Python
          </p>
        </div>

        <div className="space-y-6">
          {chapters.map((chapter) => {
            const isExpanded = expandedChapters.includes(chapter.id);
            const completedCount = chapter.sections.filter((s) =>
              completedSections.includes(s.id)
            ).length;
            const progress = Math.round(
              (completedCount / chapter.sections.length) * 100
            );

            return (
              <div
                key={chapter.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* Chapter Header */}
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        progress === 100
                          ? `bg-green-100 text-green-600`
                          : `bg-${chapter.color}-100 text-${chapter.color}-600`
                      }`}
                    >
                      {(() => {
                        const IconComponent = iconMap[chapter.icon];
                        return IconComponent ? <IconComponent className="w-6 h-6" /> : <span className="font-bold text-xl">{chapter.id}</span>;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {chapter.title}
                      </h2>
                      <p className={`text-${chapter.color}-600`}>{chapter.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {progress > 0 && (
                      <div className="text-right">
                        <div className="text-sm font-semibold text-blue-600">
                          {progress}%
                        </div>
                        <div className="text-xs text-gray-400">
                          完成度
                        </div>
                      </div>
                    )}
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Chapter Content */}
                {isExpanded && (
                  <div className="border-t border-gray-100 px-8 py-6 space-y-8">
                    {chapter.sections.map((section, idx) => {
                      const isCompleted = completedSections.includes(
                        section.id
                      );
                      return (
                        <div
                          key={section.id}
                          className="space-y-6"
                          id={section.id}
                        >
                          {/* Section Header */}
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {section.title}
                              </h3>
                              <p className="text-gray-600 whitespace-pre-line">
                                {section.content}
                              </p>
                            </div>
                            <button
                              onClick={() => markSectionComplete(section.id)}
                              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                isCompleted
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                              }`}
                            >
                              <CheckCircle className="w-4 h-4" />
                              {isCompleted ? "已完成" : "标记完成"}
                            </button>
                          </div>

                          {/* Code Examples */}
                          {section.codeExamples.map((example, idx) => (
                            <div
                              key={idx}
                              className="bg-gray-900 rounded-xl overflow-hidden"
                            >
                              <div className="px-4 py-3 bg-gray-800 flex items-center justify-between">
                                <span className="text-gray-400 text-sm">
                                  代码示例 {idx + 1}
                                </span>
                                <button
                                  onClick={() => handleCopyCode(example.code)}
                                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                                >
                                  {copiedCode === example.code ? (
                                    <>
                                      <Check className="w-4 h-4" />
                                      已复制
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4" />
                                      复制代码
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="p-4 overflow-x-auto">
                                <code className="text-green-400 text-sm font-mono whitespace-pre">
                                  {example.code}
                                </code>
                              </pre>
                              <div className="px-4 py-3 bg-gray-800/50">
                                <p className="text-gray-300 text-sm">
                                  💡 {example.explanation}
                                </p>
                              </div>
                            </div>
                          ))}

                          {/* Summary */}
                          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                            <div className="flex items-start gap-3">
                              <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <h4 className="font-semibold text-blue-900 mb-1">
                                  核心总结
                                </h4>
                                <p className="text-blue-800">
                                  {section.summary}
                                </p>
                              </div>
                            </div>
                          </div>

                          {idx < chapter.sections.length - 1 && (
                            <hr className="border-gray-100" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
