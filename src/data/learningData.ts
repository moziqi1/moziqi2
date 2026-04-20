
export interface CodeExample {
  code: string;
  explanation: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  codeExamples: CodeExample[];
  summary: string;
}

export interface Chapter {
  id: number;
  title: string;
  description: string;
  sections: Section[];
  icon: string;
  color: string;
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Python环境与基础语法",
    description: "从零开始学习Python，了解输出、变量、数据类型等最基础的概念",
    icon: "Code",
    color: "blue",
    sections: [
      {
        id: "ch1-sec1",
        title: "1.1 认识Python",
        content: `Python是一种简洁、易读的高级编程语言。它被广泛应用于数据分析、人工智能、Web开发等领域。

Python的特点：
- 语法简洁清晰
- 丰富的第三方库
- 跨平台支持
- 强大的社区`,
        codeExamples: [
          {
            code: `# 这是一行注释
print("Hello, World!")`,
            explanation: "这是最经典的Python入门程序，运行后会输出 \"Hello, World!\""
          }
        ],
        summary: "Python是一门入门友好的编程语言，通过print函数可以向屏幕输出内容。"
      },
      {
        id: "ch1-sec2",
        title: "1.2 变量与数据类型",
        content: `变量是用来存储数据的容器。Python中不需要声明变量类型，直接赋值即可。

常见数据类型：
- 整数 (int): 1, 100, -5
- 浮点数 (float): 3.14, 2.0
- 字符串 (str): "你好", 'Python'
- 布尔值 (bool): True, False`,
        codeExamples: [
          {
            code: `# 变量赋值
name = "张三"
age = 25
height = 1.75
is_student = True

print(name)
print(age)
print(height)
print(is_student)`,
            explanation: "定义了4个不同类型的变量并打印出来"
          },
          {
            code: `# 查看变量类型
x = 10
print(type(x))  # &lt;class 'int'&gt;

y = 3.14
print(type(y))  # &lt;class 'float'&gt;

z = "Hello"
print(type(z))  # &lt;class 'str'&gt;`,
            explanation: "使用type()函数可以查看变量的数据类型"
          }
        ],
        summary: "Python有多种数据类型，变量可以直接赋值，不需要预先声明类型。"
      },
      {
        id: "ch1-sec3",
        title: "1.3 字符串操作",
        content: `字符串是Python中最常用的数据类型之一，可以使用单引号或双引号创建。`,
        codeExamples: [
          {
            code: `# 字符串拼接
greeting = "Hello"
name = "World"
message = greeting + ", " + name + "!"
print(message)

# 字符串重复
print("Python" * 3)

# 字符串长度
text = "Python编程"
print(len(text))`,
            explanation: "字符串可以进行拼接、重复、计算长度等操作"
          },
          {
            code: `# 字符串格式化
name = "小明"
age = 18
print(f"我叫{name}，今年{age}岁")

# format方法
print("我叫{}，今年{}岁".format(name, age))`,
            explanation: "使用f-string或format()方法可以方便地格式化字符串"
          }
        ],
        summary: "字符串支持拼接、格式化等多种操作，f-string是最常用的格式化方式。"
      }
    ]
  },
  {
    id: 2,
    title: "运算符与输入输出",
    description: "学习Python中的各种运算符，以及如何获取用户输入",
    icon: "Calculator",
    color: "green",
    sections: [
      {
        id: "ch2-sec1",
        title: "2.1 算术运算符",
        content: `Python支持常见的算术运算：加、减、乘、除、取模、幂运算等。`,
        codeExamples: [
          {
            code: `a = 10
b = 3

print(a + b)  # 13
print(a - b)  # 7
print(a * b)  # 30
print(a / b)  # 3.333...
print(a // b) # 3 (整除)
print(a % b)  # 1 (取余数)
print(a ** b) # 1000 (幂运算)`,
            explanation: "演示了各种算术运算符的使用"
          },
          {
            code: `# 复合赋值运算符
x = 5
x += 3  # x = x + 3
print(x)

x *= 2  # x = x * 2
print(x)`,
            explanation: "复合赋值运算符让代码更简洁"
          }
        ],
        summary: "Python提供了完整的算术运算符，包括整除、取模、幂运算等。"
      },
      {
        id: "ch2-sec2",
        title: "2.2 比较与逻辑运算符",
        content: `比较运算符用于比较两个值，逻辑运算符用于组合布尔表达式。`,
        codeExamples: [
          {
            code: `# 比较运算符
a = 5
b = 10

print(a == b)  # False
print(a != b)  # True
print(a &lt; b)   # True
print(a &gt; b)   # False
print(a &lt;= b)  # True
print(a &gt;= b)  # False`,
            explanation: "比较运算符返回布尔值 True 或 False"
          },
          {
            code: `# 逻辑运算符
x = True
y = False

print(x and y)  # False
print(x or y)   # True
print(not x)    # False

# 组合使用
age = 20
is_student = True
print(age &gt;= 18 and is_student)  # True`,
            explanation: "and、or、not是三个基本逻辑运算符"
          }
        ],
        summary: "比较运算符用于判断大小关系，逻辑运算符用于组合多个条件。"
      },
      {
        id: "ch2-sec3",
        title: "2.3 输入函数 input()",
        content: `使用input()函数可以获取用户的键盘输入。`,
        codeExamples: [
          {
            code: `# 基本输入
name = input("请输入你的名字：")
print(f"你好，{name}！")`,
            explanation: "input()会暂停程序，等待用户输入后继续"
          },
          {
            code: `# 输入数字并转换
age_str = input("请输入你的年龄：")
age = int(age_str)
print(f"明年你就{age + 1}岁了")

# 简化写法
height = float(input("请输入身高(米)："))
print(f"你的身高是{height}米")`,
            explanation: "input()默认返回字符串，需要用int()或float()转换"
          }
        ],
        summary: "input()用于获取用户输入，注意输入内容需要根据需要进行类型转换。"
      }
    ]
  },
  {
    id: 3,
    title: "流程控制",
    description: "学习条件判断和循环语句，控制程序的执行流程",
    icon: "GitBranch",
    color: "purple",
    sections: [
      {
        id: "ch3-sec1",
        title: "3.1 if-else 条件判断",
        content: `if语句用于根据条件执行不同的代码块。`,
        codeExamples: [
          {
            code: `age = 18

if age &gt;= 18:
    print("成年人")
else:
    print("未成年人")`,
            explanation: "基本的if-else结构"
          },
          {
            code: `score = 85

if score &gt;= 90:
    print("优秀")
elif score &gt;= 80:
    print("良好")
elif score &gt;= 60:
    print("及格")
else:
    print("不及格")`,
            explanation: "使用elif可以处理多个条件"
          },
          {
            code: `# 嵌套条件判断
num = 15

if num &gt; 0:
    print("正数")
    if num % 2 == 0:
        print("偶数")
    else:
        print("奇数")
else:
    print("非正数")`,
            explanation: "if语句可以嵌套使用"
          }
        ],
        summary: "if-elif-else结构可以处理各种条件判断情况，注意Python使用缩进表示代码块。"
      },
      {
        id: "ch3-sec2",
        title: "3.2 for 循环",
        content: `for循环用于遍历序列（如字符串、列表等）或重复执行代码。`,
        codeExamples: [
          {
            code: `# 遍历字符串
for char in "Python":
    print(char)

# 遍历范围
for i in range(5):
    print(i)

# range(start, stop, step)
for i in range(1, 10, 2):
    print(i)`,
            explanation: "range()函数生成数字序列，range(n)生成0到n-1"
          },
          {
            code: `# 计算1到100的和
total = 0
for i in range(1, 101):
    total += i
print(f"1到100的和是{total}")`,
            explanation: "经典求和示例"
          }
        ],
        summary: "for循环配合range()可以轻松实现指定次数的循环。"
      },
      {
        id: "ch3-sec3",
        title: "3.3 while 循环",
        content: `while循环在条件为真时持续执行代码块。`,
        codeExamples: [
          {
            code: `# 基本while循环
count = 1
while count &lt;= 5:
    print(f"第{count}次")
    count += 1`,
            explanation: "注意要有让条件最终变为False的逻辑"
          },
          {
            code: `# 猜数字游戏
secret = 7
guess = 0
while guess != secret:
    guess = int(input("猜一个1-10的数字："))
    if guess &lt; secret:
        print("太小了")
    elif guess &gt; secret:
        print("太大了")
print("恭喜猜对了！")`,
            explanation: "一个简单的猜数字游戏"
          }
        ],
        summary: "while循环适合不确定循环次数的情况，务必避免无限循环。"
      },
      {
        id: "ch3-sec4",
        title: "3.4 break 和 continue",
        content: `break用于跳出循环，continue用于跳过当前循环的剩余部分。`,
        codeExamples: [
          {
            code: `# break示例
for i in range(10):
    if i == 5:
        break
    print(i)
print("循环结束")`,
            explanation: "当i=5时，break跳出整个循环"
          },
          {
            code: `# continue示例
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)`,
            explanation: "continue跳过偶数，只打印奇数"
          }
        ],
        summary: "break和continue是控制循环的重要工具，break结束整个循环，continue只跳过一次。"
      }
    ]
  },
  {
    id: 4,
    title: "容器数据类型",
    description: "学习列表、元组、字典、字符串的常用操作",
    icon: "Database",
    color: "orange",
    sections: [
      {
        id: "ch4-sec1",
        title: "4.1 列表 (List)",
        content: `列表是Python中最常用的数据结构，可以存储多个元素，元素可以是不同类型。`,
        codeExamples: [
          {
            code: `# 创建列表
fruits = ["苹果", "香蕉", "橙子"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]

print(fruits)
print(numbers)
print(mixed)`,
            explanation: "列表用方括号[]创建，元素用逗号分隔"
          },
          {
            code: `# 访问列表元素
fruits = ["苹果", "香蕉", "橙子", "葡萄"]

print(fruits[0])   # 苹果 (索引从0开始)
print(fruits[1])   # 香蕉
print(fruits[-1])  # 葡萄 (负数从末尾开始)
print(fruits[1:3]) # ['香蕉', '橙子'] (切片)`,
            explanation: "使用索引访问单个元素，使用切片访问多个元素"
          },
          {
            code: `# 修改列表
fruits = ["苹果", "香蕉"]
fruits.append("橙子")      # 添加到末尾
fruits.insert(1, "葡萄")   # 插入到指定位置
print(fruits)

fruits.remove("香蕉")      # 删除指定元素
popped = fruits.pop()      # 删除并返回最后一个元素
print(fruits)
print(popped)`,
            explanation: "列表是可变的，可以添加、删除、修改元素"
          },
          {
            code: `# 常用列表操作
nums = [3, 1, 4, 1, 5, 9]

print(len(nums))      # 长度
print(sum(nums))      # 求和
print(max(nums))      # 最大值
print(min(nums))      # 最小值

nums.sort()           # 排序
print(nums)

nums.reverse()        # 反转
print(nums)`,
            explanation: "列表有很多实用的内置方法"
          }
        ],
        summary: "列表是可变的序列，支持增删改查和多种操作。"
      },
      {
        id: "ch4-sec2",
        title: "4.2 元组 (Tuple)",
        content: `元组与列表类似，但元组是不可变的，创建后不能修改。`,
        codeExamples: [
          {
            code: `# 创建元组
point = (10, 20)
colors = ("红色", "绿色", "蓝色")
single = (5,)  # 单个元素的元组需要逗号

print(point)
print(colors)
print(single)`,
            explanation: "元组用圆括号()创建"
          },
          {
            code: `# 访问元组
point = (10, 20)
print(point[0])
print(point[1])

# 元组解包
x, y = point
print(f"x={x}, y={y}")`,
            explanation: "元组可以解包给多个变量"
          }
        ],
        summary: "元组不可变，但访问速度快，适合存储不需要修改的数据。"
      },
      {
        id: "ch4-sec3",
        title: "4.3 字典 (Dictionary)",
        content: `字典是键值对的集合，通过键可以快速查找对应的值。`,
        codeExamples: [
          {
            code: `# 创建字典
student = {
    "name": "小明",
    "age": 18,
    "grade": "高三"
}

print(student)
print(student["name"])
print(student["age"])`,
            explanation: "字典用花括号{}创建，键和值用冒号分隔"
          },
          {
            code: `# 操作字典
student = {"name": "小明"}

# 添加/修改
student["age"] = 18
student["city"] = "北京"
print(student)

# 删除
del student["city"]
print(student)

# 检查键是否存在
print("name" in student)   # True
print("gender" in student) # False`,
            explanation: "字典的基本操作"
          },
          {
            code: `# 遍历字典
student = {"name": "小明", "age": 18, "grade": "高三"}

# 遍历键
for key in student:
    print(key)

# 遍历键值对
for key, value in student.items():
    print(f"{key}: {value}")`,
            explanation: "多种遍历字典的方式"
          }
        ],
        summary: "字典用于存储键值对，查找速度非常快，键必须唯一且不可变。"
      },
      {
        id: "ch4-sec4",
        title: "4.4 字符串常用方法",
        content: `字符串有很多实用的内置方法。`,
        codeExamples: [
          {
            code: `text = "  Hello, Python World!  "

print(text.upper())       # 转大写
print(text.lower())       # 转小写
print(text.strip())       # 去除首尾空白
print(text.replace("Python", "Java"))  # 替换
print(text.split())       # 分割成列表`,
            explanation: "常用字符串方法演示"
          },
          {
            code: `# 判断字符串
s = "Hello123"

print(s.startswith("H"))    # 是否以...开头
print(s.endswith("3"))      # 是否以...结尾
print(s.isalpha())          # 是否全是字母
print(s.isdigit())          # 是否全是数字
print(s.isalnum())          # 是否是字母或数字`,
            explanation: "字符串判断方法"
          }
        ],
        summary: "字符串提供了丰富的方法，方便各种文本处理操作。"
      }
    ]
  },
  {
    id: 5,
    title: "函数",
    description: "学习如何定义和使用函数，以及参数、返回值、作用域等概念",
    icon: "Code2",
    color: "pink",
    sections: [
      {
        id: "ch5-sec1",
        title: "5.1 函数定义与调用",
        content: `函数是组织好的、可重复使用的代码块，用于完成特定任务。`,
        codeExamples: [
          {
            code: `# 定义一个简单函数
def greet():
    print("Hello!")
    print("欢迎学习Python")

# 调用函数
greet()`,
            explanation: "使用def关键字定义函数"
          },
          {
            code: `# 带参数的函数
def greet(name):
    print(f"你好，{name}！")

greet("小明")
greet("小红")`,
            explanation: "函数可以接收参数"
          },
          {
            code: `# 带返回值的函数
def add(a, b):
    return a + b

result = add(3, 5)
print(result)

def calculate(a, b):
    return a + b, a - b, a * b

sum_num, diff, product = calculate(10, 5)
print(sum_num, diff, product)`,
            explanation: "使用return返回值，可以返回多个值"
          }
        ],
        summary: "函数用def定义，可以接收参数和返回值，提高代码复用性。"
      },
      {
        id: "ch5-sec2",
        title: "5.2 函数参数",
        content: `Python函数支持多种参数类型。`,
        codeExamples: [
          {
            code: `# 默认参数
def greet(name, greeting="你好"):
    print(f"{greeting}，{name}！")

greet("小明")
greet("小红", "早上好")`,
            explanation: "参数可以有默认值"
          },
          {
            code: `# 关键字参数
def introduce(name, age, city):
    print(f"我叫{name}，今年{age}岁，来自{city}")

introduce("小明", 18, "北京")           # 位置参数
introduce(age=18, name="小明", city="北京")  # 关键字参数
introduce("小明", city="北京", age=18)     # 混合使用`,
            explanation: "使用关键字参数可以不按顺序传递"
          },
          {
            code: `# 可变参数
def sum_all(*numbers):
    total = 0
    for num in numbers:
        total += num
    return total

print(sum_all(1, 2, 3))
print(sum_all(1, 2, 3, 4, 5))`,
            explanation: "*args接收任意数量的位置参数"
          }
        ],
        summary: "Python函数支持默认参数、关键字参数、可变参数等多种形式。"
      },
      {
        id: "ch5-sec3",
        title: "5.3 变量作用域",
        content: `变量的作用域决定了它在哪里可以被访问。`,
        codeExamples: [
          {
            code: `# 局部变量
def my_func():
    x = 10  # 局部变量，只能在函数内访问
    print(x)

my_func()
# print(x)  # 这里会报错，x在函数外不存在`,
            explanation: "函数内定义的变量是局部变量"
          },
          {
            code: `# 全局变量
x = 100  # 全局变量

def print_x():
    print(x)  # 可以访问全局变量

def change_x():
    global x  # 声明使用全局变量
    x = 200

print_x()
change_x()
print(x)`,
            explanation: "在函数内修改全局变量需要global声明"
          }
        ],
        summary: "理解局部变量和全局变量的区别，避免作用域相关的错误。"
      }
    ]
  },
  {
    id: 6,
    title: "综合基础应用",
    description: "学习文件操作和异常处理，完成基础学习",
    icon: "Package",
    color: "teal",
    sections: [
      {
        id: "ch6-sec1",
        title: "6.1 文件基础操作",
        content: `Python可以方便地读写文件。`,
        codeExamples: [
          {
            code: `# 写入文件
with open("test.txt", "w", encoding="utf-8") as f:
    f.write("Hello, World!\n")
    f.write("这是第二行\n")
    f.write("Python文件操作\n")

print("写入完成")`,
            explanation: "使用with语句安全地操作文件，w模式是写入"
          },
          {
            code: `# 读取文件
with open("test.txt", "r", encoding="utf-8") as f:
    # 读取全部内容
    content = f.read()
    print("全部内容：")
    print(content)

with open("test.txt", "r", encoding="utf-8") as f:
    # 逐行读取
    print("\\n逐行读取：")
    for line in f:
        print(line.strip())`,
            explanation: "r模式是读取文件"
          },
          {
            code: `# 追加模式
with open("test.txt", "a", encoding="utf-8") as f:
    f.write("追加的内容\n")

print("追加完成")`,
            explanation: "a模式是追加内容到文件末尾"
          }
        ],
        summary: "使用with open()是最安全的文件操作方式，支持读、写、追加等模式。"
      },
      {
        id: "ch6-sec2",
        title: "6.2 异常处理入门",
        content: `异常处理让程序在出错时不会崩溃，而是优雅地处理问题。`,
        codeExamples: [
          {
            code: `# 基本异常处理
try:
    num = int(input("请输入一个数字："))
    result = 10 / num
    print(f"结果是{result}")
except ValueError:
    print("请输入有效的数字！")
except ZeroDivisionError:
    print("不能除以零！")
except Exception as e:
    print(f"发生了错误：{e}")
else:
    print("没有错误发生！")
finally:
    print("程序结束")`,
            explanation: "完整的try-except-else-finally结构"
          },
          {
            code: `# 多个异常一起处理
try:
    x = int(input("x="))
    y = int(input("y="))
    print(x / y)
except (ValueError, ZeroDivisionError) as e:
    print(f"出错了：{e}")`,
            explanation: "可以在一个except中捕获多个异常"
          }
        ],
        summary: "异常处理是编写健壮程序的关键，提前预判可能出现的错误并处理。"
      },
      {
        id: "ch6-sec3",
        title: "6.3 综合小项目：简易计算器",
        content: `运用所学知识，实现一个简单的计算器。`,
        codeExamples: [
          {
            code: `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return "错误：不能除以零"
    return a / b

print("=== 简易计算器 ===")
print("1. 加法")
print("2. 减法")
print("3. 乘法")
print("4. 除法")

while True:
    try:
        choice = input("\\n请选择操作(1-4)，或输入q退出：")
        if choice.lower() == 'q':
            break
        
        if choice not in ['1', '2', '3', '4']:
            print("无效选择")
            continue
        
        num1 = float(input("请输入第一个数："))
        num2 = float(input("请输入第二个数："))
        
        if choice == '1':
            print(f"结果：{add(num1, num2)}")
        elif choice == '2':
            print(f"结果：{subtract(num1, num2)}")
        elif choice == '3':
            print(f"结果：{multiply(num1, num2)}")
        elif choice == '4':
            print(f"结果：{divide(num1, num2)}")
            
    except ValueError:
        print("请输入有效的数字")

print("再见！")`,
            explanation: "一个完整的简易计算器程序"
          }
        ],
        summary: "将所学知识综合运用，完成一个实用的小程序。恭喜你完成了Python基础学习！"
      }
    ]
  }
];
