import { useState, useRef, useEffect } from 'react'
import './App.css'

interface TopicItem {
  name: string
  weight: number
}

interface TopicCategory {
  category: string
  items: TopicItem[]
}

const TOPICS: TopicCategory[] = [
  {
    category: '🤖 AI/大模型开发 (高权重)',
    items: [
      { name: 'LLM大语言模型', weight: 100 },
      { name: 'ChatGPT API', weight: 100 },
      { name: 'DeepSeek API', weight: 100 },
      { name: 'Claude API', weight: 90 },
      { name: 'Gemini API', weight: 80 },
      { name: 'LangChain', weight: 100 },
      { name: 'LangGraph', weight: 95 },
      { name: 'LlamaIndex', weight: 90 },
      { name: 'RAG检索增强生成', weight: 100 },
      { name: '向量数据库', weight: 95 },
      { name: 'Chroma向量数据库', weight: 90 },
      { name: 'Qdrant向量数据库', weight: 85 },
      { name: 'Milvus向量数据库', weight: 80 },
      { name: 'Pinecone向量数据库', weight: 80 },
      { name: 'Embedding嵌入', weight: 90 },
      { name: '提示工程Prompt Engineering', weight: 100 },
      { name: 'Few-shot Learning少样本学习', weight: 80 },
      { name: 'Zero-shot Learning零样本学习', weight: 80 },
      { name: '思维链CoT', weight: 85 },
      { name: 'ReAct框架', weight: 90 },
      { name: 'Function Calling', weight: 90 },
      { name: 'AI Agent智能体', weight: 100 },
      { name: 'MCP Model Context Protocol', weight: 95 },
      { name: 'OpenAI API', weight: 100 },
      { name: 'OpenAI Assistants API', weight: 90 },
      { name: 'GPT-4o', weight: 90 },
      { name: 'GPT-4 Turbo', weight: 85 },
      { name: 'Claude 3.5 Sonnet', weight: 90 },
      { name: 'Claude 3 Opus', weight: 80 },
      { name: 'DeepSeek-V3', weight: 95 },
      { name: 'DeepSeek-Coder', weight: 90 },
      { name: 'Llama 3.1', weight: 90 },
      { name: 'Llama 3', weight: 85 },
      { name: 'Mistral Large', weight: 80 },
      { name: 'Mixtral 8x7B', weight: 80 },
      { name: 'Phi-3', weight: 75 },
      { name: 'Qwen 2.5', weight: 90 },
      { name: '通义千问', weight: 85 },
      { name: '智谱GLM-4', weight: 85 },
      { name: '讯飞星火3.5', weight: 80 },
      { name: 'LoRA微调', weight: 90 },
      { name: 'QLoRA微调', weight: 85 },
      { name: 'RLHF人类反馈强化学习', weight: 80 },
      { name: 'DPO直接偏好优化', weight: 85 },
      { name: '模型量化', weight: 85 },
      { name: 'GGUF量化', weight: 80 },
      { name: 'AWQ量化', weight: 75 },
      { name: 'GPTQ量化', weight: 75 },
      { name: 'Ollama本地大模型', weight: 95 },
      { name: 'LM Studio本地大模型', weight: 90 },
      { name: 'llama.cpp', weight: 85 },
      { name: 'vLLM推理加速', weight: 85 },
      { name: 'Text Generation Webui', weight: 80 },
      { name: 'Open WebUI', weight: 85 },
      { name: '1Panel', weight: 85 },
      { name: 'SGLang', weight: 80 },
      { name: 'MLX Apple芯片', weight: 75 },
      { name: 'MLX-LM Apple', weight: 75 },
      { name: 'Hugging Face Transformers', weight: 100 },
      { name: 'Hugging Face Hub', weight: 90 },
      { name: 'Hugging Face Spaces', weight: 85 },
      { name: 'Transformers.js浏览器端', weight: 80 },
      { name: 'Diffusers图像生成', weight: 85 },
      { name: 'Stable Diffusion', weight: 85 },
      { name: 'Stable Diffusion XL', weight: 85 },
      { name: 'Flux图像生成', weight: 90 },
      { name: 'ComfyUI工作流', weight: 90 },
      { name: 'ControlNet控制网', weight: 80 },
      { name: 'LoRA训练', weight: 85 },
      { name: 'DreamBooth训练', weight: 80 },
      { name: 'CLIP多模态', weight: 75 },
      { name: 'BLIP图像描述', weight: 75 },
      { name: 'Whisper语音识别', weight: 85 },
      { name: 'TTS文字转语音', weight: 80 },
      { name: 'ElevenLabs', weight: 80 },
      { name: 'Edge TTS', weight: 75 },
      { name: 'Vidwan语音对话', weight: 75 },
      { name: 'Cursor AI编程', weight: 95 },
      { name: 'Trae AI编程', weight: 95 },
      { name: 'Windsurf AI编程', weight: 90 },
      { name: 'GitHub Copilot', weight: 95 },
      { name: 'Amazon CodeWhisperer', weight: 80 },
      { name: 'Codeium', weight: 85 },
      { name: 'Tabnine', weight: 80 },
      { name: 'Devin AI开发者', weight: 85 },
      { name: 'Claude Code', weight: 90 },
      { name: 'SWE-agent', weight: 80 },
      { name: 'Aider结对编程', weight: 80 },
      { name: 'Continue', weight: 80 },
      { name: 'OpenCode', weight: 85 },
      { name: 'Augment Code', weight: 80 },
      { name: 'Foundation AI', weight: 75 },
      { name: 'Mintlify', weight: 80 },
      { name: 'Mintlify Doc Chat', weight: 80 },
      { name: 'Docusaurus AI', weight: 75 },
      { name: 'v0前端生成', weight: 85 },
      { name: ' bolt.new全栈生成', weight: 85 },
      { name: 'Replit Agent', weight: 80 },
      { name: 'Sonnet图像理解', weight: 85 },
      { name: 'GPT-4V视觉理解', weight: 85 },
      { name: 'Claude视觉理解', weight: 85 },
      { name: 'Gemini多模态', weight: 85 },
      { name: 'LLaVA多模态', weight: 80 },
      { name: 'MiniGPT-4', weight: 75 },
      { name: 'Kosmos-1', weight: 70 },
      { name: 'SPDTOken拼接', weight: 75 },
      { name: 'Long Context长上下文', weight: 85 },
      { name: '128K上下文', weight: 80 },
      { name: '100K上下文', weight: 80 },
      { name: 'KV Cache量化', weight: 75 },
      { name: 'PagedAttention', weight: 80 },
      { name: 'FlashAttention', weight: 85 },
      { name: 'Ring Attention', weight: 75 },
      { name: 'MoE混合专家', weight: 80 },
      { name: 'Mistral MoE', weight: 80 },
      { name: 'DeepSeek MoE', weight: 80 },
      { name: 'GShard', weight: 70 },
      { name: 'Switch Transformers', weight: 70 },
      { name: 'Self-RAG自检索增强', weight: 80 },
      { name: 'Active Retrieval', weight: 75 },
      { name: 'IRCoT推理检索', weight: 75 },
      { name: 'Tool Learning工具学习', weight: 85 },
      { name: 'ToolBench工具集', weight: 80 },
      { name: 'API Bank', weight: 75 },
      { name: 'Toolformer', weight: 75 },
      { name: 'Visual Studio AI伙伴', weight: 80 },
      { name: 'JetBrains AI Assistant', weight: 80 },
      { name: 'Copilot Workspace', weight: 85 },
      { name: 'Copilot Labs', weight: 80 },
      { name: 'Copilot Chat', weight: 80 }
    ]
  },
  {
    category: '⚛️ 前端开发 (高权重)',
    items: [
      { name: 'React 19', weight: 100 },
      { name: 'React 18', weight: 95 },
      { name: 'Next.js 14/15', weight: 100 },
      { name: 'App Router', weight: 95 },
      { name: 'Server Components', weight: 90 },
      { name: 'React Server Actions', weight: 90 },
      { name: 'Vue 3.4+', weight: 95 },
      { name: 'Composition API', weight: 95 },
      { name: 'Nuxt 3', weight: 95 },
      { name: 'Vue Router 4', weight: 85 },
      { name: 'Pinia状态管理', weight: 90 },
      { name: 'Svelte 5', weight: 90 },
      { name: 'SvelteKit', weight: 90 },
      { name: 'SolidJS', weight: 85 },
      { name: 'SolidStart', weight: 80 },
      { name: 'Astro', weight: 95 },
      { name: 'Astro Islands', weight: 90 },
      { name: 'Qwik', weight: 85 },
      { name: 'Remix', weight: 90 },
      { name: 'Vite 5构建工具', weight: 100 },
      { name: 'Vite.js', weight: 95 },
      { name: 'Rollup打包', weight: 85 },
      { name: 'esbuild', weight: 90 },
      { name: 'SWC编译器', weight: 85 },
      { name: 'Turbopack', weight: 90 },
      { name: 'Rspack', weight: 85 },
      { name: 'TypeScript 5.x', weight: 100 },
      { name: 'Zod验证', weight: 95 },
      { name: 'Valibot验证', weight: 85 },
      { name: 'Vali', weight: 80 },
      { name: 'TanStack Table表格', weight: 90 },
      { name: 'TanStack Query数据获取', weight: 95 },
      { name: 'React Query', weight: 90 },
      { name: 'SWR数据获取', weight: 85 },
      { name: 'RTK Query', weight: 85 },
      { name: 'Zustand状态管理', weight: 95 },
      { name: 'Jotai原子状态', weight: 85 },
      { name: 'Signals信号', weight: 85 },
      { name: 'Preact', weight: 80 },
      { name: 'React Native', weight: 90 },
      { name: 'Expo', weight: 90 },
      { name: 'React Native New Architecture', weight: 85 },
      { name: 'Flutter', weight: 90 },
      { name: 'Dart语言', weight: 85 },
      { name: 'Tailwind CSS 3.x', weight: 100 },
      { name: 'Tailwind CSS 4', weight: 95 },
      { name: 'UnoCSS原子化CSS', weight: 90 },
      { name: 'WindiCSS', weight: 80 },
      { name: 'CSS Modules', weight: 85 },
      { name: 'CSS-in-JS', weight: 80 },
      { name: 'Styled Components', weight: 80 },
      { name: 'Emotion', weight: 75 },
      { name: 'Goober', weight: 70 },
      { name: 'PandaCSS', weight: 85 },
      { name: 'shadcn/ui组件库', weight: 100 },
      { name: 'Radix UI原语', weight: 95 },
      { name: 'Headless UI', weight: 90 },
      { name: 'Chakra UI', weight: 85 },
      { name: 'Mantine UI', weight: 85 },
      { name: 'React Aria', weight: 85 },
      { name: 'React Hook Form表单', weight: 95 },
      { name: 'Zod + React Hook Form', weight: 95 },
      { name: 'Formik表单', weight: 80 },
      { name: 'TanStack Form', weight: 85 },
      { name: 'Framer Motion动画', weight: 95 },
      { name: 'Motion One动画', weight: 85 },
      { name: 'GSAP动画', weight: 85 },
      { name: 'React Spring', weight: 80 },
      { name: 'React Three Fiber 3D', weight: 85 },
      { name: 'Three.js', weight: 85 },
      { name: 'React Three Drei', weight: 80 },
      { name: 'R3F生态', weight: 80 },
      { name: 'Babylon.js 3D', weight: 80 },
      { name: 'Cesium 3D地图', weight: 75 },
      { name: 'Deck.gl可视化', weight: 80 },
      { name: 'Kepler.gl', weight: 75 },
      { name: 'Vis.gl', weight: 75 },
      { name: 'Mapbox GL JS', weight: 80 },
      { name: 'MapLibre GL', weight: 80 },
      { name: 'Leaflet地图', weight: 75 },
      { name: 'D3.js数据可视化', weight: 85 },
      { name: 'Recharts图表', weight: 85 },
      { name: 'Visx图表', weight: 80 },
      { name: 'Nivo图表', weight: 80 },
      { name: 'ECharts图表', weight: 85 },
      { name: 'Chart.js', weight: 80 },
      { name: 'Tremor仪表盘', weight: 85 },
      { name: 'React Email邮件', weight: 90 },
      { name: 'React PDF', weight: 80 },
      { name: 'React PDF生成', weight: 80 },
      { name: 'html2canvas截图', weight: 80 },
      { name: 'html2pdf', weight: 75 },
      { name: 'jsPDF', weight: 75 },
      { name: 'React DnD拖拽', weight: 80 },
      { name: 'dnd-kit', weight: 85 },
      { name: 'React Beautiful DnD', weight: 80 },
      { name: 'React Hook Form', weight: 90 },
      { name: 'React Hot Toast提示', weight: 90 },
      { name: 'Sonner提示', weight: 85 },
      { name: 'React Hot Toast', weight: 85 },
      { name: 'CMDK命令面板', weight: 90 },
      { name: 'Kbar快捷命令', weight: 85 },
      { name: 'React Aria', weight: 85 },
      { name: 'React Stately', weight: 85 },
      { name: 'i18next国际化', weight: 85 },
      { name: 'next-intl', weight: 85 },
      { name: 'react-i18next', weight: 80 },
      { name: 'Format.js', weight: 75 },
      { name: 'Luxon日期处理', weight: 80 },
      { name: 'date-fns日期', weight: 85 },
      { name: 'Day.js日期', weight: 80 },
      { name: 'Zustand中间件', weight: 85 },
      { name: 'immer不可变', weight: 80 },
      { name: 'Immer', weight: 80 }
    ]
  },
  {
    category: '🛠️ 编程语言 (高权重)',
    items: [
      { name: 'TypeScript 5.x', weight: 100 },
      { name: 'JavaScript ES2024', weight: 95 },
      { name: 'Python 3.12', weight: 100 },
      { name: 'Go 1.22', weight: 95 },
      { name: 'Rust 1.80', weight: 95 },
      { name: 'Java 21', weight: 90 },
      { name: 'Kotlin 2.0', weight: 90 },
      { name: 'Swift 5.10', weight: 85 },
      { name: 'C# 12', weight: 85 },
      { name: 'C# 13', weight: 85 },
      { name: 'Dart 3.x', weight: 80 },
      { name: 'Zig编程语言', weight: 80 },
      { name: 'Nim编程语言', weight: 75 },
      { name: 'V编程语言', weight: 75 },
      { name: 'Mojo编程语言', weight: 80 },
      { name: 'Carbon编程语言', weight: 75 },
      { name: 'Bun运行时', weight: 95 },
      { name: 'Deno运行时', weight: 90 },
      { name: 'Node.js 22', weight: 95 },
      { name: 'Node.js 20 LTS', weight: 95 },
      { name: 'Bun.js', weight: 90 },
      { name: ' Bun全栈', weight: 90 },
      { name: 'Deno Deploy', weight: 85 },
      { name: 'Cloudflare Workers', weight: 85 },
      { name: 'Workers AI', weight: 85 },
      { name: 'Vercel Edge', weight: 85 },
      { name: 'Netlify Functions', weight: 80 },
      { name: 'AWS Lambda', weight: 90 },
      { name: 'Vercel AI SDK', weight: 95 },
      { name: 'Vercel AI SDK 3.3', weight: 95 },
      { name: 'Vercel V0', weight: 90 },
      { name: 'Vercel Blob存储', weight: 85 },
      { name: 'Vercel KV', weight: 85 },
      { name: 'Vercel Postgres', weight: 85 },
      { name: 'Vercel Neon', weight: 80 },
      { name: 'Supabase', weight: 90 },
      { name: 'Supabase Edge Functions', weight: 85 },
      { name: 'Supabase Auth', weight: 85 },
      { name: 'Supabase Realtime', weight: 85 },
      { name: 'Supabase Storage', weight: 80 },
      { name: 'Appwrite自托管BaaS', weight: 85 },
      { name: 'Nhost', weight: 80 },
      { name: 'PocketBase', weight: 85 },
      { name: 'Firebase 10', weight: 85 },
      { name: 'Firebase Auth', weight: 80 },
      { name: 'Firebase Cloud Functions', weight: 80 },
      { name: 'Firebase Firestore', weight: 80 },
      { name: 'Firebase Realtime Database', weight: 75 },
      { name: 'Planetscale无服务器数据库', weight: 85 },
      { name: 'Neon无服务器Postgres', weight: 85 },
      { name: 'Turso libSQL', weight: 80 },
      { name: 'Xata数据库', weight: 80 },
      { name: 'Convex全栈', weight: 85 },
      { name: 'Liveblocks实时协作', weight: 80 },
      { name: 'PartyKit实时', weight: 80 },
      { name: 'Hocus.dev', weight: 75 },
      { name: 'Rowy低代码', weight: 75 },
      { name: 'Tooljet低代码', weight: 75 },
      { name: 'Budibase低代码', weight: 70 }
    ]
  },
  {
    category: '⚙️ 后端开发 (高权重)',
    items: [
      { name: 'FastAPI', weight: 100 },
      { name: 'Spring Boot 3', weight: 95 },
      { name: 'NestJS', weight: 95 },
      { name: 'Express.js', weight: 90 },
      { name: 'Koa.js', weight: 85 },
      { name: 'Fastify', weight: 90 },
      { name: 'Hono', weight: 90 },
      { name: 'Elysia', weight: 85 },
      { name: 'Gin框架', weight: 90 },
      { name: 'Echo框架', weight: 85 },
      { name: 'Fiber Go', weight: 85 },
      { name: 'Actix-web Rust', weight: 85 },
      { name: 'Axum Rust', weight: 80 },
      { name: 'Laravel 11', weight: 90 },
      { name: 'Symfony 7', weight: 85 },
      { name: 'Django 5', weight: 90 },
      { name: 'Flask 3', weight: 85 },
      { name: 'Ruby on Rails 7', weight: 85 },
      { name: 'Phoenix Elixir', weight: 80 },
      { name: 'ASP.NET Core 8', weight: 85 },
      { name: 'gRPC', weight: 90 },
      { name: 'gRPC-Web', weight: 80 },
      { name: 'GraphQL', weight: 95 },
      { name: 'Apollo GraphQL', weight: 95 },
      { name: 'Hasura GraphQL', weight: 90 },
      { name: 'urql', weight: 85 },
      { name: 'RESTful API', weight: 90 },
      { name: 'tRPC类型安全API', weight: 95 },
      { name: 'HATEOAS', weight: 75 },
      { name: 'OpenAPI规范', weight: 85 },
      { name: 'Swagger', weight: 80 },
      { name: 'Pydantic数据验证', weight: 95 },
      { name: 'Pydantic V2', weight: 95 },
      { name: 'SQLAlchemy 2.0', weight: 90 },
      { name: 'Drizzle ORM', weight: 95 },
      { name: 'Prisma ORM', weight: 90 },
      { name: 'Knex.js', weight: 80 },
      { name: 'TypeORM', weight: 80 },
      { name: 'GORM', weight: 85 },
      { name: 'Ent Go ORM', weight: 80 },
      { name: 'Eloquent ORM', weight: 80 },
      { name: 'ActiveRecord', weight: 80 },
      { name: 'Redis 7', weight: 95 },
      { name: 'Redis Stack', weight: 90 },
      { name: 'Redis OM', weight: 85 },
      { name: 'Upstash Redis', weight: 85 },
      { name: 'Redis缓存策略', weight: 90 },
      { name: 'Kafka 3.7', weight: 95 },
      { name: 'Redpanda流平台', weight: 90 },
      { name: 'Pulsar消息队列', weight: 85 },
      { name: 'RabbitMQ', weight: 85 },
      { name: 'NATS', weight: 80 },
      { name: 'SQS队列', weight: 85 },
      { name: 'Pub/Sub发布订阅', weight: 85 },
      { name: 'CloudEvents', weight: 80 },
      { name: 'Knative无服务器', weight: 80 },
      { name: 'OpenFunction', weight: 75 },
      { name: 'Dapr分布式运行时', weight: 85 },
      { name: 'gRPC生态', weight: 80 },
      { name: 'Protocol Buffers', weight: 90 },
      { name: 'Thrift', weight: 75 },
      { name: 'MessagePack', weight: 80 },
      { name: 'CBOR', weight: 75 },
      { name: 'JWT令牌', weight: 90 },
      { name: 'OAuth 2.1', weight: 90 },
      { name: 'OpenID Connect', weight: 85 },
      { name: 'Paseto令牌', weight: 80 },
      { name: 'LUAuth', weight: 75 },
      { name: 'RBAC权限管理', weight: 85 },
      { name: 'ABAC权限管理', weight: 80 },
      { name: 'Casbin权限框架', weight: 80 },
      { name: 'Open Policy Agent', weight: 85 },
      { name: 'OPA Gatekeeper', weight: 80 },
      { name: 'JWT-Secrets', weight: 75 },
      { name: 'WebAuthn无密码', weight: 85 },
      { name: 'Passkey通行密钥', weight: 90 },
      { name: 'FIDO2', weight: 85 }
    ]
  },
  {
    category: '🗄️ 数据库 (高权重)',
    items: [
      { name: 'PostgreSQL 16/17', weight: 100 },
      { name: 'Supabase Postgres', weight: 95 },
      { name: 'Neon Postgres', weight: 95 },
      { name: 'PlanetScale MySQL', weight: 90 },
      { name: 'MySQL 8.0', weight: 90 },
      { name: 'TiDB分布式SQL', weight: 90 },
      { name: 'CockroachDB分布式', weight: 85 },
      { name: 'YugabyteDB分布式', weight: 80 },
      { name: 'SingleStore', weight: 80 },
      { name: 'ClickHouse OLAP', weight: 95 },
      { name: 'Apache Doris', weight: 85 },
      { name: 'StarRocks', weight: 85 },
      { name: 'DuckDB嵌入式OLAP', weight: 90 },
      { name: 'Materialize实时OLAP', weight: 80 },
      { name: 'Redis 7.4', weight: 95 },
      { name: 'Dragonfly', weight: 85 },
      { name: 'KeyDB', weight: 80 },
      { name: 'Upstash Redis', weight: 90 },
      { name: 'Aerospike', weight: 75 },
      { name: 'MongoDB 7', weight: 90 },
      { name: 'Atlas MongoDB', weight: 90 },
      { name: 'Realm', weight: 80 },
      { name: 'Prisma Data Proxy', weight: 85 },
      { name: 'PlanetScale Serverless', weight: 90 },
      { name: 'Neon Serverless', weight: 90 },
      { name: 'Xata Serverless', weight: 85 },
      { name: 'Cloudflare D1', weight: 85 },
      { name: 'Turso libSQL', weight: 85 },
      { name: 'RQLite分布式SQLite', weight: 75 },
      { name: 'SQLite WASM', weight: 85 },
      { name: 'libSQL', weight: 80 },
      { name: 'PGlite WASM Postgres', weight: 80 },
      { name: 'pgvector向量搜索', weight: 95 },
      { name: 'pgvector扩展', weight: 90 },
      { name: 'Pinecone向量库', weight: 90 },
      { name: 'Milvus向量库', weight: 85 },
      { name: 'Weaviate向量库', weight: 85 },
      { name: 'Qdrant向量库', weight: 90 },
      { name: 'Chroma向量库', weight: 90 },
      { name: 'LanceDB向量库', weight: 85 },
      { name: 'Faiss向量检索', weight: 80 },
      { name: 'Annoy近似最近邻', weight: 75 },
      { name: 'HNSW算法', weight: 85 },
      { name: 'Faiss索引', weight: 80 },
      { name: 'Elasticsearch 8', weight: 90 },
      { name: 'OpenSearch', weight: 85 },
      { name: 'Meilisearch搜索', weight: 85 },
      { name: 'Typesense搜索', weight: 80 },
      { name: 'Algolia搜索', weight: 85 },
      { name: 'Orama搜索', weight: 80 },
      { name: 'Elastic Cloud', weight: 85 },
      { name: 'InfluxDB 3', weight: 85 },
      { name: 'TimescaleDB时序', weight: 85 },
      { name: 'QuestDB时序', weight: 80 },
      { name: 'TDengine时序', weight: 75 },
      { name: 'IoTDB时序', weight: 75 },
      { name: 'NewtsDB', weight: 70 },
      { name: 'EdgeDB', weight: 85 },
      { name: 'SurrealDB多模态', weight: 85 },
      { name: 'Dgraph图数据库', weight: 75 },
      { name: 'Neo4j图数据库', weight: 80 },
      { name: 'TigerGraph', weight: 75 },
      { name: 'ArangoDB多模型', weight: 80 },
      { name: 'Prisma数据库', weight: 90 },
      { name: 'Drizzle ORM', weight: 95 },
      { name: 'Kysely查询构建器', weight: 85 },
      { name: 'Zapatos', weight: 75 },
      { name: 'Database URLs', weight: 80 },
      { name: 'PgBouncer连接池', weight: 80 },
      { name: 'PgHero性能监控', weight: 75 },
      { name: 'OtterTune自动调优', weight: 75 }
    ]
  },
  {
    category: '☁️ 云原生/DevOps (高权重)',
    items: [
      { name: 'Docker Desktop', weight: 90 },
      { name: 'Docker Compose V2', weight: 95 },
      { name: 'Podman Desktop', weight: 85 },
      { name: 'Dockerfile最佳实践', weight: 95 },
      { name: 'BuildKit构建', weight: 90 },
      { name: 'Kaniko无守护构建', weight: 80 },
      { name: 'Buildpacks构建', weight: 80 },
      { name: 'Cloud Native Buildpacks', weight: 80 },
      { name: 'Kubernetes 1.30', weight: 100 },
      { name: 'K8s kubectl', weight: 95 },
      { name: 'K8s Helm', weight: 95 },
      { name: 'K8s Kustomize', weight: 90 },
      { name: 'Argo CD GitOps', weight: 95 },
      { name: 'Flux CD', weight: 90 },
      { name: 'Crossplane云原生控制', weight: 90 },
      { name: 'Rancher容器管理', weight: 85 },
      { name: 'K3s轻量K8s', weight: 90 },
      { name: 'K3d K8s Docker', weight: 85 },
      { name: 'Kind本地K8s', weight: 85 },
      { name: 'Minikube', weight: 80 },
      { name: 'MicroK8s', weight: 80 },
      { name: 'K0s', weight: 80 },
      { name: 'k0sproject', weight: 80 },
      { name: 'Kubevela平台', weight: 80 },
      { name: 'Istio服务网格', weight: 90 },
      { name: 'Linkerd服务网格', weight: 85 },
      { name: 'Cilium网络', weight: 90 },
      { name: 'Calico网络', weight: 85 },
      { name: 'Cilium eBPF', weight: 90 },
      { name: 'Hubble可观测', weight: 80 },
      { name: 'Envoy代理', weight: 90 },
      { name: 'Contour Ingress', weight: 80 },
      { name: 'Traefik Ingress', weight: 90 },
      { name: 'NGINX Ingress', weight: 85 },
      { name: 'Kong网关', weight: 90 },
      { name: 'APISIX网关', weight: 85 },
      { name: 'Higress网关', weight: 80 },
      { name: 'Harbor镜像仓库', weight: 85 },
      { name: ' Quay', weight: 80 },
      { name: 'Tekton CI/CD', weight: 85 },
      { name: 'Argo Workflows工作流', weight: 90 },
      { name: 'Argo Rollouts金丝雀', weight: 85 },
      { name: 'Argo Events', weight: 80 },
      { name: 'Kubeflow机器学习', weight: 85 },
      { name: 'KServe推理服务', weight: 85 },
      { name: 'Seldon模型服务', weight: 80 },
      { name: 'TensorFlow Serving', weight: 80 },
      { name: 'TorchServe', weight: 75 },
      { name: 'Triton Inference', weight: 80 },
      { name: 'KFServing', weight: 75 },
      { name: 'KNative无服务器', weight: 85 },
      { name: 'OpenFaaS无服务器', weight: 80 },
      { name: 'Nuclio无服务器', weight: 80 },
      { name: 'OpenTelemetry可观测', weight: 100 },
      { name: 'OTel收集器', weight: 95 },
      { name: 'Prometheus监控', weight: 100 },
      { name: 'Grafana可视化', weight: 100 },
      { name: 'Loki日志聚合', weight: 95 },
      { name: 'Tempo追踪', weight: 90 },
      { name: 'Mimir时序存储', weight: 90 },
      { name: 'Thanos监控', weight: 85 },
      { name: 'VictoriaMetrics', weight: 90 },
      { name: 'Alertmanager告警', weight: 85 },
      { name: 'Cortex分布式', weight: 80 },
      { name: 'Jaeger追踪', weight: 85 },
      { name: 'Zipkin追踪', weight: 80 },
      { name: 'SkyWalking追踪', weight: 80 },
      { name: 'Pixie可观测', weight: 80 },
      { name: 'Helm Charts', weight: 95 },
      { name: 'Artifact Hub', weight: 85 },
      { name: 'Kubeapps', weight: 80 },
      { name: 'Terraform IaC', weight: 95 },
      { name: 'OpenTofu', weight: 90 },
      { name: 'Pulumi IaC', weight: 90 },
      { name: 'AWS CDK', weight: 90 },
      { name: 'CDK for Terraform', weight: 85 },
      { name: 'Ansible自动化', weight: 90 },
      { name: 'Chef配置管理', weight: 75 },
      { name: 'Puppet配置管理', weight: 70 },
      { name: 'Vagrant开发环境', weight: 75 },
      { name: 'Packer镜像构建', weight: 80 },
      { name: 'Consul服务发现', weight: 85 },
      { name: 'etcd键值存储', weight: 85 },
      { name: 'Vault密钥管理', weight: 90 },
      { name: 'SOPS密钥管理', weight: 80 },
      { name: 'External Secrets', weight: 85 },
      { name: 'Sealed Secrets', weight: 80 },
      { name: 'Kyverno策略', weight: 85 },
      { name: 'OPA Gatekeeper', weight: 80 },
      { name: 'Kubescape安全', weight: 80 },
      { name: 'Trivy漏洞扫描', weight: 90 },
      { name: 'Clair容器扫描', weight: 80 },
      { name: 'Anchore扫描', weight: 75 },
      { name: 'Snyk安全', weight: 85 },
      { name: 'Dependabot依赖', weight: 90 },
      { name: 'Renovate依赖更新', weight: 85 },
      { name: 'Depot构建平台', weight: 80 }
    ]
  },
  {
    category: '🌥️ 云平台服务 (高权重)',
    items: [
      { name: 'AWS', weight: 100 },
      { name: 'AWS EC2', weight: 95 },
      { name: 'AWS Lambda无服务器', weight: 100 },
      { name: 'AWS ECS容器', weight: 95 },
      { name: 'AWS EKS K8s', weight: 95 },
      { name: 'AWS Fargate无服务器', weight: 90 },
      { name: 'AWS S3对象存储', weight: 100 },
      { name: 'AWS RDS数据库', weight: 95 },
      { name: 'AWS DynamoDB NoSQL', weight: 95 },
      { name: 'AWS Aurora数据库', weight: 95 },
      { name: 'AWS ElastiCache', weight: 85 },
      { name: 'AWS Redshift数据仓库', weight: 85 },
      { name: 'AWS Athena查询', weight: 80 },
      { name: 'AWS Glue ETL', weight: 80 },
      { name: 'AWS Step Functions工作流', weight: 85 },
      { name: 'AWS EventBridge事件', weight: 95 },
      { name: 'AWS SQS队列', weight: 90 },
      { name: 'AWS SNS消息', weight: 85 },
      { name: 'AWS API Gateway', weight: 95 },
      { name: 'AWS AppSync GraphQL', weight: 85 },
      { name: 'AWS Amplify前端', weight: 90 },
      { name: 'AWS Cognito身份', weight: 90 },
      { name: 'AWS IAM权限', weight: 95 },
      { name: 'AWS CloudFormation', weight: 85 },
      { name: 'AWS CDK', weight: 90 },
      { name: 'AWS SAM无服务器', weight: 85 },
      { name: 'AWS Serverless应用模型', weight: 85 },
      { name: 'AWS CodePipeline CI/CD', weight: 85 },
      { name: 'AWS CodeBuild构建', weight: 85 },
      { name: 'AWS CodeDeploy部署', weight: 80 },
      { name: 'AWS CodeStar开发', weight: 75 },
      { name: 'AWS CloudWatch监控', weight: 90 },
      { name: 'AWS X-Ray追踪', weight: 80 },
      { name: 'AWS CloudTrail审计', weight: 80 },
      { name: 'AWS Organizations组织', weight: 75 },
      { name: 'AWS Control Tower', weight: 75 },
      { name: 'AWS Organizations', weight: 75 },
      { name: 'AWS Landing Zone', weight: 70 },
      { name: 'AWS Well-Architected', weight: 80 },
      { name: 'AWS Well-Architected框架', weight: 80 },
      { name: 'AWS Nitro安全', weight: 75 },
      { name: 'AWS Graviton ARM处理器', weight: 85 },
      { name: 'AWS Inferentia AI芯片', weight: 80 },
      { name: 'AWS Trainium AI芯片', weight: 80 },
      { name: 'AWS Bedrock大模型平台', weight: 100 },
      { name: 'Amazon SageMaker机器学习', weight: 95 },
      { name: 'SageMaker Studio', weight: 90 },
      { name: 'SageMaker Endpoints', weight: 85 },
      { name: 'SageMaker JumpStart', weight: 85 },
      { name: 'AWS Titan大模型', weight: 85 },
      { name: 'AWS AI21 Labs', weight: 80 },
      { name: 'AWS Anthropic Claude', weight: 85 },
      { name: 'AWS Stability AI', weight: 80 },
      { name: 'AWS Comprehend NLP', weight: 75 },
      { name: 'AWS Rekognition图像', weight: 75 },
      { name: 'AWS Polly语音合成', weight: 75 },
      { name: 'AWS Transcribe语音识别', weight: 75 },
      { name: 'AWS Translate翻译', weight: 75 },
      { name: 'AWS Textract文档提取', weight: 75 },
      { name: 'AWS Lex聊天机器人', weight: 75 },
      { name: 'AWS Kendra企业搜索', weight: 75 },
      { name: 'AWS Personalize推荐', weight: 75 },
      { name: 'AWS Forecast预测', weight: 70 },
      { name: 'AWS DevOps Guru运维', weight: 75 },
      { name: 'AWS CodeGuru代码审查', weight: 75 },
      { name: 'AWS CodeWhisperer编程', weight: 90 },
      { name: 'Azure云服务', weight: 90 },
      { name: 'Azure Functions无服务器', weight: 90 },
      { name: 'Azure Kubernetes Service', weight: 90 },
      { name: 'Azure Container Apps', weight: 85 },
      { name: 'Azure Static Web Apps', weight: 85 },
      { name: 'Azure Cosmos DB', weight: 90 },
      { name: 'Azure SQL数据库', weight: 85 },
      { name: 'Azure Blob Storage', weight: 85 },
      { name: 'Azure Cognitive Services', weight: 85 },
      { name: 'Azure OpenAI Service', weight: 95 },
      { name: 'Azure AI Studio', weight: 90 },
      { name: 'Google Cloud Platform', weight: 90 },
      { name: 'Google Cloud Functions', weight: 85 },
      { name: 'Google Cloud Run', weight: 90 },
      { name: 'Google Kubernetes Engine', weight: 90 },
      { name: 'Cloud Run', weight: 90 },
      { name: 'Cloud Functions', weight: 85 },
      { name: 'BigQuery数据仓库', weight: 90 },
      { name: 'Cloud SQL', weight: 85 },
      { name: 'Firestore', weight: 85 },
      { name: 'Cloud Storage', weight: 85 },
      { name: 'Cloud Build', weight: 85 },
      { name: 'Cloud Deploy', weight: 80 },
      { name: 'Vertex AI机器学习', weight: 90 },
      { name: 'Gemini API', weight: 100 },
      { name: 'PaLM API', weight: 85 },
      { name: 'Google AI Studio', weight: 90 },
      { name: 'Google AI Studio', weight: 90 },
      { name: 'Cloud Natural Language', weight: 75 },
      { name: 'Cloud Vision', weight: 75 },
      { name: 'Cloud Speech-to-Text', weight: 75 },
      { name: 'Cloud Text-to-Speech', weight: 75 },
      { name: 'Cloud Translation', weight: 75 },
      { name: 'Cloud AI Platform', weight: 80 },
      { name: 'TensorFlow Enterprise', weight: 80 },
      { name: '阿里云', weight: 85 },
      { name: '阿里云函数计算', weight: 85 },
      { name: '阿里云容器服务', weight: 85 },
      { name: '阿里云OSS', weight: 80 },
      { name: '阿里云RDS', weight: 80 },
      { name: '阿里云MaxCompute', weight: 75 },
      { name: '阿里云PAI机器学习', weight: 80 },
      { name: '阿里云通义大模型', weight: 90 },
      { name: '阿里云DashScope', weight: 85 },
      { name: '腾讯云', weight: 80 },
      { name: '腾讯云SCF无服务器', weight: 80 },
      { name: '腾讯云COS对象存储', weight: 75 },
      { name: '腾讯云CVM云服务器', weight: 75 },
      { name: '腾讯云TKE容器', weight: 75 },
      { name: '腾讯混元大模型', weight: 85 },
      { name: '华为云', weight: 75 },
      { name: '华为云FunctionGraph', weight: 75 },
      { name: '华为云CCE容器', weight: 75 },
      { name: '华为云OBS存储', weight: 70 },
      { name: '盘古大模型', weight: 80 },
      { name: 'Vercel', weight: 100 },
      { name: 'Vercel AI SDK', weight: 100 },
      { name: 'Vercel Edge', weight: 95 },
      { name: 'Vercel Serverless', weight: 95 },
      { name: 'Vercel Storage', weight: 90 },
      { name: 'Vercel Postgres', weight: 90 },
      { name: 'Vercel KV', weight: 85 },
      { name: 'Vercel Blob', weight: 85 },
      { name: 'Vercel Analytics', weight: 85 },
      { name: 'Vercel Speed Insights', weight: 90 },
      { name: 'Vercel Observability', weight: 85 },
      { name: 'Vercel Deployment', weight: 90 },
      { name: 'Vercel Preview Deployments', weight: 90 },
      { name: 'Vercel ISR增量渲染', weight: 90 },
      { name: 'Vercel ISR', weight: 90 },
      { name: 'Vercel Middleware', weight: 90 },
      { name: 'Netlify', weight: 90 },
      { name: 'Netlify Functions', weight: 85 },
      { name: 'Netlify Forms', weight: 80 },
      { name: 'Netlify Identity', weight: 80 },
      { name: 'Cloudflare Workers', weight: 100 },
      { name: 'Workers AI', weight: 100 },
      { name: 'Cloudflare Durable Objects', weight: 90 },
      { name: 'Cloudflare D1数据库', weight: 95 },
      { name: 'Cloudflare R2对象存储', weight: 95 },
      { name: 'Cloudflare KV', weight: 90 },
      { name: 'Cloudflare Durable Objects', weight: 90 },
      { name: 'Cloudflare Pages', weight: 90 },
      { name: 'Cloudflare Access', weight: 85 },
      { name: 'Cloudflare Tunnel', weight: 85 },
      { name: 'Cloudflare Stream视频', weight: 85 },
      { name: 'Cloudflare Images', weight: 80 },
      { name: 'Cloudflare AI Gateway', weight: 90 },
      { name: 'Cloudflare Turnstile', weight: 85 },
      { name: 'Railway', weight: 90 },
      { name: 'Railway Nixpacks', weight: 85 },
      { name: 'Railway Templates', weight: 80 },
      { name: 'Render', weight: 85 },
      { name: 'Render Web Services', weight: 85 },
      { name: 'Render Background Workers', weight: 80 },
      { name: 'Render Cron Jobs', weight: 75 },
      { name: 'Fly.io', weight: 85 },
      { name: 'Fly Machines', weight: 85 },
      { name: 'Fly Edge', weight: 80 },
      { name: 'Fly Postgres', weight: 80 },
      { name: 'Supabase', weight: 100 },
      { name: 'Supabase Auth', weight: 95 },
      { name: 'Supabase Realtime', weight: 95 },
      { name: 'Supabase Storage', weight: 90 },
      { name: 'Supabase Edge Functions', weight: 95 },
      { name: 'Supabase Postgres', weight: 95 },
      { name: 'Supabase CLI', weight: 85 },
      { name: 'Supabase Studio', weight: 85 },
      { name: 'Supabase Vault', weight: 80 },
      { name: 'Supabase Wrappers', weight: 80 },
      { name: 'Firebase', weight: 90 },
      { name: 'Firebase Auth', weight: 90 },
      { name: 'Firebase Firestore', weight: 90 },
      { name: 'Firebase Realtime Database', weight: 80 },
      { name: 'Firebase Cloud Functions', weight: 85 },
      { name: 'Firebase Hosting', weight: 85 },
      { name: 'Firebase Cloud Messaging', weight: 80 },
      { name: 'Firebase Storage', weight: 80 },
      { name: 'Firebase Extensions', weight: 75 },
      { name: 'Appwrite', weight: 90 },
      { name: 'Appwrite Auth', weight: 90 },
      { name: 'Appwrite Database', weight: 85 },
      { name: 'Appwrite Storage', weight: 85 },
      { name: 'Appwrite Functions', weight: 85 },
      { name: 'Appwrite Realtime', weight: 85 },
      { name: 'Appwrite Messaging', weight: 80 },
      { name: 'PocketBase', weight: 90 },
      { name: 'Nhost', weight: 85 },
      { name: 'Hasura', weight: 90 },
      { name: 'Hasura Cloud', weight: 85 },
      { name: 'Hasura Engine', weight: 85 },
      { name: 'PlanetScale', weight: 90 },
      { name: 'Neon', weight: 95 },
      { name: 'Turso', weight: 85 },
      { name: 'Xata', weight: 85 },
      { name: 'Convex', weight: 85 },
      { name: 'Liveblocks', weight: 80 },
      { name: 'PartyKit', weight: 80 },
      { name: 'Rowy', weight: 75 },
      { name: 'Tooljet', weight: 75 },
      { name: 'Budibase', weight: 70 }
    ]
  },
  {
    category: '🔧 开发者工具 (高权重)',
    items: [
      { name: 'VS Code', weight: 100 },
      { name: 'VS Code Insiders', weight: 90 },
      { name: 'VSCodium', weight: 85 },
      { name: 'Cursor AI编辑器', weight: 100 },
      { name: 'Trae IDE', weight: 100 },
      { name: 'Windsurf AI编辑器', weight: 95 },
      { name: ' Zed编辑器', weight: 90 },
      { name: 'Helix编辑器', weight: 85 },
      { name: 'Lapce编辑器', weight: 85 },
      { name: 'Neovim', weight: 95 },
      { name: 'LazyVim', weight: 90 },
      { name: 'AstroNvim', weight: 85 },
      { name: 'NvChad', weight: 80 },
      { name: 'IntelliJ IDEA', weight: 90 },
      { name: 'WebStorm', weight: 85 },
      { name: 'PyCharm', weight: 90 },
      { name: 'GoLand', weight: 85 },
      { name: 'DataGrip', weight: 80 },
      { name: 'RustRover', weight: 80 },
      { name: 'Fleet IDE', weight: 80 },
      { name: 'Android Studio', weight: 85 },
      { name: 'Xcode', weight: 85 },
      { name: 'GitHub', weight: 100 },
      { name: 'GitHub Copilot', weight: 100 },
      { name: 'GitHub Copilot Chat', weight: 95 },
      { name: 'GitHub Copilot Voice', weight: 85 },
      { name: 'GitHub Copilot Labs', weight: 90 },
      { name: 'GitHub Actions', weight: 100 },
      { name: 'GitHub Codespaces', weight: 90 },
      { name: 'GitHub CLI', weight: 90 },
      { name: 'GitHub Packages', weight: 80 },
      { name: 'GitHub Pages', weight: 85 },
      { name: 'GitHub Discussions', weight: 80 },
      { name: 'GitHub Projects', weight: 85 },
      { name: 'GitHub Issues', weight: 80 },
      { name: 'GitHub Pull Requests', weight: 85 },
      { name: 'GitHub Codespaces', weight: 90 },
      { name: 'GitHub Advanced Security', weight: 80 },
      { name: 'GitHub Secret Scanning', weight: 75 },
      { name: 'Dependabot', weight: 95 },
      { name: 'GitHub Advisor', weight: 75 },
      { name: 'GitHub Marketplace', weight: 80 },
      { name: 'GitHub Sponsors', weight: 75 },
      { name: 'GitHub Enterprise', weight: 80 },
      { name: 'GitHub Copilot Enterprise', weight: 95 },
      { name: 'GitLab', weight: 90 },
      { name: 'GitLab CI/CD', weight: 95 },
      { name: 'GitLab Duo', weight: 90 },
      { name: 'GitLab Merge Requests', weight: 85 },
      { name: 'GitLab Issues', weight: 80 },
      { name: 'Gitea自托管Git', weight: 85 },
      { name: 'Forgejo', weight: 80 },
      { name: 'Gitpod云开发环境', weight: 90 },
      { name: 'GitHub Codespaces', weight: 90 },
      { name: 'VS Code for the Web', weight: 85 },
      { name: 'CodeSandbox云开发', weight: 85 },
      { name: 'StackBlitz云开发', weight: 90 },
      { name: 'Replit', weight: 85 },
      { name: 'Replit AI', weight: 90 },
      { name: 'Coder自托管', weight: 75 },
      { name: 'code-server自托管', weight: 75 },
      { name: 'npm', weight: 100 },
      { name: 'pnpm', weight: 100 },
      { name: 'yarn', weight: 90 },
      { name: 'bun包管理器', weight: 95 },
      { name: 'npm CI', weight: 85 },
      { name: 'npm workspaces', weight: 85 },
      { name: 'pnpm workspaces', weight: 90 },
      { name: 'yarn workspaces', weight: 80 },
      { name: 'pnpm dlx', weight: 85 },
      { name: 'pnpm store', weight: 80 },
      { name: 'poetry Python包管理', weight: 90 },
      { name: 'pip包管理', weight: 90 },
      { name: 'uv Python包管理', weight: 95 },
      { name: 'PDM Python包管理', weight: 85 },
      { name: 'Conda/Mamba', weight: 85 },
      { name: 'Homebrew macOS包', weight: 95 },
      { name: 'Scoop Windows包', weight: 85 },
      { name: 'Chocolatey Windows', weight: 80 },
      { name: 'winget Windows', weight: 80 },
      { name: 'apt包管理', weight: 85 },
      { name: 'dnf包管理', weight: 80 },
      { name: 'Cargo Rust包', weight: 90 },
      { name: 'Go Modules', weight: 90 },
      { name: 'Composer PHP', weight: 80 },
      { name: 'Gem Ruby', weight: 75 },
      { name: 'NuGet .NET', weight: 75 },
      { name: 'pub.dev Dart', weight: 80 },
      { name: 'Swift Package Manager', weight: 80 },
      { name: 'CocoaPods iOS', weight: 80 },
      { name: 'Carthage iOS', weight: 70 },
      { name: 'nvm Node版本', weight: 95 },
      { name: 'fnm Node版本', weight: 85 },
      { name: 'volta Node版本', weight: 85 },
      { name: 'asdf版本管理', weight: 90 },
      { name: 'mise DEV工具链', weight: 90 },
      { name: 'pyenv Python版本', weight: 85 },
      { name: 'pyenv-virtualenv', weight: 80 },
      { name: 'direnv环境变量', weight: 80 },
      { name: 'dotenv环境变量', weight: 85 },
      { name: 'envkey环境变量', weight: 75 },
      { name: '1Password CLI', weight: 85 },
      { name: 'Bitwarden CLI', weight: 80 },
      { name: 'AWS CLI v2', weight: 85 },
      { name: 'Azure CLI', weight: 80 },
      { name: 'gcloud CLI', weight: 80 },
      { name: 'aliyun CLI', weight: 75 },
      { name: 'tencentcloud CLI', weight: 70 },
      { name: 'hc CLI华为云', weight: 70 },
      { name: 'kubectl K8s', weight: 95 },
      { name: 'helm K8s包', weight: 95 },
      { name: 'kustomize K8s', weight: 90 },
      { name: 'kubectx K8s', weight: 80 },
      { name: 'k9s K8s管理', weight: 90 },
      { name: 'Lens K8s IDE', weight: 85 },
      { name: 'Skooner K8s UI', weight: 80 },
      { name: 'Octant K8s UI', weight: 75 },
      { name: 'Docker CLI', weight: 95 },
      { name: 'Docker Compose', weight: 95 },
      { name: 'Dockerfile', weight: 95 },
      { name: 'Docker Scout', weight: 85 },
      { name: 'docker buildx', weight: 90 },
      { name: 'docker slim容器优化', weight: 80 },
      { name: 'ctop容器监控', weight: 75 },
      { name: 'lazydocker Docker UI', weight: 80 },
      { name: 'Dive容器分析', weight: 80 },
      { name: 'ctlptl Kind管理', weight: 75 },
      { name: 'telepresence微服务开发', weight: 80 },
      { name: 'Skaffold本地开发', weight: 80 },
      { name: 'Tilt开发体验', weight: 80 },
      { name: 'Garden.io开发平台', weight: 75 },
      { name: 'GitHub CLI gh', weight: 95 },
      { name: 'GitLab CLI glab', weight: 85 },
      { name: 'hub GitHub CLI', weight: 75 },
      { name: 'gh GitHub CLI', weight: 95 },
      { name: 'git CLI', weight: 100 },
      { name: 'git-flow', weight: 85 },
      { name: 'GitHub Flow', weight: 90 },
      { name: 'Trunk Based Development', weight: 85 },
      { name: 'Conventional Commits', weight: 95 },
      { name: 'Husky Git钩子', weight: 90 },
      { name: 'lint-staged', weight: 90 },
      { name: 'commitlint', weight: 90 },
      { name: 'commitizen交互式提交', weight: 85 },
      { name: 'semantic-release自动发布', weight: 85 },
      { name: 'standard-version', weight: 80 },
      { name: 'release-please', weight: 80 },
      { name: 'changesets发布', weight: 85 },
      { name: 'ESLint代码检查', weight: 100 },
      { name: 'Prettier代码格式化', weight: 100 },
      { name: 'Biome代码格式化', weight: 90 },
      { name: 'oxlint JS检查', weight: 85 },
      { name: 'stylelint CSS检查', weight: 85 },
      { name: 'markdownlint Markdown', weight: 80 },
      { name: 'textlint文本检查', weight: 75 },
      { name: 'Vale prose检查', weight: 75 },
      { name: 'SonarCloud代码质量', weight: 85 },
      { name: 'CodeClimate代码质量', weight: 80 },
      { name: 'Snyk安全扫描', weight: 85 },
      { name: 'npm audit安全', weight: 85 },
      { name: 'yarn audit', weight: 80 },
      { name: 'pnpm audit', weight: 80 },
      { name: 'Renovate自动更新依赖', weight: 90 },
      { name: 'Dependabot自动更新', weight: 95 },
      { name: 'Greenkeeper自动更新', weight: 75 },
      { name: 'Snyk开源安全', weight: 80 },
      { name: 'FOSSA开源许可', weight: 75 },
      { name: 'Fossa开源合规', weight: 75 },
      { name: 'Sentry错误监控', weight: 95 },
      { name: 'Sentry性能监控', weight: 90 },
      { name: 'Sentry Session Replay', weight: 85 },
      { name: 'LogRocket会话回放', weight: 80 },
      { name: 'FullStory用户体验', weight: 80 },
      { name: 'Hotjar热力图', weight: 75 },
      { name: 'Amplitude分析', weight: 80 },
      { name: 'Mixpanel分析', weight: 80 },
      { name: 'PostHog产品分析', weight: 90 },
      { name: 'Plausible分析', weight: 85 },
      { name: 'Umami轻量分析', weight: 80 },
      { name: 'Countly分析', weight: 75 },
      { name: 'Matomo分析', weight: 75 },
      { name: 'OpenTelemetry可观测', weight: 100 },
      { name: 'Grafana Loki日志', weight: 95 },
      { name: 'Grafana Tempo追踪', weight: 90 },
      { name: 'Jaeger追踪', weight: 85 },
      { name: 'Zipkin追踪', weight: 80 },
      { name: 'Honeybadger错误监控', weight: 75 },
      { name: 'Raygun错误监控', weight: 75 },
      { name: 'Bugsnag错误监控', weight: 80 },
      { name: 'Rollbar错误监控', weight: 80 },
      { name: 'Airbrake错误监控', weight: 70 },
      { name: 'Retrace APM', weight: 70 },
      { name: 'New Relic APM', weight: 80 },
      { name: 'Datadog APM', weight: 85 },
      { name: 'Dynatrace APM', weight: 80 },
      { name: 'AppDynamics APM', weight: 75 },
      { name: 'Instana APM', weight: 75 },
      { name: 'Lightstep追踪', weight: 75 },
      { name: 'Chroma终端AI', weight: 85 },
      { name: 'Warptime终端AI', weight: 80 },
      { name: 'Fig AI终端', weight: 80 },
      { name: 'GitHub Copilot CLI', weight: 90 },
      { name: 'AI Shell命令行AI', weight: 85 },
      { name: 'Warp终端', weight: 85 },
      { name: 'iTerm2', weight: 85 },
      { name: 'Tabby终端', weight: 80 },
      { name: 'Hyper终端', weight: 80 },
      { name: 'Alacritty终端', weight: 75 },
      { name: 'Kitty终端', weight: 75 },
      { name: 'Starship提示符', weight: 90 },
      { name: 'Oh My Posh提示符', weight: 85 },
      { name: 'Powerlevel10k', weight: 80 },
      { name: 'tmux终端复用', weight: 85 },
      { name: 'Zellij终端复用', weight: 80 },
      { name: 'Screen终端复用', weight: 70 },
      { name: 'Postman API测试', weight: 95 },
      { name: 'Insomnia API测试', weight: 90 },
      { name: 'Hoppscotch API测试', weight: 85 },
      { name: 'Bruno API测试', weight: 85 },
      { name: 'REST Client VS Code', weight: 85 },
      { name: 'Thunder Client VS Code', weight: 80 },
      { name: 'HTTPY', weight: 75 },
      { name: 'HTTPie HTTP客户端', weight: 80 },
      { name: 'curl命令行', weight: 90 },
      { name: 'HTTPie Labs', weight: 75 },
      { name: 'Swagger/OpenAPI', weight: 90 },
      { name: 'Redoc文档', weight: 85 },
      { name: 'Stoplight设计API', weight: 75 },
      { name: 'Postman Flows', weight: 80 },
      { name: 'Newman CLI', weight: 80 },
      { name: 'JMeter性能测试', weight: 80 },
      { name: 'k6性能测试', weight: 90 },
      { name: 'Locust性能测试', weight: 80 },
      { name: 'Gatling性能测试', weight: 80 },
      { name: 'Vegeta性能测试', weight: 75 },
      { name: 'hey负载测试', weight: 70 },
      { name: 'ab Apache Bench', weight: 70 },
      { name: 'wrk负载测试', weight: 75 },
      { name: ' autocannon负载测试', weight: 75 },
      { name: 'Blazemeter性能测试', weight: 75 },
      { name: 'Loader.io负载测试', weight: 70 },
      { name: 'Netdata实时监控', weight: 80 },
      { name: 'htop系统监控', weight: 85 },
      { name: 'btop系统监控', weight: 80 },
      { name: 'btop系统监控', weight: 80 },
      { name: 'Glances监控', weight: 75 },
      { name: 'atop系统监控', weight: 70 },
      { name: 'nmon系统监控', weight: 65 },
      { name: 'iotop IO监控', weight: 70 },
      { name: 'iftop网络监控', weight: 65 },
      { name: 'nethogs网络监控', weight: 65 },
      { name: 'NetCat网络工具', weight: 75 },
      { name: 'socat网络工具', weight: 70 },
      { name: 'Wireshark抓包', weight: 80 },
      { name: 'tcpdump抓包', weight: 75 },
      { name: 'mitmproxy代理', weight: 75 },
      { name: 'Charles Proxy', weight: 70 },
      { name: 'ngrok内网穿透', weight: 85 },
      { name: 'localtunnel内网穿透', weight: 80 },
      { name: 'cloudflared隧道', weight: 80 },
      { name: 'serve静态服务器', weight: 80 },
      { name: 'http-server静态', weight: 75 },
      { name: 'Yarn Berry', weight: 90 },
      { name: 'corepack Node.js', weight: 80 },
      { name: 'Volta工具链管理', weight: 80 },
      { name: 'Snyk Labs开源', weight: 80 },
      { name: 'Socket.dev安全', weight: 75 }
    ]
  },
  {
    category: '🔬 计算机基础 (中等权重)',
    items: [
      { name: 'Git版本控制', weight: 100 },
      { name: 'GitHub', weight: 100 },
      { name: 'Git分支策略', weight: 90 },
      { name: 'SSH密钥认证', weight: 85 },
      { name: 'GPG签名验证', weight: 75 },
      { name: 'Linux命令行', weight: 95 },
      { name: 'Bash脚本', weight: 90 },
      { name: 'Zsh shell', weight: 85 },
      { name: 'Fish shell', weight: 80 },
      { name: 'PowerShell', weight: 85 },
      { name: 'Windows Terminal', weight: 85 },
      { name: 'WSL Windows子系统', weight: 90 },
      { name: 'WSL2', weight: 90 },
      { name: 'Docker容器基础', weight: 100 },
      { name: 'Dockerfile编写', weight: 95 },
      { name: 'Docker Compose', weight: 95 },
      { name: 'Kubernetes基础', weight: 95 },
      { name: 'Kubectl命令', weight: 90 },
      { name: 'Helm包管理', weight: 90 },
      { name: '微服务架构', weight: 90 },
      { name: '服务网格', weight: 85 },
      { name: 'API网关', weight: 85 },
      { name: 'REST API设计', weight: 90 },
      { name: 'GraphQL设计', weight: 85 },
      { name: 'OAuth 2.0授权', weight: 90 },
      { name: 'JWT令牌', weight: 90 },
      { name: 'OpenID Connect', weight: 85 },
      { name: 'WebSocket通信', weight: 85 },
      { name: 'gRPC通信', weight: 85 },
      { name: 'HTTP/HTTPS协议', weight: 95 },
      { name: 'HTTP/2协议', weight: 85 },
      { name: 'HTTP/3协议', weight: 80 },
      { name: 'TCP/IP网络', weight: 85 },
      { name: 'DNS域名系统', weight: 80 },
      { name: 'CDN内容分发', weight: 85 },
      { name: '负载均衡', weight: 85 },
      { name: 'Nginx反向代理', weight: 90 },
      { name: 'Caddy服务器', weight: 85 },
      { name: 'Traefik反向代理', weight: 85 },
      { name: 'HAProxy负载均衡', weight: 80 },
      { name: 'Cloudflare CDN', weight: 90 },
      { name: 'AWS CloudFront', weight: 85 },
      { name: 'Azure CDN', weight: 75 },
      { name: 'Cloud CDN GCP', weight: 75 },
      { name: 'SSL/TLS证书', weight: 90 },
      { name: "Let's Encrypt", weight: 90 },
      { name: 'ACME协议', weight: 80 },
      { name: '证书管理', weight: 80 },
      { name: 'CORS跨域', weight: 85 },
      { name: 'CORS配置', weight: 85 },
      { name: 'CSRF防护', weight: 80 },
      { name: 'XSS防护', weight: 85 },
      { name: 'SQL注入防护', weight: 85 },
      { name: '密码存储安全', weight: 85 },
      { name: 'bcrypt密码哈希', weight: 85 },
      { name: 'Argon2密码哈希', weight: 80 },
      { name: '加密算法', weight: 80 },
      { name: 'AES加密', weight: 80 },
      { name: 'RSA加密', weight: 75 },
      { name: 'ECC椭圆曲线', weight: 75 },
      { name: 'TLS 1.3', weight: 85 },
      { name: 'mTLS双向认证', weight: 80 },
      { name: '零信任安全', weight: 85 },
      { name: 'WAF Web应用防火墙', weight: 80 },
      { name: 'DDOS防护', weight: 80 },
      { name: '防火墙配置', weight: 75 },
      { name: 'VPN虚拟专网', weight: 80 },
      { name: 'WireGuard VPN', weight: 85 },
      { name: 'Tailscale', weight: 85 },
      { name: 'ZeroTier', weight: 80 },
      { name: 'OpenVPN', weight: 75 },
      { name: 'IPSec VPN', weight: 75 },
      { name: 'VPC虚拟私有云', weight: 85 },
      { name: '子网划分', weight: 75 },
      { name: 'NAT网络地址转换', weight: 75 },
      { name: 'DHCP动态分配', weight: 70 },
      { name: 'VPN隧道', weight: 75 },
      { name: '数据加密存储', weight: 80 },
      { name: '备份策略', weight: 80 },
      { name: '灾难恢复', weight: 80 },
      { name: '高可用架构', weight: 85 },
      { name: '多活架构', weight: 80 },
      { name: '容灾备份', weight: 80 },
      { name: 'SLA服务协议', weight: 75 },
      { name: 'SLO服务目标', weight: 75 },
      { name: 'SLI服务指标', weight: 75 },
      { name: 'MTTR平均恢复时间', weight: 70 },
      { name: 'MTBF故障间隔', weight: 70 },
      { name: '容量规划', weight: 75 },
      { name: '性能优化', weight: 85 },
      { name: '前端性能优化', weight: 85 },
      { name: '后端性能优化', weight: 85 },
      { name: '数据库优化', weight: 85 },
      { name: '缓存策略', weight: 85 },
      { name: 'Redis缓存', weight: 90 },
      { name: 'CDN优化', weight: 80 },
      { name: 'HTTP缓存', weight: 85 },
      { name: 'Service Worker缓存', weight: 80 },
      { name: 'PWA离线应用', weight: 80 },
      { name: 'WebAssembly', weight: 85 },
      { name: 'WASM运行时', weight: 80 },
      { name: 'WebWorkers', weight: 75 },
      { name: 'IndexedDB', weight: 75 },
      { name: 'LocalStorage', weight: 75 },
      { name: 'SessionStorage', weight: 70 },
      { name: 'Cookie机制', weight: 80 },
      { name: 'JWT令牌机制', weight: 85 },
      { name: 'Session会话', weight: 80 },
      { name: 'SSO单点登录', weight: 80 },
      { name: 'OAuth授权', weight: 85 },
      { name: 'SAML认证', weight: 75 },
      { name: 'WebAuthn无密码', weight: 85 },
      { name: 'Passkey通行密钥', weight: 90 }
    ]
  }
]

function getWeightedRandomTopic(): { category: string; topic: string } {
  const allTopics: { category: string; name: string; weight: number }[] = []
  
  for (const cat of TOPICS) {
    for (const item of cat.items) {
      allTopics.push({ category: cat.category, name: item.name, weight: item.weight })
    }
  }
  
  const totalWeight = allTopics.reduce((sum, t) => sum + t.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const topic of allTopics) {
    random -= topic.weight
    if (random <= 0) {
      return { category: topic.category, topic: topic.name }
    }
  }
  
  return { category: allTopics[0].category, topic: allTopics[0].name }
}

function getSuggestedQuestions(topic: string): string[] {
  const suggestions = [
    `给我举一个${topic}的实际应用例子`,
    `${topic}适合在什么场景下使用？`,
    `${topic}和类似技术相比有什么优缺点？`,
    `${topic}该如何入门学习？`,
    `${topic}的最新发展趋势是什么？`,
    `${topic}在实际项目中有哪些最佳实践？`,
    `${topic}的原理是什么，能详细解释一下吗？`,
  ]
  return suggestions.slice(0, 4)
}

const totalTopics = TOPICS.reduce((acc, cat) => acc + cat.items.length, 0)

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || ''

function App() {
  const [knowledge, setKnowledge] = useState<string>('')
  const [currentTopic, setCurrentTopic] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isChatLoading, setIsChatLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateKnowledge = async () => {
    setIsLoading(true)
    setKnowledge('')
    setMessages([])
    
    const { category, topic } = getWeightedRandomTopic()
    setCurrentTopic(`${category}: ${topic}`)

    try {
      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: '你是一位资深的技术专家，擅长用通俗易懂的语言讲解技术概念。你的讲解风格生动有趣，善于用生活中的例子来类比技术原理。'
            },
            {
              role: 'user',
              content: `请详细讲解"${topic}"这个技术知识点。

要求：
1. 用一句话概括这个技术是什么
2. 详细解释其核心原理（避免过于专业的术语）
3. 举一个生活中的例子来类比（越具体越好）
4. 展示一个简单的代码示例（如果是编程相关的概念）
5. 列出2-3个实际应用场景
6. 给出进一步学习的建议

格式要求：
- 使用Markdown格式
- 用 emoji 让内容更生动
- 段落之间用空行分隔
- 代码用 \`\`\` 包裹
- 重点内容可以用 **加粗**

字数控制在500-800字之间。`
            }
          ],
          stream: true
        })
      })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.slice(6))
                const content = data.choices[0]?.delta?.content || ''
                setKnowledge(prev => prev + content)
              } catch {
                // skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error)
      setKnowledge('生成失败，请稍后重试...')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isChatLoading) return

    const userMessage = inputValue.trim()
    setInputValue('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsChatLoading(true)

    try {
      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `你是一位资深的技术教育专家，擅长用深入浅出、浅显易懂的方式解答技术问题。
当前正在讨论的主题是：${currentTopic}
当前的知识内容是：${knowledge}

请基于以上内容，用通俗易懂的方式回答用户的问题。适当使用emoji和代码示例。`
            },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage }
          ],
          stream: true
        })
      })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = ''

      setMessages(prev => [...prev, { role: 'assistant', content: '' }])

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.slice(6))
                const content = data.choices[0]?.delta?.content || ''
                assistantMessage += content
                setMessages(prev => {
                  const newMessages = [...prev]
                  newMessages[newMessages.length - 1] = {
                    role: 'assistant',
                    content: assistantMessage
                  }
                  return newMessages
                })
              } catch {
                // skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '抱歉，回答失败，请稍后重试...' 
      }])
    } finally {
      setIsChatLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="app">
      <div className="bg-decoration">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="grid-pattern"></div>
      </div>

      <header className="header">
        <div className="logo-container">
          <div className="logo-icon-wrapper">
            <span className="logo-icon">🧠</span>
            <div className="logo-glow"></div>
          </div>
          <div className="logo-text">
            <h1>AITeachAI</h1>
            <p className="tagline">探索前沿技术 - {totalTopics}+ 主流知识点</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="knowledge-section">
          <div className="section-header">
            <div className="section-title">
              <span className="section-icon">📖</span>
              <h2>技术知识</h2>
            </div>
            {currentTopic && <span className="topic-tag">{currentTopic}</span>}
          </div>
          
          <div className="knowledge-card">
            {knowledge ? (
              <div className="knowledge-content">
                <div className="markdown-body" dangerouslySetInnerHTML={{ 
                  __html: knowledge
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/`(.*?)`/g, '<code>$1</code>')
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
                }} />
              </div>
            ) : isLoading ? (
              <div className="loading-state">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p className="loading-text">AI 正在思考中...</p>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <span>🚀</span>
                </div>
                <h3>准备好学习新知识了吗？</h3>
                <p>点击下方按钮，从 {totalTopics}+ 主流技术知识点中随机抽取</p>
                <div className="topic-suggestions">
                  <span>LangChain</span>
                  <span>Cursor AI</span>
                  <span>Next.js 15</span>
                  <span>Tailwind CSS</span>
                  <span>Vercel</span>
                  <span>Supabase</span>
                  <span>PostgreSQL</span>
                  <span>Kubernetes</span>
                </div>
              </div>
            )}
          </div>

          <button 
            className={`generate-btn ${isLoading ? 'loading' : ''}`}
            onClick={generateKnowledge}
            disabled={isLoading}
          >
            <span className="btn-content">
              <span className="btn-icon">⚡</span>
              <span>探索新知识</span>
            </span>
            <span className="btn-shine"></span>
          </button>
        </section>

        <section className="chat-section">
          <div className="section-header">
            <div className="section-title">
              <span className="section-icon">💬</span>
              <h2>互动问答</h2>
            </div>
          </div>
          
          <div className="chat-container">
            {knowledge && !isChatLoading && messages.length === 0 && (
              <div className="suggested-questions">
                <p className="suggested-title">试试这样问：</p>
                <div className="suggested-list">
                  {getSuggestedQuestions(currentTopic).map((q, i) => (
                    <button 
                      key={i} 
                      className="suggested-btn"
                      onClick={() => {
                        setInputValue(q)
                        setTimeout(() => handleSendMessage(), 100)
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="messages-wrapper">
              <div className="messages">
                {messages.length === 0 ? (
                  <div className="chat-empty">
                    <div className="chat-empty-icon">🤖</div>
                    <p>生成知识点后，可以向我提问哦~</p>
                  </div>
                ) : (
                  messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.role}`}>
                      <div className="message-avatar">
                        {msg.role === 'user' ? '👨‍💻' : '🤖'}
                      </div>
                      <div className="message-bubble">
                        <div className="message-content">
                          {msg.content.split('\n').map((line, i) => (
                            <p key={i}>{line || <br />}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                )}
                {isChatLoading && (
                  <div className="message assistant">
                    <div className="message-avatar">🤖</div>
                    <div className="message-bubble">
                      <div className="message-content">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            <div className="input-wrapper">
              <div className="input-container">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={knowledge ? "输入你的问题..." : "请先生成知识点..."}
                  disabled={!knowledge || isChatLoading}
                />
                <button 
                  className="send-btn"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || !knowledge || isChatLoading}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Powered by <span className="highlight">DeepSeek</span> & Made with <span className="heart">♥</span></p>
      </footer>
    </div>
  )
}

export default App
