import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const en = {
  brand: 'Bhoomi Mitra',
  language: 'Language',
  help: 'Help',
  close: 'Close',
  contact: 'Official helplines',
  bhu: 'Bhu Bharati',
  title: 'Your land records,',
  secondLine: 'made simple.',
  intro: 'Step-by-step help with land and property services in Telangana.',
  start: 'Start EC search',
  readPdf: 'Read EC PDF',
  saved: 'Already saved a statement?',
  newTab: 'Opens in a new tab',
  home: 'Home',
  services: 'What do you need?',
  back: 'Back to checklist',
  first: 'Step 1 of 2',
  second: 'Step 2 of 2',
  hint: 'Tick each item as you find it, or skip ahead. No need to enter your details here.',
  next: 'Show portal steps',
  onPortal: 'What to do on the government site',
  call: 'Official helpline',
  independent: 'An independent guide to Telangana government services.',
}

const te: typeof en = {
  brand: 'భూమి మిత్ర',
  language: 'భాష',
  help: 'సహాయం',
  close: 'మూసివేయండి',
  contact: 'ప్రభుత్వ హెల్ప్‌లైన్లు',
  bhu: 'భూ భారతి',
  title: 'మీ భూమి వివరాలు',
  secondLine: 'సులభంగా తెలుసుకోండి',
  intro: 'తెలంగాణలో భూమి, ఆస్తి సేవలను ఎలా పొందాలో ఒక్కో దశలో తెలుసుకోండి.',
  start: 'ఈసీ (EC) వెతకండి',
  readPdf: 'EC PDF చదవండి',
  saved: 'ఈసీ సేవ్ చేశారా?',
  newTab: 'కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది',
  home: 'మొదటి పేజీ',
  services: 'మీకు ఏ సేవ కావాలి?',
  back: 'జాబితాకు తిరిగి వెళ్లండి',
  first: 'మొదటి దశ (1/2)',
  second: 'రెండో దశ (2/2)',
  hint: 'వివరాలు దొరికినప్పుడు టిక్ పెట్టండి లేదా నేరుగా ముందుకు వెళ్లండి. మీ వివరాలు ఇక్కడ నమోదు చేయాల్సిన అవసరం లేదు.',
  next: 'తర్వాతి దశ చూడండి',
  onPortal: 'ప్రభుత్వ వెబ్‌సైట్‌లో ఏం చేయాలి?',
  call: 'ప్రభుత్వ హెల్ప్‌లైన్',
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
