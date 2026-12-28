import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const en = {
  brand: 'Bhoomi Mitra',
  language: 'Language',
  title: 'Your land records,',
  secondLine: 'made simple.',
  intro: 'Step-by-step help with land and property services in Telangana.',
  start: 'Start EC search',
  newTab: 'Opens in a new tab',
  independent: 'An independent guide to Telangana government services.',
}

const te: typeof en = {
  brand: 'భూమి మిత్ర',
  language: 'భాష',
  title: 'మీ భూమి వివరాలు',
  secondLine: 'సులభంగా తెలుసుకోండి',
  intro: 'తెలంగాణలో భూమి, ఆస్తి సేవలను ఎలా పొందాలో ఒక్కో దశలో తెలుసుకోండి.',
  start: 'ఈసీ (EC) వెతకండి',
  newTab: 'కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది',
  independent: 'తెలంగాణ ప్రభుత్వ సేవలకు స్వతంత్ర మార్గదర్శి.',
}

function savedLanguage() {
  try {
    return localStorage.getItem('language') === 'en' ? 'en' : 'te'
  } catch {
    return 'te'
  }
}

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
  document.title = language === 'te' ? 'భూమి మిత్ర · Bhoomi Mitra' : 'Bhoomi Mitra · Telangana'
  try {
    localStorage.setItem('language', language)
  } catch {
    // A language switch still works for this visit when storage is disabled.
  }
})

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, te: { translation: te } },
  lng: savedLanguage(),
  fallbackLng: 'te',
  interpolation: { escapeValue: false },
})
