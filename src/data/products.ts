import type { CategoryId } from './categories';

import knitSweaterImg from '../assets/images/product_knit_sweater_1796736472993.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796736472655.jpg';
import trenchRaincoatImg from '../assets/images/product_trench_raincoat_1796736473025.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796736474561.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796736476132.jpg';
import cardiganKnitSvg from '../assets/images/product_cardigan_knit.svg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';
import hoodedRaincoatSvg from '../assets/images/product_hooded_raincoat.svg';
import zipHoodieSvg from '../assets/images/product_zip_hoodie.svg';
import scarfSetSvg from '../assets/images/product_scarf_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'asin-bomber-petrol',
    title: 'کاپشن بامبر کوتاه زنانه آسین مدل پترولی مات',
    englishModel: 'Asin Petrol Cropped Bomber',
    brandName: 'Asin Wear',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و کاپشن',
    image: bomberJacketImg,
    gallery: [bomberJacketImg, knitSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد فصل',
    bestSellerRank: 1,
    shortDescription:
      'بامبر پاییزه با پارچه ضدباد مات، کشبافت یقه و سرآستین، مناسب استایل اسپرت و کژوال.',
    fullDescription:
      'مدل نمونه بامبر پترولی آسین برای استایل‌های روزمره پاییز و اوایل زمستان طراحی شده است. برش کوتاه و خوش‌فرم روی کمر، آستر لطیف داخلی و زیپ فلزی روان، امکان ست کردن آسان آن را با دورس، بافت و شلوارهای بگ فراهم می‌کند.',
    variants: [
      {
        id: 'bomber-petrol-sm',
        label: 'سبز پترولی · سایز S/M',
        colorName: 'سبز پترولی',
        colorHex: '#0F4054',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 2380000,
        originalPrice: 2690000,
        stock: 9,
        image: bomberJacketImg,
      },
      {
        id: 'bomber-petrol-lxl',
        label: 'سبز پترولی · سایز L/XL',
        colorName: 'سبز پترولی',
        colorHex: '#0F4054',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L / XL (مناسب ۴۲ تا ۴۶)',
        price: 2380000,
        originalPrice: 2690000,
        stock: 5,
        image: bomberJacketImg,
      },
      {
        id: 'bomber-espresso-sm',
        label: 'قهوه‌ای اسپرسو · سایز S/M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A372D',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 2450000,
        stock: 0,
        image: bomberJacketImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'مموری مات ضدباد با آستر پلی‌استر لطیف' },
      { label: 'تن‌خور و برش', value: 'کوتاه و نیمه‌اورسایز با کشبافت پایین تنه' },
      { label: 'فصل مناسب', value: 'پاییز و روزهای معتدل زمستان' },
      { label: 'نحوه بسته شدن', value: 'زیپ فلزی تمام‌قد و دو جیب نقاب‌دار' },
      { label: 'شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد (حداکثر ۳۰ درجه)' },
    ],
    faqs: [
      {
        question: 'آیا روی لباس بافت یا هودی ضخیم هم راحت بسته می‌شود؟',
        answer: 'در صورت تمایل به لایه‌پوشی روی بافت‌های ضخیم، انتخاب سایز L/XL فضای آزاد بیشتری در ناحیه سرشانه ایجاد می‌کند.',
      },
      {
        question: 'وضعیت اطلاعات این محصول چگونه است؟',
        answer: 'تمامی مشخصات، قیمت‌ها و موجودی‌های نمایش‌داده‌شده در این صفحه نمونه‌های طراحی فروشگاه آسین هستند.',
      },
    ],
  },
  {
    id: 'asin-cable-knit',
    title: 'پلیور بافت درشت زنانه آسین طرح گیس‌بافت نود',
    englishModel: 'Asin Oat Cable-Knit Pullover',
    brandName: 'Asin Wear',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و ژاکت',
    image: knitSweaterImg,
    gallery: [knitSweaterImg, cardiganKnitSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بافت گرم و لطیف یقه گرد با نقوش برجسته گیس‌بافت و سرشانه افتاده مناسب روزهای سرد.',
    fullDescription:
      'این پلیور بافت نمونه با نخ نرم و ضدحساسیت، انتخابی کلاسیک و ترندی برای استایل‌های پاییزه و زمستانه است. رنگ کرم جودوسری آن به‌سادگی با پالت رنگی پترولی، مشکی و جین ترکیب می‌شود.',
    variants: [
      {
        id: 'knit-oat-free',
        label: 'کرم جودوسری · فری‌سایز',
        colorName: 'کرم جودوسری',
        colorHex: '#DFD4C5',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (مناسب ۳۶ تا ۴۴)',
        price: 1490000,
        originalPrice: 1750000,
        stock: 14,
        image: knitSweaterImg,
      },
      {
        id: 'knit-mocha-free',
        label: 'موکا روشن · فری‌سایز',
        colorName: 'موکا روشن',
        colorHex: '#A78A74',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (مناسب ۳۶ تا ۴۴)',
        price: 1520000,
        stock: 6,
        image: knitSweaterImg,
      },
    ],
    specs: [
      { label: 'الیاف (نمونه)', value: 'ترکیب اکریلیک لطیف و نخ پشمی بدون پرزدهی سریع' },
      { label: 'نوع بافت', value: 'گیس‌بافت درشت با کشبافت محکم در یقه و مچ' },
      { label: 'قد لباس', value: 'حدود ۶۰ سانتی‌متر (نمونه)' },
      { label: 'نگهداری', value: 'خشک کردن به‌صورت افقی برای حفظ فرم بافت' },
    ],
    faqs: [
      {
        question: 'فری‌سایز این بافت برای چه بازه سایزی مناسب است؟',
        answer: 'در طراحی نمونه، این مدل برای سایزهای ۳۶ تا ۴۴ با تن‌خور آزاد در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'asin-trench-raincoat',
    title: 'بارانی ترنچ‌کت کلاسیک زنانه آسین مدل شنی کمربنددار',
    englishModel: 'Asin Classic Sand Trench Coat',
    brandName: 'Asin Wear',
    categoryId: 'raincoat',
    categoryLabel: 'بارانی و ترنچ‌کت',
    image: trenchRaincoatImg,
    gallery: [trenchRaincoatImg, hoodedRaincoatSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بارانی دو ردیف دکمه با پارچه کتان-گاباردین آب‌گریز، کمربند سگک‌دار و آستر کامل.',
    fullDescription:
      'ترنچ‌کت شنی آسین میان استایل کژوال روزانه و پوشش نیمه‌رسمی پاییزه تعادل می‌سازد. یقه برگردان کلاسیک، کمربند قابل تنظیم و سردوشی‌های دوخته‌شده ظاهر مرتبی در روزهای بارانی می‌سازند.',
    variants: [
      {
        id: 'trench-sand-1',
        label: 'شنی بژ · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'شنی بژ',
        colorHex: '#CBB396',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 2950000,
        originalPrice: 3350000,
        stock: 11,
        image: trenchRaincoatImg,
      },
      {
        id: 'trench-sand-2',
        label: 'شنی بژ · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'شنی بژ',
        colorHex: '#CBB396',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 2950000,
        originalPrice: 3350000,
        stock: 7,
        image: trenchRaincoatImg,
      },
      {
        id: 'trench-olive-1',
        label: 'خاکی زیتونی · سایز ۱',
        colorName: 'خاکی زیتونی',
        colorHex: '#6F735B',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 3050000,
        stock: 4,
        image: trenchRaincoatImg,
      },
    ],
    specs: [
      { label: 'پارچه رویه (نمونه)', value: 'گاباردین کتان با پوشش دفع‌کننده نم باران' },
      { label: 'آستر داخلی', value: 'آستر کامل ساتین مات ضدالکتریسیته' },
      { label: 'قد بارانی', value: 'حدود ۱۰۲ سانتی‌متر (زیر زانو)' },
      { label: 'جزئیات', value: 'کمربند قابل جدا شدن، مچ‌بند دکمه‌دار و دو جیب مورب' },
    ],
    faqs: [
      {
        question: 'آیا برای روزهای بارانی پاییز مناسب است؟',
        answer: 'رویه گاباردین نمونه در برابر بارش خفیف و نم باران پاییزی مقاوم طراحی شده است.',
      },
    ],
  },
  {
    id: 'asin-oversized-hoodie',
    title: 'هودی اورسایز توکرکی دخترانه و زنانه آسین مدل ذغالی پترولی',
    englishModel: 'Asin Heavyweight Fleece Hoodie',
    brandName: 'Asin Wear',
    categoryId: 'hoodie',
    categoryLabel: 'هودی و اسپرت',
    image: oversizedHoodieImg,
    gallery: [oversizedHoodieImg, zipHoodieSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'هودی نخ‌دورس سه‌نخ ضخیم با کلاه دولایه، جیب کانگورویی و سرشانه آزاد برای استایل اسپرت.',
    fullDescription:
      'هودی اورسایز آسین با گرماژ بالا و داخل کرکی نرم، گرمای مطلوبی بدون احساس سنگینی ایجاد می‌کند. بند هم‌رنگ کلاه و کشبافت پهن پایین تنه فرم ایستاده آن را در استفاده مکرر حفظ می‌کند.',
    variants: [
      {
        id: 'hoodie-slate-m',
        label: 'ذغالی پترولی · سایز M',
        colorName: 'ذغالی پترولی',
        colorHex: '#33464D',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'M (قد ۶۸ · دور سینه ۱۱۲)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 19,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-slate-l',
        label: 'ذغالی پترولی · سایز L',
        colorName: 'ذغالی پترولی',
        colorHex: '#33464D',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L (قد ۷۲ · دور سینه ۱۱۸)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 12,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-sand-m',
        label: 'استخوانی گرم · سایز M',
        colorName: 'استخوانی گرم',
        colorHex: '#DED6CC',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'M (قد ۶۸ · دور سینه ۱۱۲)',
        price: 1420000,
        stock: 8,
        image: oversizedHoodieImg,
      },
    ],
    specs: [
      { label: 'نوع پارچه (نمونه)', value: 'دورس سه‌نخ پنبه توکرکی با گرماژ ۳۸۰ گرم' },
      { label: 'کلاه', value: 'کلاه فرم‌دار دولایه با بند هم‌رنگ' },
      { label: 'استایل', value: 'اسپرت و کژوال اورسایز مناسب ست شدن با لگ یا شلوار مام‌فیت' },
    ],
    faqs: [
      {
        question: 'آیا پس از شست‌وشو آبرفت دارد؟',
        answer: 'در پارچه‌های پنبه‌ای شست‌وشو با آب ۳۰ درجه و بدون خشک‌کن حرارتی برای حفظ ابعاد توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'asin-dors-mocha',
    title: 'دورس یقه گرد کژوال زنانه آسین رنگ موکا گرم',
    englishModel: 'Asin Mocha Crewneck Sweatshirt',
    brandName: 'Asin Wear',
    categoryId: 'sweatshirt',
    categoryLabel: 'دورس کژوال',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دورس پنبه لطیف با کشبافت یقه ضخیم و برش آزاد، ایده‌آل برای زیر بارانی و بامبر.',
    fullDescription:
      'دورس یقه گرد آسین یک آیتم پایه و همه‌کاره برای کمد پاییزی است. رنگ موکا گرم آن به‌راحتی زیر ترنچ‌کت شنی یا بامبر پترولی لایه‌پوشی می‌شود و برای استفاده روزمره دانشگاه و پیاده‌روی بسیار راحت است.',
    variants: [
      {
        id: 'dors-mocha-1',
        label: 'موکا گرم · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'موکا گرم',
        colorHex: '#8D725E',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1120000,
        originalPrice: 1290000,
        stock: 15,
        image: dorsSweatshirtImg,
      },
      {
        id: 'dors-mocha-2',
        label: 'موکا گرم · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'موکا گرم',
        colorHex: '#8D725E',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 1120000,
        stock: 10,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای با سطح مات و لطیف' },
      { label: 'نوع یقه', value: 'یقه گرد کشبافت پهن با دوخت تقویتی' },
      { label: 'کاربرد', value: 'استایل کژوال روزمره و لایه‌پوشی زیر کت' },
    ],
    faqs: [
      {
        question: 'آیا داخل دورس کرک دارد؟',
        answer: 'نسخه سه‌نخ توکرکی برای گرمای بیشتر در پاییز و زمستان در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'asin-cardigan-petrol',
    title: 'ژاکت بافت دکمه‌دار کوتاه آسین مدل یقه هفت',
    englishModel: 'Asin Ribbed Knit Cardigan',
    brandName: 'Asin Wear',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و ژاکت',
    image: cardiganKnitSvg,
    gallery: [cardiganKnitSvg, knitSweaterImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کاردیگان بافت راه‌راه ظریف با دکمه‌های چوبی و تن‌خور نیمه‌کوتاه دخترانه.',
    fullDescription:
      'ژاکت دکمه‌دار یقه هفت آسین هم به‌صورت بسته روی تاپ ساده و هم به‌صورت باز روی تی‌شرت سفید قابل استفاده است و برای استایل‌های لایه‌ای پاییزه بسیار پرکاربرد است.',
    variants: [
      {
        id: 'cardigan-petrol-free',
        label: 'آبی پترولی · فری‌سایز',
        colorName: 'آبی پترولی',
        colorHex: '#0F4054',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1340000,
        originalPrice: 1520000,
        stock: 8,
        image: cardiganKnitSvg,
      },
      {
        id: 'cardigan-cream-free',
        label: 'شیری گرم · فری‌سایز',
        colorName: 'شیری گرم',
        colorHex: '#ECE4DA',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1340000,
        stock: 5,
        image: cardiganKnitSvg,
      },
    ],
    specs: [
      { label: 'نوع بافت', value: 'کبریتی لطیف با دکمه‌های طرح چوب' },
      { label: 'قد کاردیگان', value: 'حدود ۵۴ سانتی‌متر (نمونه)' },
      { label: 'فصل مناسب', value: 'اوایل پاییز تا اواخر زمستان' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌ها قابل باز شدن هستند؟',
        answer: 'بله، هر سه دکمه جلوی ژاکت باز می‌شوند و قابلیت پوشیدن به‌صورت رویه‌پوش را دارد.',
      },
    ],
  },
  {
    id: 'asin-puffer-vest',
    title: 'جلیقه پافر پاییزه زنانه آسین یقه ایستاده رنگ نود',
    englishModel: 'Asin Quilted Oat Puffer Vest',
    brandName: 'Asin Wear',
    categoryId: 'bomber',
    categoryLabel: 'بامبر و کاپشن',
    image: pufferVestSvg,
    gallery: [pufferVestSvg, dorsSweatshirtImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پافر سبک پف‌دار با یقه محافظ گردن و الیاف گرم برای پوشیدن روی دورس و هودی.',
    fullDescription:
      'جلیقه پافر نود آسین وزن بسیار سبکی دارد و بدون محدودیت حرکت دست‌ها، گرمای متمرکزی برای بالاتنه روی دورس و بافت‌ها فراهم می‌کند.',
    variants: [
      {
        id: 'puffer-oat-std',
        label: 'نود شنی · فری‌سایز',
        colorName: 'نود شنی',
        colorHex: '#DFD4C8',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۴)',
        price: 1790000,
        originalPrice: 2050000,
        stock: 16,
        image: pufferVestSvg,
      },
    ],
    specs: [
      { label: 'لایه عایق (نمونه)', value: 'الیاف پشم‌شیشه حجیم سبک‌وزن' },
      { label: 'رویه', value: 'مات ضدنفوذ باد با دوخت افقی پهن' },
      { label: 'کاربرد', value: 'ست اسپرت روی هودی، دورس و بافت' },
    ],
    faqs: [
      {
        question: 'چطور با هودی و دورس ست می‌شود؟',
        answer: 'رنگ نود شنی پافر با هودی ذغالی پترولی و دورس موکا تضاد و هماهنگی جذابی می‌سازد.',
      },
    ],
  },
  {
    id: 'asin-hooded-raincoat',
    title: 'بارانی کلاهدار اسپرت آسین مدل بندکمری رنگ سبز یشمی',
    englishModel: 'Asin Urban Hooded Raincoat',
    brandName: 'Asin Wear',
    categoryId: 'raincoat',
    categoryLabel: 'بارانی و ترنچ‌کت',
    image: hoodedRaincoatSvg,
    gallery: [hoodedRaincoatSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'بارانی روزمره کلاهدار با دکمه‌های مخفی، بند تنظیم کمر و جیب‌های نقاب‌دار.',
    fullDescription:
      'اگر به‌دنبال بارانی راحت و اسپرت‌تر از ترنچ‌کت‌های رسمی هستید، مدل کلاهدار سبز یشمی آسین با کمر قابل تنظیم و کلاه کاربردی انتخاب مناسبی برای روزهای بارانی شهر است.',
    variants: [
      {
        id: 'rain-jade-std',
        label: 'سبز یشمی · سایز ۱ و ۲',
        colorName: 'سبز یشمی',
        colorHex: '#356962',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز ۱ (۳۶ تا ۴۲)',
        price: 2290000,
        stock: 9,
        image: hoodedRaincoatSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'پلی‌استر ضدآب با سطح مات' },
      { label: 'کلاه', value: 'کلاه متصل به همراه نقاب و بند تنظیم' },
      { label: 'بسته شدن', value: 'زیپ داخلی به همراه نقاب دکمه‌دار ضدباد' },
    ],
    faqs: [],
  },
  {
    id: 'asin-zip-hoodie',
    title: 'هودی زیپ‌دار اسپرت دخترانه آسین مدل روزمره',
    englishModel: 'Asin Everyday Zip Hoodie',
    brandName: 'Asin Wear',
    categoryId: 'hoodie',
    categoryLabel: 'هودی و اسپرت',
    image: zipHoodieSvg,
    gallery: [zipHoodieSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'سویشرت کلاهدار زیپ‌دار با جیب دوتیکه و پارچه گرم مناسب لایه‌پوشی سریع.',
    fullDescription:
      'هودی زیپ‌دار آسین برای استفاده روزانه، ورزش سبک و روزهای متغیر پاییزی طراحی شده تا به‌راحتی روی تی‌شرت یا زیر پافر پوشیده شود.',
    variants: [
      {
        id: 'zip-teal-m',
        label: 'آبی نفتی · سایز M',
        colorName: 'آبی نفتی',
        colorHex: '#2A5E72',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'M (مناسب ۳۶ تا ۴۰)',
        price: 1450000,
        originalPrice: 1640000,
        stock: 13,
        image: zipHoodieSvg,
      },
      {
        id: 'zip-teal-l',
        label: 'آبی نفتی · سایز L',
        colorName: 'آبی نفتی',
        colorHex: '#2A5E72',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L (مناسب ۴۲ تا ۴۶)',
        price: 1450000,
        stock: 6,
        image: zipHoodieSvg,
      },
    ],
    specs: [
      { label: 'پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای لطیف' },
      { label: 'زیپ', value: 'زیپ تمام‌قد یکپارچه با جیب کانگورویی' },
    ],
    faqs: [],
  },
  {
    id: 'asin-scarf-set',
    title: 'ست شال و کلاه بافت پاییزه آسین دو رنگ هماهنگ',
    englishModel: 'Asin Knit Scarf & Beanie Set',
    brandName: 'Asin Wear',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری فصلی',
    image: scarfSetSvg,
    gallery: [scarfSetSvg],
    hasVariants: false,
    shortDescription:
      'ست هماهنگ کلاه بافت پترولی و شال ریشه‌دار نود برای تکمیل استایل زمستانه.',
    fullDescription:
      'ست شال و کلاه بافت آسین با ترکیب دو رنگ اصلی برند طراحی شده تا کنار بارانی، بامبر یا پلیور بافت استایل پاییزه و زمستانه شما را کامل کند.',
    variants: [
      {
        id: 'scarf-set-std',
        label: 'پترولی و کرم نود · تک‌سایز',
        colorName: 'پترولی و نود',
        colorHex: '#0F4054',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'تک‌سایز استاندارد',
        price: 780000,
        originalPrice: 920000,
        stock: 22,
        image: scarfSetSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'یک عدد شال بافت ریشه‌دار + یک عدد کلاه بافت لبه‌برگردان' },
      { label: 'الیاف (نمونه)', value: 'بافت نرم اکریلیک ضدحساسیت' },
      { label: 'ابعاد شال', value: 'حدود ۱۸۰ × ۳۵ سانتی‌متر (نمونه)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
