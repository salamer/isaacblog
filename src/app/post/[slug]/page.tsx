import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import { getPostBySlug, getAllPosts } from '@/lib/api'; // 引入刚才写的工具

// ==========================================================
// 1. 静态生成配置 (SSG)
// 这个函数会在 build 时运行，告诉 Next.js 有哪些文章页面需要生成
// ==========================================================
export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// ==========================================================
// 2. 动态 Metadata (修复了 params await 问题)
// ==========================================================
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> // 注意：Next.js 15 这里必须是 Promise
}) {
  const { slug } = await params; // 必须 await
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: '文章不存在' };
  }

  return {
    title: `${post.frontmatter.title} | GAGASALAMER`,
    description: post.frontmatter.excerpt || "技术博客文章",
  };
}

// ==========================================================
// 3. 页面组件 (修复了 params await 问题)
// ==========================================================
export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> // 注意：Next.js 15 这里必须是 Promise
}) {
  const { slug } = await params; // 必须 await
  
  // 使用 try-catch 处理找不到文件的情况
  let post;
  try {
    post = getPostBySlug(slug);
  } catch (e) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        
        {/* 文章头部 */}
        <div className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-bold text-wetasmphalt mb-4 tracking-tight">
            {post.frontmatter.title}
          </h1>
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <span className="flex items-center">
              <span className="mr-2">📅</span> {post.frontmatter.date}
            </span>
            <span className="flex items-center bg-clouds text-wetasmphalt px-2 py-1 rounded text-xs">
              🏷️ {post.frontmatter.category || '未分类'}
            </span>
          </div>
        </div>

        {/* 文章内容 */}
        <div className="
          prose prose-lg max-w-none 
          prose-headings:text-wetasmphalt 
          prose-a:text-amethyst hover:prose-a:text-purple-700
          prose-pre:bg-[#282c34] prose-pre:p-0
          prose-blockquote:border-l-amethyst prose-blockquote:bg-gray-50 prose-blockquote:py-1 prose-blockquote:not-italic
        ">
          <ReactMarkdown
            remarkPlugins={[remarkMath]}
            rehypePlugins={[
              rehypeKatex, 
              [rehypeHighlight, { ignoreMissing: true }] 
            ]}
          >
            {post.content}
          </ReactMarkdown>
        </div>

      </div>
    </div>
  );
}