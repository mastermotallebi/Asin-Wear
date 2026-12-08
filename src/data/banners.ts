import type { CategoryId } from './categories';

import heroAutumnImg from '../assets/images/hero_autumn_fashion_1796736472388.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1796736472993.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796736472655.jpg';
import trenchRaincoatImg from '../assets/images/product_trench_raincoat_1796736473025.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796736474561.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796736476132.jpg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';
import scarfSetSvg from '../assets/images/product_scarf_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-autumn-edit',
    eyebrow: 'کالکشن پاییز و زمستان آسین',
    title: 'استایل لایه‌ای با بافت و بامبر',
    subtitle: 'ترکیب کاپشن بامبر پترولی و پلیورهای گیس‌بافت گرم برای استایل روزمره دخترانه و زنانه',
    ctaLabel: 'مشاهده بامبر پترولی',
    targetProductId: 'asin-bomber-petrol',
    image: heroAutumnImg,
    gradientBg: 'from-[#062b3b] via-[#083c52] to-[#12516b]',
  },
  {
    id: 'slide-raincoat',
    eyebrow: 'پوشاک روزهای بارانی',
    title: 'ترنچ‌کت و بارانی‌های کلاسیک',
    subtitle: 'مدل‌های کمربنددار شنی و بارانی‌های کلاهدار اسپرت با پارچه مقاوم در برابر نم باران',
    ctaLabel: 'بررسی بارانی‌ها',
    targetProductId: 'asin-trench-raincoat',
    image: trenchRaincoatImg,
    gradientBg: 'from-[#083c52] via-[#134c63] to-[#2c4f5e]',
  },
  {
    id: 'slide-fleece',
    eyebrow: 'راحتی در استایل اسپرت',
    title: 'هودی‌های اورسایز و دورس سه‌نخ',
    subtitle: 'رنگ‌های نود، موکا و ذغالی پترولی با بافت نرم توکرکی برای روزهای سرد',
    ctaLabel: 'مشاهده هودی و دورس',
    targetCategory: 'hoodie',
    image: oversizedHoodieImg,
    gradientBg: 'from-[#062b3b] via-[#0f455c] to-[#083c52]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-knit',
    tag: 'گرمای لطیف',
    title: 'بافت و کاردیگان',
    subtitle: 'طرح‌های گیس‌بافت و کبریتی',
    categoryId: 'knitwear',
    image: knitSweaterImg,
    surfaceGradient: 'from-[#062d3d] via-[#083c52] to-[#13516b]',
  },
  {
    id: 'quad-bomber',
    tag: 'استریت استایل',
    title: 'بامبر و پافر فصلی',
    subtitle: 'برش‌های کوتاه و ترندی',
    categoryId: 'bomber',
    image: pufferVestSvg,
    surfaceGradient: 'from-[#083c52] via-[#0f4c66] to-[#195c78]',
  },
  {
    id: 'quad-raincoat',
    tag: 'پاییز بارانی',
    title: 'بارانی و ترنچ‌کت',
    subtitle: 'کلاسیک کمربنددار و کلاهدار',
    categoryId: 'raincoat',
    image: trenchRaincoatImg,
    surfaceGradient: 'from-[#3a312a] via-[#282d33] to-[#083c52]',
  },
  {
    id: 'quad-fleece',
    tag: 'اسپرت و کژوال',
    title: 'هودی، دورس و ست',
    subtitle: 'پنبه توکرکی روزمره',
    categoryId: 'accessories',
    image: scarfSetSvg,
    surfaceGradient: 'from-[#062d3d] via-[#0d445b] to-[#155570]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-knit', name: 'Knitwear Edit', subtitle: 'بافت‌های درشت پاییزه' },
  { id: 'c-bomber', name: 'Urban Bomber', subtitle: 'بامبرهای کوتاه اسپرت' },
  { id: 'c-trench', name: 'Rain & Trench', subtitle: 'بارانی و ترنچ‌کت کلاسیک' },
  { id: 'c-hoodie', name: 'Oversized Fleece', subtitle: 'هودی‌های ضخیم توکرکی' },
  { id: 'c-dors', name: 'Daily Crewneck', subtitle: 'دورس‌های کژوال روزمره' },
  { id: 'c-layer', name: 'Winter Layering', subtitle: 'ست‌های پاییز و زمستان' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-petrol', name: 'Petrol & Oat', subtitle: 'پالت رنگی منتخب آسین' },
  { id: 'c-sport', name: 'Sport Chic', subtitle: 'استایل راحت دانشگاه و شهر' },
  { id: 'c-cotton', name: 'Soft Cotton', subtitle: 'الیاف پنبه‌ای خوش‌تن‌خور' },
  { id: 'c-puffer', name: 'Quilted Warmth', subtitle: 'پافر و جلیقه سبک' },
  { id: 'c-casual', name: 'Casual Mood', subtitle: 'ترندهای روز پوشاک زنانه' },
  { id: 'c-asin', name: 'Asin Wear', subtitle: 'انتخاب اختصاصی فصل سرد' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bomber-knit',
    title: 'کاپشن بامبر و پلیورهای بافت',
    subtitle: 'لایه‌پوشی گرم و خوش‌فرم برای روزهای سرد پاییز',
    categoryId: 'bomber',
    image: bomberJacketImg,
  },
  {
    id: 'spot-dors-hoodie',
    title: 'دورس‌های کژوال و هودی اسپرت',
    subtitle: 'رنگ‌های خنثی و گرم با پارچه سه‌نخ نرم',
    categoryId: 'sweatshirt',
    image: dorsSweatshirtImg,
  },
];
