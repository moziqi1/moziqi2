
import { Link } from "react-router-dom";
import { BookOpen, CheckSquare, Award, BarChart3 } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: "学习中心",
      description: "6大核心章节，从Python基础语法到函数和异常处理，循序渐进",
      path: "/learn"
    },
    {
      icon: CheckSquare,
      title: "在线练习",
      description: "每章配套10道练习题，5种题型，在线作答，即时查看解析",
      path: "/practice"
    },
    {
      icon: Award,
      title: "测评考试",
      description: "45分钟限时考试，自动评分，生成专属成绩报告",
      path: "/exam"
    },
    {
      icon: BarChart3,
      title: "我的成绩",
      description: "查看考试记录，错题分析，薄弱知识点，针对性复习",
      path: "/results"
    }
  ];

  return (
    <div className="min-h-screen relative z-10">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Python基础
              <span className="text-blue-600">学练测评平台</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              从零开始学习Python，理论学习+在线练习+达标测评，一站式入门Python编程
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/learn"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-lg font-semibold btn-hover hover:shadow-xl animate-float"
            >
              开始学习
            </Link>
            <Link
              to="/exam"
              className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl text-lg font-semibold hover:border-blue-400 transition-all hover:shadow-xl btn-hover"
            >
              参加测评
            </Link>
          </div>
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            平台功能
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={idx}
                  to={feature.path}
                  className="group p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all card-hover"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-white">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">6</div>
              <div className="text-blue-100">核心章节</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">60</div>
              <div className="text-blue-100">练习题</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">45</div>
              <div className="text-blue-100">分钟测评</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100</div>
              <div className="text-blue-100">分满分</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
