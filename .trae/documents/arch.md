
## 1. Architecture Design
```mermaid
graph TD
    A[React前端] --> B[Router路由管理]
    A --> C[Zustand状态管理]
    A --> D[Tailwind CSS样式]
    B --> E[学习中心页面]
    B --> F[在线练习页面]
    B --> G[测评考试页面]
    B --> H[我的成绩页面]
    C --> I[学习进度状态]
    C --> J[练习答题状态]
    C --> K[考试状态]
    C --> L[成绩数据状态]
    D --> M[组件样式]
    D --> N[响应式布局]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None（纯前端实现）
- Database: 本地存储（localStorage）
- 状态管理: zustand
- 路由: react-router-dom
- 图标库: lucide-react
- 代码高亮: react-syntax-highlighter

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /learn | 学习中心 |
| /practice | 在线练习 |
| /exam | 测评考试 |
| /results | 我的成绩 |

## 4. Data Model

### 4.1 数据结构定义

#### Chapter（章节）
```typescript
interface Chapter {
  id: number;
  title: string;
  description: string;
  sections: Section[];
}

interface Section {
  id: string;
  title: string;
  content: string;
  codeExamples: CodeExample[];
  summary: string;
}

interface CodeExample {
  code: string;
  explanation: string;
}
```

#### Question（题目）
```typescript
type QuestionType = 'single' | 'multiple' | 'judge' | 'fill' | 'coding';

interface Question {
  id: string;
  chapterId: number;
  type: QuestionType;
  title: string;
  options?: string[];
  answer: any;
  explanation: string;
  knowledgePoint: string;
  score?: number;
}
```

#### Exam（考试）
```typescript
interface Exam {
  id: string;
  name: string;
  duration: number; // 分钟
  totalScore: number;
  passScore: number;
  questions: Question[];
}
```

#### ExamResult（考试结果）
```typescript
interface ExamResult {
  id: string;
  examId: string;
  timestamp: number;
  totalScore: number;
  score: number;
  pass: boolean;
  answers: Record&lt;string, any&gt;;
  wrongQuestions: string[];
  weakPoints: string[];
}
```

### 4.2 本地存储数据结构
- `python-learning-progress`: 学习进度
- `python-exam-results`: 考试结果列表
- `python-wrong-questions`: 错题集合

