import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const PLACES = ['home', 'office', 'outdoor', 'gym'] as const;
const EQUIP = ['none', 'dumbbell', 'kettlebell', 'pullupbar', 'band', 'miniband', 'bench', 'household', 'rope', 'mace', 'ball', 'special', 'bike', 'running'] as const;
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
    /** 'stretch' = bài giãn cơ, 'breath' = bài thở và thiền: có trong thư viện và chương trình, không dùng khi tự tạo lịch tập */
    kind: z.enum(['workout', 'stretch', 'breath']).default('workout'),
    places: z.array(z.enum(PLACES)).min(1),
    equipment: z.array(z.enum(EQUIP)).min(1),
    /** Chỉ bài 'breath' được để trống */
    primary: z.array(z.enum(MUSCLES)).default([]),
    secondary: z.array(z.enum(MUSCLES)).default([]),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    minutes: z.number().positive(),
    sets: z.object({ beginner: z.string(), intermediate: z.string() }),
    /** Vòng thở: số giây hít vào, giữ, thở ra, nghỉ; 0 = bỏ nhịp đó */
    breath: z.array(z.number().min(0)).length(4).optional(),
    camera: z.boolean().default(false),
    featured: z.boolean().default(false),
    youtube: z.string().optional(),
    /** Ghi đè bộ hình minh họa cho riêng bài này (AC-32) */
    illustration: z.object({ style: z.enum(['vector', '3d']), src: z.string().optional() }).optional(),
    source: z.enum(['ai', 'own']).default('ai'),
    reviewed: z.boolean().default(false),
    order: z.number().default(100),
    i18n: z.record(z.string(), text),
  }).refine((e) => e.kind === 'breath' || e.primary.length > 0, 'Thiếu cơ chính (primary)'),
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

const GOALS = ['fatloss', 'maintain', 'muscle'] as const;
const sources = z.array(z.object({ title: z.string(), url: z.url() })).default([]);
const three = z.array(z.string()).length(3);
/** Bài kèm số hiệp, cùng cách ghi với chương trình tập: "2 × 20 s each side" */
const moves = z.array(z.object({ ex: z.string(), sets: z.string() }));
/** Hình: id bài tập, hoặc "pose:tên" cho tư thế riêng ở public/illustrations/poses */
const figure = z.string();
/** Tên hiện theo ngôn ngữ; luôn có `en`. */
const i18n = <T extends z.ZodType>(o: T) => z.object({ en: o }).catchall(o);

/** Xu hướng tập luyện (T11, AC-17) */
const trends = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/trends' }),
  schema: z.object({
    kind: z.enum(['traditional', 'modern', 'control', 'jump', 'outdoor']),
    /** Cần tập ở phòng có huấn luyện viên */
    coach: z.boolean().default(false),
    figure,
    intensity: z.enum(['light', 'light-moderate', 'moderate', 'moderate-high', 'high']),
    minutes: z.string(),
    equipment: z.array(z.enum(EQUIP)).min(1),
    places: z.array(z.enum(PLACES)).min(1),
    exercises: three,
    program: z.string().optional(),
    youtube: z.string().optional(),
    bilibili: z.url().optional(),
    sources,
    reviewed: z.boolean().default(false),
    order: z.number().default(100),
    i18n: i18n(z.object({
      title: z.string(), summary: z.string(), lead: z.string(), why: z.string(), videoTitle: z.string().optional(),
      sessions: three, fits: z.array(z.string()).min(1), cautions: z.array(z.string()).min(1),
    })),
  }),
});

/** Hướng dẫn theo đối tượng (T11, AC-18) */
const audiences = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/audiences' }),
  schema: z.object({
    figure,
    /** Luôn dùng hình nam hoặc nữ, bỏ qua lựa chọn của người dùng */
    sex: z.enum(['m', 'f']).optional(),
    /** true = chỉ hiện trên web khi `reviewed` là true (xem lib/review.ts) */
    sensitive: z.boolean().default(false),
    reviewed: z.boolean().default(false),
    program: z.string().optional(),
    order: z.number().default(100),
    sources,
    stages: z.array(moves.length(3)).min(1),
    i18n: i18n(z.object({
      title: z.string(), short: z.string(), lead: z.string(), facts: z.array(z.string()), stop: z.string(), stagesTitle: z.string(),
      stages: z.array(z.object({ name: z.string(), text: z.string() })), do: three, avoid: three,
    })),
  }),
});

/** Chủ đề bài tập ở Thư viện (kế hoạch 003). Chỉ liệt kê bài đã có file. */
const topics = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/topics' }),
  schema: z.object({
    figure,
    /** true = chỉ hiện trên web khi `reviewed` là true (xem lib/review.ts) */
    sensitive: z.boolean().default(false),
    reviewed: z.boolean().default(false),
    program: z.string().optional(),
    order: z.number().default(100),
    sources,
    groups: z.array(z.array(z.string()).min(1)).min(1),
    i18n: i18n(z.object({
      title: z.string(), short: z.string(), lead: z.string(), facts: z.array(z.string()).default([]), stop: z.string().optional(),
      groups: z.array(z.string()).min(1),
    })),
  }),
});

/** Bài viết blog (T12, AC-19): thông tin chung ở posts.yaml, nội dung ở blog/{bài}/{ngôn ngữ}.md */
const posts = defineCollection({
  loader: file('src/content/posts.yaml'),
  schema: z.object({
    category: z.enum(['training', 'office', 'nutrition']),
    figure,
    date: z.coerce.date(),
    youtube: z.string().optional(),
    bilibili: z.url().optional(),
    program: z.string().optional(),
    products: z.array(z.string()).default([]),
    moves: moves.default([]),
    sources,
    reviewed: z.boolean().default(false),
  }),
});
const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), summary: z.string(), videoTitle: z.string().optional() }),
});

/** Dinh dưỡng (T12, AC-19): thực phẩm → món → thực đơn; lượng và calo tính ở lib/menus.ts */
const foods = defineCollection({
  loader: file('src/content/foods.yaml'),
  schema: z.object({
    group: z.enum(['starch', 'protein', 'veg', 'fruit', 'dairy', 'fat']),
    p: z.number(), c: z.number(), f: z.number(),
    unit: z.number().optional(),
    liquid: z.boolean().default(false),
    buy: z.object({ factor: z.number(), en: z.string() }).catchall(z.string()).optional(),
    i18n: i18n(z.string()),
  }),
});
const meals = defineCollection({
  loader: file('src/content/meals.yaml'),
  schema: z.object({ slot: z.enum(['breakfast', 'lunch', 'snack', 'dinner']), vegan: z.boolean().default(false), items: z.record(z.string(), z.number()), i18n: i18n(z.string()) }),
});
const menus = defineCollection({
  loader: file('src/content/menus.yaml'),
  schema: z.object({
    goal: z.enum(GOALS),
    kcal: z.number(),
    tags: z.array(z.enum(['viet', 'portable', 'vegan'])),
    order: z.number().default(100),
    reviewed: z.boolean().default(false),
    days: z.array(z.array(z.string()).length(4)).length(3),
    i18n: i18n(z.object({ title: z.string() })),
  }),
});

/** Tư thế đúng và sai, tài liệu tham khảo (kế hoạch 004): một file cho mỗi bài, cùng tên với file bài tập */
const refText = { title: z.string(), publisher: z.string(), url: z.url(), lang: z.string(), seen: z.string() };
const formText = z.object({ hint: z.string(), pairs: z.array(z.object({ title: z.string(), right: z.string(), why: z.string(), fix: z.string() })).min(1) });
const forms = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/forms' }),
  schema: z.object({
    reviewed: z.boolean().default(false),
    /** `id` là tên hình sai, `mistake` là dòng tương ứng trong "Lỗi thường gặp" */
    pairs: z.array(z.object({ id: z.string(), mistake: z.number().int().min(0).optional() })).min(1),
    refs: z.array(z.discriminatedUnion('type', [
      z.object({ type: z.enum(['guide', 'article', 'study']), ...refText }),
      z.object({ type: z.literal('video'), ...refText, youtube: z.string().optional(), watched: z.boolean().default(false) }),
      /** Ảnh người thật bắt buộc ghi tác giả, giấy phép, link gốc */
      z.object({ type: z.literal('photo'), src: z.string(), title: z.string(), author: z.string(), license: z.string(), url: z.url() }),
    ])).min(2),
    i18n: i18n(formText),
  }),
});

export const collections = { exercises, products, programs, trends, audiences, topics, posts, blog, foods, meals, menus, forms };
