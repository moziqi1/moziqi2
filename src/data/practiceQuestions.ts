
export type QuestionType = "single" | "multiple" | "judge" | "fill" | "coding";

export interface Question {
  id: string;
  chapterId: number;
  type: QuestionType;
  title: string;
  options?: string[];
  answer: any;
  explanation: string;
  knowledgePoint: string;
}

export const practiceQuestions: Question[] = [
  // 第一章题目
  {
    id: "ch1-q1",
    chapterId: 1,
    type: "single",
    title: "Python中用于输出内容的函数是？",
    options: ["input()", "print()", "echo()", "write()"],
    answer: 1,
    explanation: "print()是Python标准输出函数，用于向屏幕打印内容。",
    knowledgePoint: "输出函数"
  },
  {
    id: "ch1-q2",
    chapterId: 1,
    type: "single",
    title: "下列哪个不是Python的基本数据类型？",
    options: ["int", "float", "string", "boolean"],
    answer: 3,
    explanation: "Python中的布尔类型是bool，不是boolean。",
    knowledgePoint: "数据类型"
  },
  {
    id: "ch1-q3",
    chapterId: 1,
    type: "judge",
    title: "在Python中，变量必须先声明类型才能赋值。",
    answer: false,
    explanation: "Python是动态类型语言，不需要预先声明变量类型。",
    knowledgePoint: "变量定义"
  },
  {
    id: "ch1-q4",
    chapterId: 1,
    type: "single",
    title: "type(100)的结果是？",
    options: ["int", "float", "str", "bool"],
    answer: 0,
    explanation: "100是整数，类型是int。",
    knowledgePoint: "类型检查"
  },
  {
    id: "ch1-q5",
    chapterId: 1,
    type: "fill",
    title: "请补全代码：输出\"Hello, Python\"",
    answer: 'print("Hello, Python")',
    explanation: "使用print函数输出字符串。",
    knowledgePoint: "输出函数"
  },
  {
    id: "ch1-q6",
    chapterId: 1,
    type: "single",
    title: "下列代码的输出结果是？\nname = \"小明\"\nprint(f\"我是{name}\")",
    options: ["我是name", "我是小明", "我是{name}", "报错"],
    answer: 1,
    explanation: "f-string会将变量替换为实际值。",
    knowledgePoint: "字符串格式化"
  },
  {
    id: "ch1-q7",
    chapterId: 1,
    type: "judge",
    title: "Python中，单引号和双引号都可以用来定义字符串。",
    answer: true,
    explanation: "在Python中，\"abc\"和'abc'是等价的。",
    knowledgePoint: "字符串定义"
  },
  {
    id: "ch1-q8",
    chapterId: 1,
    type: "single",
    title: "\"Python\" * 3 的结果是？",
    options: ["PythonPythonPython", "Python3", "3Python", "报错"],
    answer: 0,
    explanation: "字符串乘以数字会重复该字符串多次。",
    knowledgePoint: "字符串操作"
  },
  {
    id: "ch1-q9",
    chapterId: 1,
    type: "multiple",
    title: "下列哪些是Python的注释方式？",
    options: ["# 这是注释", "// 这是注释", "/* 这是注释 */", "''' 这是注释 '''"],
    answer: [0, 3],
    explanation: "Python使用#进行单行注释，三引号也可以作为注释使用。",
    knowledgePoint: "注释"
  },
  {
    id: "ch1-q10",
    chapterId: 1,
    type: "coding",
    title: "请编写代码：定义一个变量age赋值为18，然后用print输出\"今年18岁\"",
    answer: "age = 18\nprint(f\"今年{age}岁\")",
    explanation: "定义变量并使用f-string格式化输出。",
    knowledgePoint: "变量和输出"
  },
  
  // 第二章题目
  {
    id: "ch2-q1",
    chapterId: 2,
    type: "single",
    title: "10 // 3 的结果是？",
    options: ["3.333", "3", "4", "1"],
    answer: 1,
    explanation: "//是整除运算符，舍去小数部分。",
    knowledgePoint: "算术运算符"
  },
  {
    id: "ch2-q2",
    chapterId: 2,
    type: "single",
    title: "10 % 3 的结果是？",
    options: ["3", "1", "0", "3.333"],
    answer: 1,
    explanation: "%是取余运算符，返回除法的余数。",
    knowledgePoint: "算术运算符"
  },
  {
    id: "ch2-q3",
    chapterId: 2,
    type: "judge",
    title: "表达式 5 > 3 and 10 < 5 的结果是True。",
    answer: false,
    explanation: "and运算符需要两边都为True结果才为True。",
    knowledgePoint: "逻辑运算符"
  },
  {
    id: "ch2-q4",
    chapterId: 2,
    type: "single",
    title: "下列哪个是正确的变量名？",
    options: ["123abc", "my-var", "my_var", "class"],
    answer: 2,
    explanation: "变量名不能以数字开头，不能包含-，不能使用关键字。",
    knowledgePoint: "变量命名"
  },
  {
    id: "ch2-q5",
    chapterId: 2,
    type: "fill",
    title: "补全代码：获取用户输入的年龄，转换为整数",
    answer: "age = int(input(\"请输入年龄：\"))",
    explanation: "input获取的是字符串，需要用int转换。",
    knowledgePoint: "输入函数"
  },
  {
    id: "ch2-q6",
    chapterId: 2,
    type: "single",
    title: "x = 5; x += 3; 此时x的值是？",
    options: ["5", "3", "8", "53"],
    answer: 2,
    explanation: "+= 是复合赋值运算符，相当于 x = x + 3。",
    knowledgePoint: "复合赋值"
  },
  {
    id: "ch2-q7",
    chapterId: 2,
    type: "judge",
    title: "not True 的结果是 False。",
    answer: true,
    explanation: "not是逻辑非运算符，反转布尔值。",
    knowledgePoint: "逻辑运算符"
  },
  {
    id: "ch2-q8",
    chapterId: 2,
    type: "single",
    title: "比较运算符 == 表示？",
    options: ["赋值", "不等于", "等于", "约等于"],
    answer: 2,
    explanation: "==用于判断两个值是否相等。",
    knowledgePoint: "比较运算符"
  },
  {
    id: "ch2-q9",
    chapterId: 2,
    type: "multiple",
    title: "下列哪些是Python的比较运算符？",
    options: ["==", "!=", "<=", "=>"],
    answer: [0, 1, 2],
    explanation: "=>不是Python的运算符，正确的是>=。",
    knowledgePoint: "比较运算符"
  },
  {
    id: "ch2-q10",
    chapterId: 2,
    type: "coding",
    title: "请编写代码：输入两个数字a和b，输出它们的和",
    answer: "a = int(input())\nb = int(input())\nprint(a + b)",
    explanation: "获取输入并转换为整数后相加。",
    knowledgePoint: "输入和运算"
  },
  
  // 第三章题目
  {
    id: "ch3-q1",
    chapterId: 3,
    type: "single",
    title: "if语句中判断条件为真时执行的代码块需要？",
    options: ["用括号包裹", "用缩进表示", "用大括号包裹", "用分号结尾"],
    answer: 1,
    explanation: "Python使用缩进来表示代码块。",
    knowledgePoint: "if语句"
  },
  {
    id: "ch3-q2",
    chapterId: 3,
    type: "single",
    title: "range(5)会生成哪些数字？",
    options: ["1,2,3,4,5", "0,1,2,3,4", "0,1,2,3,4,5", "5,4,3,2,1"],
    answer: 1,
    explanation: "range(n)生成0到n-1的整数序列。",
    knowledgePoint: "range函数"
  },
  {
    id: "ch3-q3",
    chapterId: 3,
    type: "judge",
    title: "break语句会跳过当前循环的剩余部分，继续下一次循环。",
    answer: false,
    explanation: "break是跳出整个循环，continue才是跳过本次循环。",
    knowledgePoint: "break和continue"
  },
  {
    id: "ch3-q4",
    chapterId: 3,
    type: "single",
    title: "下列哪个关键字用于处理多个条件分支？",
    options: ["else if", "elif", "elseif", "switch"],
    answer: 1,
    explanation: "Python使用elif来处理多个条件分支。",
    knowledgePoint: "条件分支"
  },
  {
    id: "ch3-q5",
    chapterId: 3,
    type: "fill",
    title: "补全代码：用for循环输出0-9",
    answer: "for i in range(10):\n    print(i)",
    explanation: "range(10)生成0-9的数字。",
    knowledgePoint: "for循环"
  },
  {
    id: "ch3-q6",
    chapterId: 3,
    type: "single",
    title: "while循环在什么情况下会停止执行？",
    options: ["永远不会停止", "当条件为False时", "当条件为True时", "循环10次后自动停止"],
    answer: 1,
    explanation: "while循环在条件为False时停止执行。",
    knowledgePoint: "while循环"
  },
  {
    id: "ch3-q7",
    chapterId: 3,
    type: "judge",
    title: "for循环必须知道循环次数才能使用。",
    answer: true,
    explanation: "for循环遍历一个序列，通常需要明确循环范围。",
    knowledgePoint: "for循环"
  },
  {
    id: "ch3-q8",
    chapterId: 3,
    type: "single",
    title: "range(1, 10, 2)的结果不包含？",
    options: ["1", "5", "9", "10"],
    answer: 3,
    explanation: "range的结束值不包含在序列中，步长为2。",
    knowledgePoint: "range函数"
  },
  {
    id: "ch3-q9",
    chapterId: 3,
    type: "multiple",
    title: "下列关于循环的说法正确的是？",
    options: ["for适合已知循环次数的情况", "while适合不确定循环次数的情况", "break用于跳过本次循环", "continue用于跳出整个循环"],
    answer: [0, 1],
    explanation: "break是跳出整个循环，continue是跳过本次循环。",
    knowledgePoint: "循环语句"
  },
  {
    id: "ch3-q10",
    chapterId: 3,
    type: "coding",
    title: "请编写代码：计算1-100的和",
    answer: "total = 0\nfor i in range(1, 101):\n    total += i\nprint(total)",
    explanation: "使用循环累加求和。",
    knowledgePoint: "循环应用"
  },
  
  // 第四章题目
  {
    id: "ch4-q1",
    chapterId: 4,
    type: "single",
    title: "列表中添加元素到末尾的方法是？",
    options: ["add()", "append()", "insert()", "push()"],
    answer: 1,
    explanation: "append()方法在列表末尾添加元素。",
    knowledgePoint: "列表操作"
  },
  {
    id: "ch4-q2",
    chapterId: 4,
    type: "single",
    title: "列表[1,2,3,4,5]的索引0的元素是？",
    options: ["1", "2", "5", "报错"],
    answer: 0,
    explanation: "列表索引从0开始。",
    knowledgePoint: "列表索引"
  },
  {
    id: "ch4-q3",
    chapterId: 4,
    type: "judge",
    title: "元组创建后可以修改元素。",
    answer: false,
    explanation: "元组是不可变的，创建后不能修改。",
    knowledgePoint: "元组特性"
  },
  {
    id: "ch4-q4",
    chapterId: 4,
    type: "single",
    title: "字典中访问不存在的键会？",
    options: ["返回None", "报错", "返回False", "自动创建"],
    answer: 1,
    explanation: "直接访问不存在的键会抛出KeyError。",
    knowledgePoint: "字典访问"
  },
  {
    id: "ch4-q5",
    chapterId: 4,
    type: "fill",
    title: "补全代码：创建字典存储姓名和年龄",
    answer: "person = {\"name\": \"小明\", \"age\": 18}",
    explanation: "使用键值对创建字典。",
    knowledgePoint: "字典定义"
  },
  {
    id: "ch4-q6",
    chapterId: 4,
    type: "single",
    title: "\"Hello\".upper() 的结果是？",
    options: ["hello", "HELLO", "Hello", "报错"],
    answer: 1,
    explanation: "upper()方法将字符串转为大写。",
    knowledgePoint: "字符串方法"
  },
  {
    id: "ch4-q7",
    chapterId: 4,
    type: "judge",
    title: "列表和元组都支持索引访问。",
    answer: true,
    explanation: "列表和元组都是序列类型，都可以通过索引访问。",
    knowledgePoint: "序列类型"
  },
  {
    id: "ch4-q8",
    chapterId: 4,
    type: "single",
    title: "[1,2,3] + [4,5] 的结果是？",
    options: ["[1,2,3,4,5]", "[5,7]", "[1,2,3,[4,5]]", "报错"],
    answer: 0,
    explanation: "列表相加会拼接两个列表。",
    knowledgePoint: "列表操作"
  },
  {
    id: "ch4-q9",
    chapterId: 4,
    type: "multiple",
    title: "下列哪些是字典的合法操作？",
    options: ["d[\"key\"] = value", "d.get(\"key\")", "for k in d:", "d.append(\"value\")"],
    answer: [0, 1, 2],
    explanation: "字典没有append方法。",
    knowledgePoint: "字典操作"
  },
  {
    id: "ch4-q10",
    chapterId: 4,
    type: "coding",
    title: "请编写代码：创建一个列表，包含1-5，然后输出最大值",
    answer: "nums = [1,2,3,4,5]\nprint(max(nums))",
    explanation: "使用max函数求最大值。",
    knowledgePoint: "列表和内置函数"
  },
  
  // 第五章题目
  {
    id: "ch5-q1",
    chapterId: 5,
    type: "single",
    title: "Python中定义函数的关键字是？",
    options: ["function", "def", "fn", "func"],
    answer: 1,
    explanation: "使用def关键字定义函数。",
    knowledgePoint: "函数定义"
  },
  {
    id: "ch5-q2",
    chapterId: 5,
    type: "single",
    title: "函数中返回值使用的关键字是？",
    options: ["back", "return", "result", "send"],
    answer: 1,
    explanation: "return用于返回函数值。",
    knowledgePoint: "返回值"
  },
  {
    id: "ch5-q3",
    chapterId: 5,
    type: "judge",
    title: "在函数内部定义的变量可以在函数外部访问。",
    answer: false,
    explanation: "函数内部变量是局部变量，外部不能直接访问。",
    knowledgePoint: "变量作用域"
  },
  {
    id: "ch5-q4",
    chapterId: 5,
    type: "single",
    title: "函数参数有默认值时，这个参数？",
    options: ["必须传值", "可以不传值", "必须放在前面", "只能是数字"],
    answer: 1,
    explanation: "有默认值的参数调用时可以不传。",
    knowledgePoint: "默认参数"
  },
  {
    id: "ch5-q5",
    chapterId: 5,
    type: "fill",
    title: "补全代码：定义一个求和函数",
    answer: "def add(a, b):\n    return a + b",
    explanation: "定义函数并返回两数之和。",
    knowledgePoint: "函数定义"
  },
  {
    id: "ch5-q6",
    chapterId: 5,
    type: "single",
    title: "关于函数返回值，说法正确的是？",
    options: ["只能返回一个值", "可以返回多个值", "必须返回值", "只能返回数字"],
    answer: 1,
    explanation: "Python函数可以返回多个值。",
    knowledgePoint: "返回值"
  },
  {
    id: "ch5-q7",
    chapterId: 5,
    type: "judge",
    title: "使用global关键字可以在函数内部修改全局变量。",
    answer: true,
    explanation: "global声明后可以修改全局变量。",
    knowledgePoint: "全局变量"
  },
  {
    id: "ch5-q8",
    chapterId: 5,
    type: "single",
    title: "def f(a, b=10): 调用f(5)时，b的值是？",
    options: ["5", "10", "None", "报错"],
    answer: 1,
    explanation: "b使用默认值10。",
    knowledgePoint: "默认参数"
  },
  {
    id: "ch5-q9",
    chapterId: 5,
    type: "multiple",
    title: "下列哪些是函数的优点？",
    options: ["代码复用", "模块化", "提高可读性", "增加代码长度"],
    answer: [0, 1, 2],
    explanation: "函数可以复用代码、模块化、提高可读性。",
    knowledgePoint: "函数优点"
  },
  {
    id: "ch5-q10",
    chapterId: 5,
    type: "coding",
    title: "请编写代码：定义函数，判断一个数是否为偶数",
    answer: "def is_even(n):\n    return n % 2 == 0",
    explanation: "用取余运算判断奇偶。",
    knowledgePoint: "函数应用"
  },
  
  // 第六章题目
  {
    id: "ch6-q1",
    chapterId: 6,
    type: "single",
    title: "打开文件进行写入的模式是？",
    options: ["r", "w", "a", "read"],
    answer: 1,
    explanation: "w是写入模式，会覆盖原有内容。",
    knowledgePoint: "文件操作"
  },
  {
    id: "ch6-q2",
    chapterId: 6,
    type: "single",
    title: "with语句的主要作用是？",
    options: ["循环", "条件判断", "自动管理资源", "定义函数"],
    answer: 2,
    explanation: "with可以自动管理资源，如自动关闭文件。",
    knowledgePoint: "with语句"
  },
  {
    id: "ch6-q3",
    chapterId: 6,
    type: "judge",
    title: "try-except可以捕获并处理异常，避免程序崩溃。",
    answer: true,
    explanation: "异常处理可以让程序更健壮。",
    knowledgePoint: "异常处理"
  },
  {
    id: "ch6-q4",
    chapterId: 6,
    type: "single",
    title: "将字符串转换为整数时出错，会抛出什么异常？",
    options: ["TypeError", "ValueError", "IndexError", "KeyError"],
    answer: 1,
    explanation: "int(\"abc\")会抛出ValueError。",
    knowledgePoint: "异常类型"
  },
  {
    id: "ch6-q5",
    chapterId: 6,
    type: "fill",
    title: "补全代码：安全地打开文件",
    answer: "with open(\"file.txt\", \"r\") as f:\n    content = f.read()",
    explanation: "使用with语句安全操作文件。",
    knowledgePoint: "文件操作"
  },
  {
    id: "ch6-q6",
    chapterId: 6,
    type: "single",
    title: "在try-except中，哪个子句无论是否出错都会执行？",
    options: ["else", "finally", "except", "catch"],
    answer: 1,
    explanation: "finally子句无论是否异常都会执行。",
    knowledgePoint: "异常处理"
  },
  {
    id: "ch6-q7",
    chapterId: 6,
    type: "judge",
    title: "使用'a'模式打开文件会覆盖原有内容。",
    answer: false,
    explanation: "'a'是追加模式，在末尾添加内容。",
    knowledgePoint: "文件模式"
  },
  {
    id: "ch6-q8",
    chapterId: 6,
    type: "single",
    title: "except Exception as e: 中的e是？",
    options: ["错误代码", "异常对象", "错误消息", "文件名"],
    answer: 1,
    explanation: "e是捕获到的异常对象。",
    knowledgePoint: "异常处理"
  },
  {
    id: "ch6-q9",
    chapterId: 6,
    type: "multiple",
    title: "下列哪些是常见的异常类型？",
    options: ["ZeroDivisionError", "FileNotFoundError", "IndexError", "LogicError"],
    answer: [0, 1, 2],
    explanation: "LogicError不是Python内置异常。",
    knowledgePoint: "异常类型"
  },
  {
    id: "ch6-q10",
    chapterId: 6,
    type: "coding",
    title: "请编写代码：安全地将用户输入转为数字并输出",
    answer: "try:\n    num = int(input())\n    print(num)\nexcept ValueError:\n    print(\"请输入有效的数字\")",
    explanation: "使用try-except处理转换异常。",
    knowledgePoint: "异常处理应用"
  }
];

export const getQuestionsByChapter = (chapterId: number): Question[] => {
  return practiceQuestions.filter(q => q.chapterId === chapterId);
};
