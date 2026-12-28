import { useRef } from 'react'
import { ChevronDown, CircleHelp, Phone, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ec, land } from './guides'
import './help.css'

const questions = {
  te: [
    ['ఈసీ (EC)లో ఏముంటుంది?', 'మీరు ఎంచుకున్న కాలంలో ఆస్తిపై నమోదైన లావాదేవీలు కనిపిస్తాయి. Sale అంటే అమ్మకం. Mortgage అంటే తనఖా. పత్రం తేదీ, ఆస్తి వివరాలు, పేర్లు సరిపోల్చండి.'],
    ['IGRSలో లాగిన్ అవ్వలేకపోతున్నారా?', 'కొత్త ఖాతా కోసం Register ఎంచుకోండి. పాస్‌వర్డ్ మర్చిపోతే Forgot Password ఎంచుకోండి. CAPTCHA స్పష్టంగా కనిపించకపోతే దాని పక్కన ఉన్న రిఫ్రెష్ గుర్తు నొక్కండి.'],
    ['ఈసీలో ఫలితాలు రాలేదా?', 'డాక్యుమెంట్ నంబర్, సంవత్సరం, కార్యాలయం, వెతికిన తేదీలు సరిచూసుకోండి. ఏమీ కనిపించకపోయినా అప్పులు లేవని అనుకోకండి. సబ్ రిజిస్ట్రార్ కార్యాలయాన్ని సంప్రదించండి.'],
    ['నా వివరాలు ఎక్కడ ఇవ్వాలి?', 'భూమి మిత్ర ఒక స్వతంత్ర మార్గదర్శి. మీరు ఎంచుకున్న భాష మాత్రమే ఈ పరికరంలో గుర్తుంచుకుంటుంది. ప్రభుత్వ వెబ్‌సైట్‌లోనే మీ వివరాలు ఇవ్వండి. OTP, పాస్‌వర్డ్ ఎవరికీ చెప్పకండి.'],
  ],
  en: [
    ['What does an EC show?', 'An EC lists registered transactions found for the period you searched. “Sale” records a sale. “Mortgage” records the property being used as security for a loan. Check the property details, names and date for each entry.'],
    ['Having trouble signing in to IGRS?', 'For a new account, select Register. If you forgot your password, use Forgot Password. If the CAPTCHA is hard to read, try the refresh icon beside it.'],
    ['Why is my EC search empty?', 'Recheck your document number, year, registration office and date range. An empty search alone cannot rule out debts. Contact the Sub-Registrar Office to check for missing entries.'],
    ['Where do I enter my details?', 'Bhoomi Mitra is an independent guide. It remembers only your language on this device. Enter your details on the official website. Keep passwords and one-time codes to yourself.'],
  ],
}

export function Help() {
  const dialog = useRef<HTMLDialogElement>(null)
  const { t, i18n } = useTranslation()
  const language = i18n.language === 'en' ? 'en' : 'te'
  return (
    <>
      <button className="help" aria-label={t('help')} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <CircleHelp size={21} aria-hidden="true" /><span>{t('help')}</span>
      </button>
      <dialog ref={dialog} aria-labelledby="help-heading">
        <div className="dialog-head">
          <h2 id="help-heading">{t('help')}</h2>
          <button aria-label={t('close')} onClick={() => dialog.current?.close()}>
            <X size={23} aria-hidden="true" />
          </button>
        </div>
        {questions[language].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={21} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
        <h3>{t('contact')}</h3>
        <a href={'tel:' + ec.phone.replaceAll(' ', '')}>
          IGRS <span><Phone aria-hidden="true" size={17} />{ec.phone}</span>
        </a>
        <a href={'tel:' + land.phone.replaceAll(' ', '')}>
          {t('bhu')} <span><Phone aria-hidden="true" size={17} />{land.phone}</span>
        </a>
      </dialog>
    </>
  )
}
