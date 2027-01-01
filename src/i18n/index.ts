import en from './en';
import es from './es';
import de from './de';
import zh from './zh';
import ar from './ar';

export const texts = { en, es, de, zh, ar };
export type Lang = keyof typeof texts;
export const languages: { code: Lang; name: string; tag: string }[] = [
  { code: 'en', name: 'English', tag: 'en' },
  { code: 'es', name: 'Español', tag: 'es' },
  { code: 'de', name: 'Deutsch', tag: 'de' },
  { code: 'zh', name: '中文', tag: 'zh-Hans' },
  { code: 'ar', name: 'العربية', tag: 'ar' },
];
/** English lives at the root; every other language has its own folder. */
export const pathOf = (code: Lang) => (code === 'en' ? '/' : `/${code}/`);
