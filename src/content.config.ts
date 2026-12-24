import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const PLACES = ['home', 'office', 'outdoor', 'gym'] as const;
const EQUIP = ['none', 'dumbbell', 'kettlebell', 'pullupbar', 'band', 'bench', 'bike', 'running'] as const;
const MUSCLES = ['chest', 'back', 'shoulders', 'triceps', 'biceps', 'forearms', 'abs', 'glutes', 'quads', 'hamstrings', 'calves', 'traps', 'cardio'] as const;

const text = z.object({
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.string()).min(1),
  mistakes: z.array(z.string()).default([]),
  easier: z.string().optional(),
  harder: z.string().optional(),
  /** source = bản gốc, reviewed = người bản xứ đã duyệt, machine = dịch máy chưa duyệt (hiện nhãn "Bản dịch tự động") */
  translation: z.enum(['source', 'reviewed', 'machine']).default('source'),
});

const exercises = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/exercises' }),
  schema: z.object({
    /** 'stretch' = bài giãn cơ: có trong thư viện và chương trình, không dùng khi tự tạo lịch tập */
    kind: z.enum(['workout', 'stretch']).default('workout'),
    places: z.array(z.enum(PLACES)).min(1),
    equipment: z.array(z.enum(EQUIP)).min(1),
    primary: z.array(z.enum(MUSCLES)).min(1),
    secondary: z.array(z.enum(MUSCLES)).default([]),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    minutes: z.number().positive(),
    sets: z.object({ beginner: z.string(), intermediate: z.string() }),
    camera: z.boolean().default(false),
    featured: z.boolean().default(false),
    youtube: z.string().optional(),
    /** Ghi đè bộ hình minh họa cho riêng bài này (AC-32) */
    illustration: z.object({ style: z.enum(['vector', '3d']), src: z.string().optional() }).optional(),
    source: z.enum(['ai', 'own']).default('ai'),
    reviewed: z.boolean().default(false),
    order: z.number().default(100),
    i18n: z.record(z.string(), text),
  }),
});

const products = defineCollection({
  loader: file('src/content/products.yaml'),
  schema: z.object({
    order: z.number().default(100),
    category: z.enum(['gear', 'wear', 'nutrition', 'measure']),
    /** Hiện thêm trong bộ lọc "Cho văn phòng" */
    office: z.boolean().default(false),
    i18n: z.object({ en: z.object({ name: z.string(), note: z.string() }) }).catchall(z.object({ name: z.string(), note: z.string() })),
    search: z.object({ en: z.string() }).catchall(z.string()),
    links: z.record(z.string(), z.record(z.string(), z.url())).optional(),
    exclude: z.array(z.string()).default([]),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/programs' }),
  schema: z.object({
    places: z.array(z.enum(PLACES)).min(1),
    equipment: z.array(z.enum(EQUIP)).min(1),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    minutes: z.number().positive(),
    /** Nghỉ giữa các hiệp (giây) */
    rest: z.number().positive(),
    /** Bài tập dùng làm hình đại diện */
    figure: z.string(),
    order: z.number().default(100),
    /** Hiện "30 ngày" thay cho số tuần */
    totalDays: z.number().optional(),
    sessions: z.record(z.string(), z.array(z.string()).min(1)),
    weeks: z.array(z.object({ days: z.array(z.number().min(0).max(6)).optional(), plan: z.array(z.string()).optional(), sets: z.record(z.string(), z.string()).optional() })).min(1),
    i18n: z.object({ en: z.object({ title: z.string(), summary: z.string() }) }).catchall(z.object({ title: z.string(), summary: z.string() })),
  }),
});

export const collections = { exercises, products, programs };
