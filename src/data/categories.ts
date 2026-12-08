export type CategoryId =
  | 'all'
  | 'knitwear'
  | 'bomber'
  | 'raincoat'
  | 'sweatshirt'
  | 'hoodie'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های پاییزه و زمستانه پوشاک زنانه و دخترانه آسین',
  },
  {
    id: 'knitwear',
    title: 'بافت و ژاکت',
    shortTitle: 'بافت',
    description: 'پلیورهای بافت درشت، کاردیگان دکمه‌دار و مدل‌های گرم زمستانه',
  },
  {
    id: 'bomber',
    title: 'بامبر و کاپشن',
    shortTitle: 'بامبر',
    description: 'بامبرهای کوتاه اسپرت، کاپشن‌های سبک و پافرهای لایه‌پوشی',
  },
  {
    id: 'raincoat',
    title: 'بارانی و ترنچ‌کت',
    shortTitle: 'بارانی',
    description: 'بارانی‌های کمربنددار و مدل‌های کلاهدار مقاوم در برابر نم باران',
  },
  {
    id: 'sweatshirt',
    title: 'دورس کژوال',
    shortTitle: 'دورس',
    description: 'دورس‌های پنبه توکرکی یقه گرد مناسب استایل روزمره و دانشگاه',
  },
  {
    id: 'hoodie',
    title: 'هودی و اسپرت',
    shortTitle: 'هودی',
    description: 'هودی‌های اورسایز و زیپ‌دار با پارچه ضخیم و تن‌خور راحت',
  },
  {
    id: 'accessories',
    title: 'اکسسوری فصلی',
    shortTitle: 'اکسسوری',
    description: 'ست‌های شال و کلاه بافت برای تکمیل استایل پاییزه و زمستانه',
  },
];
