import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// GEO：sitemap 的 lastmod 让爬虫判断页面是否更新、是否需要重抓。
// 取 src/ 下所有源文件的最新 mtime —— 源码真改了时间戳才会变，
// 不会像 lastmod: new Date() 那样每次构建都「假更新」而被搜索引擎忽略；
// 静态站的共享布局 / 常量 / 样式变动影响每个页面，故用站点级时间戳是准确的。
const srcDir = fileURLToPath(new URL('./src/', import.meta.url));
function latestMtime(dir) {
  let max = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    const t = entry.isDirectory() ? latestMtime(p) : statSync(p).mtimeMs;
    if (t > max) max = t;
  }
  return max;
}
const siteLastmod = new Date(latestMtime(srcDir));

// 站点配置：站点地址用于生成 canonical、sitemap、结构化数据中的绝对 URL
// GEO 要求：URL 用短路径、不带问号参数；本站用静态路由天然满足
export default defineConfig({
  site: 'https://www.genlixx.com',
  // 构建输出到 dist/，纯静态文件，直接丢 Nginx 即可
  outDir: './dist',
  // sitemap：每次 build 自动生成 sitemap-index.xml（robots.txt 已声明该地址），
  // 新增页面会自动进清单，无需手工维护。404 页由 Astro 自动排除。
  integrations: [sitemap({ lastmod: siteLastmod })],
  vite: {
    plugins: [tailwindcss()],
  },
});
