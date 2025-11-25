import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// 文章存放在项目根目录下的 _posts 文件夹
const postsDirectory = path.join(process.cwd(), '_posts');

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory);
}

export function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(postsDirectory, `${realSlug}.md`);
  
  // 读取文件内容
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  
  // 使用 gray-matter 解析元数据 (frontmatter) 和正文
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    frontmatter: data, // 包含 title, date, category, excerpt
    content,
  };
}

export function getAllPosts() {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    // 按照日期排序
    .sort((post1, post2) => (post1.frontmatter.date > post2.frontmatter.date ? -1 : 1));
  return posts;
}