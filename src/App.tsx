/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ChefHat,
  Sparkles,
  Clock,
  Flame,
  Lightbulb,
  Heart,
  Copy,
  Check,
  RefreshCw,
  Utensils,
  Plus,
  Trash2,
  Globe,
  Palette,
  Activity,
  Zap,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MacroInfo {
  protein: string;
  carbs: string;
  fat: string;
  proteinPercent: number;
  carbsPercent: number;
  fatPercent: number;
}

interface Recipe {
  recipeName: string;
  cuisineType: string;
  prepCookTime: string;
  caloriesPerServing: string;
  goalFit: string;
  macros: MacroInfo;
  instructions: string[];
  optionalTip: string;
}

interface RecipeResponse {
  recipes: Recipe[];
  chefNote: string;
}

interface CountryOption {
  code: string;
  name: string;
  flag: string;
  language: string;
  isRtl?: boolean;
}

const COUNTRIES: CountryOption[] = [
  { code: 'US', name: 'USA', flag: '🇺🇸', language: 'English' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', language: 'Urdu / Roman Urdu', isRtl: true },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', language: 'Arabic', isRtl: true },
  { code: 'IN', name: 'India', flag: '🇮🇳', language: 'Hindi' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', language: 'Spanish' },
  { code: 'FR', name: 'France', flag: '🇫🇷', language: 'French' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', language: 'German' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', language: 'Turkish' },
  { code: 'CN', name: 'China', flag: '🇨🇳', language: 'Chinese' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', language: 'Japanese' },
  { code: 'KR', name: 'Korea', flag: '🇰🇷', language: 'Korean' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', language: 'Portuguese' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', language: 'Italian' },
  { code: 'RU', name: 'Russia', flag: '🇷🇺', language: 'Russian' },
];

const THEMES = [
  { id: 'purple', name: 'Purple & White', previewBg: 'bg-purple-600' },
  { id: 'sky', name: 'Pure White & Sky', previewBg: 'bg-sky-600' },
  { id: 'mint', name: 'Fresh Mint', previewBg: 'bg-emerald-600' },
  { id: 'rose', name: 'Rose & Cream', previewBg: 'bg-rose-600' },
  { id: 'midnight', name: 'Midnight Dark', previewBg: 'bg-slate-900' },
];

const PRESET_CUSTOM_COLORS = ['#7C3AED', '#2563EB', '#059669', '#E11D48', '#D97706', '#0284C7', '#4F46E5'];

const THEME_STYLES: Record<string, {
  headerBg: string;
  bodyBg: string;
  cardBg: string;
  primaryBtn: string;
  accentColor: string;
  pillBg: string;
  activePill: string;
}> = {
  purple: {
    headerBg: 'bg-white/95 border-purple-100 text-slate-900 shadow-xs',
    bodyBg: 'bg-gradient-to-br from-purple-50 via-white to-indigo-50/50 text-slate-800',
    cardBg: 'bg-white border-purple-100 text-slate-900 shadow-xl shadow-purple-900/5',
    primaryBtn: 'bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white shadow-lg shadow-purple-600/30',
    accentColor: 'text-purple-600',
    pillBg: 'bg-purple-50 text-purple-900 border-purple-200/80',
    activePill: 'bg-purple-600 text-white shadow-md',
  },
  sky: {
    headerBg: 'bg-white/95 border-sky-100 text-slate-900 shadow-xs',
    bodyBg: 'bg-gradient-to-br from-sky-50 via-white to-blue-50/50 text-slate-800',
    cardBg: 'bg-white border-sky-100 text-slate-900 shadow-xl shadow-sky-900/5',
    primaryBtn: 'bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-lg shadow-sky-600/30',
    accentColor: 'text-sky-600',
    pillBg: 'bg-sky-50 text-sky-900 border-sky-200/80',
    activePill: 'bg-sky-600 text-white shadow-md',
  },
  mint: {
    headerBg: 'bg-white/95 border-emerald-100 text-slate-900 shadow-xs',
    bodyBg: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50/50 text-slate-800',
    cardBg: 'bg-white border-emerald-100 text-slate-900 shadow-xl shadow-emerald-900/5',
    primaryBtn: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/30',
    accentColor: 'text-emerald-600',
    pillBg: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    activePill: 'bg-emerald-600 text-white shadow-md',
  },
  rose: {
    headerBg: 'bg-white/95 border-rose-100 text-slate-900 shadow-xs',
    bodyBg: 'bg-gradient-to-br from-rose-50 via-white to-pink-50/50 text-slate-800',
    cardBg: 'bg-white border-rose-100 text-slate-900 shadow-xl shadow-rose-900/5',
    primaryBtn: 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-lg shadow-rose-600/30',
    accentColor: 'text-rose-600',
    pillBg: 'bg-rose-50 text-rose-900 border-rose-200/80',
    activePill: 'bg-rose-600 text-white shadow-md',
  },
  midnight: {
    headerBg: 'bg-slate-900/95 border-slate-800 text-white shadow-xs',
    bodyBg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100',
    cardBg: 'bg-slate-900/95 border-slate-800/80 text-slate-100 shadow-2xl shadow-black/50',
    primaryBtn: 'bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white shadow-lg shadow-rose-600/30',
    accentColor: 'text-rose-400',
    pillBg: 'bg-slate-800 text-slate-300 border-slate-700',
    activePill: 'bg-indigo-600 text-white shadow-md',
  },
  custom: {
    headerBg: 'bg-white/95 border-slate-200 text-slate-900 shadow-xs',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'bg-white border-slate-200 text-slate-900 shadow-xl shadow-slate-900/5',
    primaryBtn: 'text-white shadow-lg',
    accentColor: 'text-slate-900',
    pillBg: 'bg-slate-100 text-slate-800 border-slate-200',
    activePill: 'text-white shadow-md',
  },
};

// UI translations dictionary for supported languages
const UI_TEXT: Record<string, Record<string, string>> = {
  English: {
    title: 'PantryPulse',
    subtitle: 'Global Smart Recipe & Diet Planner',
    heroBadge: '✨ Open Kitchen • Cook Anything You Crave',
    heroHeading: 'Cook Anything You Crave — From Pantry to Plate',
    heroDesc: 'Type any specific dish name (e.g. Chicken Karahi, Sushi Bowl), a mood/vibe, or random fridge ingredients. PantryPulse generates executive recipes instantly.',
    recipesTab: 'Recipes',
    savedTab: 'Saved Recipes',
    quickPresets: 'Quick Culinary Inspirations:',
    ingredientsLabel: "What's on your mind or in your kitchen?",
    ingredientsPlaceholder: 'e.g., Chicken Karahi, cozy rainy day comfort, or 3 eggs, tomato, roti...',
    quickChips: 'Quick Tap Ingredients & Cravings:',
    cuisineLabel: 'Cuisine Style',
    goalLabel: 'Dietary Goal',
    spiceLabel: 'Spice Level',
    optionCountLabel: 'Menu Style / Options',
    optionalToggle: 'Allow 1 Optional Upgrade Item',
    generateBtn: 'Cook This! 🍳',
    generating: 'Crafting your culinary menu...',
    instructions: 'Step-by-Step Instructions:',
    optionalTip: 'Pro Chef Tip:',
    copyRecipe: 'Copy Recipe',
    copied: 'Copied!',
    chefNote: "Executive Chef's Note 👨‍🍳",
    noSaved: 'No saved recipes yet',
    noSavedDesc: 'Click the heart icon on any generated recipe card to save it here for future cooking.',
  },
  'Urdu / Roman Urdu': {
    title: 'PantryPulse',
    subtitle: 'Global Smart Recipe & Diet Planner',
    heroBadge: '✨ اوپن کچن • جو دل کرے پکائیں',
    heroHeading: 'کوئی بھی ڈش، فرمائش یا بچا ہوا سامان یہاں لکھیں',
    heroDesc: 'چکن کڑاہی ہو، سشی باؤل یا فریج کی چند چیزیں—ہم آپ کے لیے بہترین ریسیپی تیار کرتے ہیں۔',
    recipesTab: 'ریسیپیز',
    savedTab: 'محفوظ شدہ ریسیپیز',
    quickPresets: 'فوری فرمائشیں:',
    ingredientsLabel: 'آج کیا پکانا ہے یا فریج میں کیا ہے؟',
    ingredientsPlaceholder: 'مثلاً: Chicken Karahi, 3 anday, tamatar, roti',
    quickChips: 'فوری کلک آئٹمز:',
    cuisineLabel: 'کزن اسٹائل',
    goalLabel: 'ڈائٹری گول',
    spiceLabel: 'مرچ کی سطح',
    optionCountLabel: 'آپشنز کی تعداد',
    optionalToggle: '1 اضافی آپشن کی اجازت دیں',
    generateBtn: 'پکانا شروع کریں! 🍳',
    generating: 'شاندار مینو تیار ہو رہا ہے...',
    instructions: 'مرحلہ وار ہدایات:',
    optionalTip: 'پرو شیف ٹپ:',
    copyRecipe: 'کاپی کریں',
    copied: 'کاپی ہو گیا!',
    chefNote: 'شیف کا خاص مشورہ 👨‍🍳',
    noSaved: 'کوئی محفوظ ریسیپی نہیں ہے',
    noSavedDesc: 'کسی بھی ریسیپی کارڈ پر دل کے آئیکن پر کلک کر کے اسے یہاں محفوظ کریں۔',
  },
  Arabic: {
    title: 'PantryPulse',
    subtitle: 'Global Smart Recipe & Diet Planner',
    heroBadge: '✨ مطبخ مفتوح • اطبخ أي شيء تشتهيه',
    heroHeading: 'اطبخ أي طبق أو وصفة تخطر على بالك فوراً',
    heroDesc: 'اكتب اسم أي طبق (مثل كبسة، سوشي) أو المكونات المتوفرة لديك للحصول على وصفات فاخرة.',
    recipesTab: 'الوصفات',
    savedTab: 'الوصفات المحفوظة',
    quickPresets: 'إلهام الطهي السريع:',
    ingredientsLabel: 'ماذا ترغب في طبخه اليوم؟',
    ingredientsPlaceholder: 'مثال: دجاج كاري، بيض، طماطم، خبز',
    quickChips: 'مكونات سريعة:',
    cuisineLabel: 'المطبخ',
    goalLabel: 'الهدف الغذائي',
    spiceLabel: 'مستوى التوابل',
    optionCountLabel: 'خيارات القائمة',
    optionalToggle: 'السماح بمكون إضافي اختياري',
    generateBtn: 'ابدأ الطبخ! 🍳',
    generating: 'جاري ابتكار الوصفات...',
    instructions: 'خطوات التحضير خطوة بخطوة:',
    optionalTip: 'نصيحة الشيف:',
    copyRecipe: 'نسخ الوصفة',
    copied: 'تم النسخ!',
    chefNote: 'ملاحظة الشيف 👨‍🍳',
    noSaved: 'لا توجد وصفات محفوظة بعد',
    noSavedDesc: 'انقر على أيقونة القلب في أي بطاقة وصفة لحفظها هنا.',
  },
};

const COMMON_INGREDIENTS = [
  'Chicken Karahi',
  'Sushi Bowl',
  'Eggs',
  'Chicken',
  'Tomato',
  'Onion',
  'Leftover Roti',
  'Rice',
  'Pasta',
  'Avocado',
  'Yogurt',
  'Cheese',
  'Potatoes',
  'Garlic',
];

const CUISINE_REGIONS = [
  'Global Mix',
  'American / USA',
  'Desi / South Asian',
  'Mediterranean',
  'Italian',
  'Mexican',
  'East Asian',
  'Middle Eastern',
];

const GOALS = [
  'Quick Meal',
  'Weight Loss',
  'High Protein',
  'Keto / Low Carb',
  'Budget Friendly',
  'Any Goal',
];

const SPICE_LEVELS = ['Mild', 'Medium', 'Spicy'];

const OPTION_COUNTS = [
  { id: '2', label: '2 Recipe Options' },
  { id: '3', label: '3-Course Variety Menu' },
  { id: '1', label: '1 Deep Master Guide' },
];

const PRESETS = [
  {
    name: '🥘 Desi Chicken Karahi',
    ingredients: 'Chicken, fresh tomatoes, green chilies, ginger garlic paste, cooking oil, spices',
    goal: 'Any Goal',
    cuisine: 'Desi / South Asian',
  },
  {
    name: '🍣 Salmon or Tofu Sushi Bowl',
    ingredients: 'Cooked rice, avocado, cucumber, soy sauce, sesame oil, nori flakes',
    goal: 'High Protein',
    cuisine: 'East Asian',
  },
  {
    name: '🍳 Ultimate Diner Breakfast',
    ingredients: '3 eggs, toast, butter, potatoes, black pepper, cheese',
    goal: 'Quick Meal',
    cuisine: 'American / USA',
  },
  {
    name: '🍝 Creamy Garlic Pasta',
    ingredients: 'Pasta, garlic, butter, milk or cream, cheese, black pepper',
    goal: 'Budget Friendly',
    cuisine: 'Italian',
  },
];

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRIES[0]);
  const [activeTheme, setActiveTheme] = useState('purple');
  const [customColor, setCustomColor] = useState('#7C3AED');
  const [ingredients, setIngredients] = useState('');
  const [cuisineRegion, setCuisineRegion] = useState('Global Mix');
  const [goal, setGoal] = useState('Any Goal');
  const [spiceLevel, setSpiceLevel] = useState('Medium');
  const [optionCount, setOptionCount] = useState('2');
  const [allowOptional, setAllowOptional] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<RecipeResponse | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [activeTab, setActiveTab] = useState<'generator' | 'favorites'>('generator');
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load favorites & preferences from localStorage
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('pantrypulse_favorites');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      const savedTheme = localStorage.getItem('pantrypulse_theme');
      if (savedTheme && (THEME_STYLES[savedTheme] || savedTheme === 'custom')) {
        setActiveTheme(savedTheme);
      } else {
        setActiveTheme('purple');
      }
      const savedCustom = localStorage.getItem('pantrypulse_custom_color');
      if (savedCustom) setCustomColor(savedCustom);

      const savedCountry = localStorage.getItem('pantrypulse_country');
      if (savedCountry) {
        const found = COUNTRIES.find((c) => c.code === savedCountry);
        if (found) setSelectedCountry(found);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowThemeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleThemeChange = (themeId: string) => {
    setActiveTheme(themeId);
    localStorage.setItem('pantrypulse_theme', themeId);
    setShowThemeDropdown(false);
  };

  const handleCustomColorChange = (color: string) => {
    setCustomColor(color);
    setActiveTheme('custom');
    localStorage.setItem('pantrypulse_custom_color', color);
    localStorage.setItem('pantrypulse_theme', 'custom');
  };

  const handleCountryChange = (country: CountryOption) => {
    setSelectedCountry(country);
    localStorage.setItem('pantrypulse_country', country.code);
  };

  const toggleFavorite = (recipe: Recipe) => {
    try {
      const exists = favorites.some((f) => f.recipeName === recipe.recipeName);
      let updated: Recipe[];
      if (exists) {
        updated = favorites.filter((f) => f.recipeName !== recipe.recipeName);
      } else {
        updated = [recipe, ...favorites];
      }
      setFavorites(updated);
      localStorage.setItem('pantrypulse_favorites', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddIngredient = (item: string) => {
    if (!ingredients.trim()) {
      setIngredients(item);
    } else if (!ingredients.toLowerCase().includes(item.toLowerCase())) {
      setIngredients(`${ingredients.trim()}, ${item}`);
    }
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!ingredients.trim()) {
      setError('Please enter a dish name, craving, or ingredients first!');
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch('/api/generate-recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients,
          goal,
          cuisineRegion,
          spiceLevel,
          allowOptional,
          country: selectedCountry.name,
          language: selectedCountry.language,
          optionCount,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to generate recipes');
      }

      setData(json);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please check API key in Settings > Secrets.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyRecipe = (recipe: Recipe, index: number) => {
    const text = `${recipe.recipeName} (${recipe.cuisineType})\nPrep & Cook: ${recipe.prepCookTime} | Calories: ${recipe.caloriesPerServing} | Fit: ${recipe.goalFit}\nMacros - Protein: ${recipe.macros.protein}, Carbs: ${recipe.macros.carbs}, Fat: ${recipe.macros.fat}\n\nInstructions:\n${recipe.instructions
      .map((step, i) => `${i + 1}. ${step}`)
      .join('\n')}\n\nPro Chef Tip: ${recipe.optionalTip}`;

    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const loadPreset = (preset: (typeof PRESETS)[0]) => {
    setIngredients(preset.ingredients);
    setGoal(preset.goal);
    setCuisineRegion(preset.cuisine);
    setActiveTab('generator');
  };

  // Get translations for current language (default English-first unless user switches country)
  const isDefaultEnglish = selectedCountry.code === 'US';
  const t = isDefaultEnglish ? UI_TEXT['English'] : (UI_TEXT[selectedCountry.language] || UI_TEXT['English']);
  const isRtl = selectedCountry.isRtl;

  // Theme styles configuration
  const themeStyles = THEME_STYLES[activeTheme] || THEME_STYLES.purple;
  const customPrimaryStyle = activeTheme === 'custom' ? { backgroundColor: customColor } : {};
  const currentAccent = activeTheme === 'custom' ? customColor : '#7C3AED';

  return (
    <div className={`min-h-screen ${themeStyles.bodyBg} font-sans pb-16 transition-colors duration-300 overflow-x-hidden`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top Header - ONE clean single row */}
      <header className={`sticky top-0 z-45 backdrop-blur-md border-b ${themeStyles.headerBg} transition-colors duration-300`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Left side: Logo + PantryPulse + sleek single-line pill badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg relative overflow-hidden shrink-0"
              style={{ backgroundColor: currentAccent }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
              <svg className="w-5 h-5 relative z-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 8a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8z" />
                <path d="M8 11v1a4 4 0 0 0 8 0v-1" />
                <path d="M9 14l6 4M15 14l-6 4" />
                <path d="M3 20h3l2-3 2 5 2-4h2l2 2h3" />
              </svg>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg md:text-xl font-black tracking-tight font-serif-display">PantryPulse</h1>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/25 shrink-0 whitespace-nowrap">
                Global Kitchen AI
              </span>
            </div>
          </div>

          {/* Right side: "Recipes" & Favorites counter + Compact "Theme & Colors" dropdown button + Language selector */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Navigation Tabs */}
            <div className="hidden sm:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-xl border border-black/10 dark:border-white/10">
              <button
                onClick={() => setActiveTab('generator')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'generator'
                    ? activeTheme === 'custom'
                      ? 'text-white shadow-xs'
                      : themeStyles.activePill
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={activeTab === 'generator' && activeTheme === 'custom' ? { backgroundColor: customColor } : undefined}
              >
                🍳 {t.recipesTab}
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  activeTab === 'favorites'
                    ? activeTheme === 'custom'
                      ? 'text-white shadow-xs'
                      : themeStyles.activePill
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={activeTab === 'favorites' && activeTheme === 'custom' ? { backgroundColor: customColor } : undefined}
              >
                <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                <span>({favorites.length})</span>
              </button>
            </div>

            {/* Compact Theme & Colors Dropdown Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowThemeDropdown(!showThemeDropdown)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 flex items-center gap-1.5 hover:bg-black/10 dark:hover:bg-white/20 transition-all cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5 opacity-70" />
                <span className="hidden md:inline">Theme & Colors</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>

              {/* Theme Dropdown Menu */}
              {showThemeDropdown && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 z-50 space-y-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Preset Themes:</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {THEMES.map((th) => (
                        <button
                          key={th.id}
                          onClick={() => handleThemeChange(th.id)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold text-left transition-all flex items-center gap-2 ${
                            activeTheme === th.id
                              ? 'bg-purple-600 text-white font-bold shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full ${th.previewBg} shrink-0`} />
                          <span className="truncate">{th.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Custom Color Picker:</p>
                    <div className="flex items-center gap-2 mb-2">
                      <input
                        type="color"
                        value={customColor}
                        onChange={(e) => handleCustomColorChange(e.target.value)}
                        className="w-8 h-8 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <span className="text-xs font-mono font-bold uppercase">{customColor}</span>
                    </div>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {PRESET_CUSTOM_COLORS.map((col) => (
                        <button
                          key={col}
                          onClick={() => handleCustomColorChange(col)}
                          className="w-5 h-5 rounded-full border-2 border-white shadow-xs hover:scale-110 shrink-0"
                          style={{ backgroundColor: col }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Language / Country Selector */}
            <div className="relative flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 opacity-70" />
              <select
                value={selectedCountry.code}
                onChange={(e) => {
                  const found = COUNTRIES.find((c) => c.code === e.target.value);
                  if (found) handleCountryChange(found);
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 outline-none cursor-pointer"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code} className="bg-slate-900 text-white">
                    {c.flag} {c.code} ({c.name})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 pt-10 md:pt-16">
        {activeTab === 'generator' ? (
          <>
            {/* Joyful, Unique Front / Hero Experience with Chef Hero Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-7 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold mb-4 shadow-xs"
                  style={
                    activeTheme === 'custom'
                      ? { backgroundColor: `${customColor}15`, color: customColor, border: `1px solid ${customColor}40` }
                      : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED', border: '1px solid rgba(124, 58, 237, 0.2)' }
                  }
                >
                  <Sparkles className="w-3.5 h-3.5" /> {t.heroBadge}
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 font-serif-display leading-[1.12]">
                  {t.heroHeading}
                </h2>
                <p className="text-sm md:text-base opacity-80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {t.heroDesc}
                </p>
              </motion.div>

              {/* Hero Section Chef Photo Visual Banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="lg:col-span-5 relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 group">
                  <img
                    src="/src/assets/images/chef_hero_bowl_1796581563384.jpg"
                    alt="Professional Chef Refining Gourmet Grain Bowl"
                    className="w-full h-[240px] md:h-[260px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex items-end p-5">
                    <div className="text-white">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-orange-500 text-white mb-1 inline-block">
                        Open Kitchen Studio
                      </span>
                      <p className="text-xs font-bold text-slate-100">Precision Culinary Art & Nutrition AI</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Region Pills moved cleanly out of sticky header right above Quick Culinary Inspirations */}
            <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold uppercase tracking-wider opacity-60 shrink-0">Regions:</span>
              {COUNTRIES.map((c) => (
                <button
                  key={c.code}
                  onClick={() => handleCountryChange(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all border ${
                    selectedCountry.code === c.code
                      ? 'bg-purple-600 text-white border-purple-700 shadow-xs'
                      : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.code}</span>
                  <span className="opacity-70 text-[10px]">({c.name})</span>
                </button>
              ))}
            </div>

            {/* Quick Culinary Presets */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2.5">
                {t.quickPresets}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => loadPreset(preset)}
                    className={`p-3 text-left rounded-2xl border transition-all ${themeStyles.cardBg} hover:scale-[1.02]`}
                  >
                    <span className="block text-xs font-bold mb-0.5 truncate">{preset.name}</span>
                    <span className="block text-[10px] opacity-60 truncate">{preset.cuisine}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Dashboard Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-3xl p-6 md:p-8 border ${themeStyles.cardBg} mb-10`}
            >
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Utensils
                        className="w-4 h-4"
                        style={activeTheme === 'custom' ? { color: customColor } : { color: '#7C3AED' }}
                      />
                      {t.ingredientsLabel}
                    </span>
                    <span className="text-xs opacity-60">{selectedCountry.language}</span>
                  </label>
                  <textarea
                    rows={3}
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder={t.ingredientsPlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:ring-2 outline-none transition-all text-sm md:text-base"
                  />
                </div>

                {/* Quick Tap Ingredient Chips */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2">
                    {t.quickChips}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {COMMON_INGREDIENTS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleAddIngredient(item)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${themeStyles.pillBg}`}
                      >
                        <Plus
                          className="w-3 h-3"
                          style={activeTheme === 'custom' ? { color: customColor } : undefined}
                        />
                        <span>{item}</span>
                      </button>
                    ))}
                    {ingredients && (
                      <button
                        type="button"
                        onClick={() => setIngredients('')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20 transition-all ml-auto"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Advanced Selectors Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-black/10 dark:border-white/10">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" /> {t.cuisineLabel}:
                    </label>
                    <select
                      value={cuisineRegion}
                      onChange={(e) => setCuisineRegion(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-xs font-bold outline-none"
                    >
                      {CUISINE_REGIONS.map((c) => (
                        <option key={c} value={c} className="bg-slate-900 text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> {t.goalLabel}:
                    </label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-xs font-bold outline-none"
                    >
                      {GOALS.map((g) => (
                        <option key={g} value={g} className="bg-slate-900 text-white">
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" /> {t.spiceLabel}:
                    </label>
                    <select
                      value={spiceLevel}
                      onChange={(e) => setSpiceLevel(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-xs font-bold outline-none"
                    >
                      {SPICE_LEVELS.map((s) => (
                        <option key={s} value={s} className="bg-slate-900 text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> {t.optionCountLabel}:
                    </label>
                    <select
                      value={optionCount}
                      onChange={(e) => setOptionCount(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-xs font-bold outline-none"
                    >
                      {OPTION_COUNTS.map((o) => (
                        <option key={o.id} value={o.id} className="bg-slate-900 text-white">
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Upgrade Toggle */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-semibold opacity-80">{t.optionalToggle}</span>
                  <button
                    type="button"
                    onClick={() => setAllowOptional(!allowOptional)}
                    className="w-12 h-6 rounded-full transition-colors relative p-1"
                    style={{
                      backgroundColor: allowOptional
                        ? activeTheme === 'custom'
                          ? customColor
                          : '#7C3AED'
                        : '#94A3B8',
                    }}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        allowOptional ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 rounded-2xl ${themeStyles.primaryBtn} font-black text-base transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer`}
                  style={customPrimaryStyle}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>{t.generating}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>{t.generateBtn}</span>
                    </>
                  )}
                </button>
              </form>

              {error && (
                <div className="mt-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-sm font-semibold">
                  {error}
                </div>
              )}
            </motion.div>

            {/* Loading Skeletons */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {[1, 2].map((i) => (
                  <div key={i} className={`rounded-3xl p-6 border ${themeStyles.cardBg} animate-pulse space-y-4`}>
                    <div className="h-6 bg-black/10 dark:bg-white/10 rounded-lg w-3/4"></div>
                    <div className="h-4 bg-black/10 dark:bg-white/10 rounded w-1/2"></div>
                    <div className="h-20 bg-black/5 dark:bg-white/5 rounded-xl"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Recipe Output Results */}
            <AnimatePresence>
              {data && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8 mb-16"
                >
                  {/* Chef Note Banner */}
                  {data.chefNote && (
                    <div
                      className="p-6 rounded-3xl text-white shadow-2xl flex items-start gap-4"
                      style={
                        activeTheme === 'custom'
                          ? { backgroundColor: customColor }
                          : { background: 'linear-gradient(to right, #7C3AED, #4F46E5)' }
                      }
                    >
                      <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-xs">
                        <ChefHat className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base mb-1">{t.chefNote}</h4>
                        <p className="text-white/90 text-sm leading-relaxed">{data.chefNote}</p>
                      </div>
                    </div>
                  )}

                  {/* Recipe Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.recipes.map((recipe, index) => {
                      const isFavorite = favorites.some((f) => f.recipeName === recipe.recipeName);
                      return (
                        <div
                          key={index}
                          className={`rounded-3xl border ${themeStyles.cardBg} p-6 flex flex-col justify-between transition-all hover:scale-[1.01]`}
                        >
                          <div>
                            {/* Header */}
                            <div className="flex items-start justify-between gap-3 mb-4">
                              <div>
                                <span
                                  className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-2"
                                  style={
                                    activeTheme === 'custom'
                                      ? { backgroundColor: `${customColor}20`, color: customColor }
                                      : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED' }
                                  }
                                >
                                  {recipe.cuisineType}
                                </span>
                                <h3 className="text-xl font-black leading-snug font-serif-display">{recipe.recipeName}</h3>
                              </div>
                              <button
                                onClick={() => toggleFavorite(recipe)}
                                className={`p-2.5 rounded-2xl transition-all ${
                                  isFavorite
                                    ? 'bg-rose-500/20 text-rose-500'
                                    : 'bg-black/5 dark:bg-white/10 opacity-70 hover:opacity-100 hover:text-rose-500'
                                }`}
                                title={isFavorite ? 'Remove from saved' : 'Save recipe'}
                              >
                                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500' : ''}`} />
                              </button>
                            </div>

                            {/* Meta Badges (Time & Calories) */}
                            <div className="flex flex-wrap items-center gap-2 mb-5">
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 font-mono-nums">
                                <Clock className="w-3.5 h-3.5 text-orange-500" />
                                {recipe.prepCookTime}
                              </span>
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono-nums">
                                <Flame className="w-3.5 h-3.5 text-emerald-500" />
                                {recipe.caloriesPerServing}
                              </span>
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                                {recipe.goalFit}
                              </span>
                            </div>

                            {/* Macro Breakdown Bars */}
                            {recipe.macros && (
                              <div className="mb-6 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 space-y-2.5 font-mono-nums">
                                <div className="flex items-center justify-between text-xs font-bold">
                                  <span className="flex items-center gap-1 opacity-70">
                                    <Activity className="w-3.5 h-3.5" /> Estimated Macros
                                  </span>
                                  <div className="flex gap-3">
                                    <span className="text-rose-500">P: {recipe.macros.protein}</span>
                                    <span className="text-amber-500">C: {recipe.macros.carbs}</span>
                                    <span className="text-sky-500">F: {recipe.macros.fat}</span>
                                  </div>
                                </div>
                                <div className="flex h-2 rounded-full overflow-hidden bg-black/10 dark:bg-white/10 gap-0.5">
                                  <div
                                    className="bg-rose-500 rounded-l-full"
                                    style={{ width: `${recipe.macros.proteinPercent}%` }}
                                    title={`Protein: ${recipe.macros.protein}`}
                                  />
                                  <div
                                    className="bg-amber-500"
                                    style={{ width: `${recipe.macros.carbsPercent}%` }}
                                    title={`Carbs: ${recipe.macros.carbs}`}
                                  />
                                  <div
                                    className="bg-sky-500 rounded-r-full"
                                    style={{ width: `${recipe.macros.fatPercent}%` }}
                                    title={`Fat: ${recipe.macros.fat}`}
                                  />
                                </div>
                              </div>
                            )}

                            {/* Step-by-Step Instructions */}
                            <div className="mb-6">
                              <h4 className="text-xs font-bold uppercase tracking-wider opacity-60 mb-3">
                                {t.instructions}
                              </h4>
                              <ol className="space-y-2.5">
                                {recipe.instructions.map((step, sIdx) => (
                                  <li key={sIdx} className="text-sm flex items-start gap-2.5">
                                    <span
                                      className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border"
                                      style={
                                        activeTheme === 'custom'
                                          ? { backgroundColor: `${customColor}20`, color: customColor, borderColor: `${customColor}40` }
                                          : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED', borderColor: 'rgba(124, 58, 237, 0.2)' }
                                      }
                                    >
                                      {sIdx + 1}
                                    </span>
                                    <span className="leading-relaxed opacity-90">{step}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>

                            {/* Optional Upgrade Tip */}
                            {recipe.optionalTip && (
                              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-6 flex items-start gap-3">
                                <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                <div className="text-xs">
                                  <strong className="block font-bold mb-0.5 text-amber-600 dark:text-amber-300">
                                    {t.optionalTip}
                                  </strong>
                                  <span className="opacity-90">{recipe.optionalTip}</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Footer Action */}
                          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between font-mono-nums">
                            <span className="text-xs font-medium opacity-60">{recipe.prepCookTime}</span>
                            <button
                              onClick={() => handleCopyRecipe(recipe, index)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-all cursor-pointer"
                            >
                              {copiedIndex === index ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-500" />
                                  <span className="text-emerald-500">{t.copied}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4" />
                                  <span>{t.copyRecipe}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          /* Saved Favorites Tab */
          <div className="space-y-6 mb-16">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black font-serif-display">{t.savedTab} ❤️</h2>
                <p className="text-sm opacity-60">Your bookmarked global kitchen recipes</p>
              </div>
              <span
                className="px-3 py-1 rounded-full text-xs font-bold border"
                style={
                  activeTheme === 'custom'
                    ? { backgroundColor: `${customColor}20`, color: customColor, borderColor: `${customColor}40` }
                    : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED', borderColor: 'rgba(124, 58, 237, 0.2)' }
                }
              >
                {favorites.length} Saved
              </span>
            </div>

            {favorites.length === 0 ? (
              <div className={`text-center py-16 rounded-3xl border border-dashed border-black/10 dark:border-white/10 ${themeStyles.cardBg}`}>
                <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-4 border border-rose-500/20">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-1">{t.noSaved}</h3>
                <p className="text-sm opacity-60 max-w-sm mx-auto mb-6">
                  {t.noSavedDesc}
                </p>
                <button
                  onClick={() => setActiveTab('generator')}
                  className={`px-6 py-3 rounded-2xl ${themeStyles.primaryBtn} font-bold text-sm cursor-pointer`}
                  style={customPrimaryStyle}
                >
                  {t.generateBtn}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favorites.map((recipe, index) => (
                  <div
                    key={index}
                    className={`rounded-3xl border ${themeStyles.cardBg} p-6 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <span
                            className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-2"
                            style={
                              activeTheme === 'custom'
                                ? { backgroundColor: `${customColor}20`, color: customColor }
                                : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED' }
                            }
                          >
                            {recipe.cuisineType}
                          </span>
                          <h3 className="text-xl font-black leading-snug font-serif-display">{recipe.recipeName}</h3>
                        </div>
                        <button
                          onClick={() => toggleFavorite(recipe)}
                          className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-500 hover:bg-rose-500/30 transition-all cursor-pointer"
                          title="Remove from saved"
                        >
                          <Heart className="w-5 h-5 fill-rose-500" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mb-5 font-mono-nums">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10">
                          <Clock className="w-3.5 h-3.5 text-orange-500" />
                          {recipe.prepCookTime}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <Flame className="w-3.5 h-3.5 text-emerald-500" />
                          {recipe.caloriesPerServing}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                          {recipe.goalFit}
                        </span>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-xs font-bold uppercase tracking-wider opacity-60 mb-3">
                          {t.instructions}
                        </h4>
                        <ol className="space-y-2">
                          {recipe.instructions.map((step, sIdx) => (
                            <li key={sIdx} className="text-sm flex items-start gap-2.5">
                              <span
                                className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border"
                                style={
                                  activeTheme === 'custom'
                                    ? { backgroundColor: `${customColor}20`, color: customColor, borderColor: `${customColor}40` }
                                    : { backgroundColor: 'rgba(124, 58, 237, 0.1)', color: '#7C3AED', borderColor: 'rgba(124, 58, 237, 0.2)' }
                                }
                              >
                                {sIdx + 1}
                              </span>
                              <span className="leading-relaxed opacity-90">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {recipe.optionalTip && (
                        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-6 flex items-start gap-3">
                          <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <strong className="block font-bold mb-0.5 text-amber-600 dark:text-amber-300">
                              {t.optionalTip}
                            </strong>
                            <span className="opacity-90">{recipe.optionalTip}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs opacity-50 py-8 border-t border-black/10 dark:border-white/10 mt-16">
        PantryPulse — Global Smart Recipe & Diet Planner • Open Kitchen AI 🌍
      </footer>
    </div>
  );
}
