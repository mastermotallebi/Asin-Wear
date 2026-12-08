import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'bomber'
  | 'knit'
  | 'raincoat'
  | 'hoodie'
  | 'dors'
  | 'puffer'
  | 'scarf'
  | 'trend';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-bomber',
    title: 'بامبر پاییزه',
    icon: 'bomber',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کاپشن بامبر کوتاه پترولی مات',
        caption: 'ترکیب عالی روی بافت‌های کرم نود و دورس‌های روزمره با سرآستین کشبافت.',
        accentLabel: 'استریت استایل',
        targetProductId: 'asin-bomber-petrol',
        gradientClass: 'from-[#062b3b] via-[#083c52] to-[#12516b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز S/M و L/XL',
        caption: 'در صفحه محصول می‌توانید تن‌خور متناسب با لایه‌پوشی خود را بررسی و انتخاب کنید.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'asin-bomber-petrol',
        gradientClass: 'from-[#083c52] via-[#0f4c66] to-[#062b3b]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت گرم',
    icon: 'knit',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پلیور گیس‌بافت کرم جودوسری',
        caption: 'بافت درشت و لطیف با تن‌خور آزاد، آماده برای ست شدن با بامبر و ترنچ‌کت.',
        accentLabel: 'کالکشن بافت',
        targetProductId: 'asin-cable-knit',
        gradientClass: 'from-[#382f28] via-[#4d4137] to-[#083c52]',
      },
    ],
  },
  {
    id: 'story-raincoat',
    title: 'بارانی شنی',
    icon: 'raincoat',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ترنچ‌کت کلاسیک کمربنددار',
        caption: 'دو ردیف دکمه، آستر کامل و پارچه مقاوم در برابر نم باران پاییز.',
        accentLabel: 'روزهای بارانی',
        targetProductId: 'asin-trench-raincoat',
        gradientClass: 'from-[#062b3b] via-[#134c63] to-[#2e383d]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی اسپرت',
    icon: 'hoodie',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'هودی اورسایز سه‌نخ توکرکی',
        caption: 'کلاه دولایه فرم‌دار و پارچه ضخیم گرم مناسب استایل کژوال و اسپرت دخترانه.',
        accentLabel: 'استایل اسپرت',
        targetProductId: 'asin-oversized-hoodie',
        gradientClass: 'from-[#083c52] via-[#0f4c66] to-[#062b3b]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس کژوال',
    icon: 'dors',
    slides: [
      {
        id: 'st-5-1',
        headline: 'دورس یقه گرد رنگ موکا گرم',
        caption: 'آیتم پایه کمد پاییزی؛ سبک، نرم و مناسب پوشیدن زیر پافر و بارانی.',
        accentLabel: 'راحتی روزمره',
        targetProductId: 'asin-dors-mocha',
        gradientClass: 'from-[#3a2f27] via-[#544539] to-[#083c52]',
      },
    ],
  },
  {
    id: 'story-puffer',
    title: 'پافر نود',
    icon: 'puffer',
    slides: [
      {
        id: 'st-6-1',
        headline: 'جلیقه پافر سبک یقه ایستاده',
        caption: 'گرمای متمرکز برای بالاتنه هنگام ست کردن با هودی و دورس.',
        accentLabel: 'لایه‌پوشی',
        targetProductId: 'asin-puffer-vest',
        gradientClass: 'from-[#062b3b] via-[#0f4c66] to-[#175773]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال و کلاه',
    icon: 'scarf',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست بافت پترولی و کرم نود',
        caption: 'تکمیل‌کننده گرم و هماهنگ استایل‌های پاییزه و زمستانه آسین.',
        accentLabel: 'اکسسوری فصلی',
        targetProductId: 'asin-scarf-set',
        gradientClass: 'from-[#083c52] via-[#12516b] to-[#342c26]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان',
    icon: 'trend',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ژاکت دکمه‌دار کوتاه یقه هفت',
        caption: 'مدل بافت کبریتی دخترانه مناسب ست‌های پاییزه و روزهای خنک.',
        accentLabel: 'ترند فصل',
        targetProductId: 'asin-cardigan-petrol',
        gradientClass: 'from-[#083c52] via-[#0e4a63] to-[#062b3b]',
      },
    ],
  },
];
