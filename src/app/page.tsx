import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { getAllPosts } from "@/lib/api";

// 侧边栏分类数据 (你可以暂时写死，或者后续写逻辑从 posts 中统计)
const categories = [
  { name: "PYTHON爬虫", count: 7 },
  { name: "机器学习", count: 3 },
  { name: "WEB开发", count: 3 },
  { name: "TORNADO", count: 3 },
  { name: "数据分析", count: 2 },
];

export default function Home() {
  // 1. 获取所有文章数据 (读取 _posts 文件夹)
  const posts = getAllPosts();

  return (
    <>
      {/* 巨幕 (Jumbotron) */}
      <div className="bg-midnight py-16 mb-8">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-200 mb-4 tracking-tight">
            Hello, I am Aljun!
          </h2>
          <p className="text-lg text-gray-300 mb-6 font-light">
            wanna know more , please click
          </p>
          <Link href="/about">
            <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-8 rounded transition duration-300">
              关于我
            </button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* ================= 左侧文章列表 ================= */}
          <div className="lg:col-span-3 space-y-10">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 transition hover:shadow-md"
              >
                {/* 标题 */}
                <Link href={`/post/${post.slug}`}>
                  <h3 className="text-2xl font-bold text-wetasmphalt hover:text-highlight cursor-pointer mb-3 transition-colors">
                    {post.frontmatter.title}
                  </h3>
                </Link>

                {/* 日期 */}
                <p className="text-gray-400 text-sm mb-5 flex items-center font-medium">
                  <span className="mr-2">📅</span> {post.frontmatter.date}
                </p>

                {/* 声明块 */}
                <div className="bg-gray-50 text-gray-500 p-3 text-sm border-l-4 border-red-600 mb-6 italic">
                  本博客采用创作共用版权协议, 要求署名、非商业用途和保持一致。
                </div>

                {/* 摘要内容 (Markdown 渲染) */}
                <div
                  className="
                  mb-6
                  /* 使用 prose 插件自动排版 */
                  prose prose-slate max-w-none prose-sm 
                  
                  /* 颜色微调适配你的主题 */
                  prose-headings:text-wetasmphalt 
                  prose-p:text-gray-600 
                  prose-li:text-gray-600
                  prose-strong:text-gray-800
                  
                  /* 链接颜色 */
                  prose-a:text-amethyst prose-a:no-underline hover:prose-a:underline
                  
                  /* 列表紧凑化 */
                  prose-ul:my-2 prose-li:my-0
                "
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex, rehypeHighlight]}
                  >
                    {/* 如果 markdown 文件里没有 excerpt 字段，则显示默认文字 */}
                    {post.frontmatter.excerpt || "暂无摘要..."}
                  </ReactMarkdown>
                </div>

                {/* 底部按钮和分类 */}
                <div className="border-t border-gray-100 pt-5 flex justify-between items-center">
                  <span className="bg-clouds text-gray-600 px-3 py-1 rounded text-xs font-bold flex items-center uppercase">
                    🍃 {post.frontmatter.category || "未分类"}
                  </span>
                  <Link href={`/post/${post.slug}`}>
                    <button className="bg-highlight hover:shadow-highlight text-white text-sm font-bold py-2 px-6 rounded flex items-center transition shadow-sm hover:shadow">
                      🔥 了解更多
                    </button>
                  </Link>
                </div>
              </article>
            ))}

            {/* 分页 (静态演示) */}
            <div className="flex justify-center mt-12 pb-10">
              <div className="inline-flex bg-gray-200 rounded overflow-hidden shadow-inner">
                <button
                  className="px-5 py-2 text-gray-500 font-bold hover:bg-gray-300 disabled:opacity-50"
                  disabled
                >
                  «
                </button>
                <button className="px-5 py-2 bg-amethyst text-white font-bold shadow-inner">
                  1
                </button>
                <button className="px-5 py-2 text-gray-600 font-bold hover:bg-gray-300 hover:text-white transition">
                  2
                </button>
                <button className="px-5 py-2 text-gray-600 font-bold hover:bg-gray-300 hover:text-white transition">
                  3
                </button>
                <button className="px-5 py-2 text-gray-600 font-bold hover:bg-gray-300 hover:text-white transition">
                  »
                </button>
              </div>
            </div>
          </div>

          {/* ================= 右侧侧边栏 ================= */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-lg rounded overflow-hidden sticky top-8">
              <div className="p-4 border-b border-gray-200 bg-white">
                <h5 className="font-bold text-gray-600 flex items-center tracking-wide text-sm">
                  <span className="mr-2 text-amethyst">🍃</span> CATEGORY
                </h5>
              </div>
              <ul className="bg-white">
                {categories.map((cat, idx) => (
                  <li
                    key={idx}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition duration-200"
                  >
                    <a
                      href="#"
                      className="block px-5 py-3 flex justify-between items-center group"
                    >
                      <span className="text-gray-500 text-sm group-hover:text-amethyst font-bold transition-colors">
                        &gt; {cat.name}
                      </span>
                      <span className="bg-gray-200 text-gray-500 text-xs px-2 py-1 rounded-full font-bold group-hover:bg-amethyst group-hover:text-white transition-colors">
                        {cat.count}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
