import { useLanguage } from "../context/LanguageContext";
import ru from "../locales/ru.json";
import en from "../locales/en.json";
import fr from "../locales/fr.json";
import de from "../locales/de.json";
import es from "../locales/es.json";
import it from "../locales/it.json";
import ja from "../locales/ja.json";
import ko from "../locales/ko.json";
import zh from "../locales/zh.json";

const translations = {
  "ru-RU": ru,
  "en-US": en,
  "fr-FR": fr,
  "de-DE": de,
  "es-ES": es,
  "it-IT": it,
  "ja-JP": ja,
  "ko-KR": ko,
  "zh-CN": zh,
};

export const useTranslation = () => {
  const { language } = useLanguage();
  const t = translations[language.code as keyof typeof translations] || en;

  return { t };
};
