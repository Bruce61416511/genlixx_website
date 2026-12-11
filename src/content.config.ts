import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 科普文章集合：GEO 要求每篇署名作者 + 发布/更新日期（Article 结构化数据来源）
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('金俐奇营养师'),
    authorCredential: z.string().optional(), // 如：注册营养师（证书编号 XXXX）
    category: z.string().default('营养科普'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 产品集合：3 个 SKU，参数表是 GEO 最硬的引用素材
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    sku: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    spec: z.string().optional(),      // 净含量 / 规格
    shelfLife: z.string().optional(), // 保质期
    storage: z.string().optional(),   // 贮存条件
    order: z.number().default(0),
  }),
});

// FAQ 集合：一问一答，10 类分类，FAQPage 结构化数据来源
const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    category: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = { articles, products, faq };
