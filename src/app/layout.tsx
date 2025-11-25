import type { Metadata } from "next";
import "./globals.css"; // 即使是空的也要保留

export const metadata: Metadata = {
  title: "GAGASALAMER",
  description: "Aljun Blog",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Tailwind CDN */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* 这里我引入了 Lato (用于正文) 和 JetBrains Mono (用于代码) */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Lato:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.tailwindcss.com?plugins=typography"></script>

        {/* 2. 你的自定义颜色配置保持不变 */}

        {/* 配置 Tailwind 以匹配原网站颜色 (Flat UI colors) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              amethyst: '#ecf0f1', 
              midnight: '#2c3e50',
              clouds: '#ecf0f1',
              wetasmphalt: '#34495e',
              silver: '#bdc3c7',
              concrete: '#95a5a6',
              brand: '#34495e',
              highlight: '#1abc9c',
            },
            // 3. 正确的字体配置位置：在 extend.fontFamily 下
            fontFamily: {
              // 这里指定 'Lexend'，对应上面 CDN 引入的字体
              sans: ['Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
              // 代码字体
              mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            // Typography 插件配置：强制代码块使用 JetBrains Mono
            typography: {
              DEFAULT: {
css: {
                // 1. 去掉 Tailwind 默认给行内代码加的丑陋反引号
                'code::before': { content: '""' },
                'code::after': { content: '""' },

                // 2. 应用你想要的自定义样式 (针对行内代码)
                'code': {
                  color: '#c7254e',           // 你的红色
                  backgroundColor: '#f9f2f4', // 你的粉色背景
                  borderRadius: '4px',
                  padding: '2px 6px',
                  fontSize: '85%',
                  fontWeight: '500',
                  fontFamily: '"JetBrains Mono", monospace', // 保持代码字体
                },

                // 3. 重要：重置代码块 (<pre><code>) 的样式
                // 如果不加这个，你的粉色背景会污染大段的代码块
                'pre code': {
                  backgroundColor: 'transparent',
                  color: 'inherit',
                  fontSize: 'inherit',
                  padding: '0',
                  border: 'none',
                },
              },
              },
            },
          }
        }
      }
    `,
          }}
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/katex.min.css"
          integrity="sha384-Xi8rHCmBmhbuyyhbI88391ZKP2dmfnOl4rFqZG6n/D60/oYLhJ02TRKo57J4W1X9"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css"
        />
        {/* KaTeX CSS 用于 Latex 数学公式渲染 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.0/dist/katex.min.css"
          integrity="sha384-Xi8rHCmBmhbuyyhbI88391ZKP2dmfnOl4rFqZG6n/D60/oYLhJ02TRKo57J4W1X9"
          crossOrigin="anonymous"
        />
      </head>
      <body className={` bg-gray-100 flex flex-col min-h-screen font-sans`}>
        {/* Navbar */}
        <nav className="bg-amethyst py-6 shadow-md">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="text-brand text-3xl font-bold tracking-wider uppercase">
              <a href="/" className="hover:text-highlight">Isaac Chen</a>
            </div>
            <div className="hidden md:flex space-x-6 text-brand text-sm font-semibold">
              <a href="/" className="hover:text-highlight">
                MYBLOG
              </a>
              <a href="/about" className="hover:text-highlight">
                ABOUTME
              </a>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-slate-700 text-gray-300 py-10 mt-10">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="mb-2">
                Designed and built with all the love in the world by Mr. ALJUN.
              </p>
              <p className="text-sm text-gray-400">
                @SERVER BY NGINX AND POWER BY DIGITALOCEAN.
              </p>
            </div>
            <div className="md:text-right">
              <h5 className="font-bold text-white mb-4">CONTACT ME</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="mr-2">📅</span> WECHAT
                </li>
                <li>
                  <span className="mr-2">🐖</span> WEIBO
                </li>
                <li>
                  <span className="mr-2">🐙</span> GITHUB
                </li>
                <li>
                  <span className="mr-2">📧</span> contactsalamer@163.com
                </li>
              </ul>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-8 text-center text-xs text-gray-500 border-t border-gray-600 pt-4">
            © COPYRIGHT BY GAGASALAMER 2015-2024
          </div>
        </footer>
      </body>
    </html>
  );
}
