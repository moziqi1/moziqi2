
import { Question, QuestionType } from "./practiceQuestions";

export interface ExamConfig {
  id: string;
  name: string;
  duration: number;
  totalScore: number;
  passScore: number;
  questions: Question[];
}

export const exam: ExamConfig = {
  id: "python-basic-exam",
  name: "Python基础能力达标测评",
  duration: 45,
  totalScore: 100,
  passScore: 60,
  questions: [
    // 单选题20道，每题2分
    {
      id: "exam-s1",
      chapterId: 1,
      type: "single",
      title: "Python中用于输出的函数是？",
      options: ["echo()", "print()", "write()", "output()"],
      answer: 1,
      explanation: "print()是Python的标准输出函数。",
      knowledgePoint: "输出函数"
    },
    {
      id: "exam-s2",
      chapterId: 1,
      type: "single",
      title: "下列哪个是Python的整数类型？",
      options: ["3.14", "\"123\"", "123", "True"],
      answer: 2,
      explanation: "123是整数int类型。",
      knowledgePoint: "数据类型"
    },
    {
      id: "exam-s3",
      chapterId: 1,
      type: "single",
      title: "type(\"Hello\") 的结果是？",
      options: ["int", "str", "float", "bool"],
      answer: 1,
      explanation: "字符串类型是str。",
      knowledgePoint: "类型检查"
    },
    {
      id: "exam-s4",
      chapterId: 2,
      type: "single",
      title: "7 // 2 的结果是？",
      options: ["3.5", "3", "4", "1"],
      answer: 1,
      explanation: "//是整除运算符，舍去小数部分。",
      knowledgePoint: "算术运算符"
    },
    {
      id: "exam-s5",
      chapterId: 2,
      type: "single",
      title: "10 % 3 的结果是？",
      options: ["3", "1", "0", "3.333"],
      answer: 1,
      explanation: "%是取余运算符，返回余数。",
      knowledgePoint: "算术运算符"
    },
    {
      id: "exam-s6",
      chapterId: 2,
      type: "single",
      title: "x = 3; x *= 2; 此时x的值是？",
      options: ["3", "2", "5", "6"],
      answer: 3,
      explanation: "*= 是复合赋值，相当于 x = x * 2。",
      knowledgePoint: "复合赋值"
    },
    {
      id: "exam-s7",
      chapterId: 2,
      type: "single",
      title: "下列哪个表示不等于？",
      options: ["==", "!=", "<>", "~="],
      answer: 1,
      explanation: "!= 是不等于运算符。",
      knowledgePoint: "比较运算符"
    },
    {
      id: "exam-s8",
      chapterId: 3,
      type: "single",
      title: "Python中用于多分支的关键字是？",
      options: ["else if", "elif", "elseif", "switch"],
      answer: 1,
      explanation: "Python使用elif处理多分支。",
      knowledgePoint: "条件分支"
    },
    {
      id: "exam-s9",
      chapterId: 3,
      type: "single",
      title: "range(1, 5) 包含哪些数字？",
      options: ["1,2,3,4,5", "1,2,3,4", "0,1,2,3,4", "2,3,4"],
      answer: 1,
      explanation: "range包含开始值，不包含结束值。",
      knowledgePoint: "range函数"
    },
    {
      id: "exam-s10",
      chapterId: 3,
      type: "single",
      title: "跳出整个循环的关键字是？",
      options: ["skip", "break", "continue", "exit"],
      answer: 1,
      explanation: "break用于跳出整个循环。",
      knowledgePoint: "break和continue"
    },
    {
      id: "exam-s11",
      chapterId: 4,
      type: "single",
      title: "列表中添加元素到末尾的方法是？",
      options: ["add()", "append()", "insert()", "push()"],
      answer: 1,
      explanation: "append()在列表末尾添加元素。",
      knowledgePoint: "列表操作"
    },
    {
      id: "exam-s12",
      chapterId: 4,
      type: "single",
      title: "列表[10,20,30,40]的索引2的元素是？",
      options: ["10", "20", "30", "40"],
      answer: 2,
      explanation: "索引从0开始，索引2是第三个元素。",
      knowledgePoint: "列表索引"
    },
    {
      id: "exam-s13",
      chapterId: 4,
      type: "single",
      title: "元组使用什么符号？",
      options: ["[]", "{}", "()", "<>"],
      answer: 2,
      explanation: "元组使用圆括号()。",
      knowledgePoint: "元组定义"
    },
    {
      id: "exam-s14",
      chapterId: 4,
      type: "single",
      title: "字典中获取键对应值的方法是？",
      options: ["get()", "find()", "search()", "look()"],
      answer: 0,
      explanation: "get()方法安全地获取值。",
      knowledgePoint: "字典操作"
    },
    {
      id: "exam-s15",
      chapterId: 5,
      type: "single",
      title: "定义函数的关键字是？",
      options: ["function", "def", "fn", "func"],
      answer: 1,
      explanation: "使用def定义函数。",
      knowledgePoint: "函数定义"
    },
    {
      id: "exam-s16",
      chapterId: 5,
      type: "single",
      title: "函数返回值使用的关键字是？",
      options: ["back", "return", "result", "send"],
      answer: 1,
      explanation: "return用于返回函数值。",
      knowledgePoint: "返回值"
    },
    {
      id: "exam-s17",
      chapterId: 6,
      type: "single",
      title: "打开文件进行读取的模式是？",
      options: ["w", "r", "a", "read"],
      answer: 1,
      explanation: "r是读取模式。",
      knowledgePoint: "文件操作"
    },
    {
      id: "exam-s18",
      chapterId: 6,
      type: "single",
      title: "with语句的作用是？",
      options: ["循环", "条件判断", "自动管理资源", "定义函数"],
      answer: 2,
      explanation: "with可以自动管理资源，如文件关闭。",
      knowledgePoint: "with语句"
    },
    {
      id: "exam-s19",
      chapterId: 6,
      type: "single",
      title: "除以0会抛出什么异常？",
      options: ["ValueError", "TypeError", "ZeroDivisionError", "DivideError"],
      answer: 2,
      explanation: "除以0抛出ZeroDivisionError。",
      knowledgePoint: "异常类型"
    },
    {
      id: "exam-s20",
      chapterId: 4,
      type: "single",
      title: "\"Python\".upper() 的结果是？",
      options: ["python", "PYTHON", "Python", "PYTHON!"],
      answer: 1,
      explanation: "upper()转为大写。",
      knowledgePoint: "字符串方法"
    },
    
    // 多选题10道，每题3分
    {
      id: "exam-m1",
      chapterId: 1,
      type: "multiple",
      title: "下列哪些是Python的基本数据类型？",
      options: ["int", "float", "string", "bool"],
      answer: [0, 1, 3],
      explanation: "Python字符串是str，不是string。",
      knowledgePoint: "数据类型"
    },
    {
      id: "exam-m2",
      chapterId: 1,
      type: "multiple",
      title: "下列哪些是Python的注释方式？",
      options: ["# 单行注释", "// 注释", "/* 多行注释 */", "''' 文档字符串 '''"],
      answer: [0, 3],
      explanation: "Python使用#和三引号作为注释。",
      knowledgePoint: "注释"
    },
    {
      id: "exam-m3",
      chapterId: 2,
      type: "multiple",
      title: "下列哪些是Python的比较运算符？",
      options: ["==", "!=", ">=", "=>"],
      answer: [0, 1, 2],
      explanation: "=>不是Python运算符，正确是>=。",
      knowledgePoint: "比较运算符"
    },
    {
      id: "exam-m4",
      chapterId: 2,
      type: "multiple",
      title: "下列哪些是Python的逻辑运算符？",
      options: ["and", "or", "not", "&&"],
      answer: [0, 1, 2],
      explanation: "Python使用and、or、not，不是&&。",
      knowledgePoint: "逻辑运算符"
    },
    {
      id: "exam-m5",
      chapterId: 3,
      type: "multiple",
      title: "下列关于循环的说法正确的是？",
      options: ["for适合已知次数", "while适合不确定次数", "break跳出当前循环", "continue跳过本次循环"],
      answer: [0, 1, 3],
      explanation: "break跳出整个循环，不是当前循环。",
      knowledgePoint: "循环语句"
    },
    {
      id: "exam-m6",
      chapterId: 4,
      type: "multiple",
      title: "下列哪些是列表的合法操作？",
      options: ["lst.append(1)", "lst[0] = 5", "lst + [2,3]", "lst(0)"],
      answer: [0, 1, 2],
      explanation: "列表不用()调用访问。",
      knowledgePoint: "列表操作"
    },
    {
      id: "exam-m7",
      chapterId: 4,
      type: "multiple",
      title: "下列哪些是字典的特点？",
      options: ["键值对存储", "键必须唯一", "键可以是任意类型", "查找速度快"],
      answer: [0, 1, 3],
      explanation: "键必须是不可变类型。",
      knowledgePoint: "字典特性"
    },
    {
      id: "exam-m8",
      chapterId: 5,
      type: "multiple",
      title: "函数的优点包括？",
      options: ["代码复用", "模块化", "提高可读性", "增加代码长度"],
      answer: [0, 1, 2],
      explanation: "函数可以复用、模块化、提高可读性。",
      knowledgePoint: "函数优点"
    },
    {
      id: "exam-m9",
      chapterId: 6,
      type: "multiple",
      title: "下列哪些是常见的异常类型？",
      options: ["ValueError", "FileNotFoundError", "IndexError", "TypeError"],
      answer: [0, 1, 2, 3],
      explanation: "这些都是Python内置异常。",
      knowledgePoint: "异常类型"
    },
    {
      id: "exam-m10",
      chapterId: 5,
      type: "multiple",
      title: "关于函数参数的说法正确的是？",
      options: ["可以有默认值", "可以使用关键字参数", "参数必须按顺序传递", "可以有可变参数"],
      answer: [0, 1, 3],
      explanation: "使用关键字参数可以不按顺序。",
      knowledgePoint: "函数参数"
    },
    
    // 判断题10道，每题1分
    {
      id: "exam-j1",
      chapterId: 1,
      type: "judge",
      title: "Python是强类型语言，变量必须先声明类型才能赋值。",
      answer: false,
      explanation: "Python是动态类型，不需要预先声明类型。",
      knowledgePoint: "变量定义"
    },
    {
      id: "exam-j2",
      chapterId: 1,
      type: "judge",
      title: "Python中单引号和双引号都可以定义字符串。",
      answer: true,
      explanation: "在Python中，'abc'和\"abc\"是等价的。",
      knowledgePoint: "字符串定义"
    },
    {
      id: "exam-j3",
      chapterId: 2,
      type: "judge",
      title: "表达式 5 > 3 and 2 < 1 的结果是True。",
      answer: false,
      explanation: "and需要两边都为True，2 < 1是False。",
      knowledgePoint: "逻辑运算符"
    },
    {
      id: "exam-j4",
      chapterId: 3,
      type: "judge",
      title: "Python使用缩进来表示代码块。",
      answer: true,
      explanation: "缩进是Python语法的一部分。",
      knowledgePoint: "代码块"
    },
    {
      id: "exam-j5",
      chapterId: 3,
      type: "judge",
      title: "continue语句会跳出整个循环。",
      answer: false,
      explanation: "continue跳过本次循环，break才跳出整个循环。",
      knowledgePoint: "break和continue"
    },
    {
      id: "exam-j6",
      chapterId: 4,
      type: "judge",
      title: "元组创建后可以修改元素。",
      answer: false,
      explanation: "元组是不可变的，不能修改。",
      knowledgePoint: "元组特性"
    },
    {
      id: "exam-j7",
      chapterId: 4,
      type: "judge",
      title: "列表和元组都支持索引访问。",
      answer: true,
      explanation: "都是序列类型，都支持索引。",
      knowledgePoint: "序列类型"
    },
    {
      id: "exam-j8",
      chapterId: 5,
      type: "judge",
      title: "函数内部的变量默认是局部变量。",
      answer: true,
      explanation: "函数内定义的变量是局部变量。",
      knowledgePoint: "变量作用域"
    },
    {
      id: "exam-j9",
      chapterId: 6,
      type: "judge",
      title: "try-except可以捕获并处理异常。",
      answer: true,
      explanation: "异常处理可以让程序更健壮。",
      knowledgePoint: "异常处理"
    },
    {
      id: "exam-j10",
      chapterId: 6,
      type: "judge",
      title: "使用'a'模式打开文件会在末尾追加内容。",
      answer: true,
      explanation: "'a'是append追加模式。",
      knowledgePoint: "文件模式"
    },
    
    // 编程题2道，每题10分
    {
      id: "exam-c1",
      chapterId: 3,
      type: "coding",
      title: "请编写代码：计算1到100的和，然后输出结果",
      answer: "total = 0\nfor i in range(1, 101):\n    total += i\nprint(total)",
      explanation: "使用循环累加求和，range(1, 101)包含1到100。",
      knowledgePoint: "循环应用"
    },
    {
      id: "exam-c2",
      chapterId: 5,
      type: "coding",
      title: "请定义一个函数is_prime(n)，判断一个数是否是质数，返回True或False",
      answer: "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True",
      explanation: "质数是大于1且只能被1和自身整除的数。",
      knowledgePoint: "函数应用"
    }
  ]
};

export const getQuestionScore = (question: Question): number => {
  const idx = exam.questions.findIndex(q => q.id === question.id);
  if (idx < 20) return 2;
  if (idx < 30) return 3;
  if (idx < 40) return 1;
  return 10;
};
