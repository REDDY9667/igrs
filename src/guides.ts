type Item = [title: string, explanation: string]

type Copy = {
  name: string
  description: string
  prepare: string
  items: Item[]
  question: string
  answer: string
  steps: Item[]
  caution: string
  open: string
}

export type Guide = {
  portal: string
  url: string
  phone: string
  en: Copy
  te: Copy
}

export const ec: Guide = {
  portal: 'registration.telangana.gov.in',
  url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm',
  phone: '1800 599 4788',
  en: {
    name: 'Encumbrance Certificate (EC)',
    description: 'Check registered sales, mortgages and other transactions on a property.',
    prepare: 'Find these details on your registered deed',
    items: [
      ['Document number', 'If the deed shows 1234/2021, the document number is 1234.'],
      ['Registration year', 'In the same example, the year is 2021.'],
      ['Sub-Registrar Office (SRO)', 'Look for the office name on the registration stamp, for example Kukatpally.'],
    ],
    question: 'Can’t find your document number or SRO?',
    answer: 'Take any property papers you have to a MeeSeva centre or contact the registration office. They can help you identify the missing details.',
    steps: [
      ['Sign in to IGRS', 'Choose your user type. Enter your mobile number or email, password and the CAPTCHA on the official page. New users can choose Register.'],
      ['Search by document', 'In Encumbrance Search (EC), enter the document number and registration year separately. Choose the SRO on your deed.'],
      ['Check the property and dates', 'Match the village, plot or survey number with your deed. Check the search period before viewing or saving the statement.'],
    ],
    caution: 'No matches? Recheck the office, number, year and date range. Ask the SRO to verify missing entries before drawing conclusions about ownership or debts.',
    open: 'Open IGRS for EC search',
  },
  te: {
    name: 'ఎన్‌కంబరెన్స్ సర్టిఫికేట్ (EC)',
    description: 'ఆస్తిపై నమోదైన అమ్మకాలు, తనఖాలు, ఇతర లావాదేవీలు చూడండి.',
    prepare: 'రిజిస్ట్రేషన్ పత్రంలో ఈ వివరాలు చూడండి',
    items: [
      ['డాక్యుమెంట్ నంబర్', 'పత్రంలో 1234/2021 అని ఉంటే, డాక్యుమెంట్ నంబర్ 1234.'],
      ['రిజిస్ట్రేషన్ సంవత్సరం', 'ఇదే ఉదాహరణలో రిజిస్ట్రేషన్ సంవత్సరం 2021.'],
      ['సబ్ రిజిస్ట్రార్ కార్యాలయం (SRO)', 'రిజిస్ట్రేషన్ ముద్రపై కార్యాలయం పేరు చూడండి. ఉదాహరణకు కూకట్‌పల్లి.'],
    ],
    question: 'డాక్యుమెంట్ నంబర్ లేదా SRO తెలియదా?',
    answer: 'మీ దగ్గర ఉన్న ఆస్తి పత్రాలతో మీసేవ కేంద్రానికి వెళ్లండి లేదా రిజిస్ట్రేషన్ కార్యాలయాన్ని సంప్రదించండి. ఆ వివరాలు కనుక్కోవడంలో వారు సహాయం చేస్తారు.',
    steps: [
      ['IGRSలో లాగిన్ అవ్వండి', 'ప్రభుత్వ వెబ్‌సైట్‌లో User Type ఎంచుకోండి. మొబైల్ నంబర్ లేదా ఈమెయిల్, పాస్‌వర్డ్, చిత్రంలోని అక్షరాలు (CAPTCHA) నమోదు చేయండి. కొత్తవారైతే Register ఎంచుకోండి.'],
      ['డాక్యుమెంట్ నంబర్‌తో వెతకండి', 'Encumbrance Search (EC)లో డాక్యుమెంట్ నంబర్, రిజిస్ట్రేషన్ సంవత్సరం విడిగా నమోదు చేయండి. పత్రంలో ఉన్న SRO ఎంచుకోండి.'],
      ['ఆస్తి వివరాలు, తేదీలు సరిచూసుకోండి', 'గ్రామం, ప్లాట్ లేదా సర్వే నంబర్ మీ పత్రంతో సరిపోల్చండి. ఈసీ చూసే ముందు లేదా సేవ్ చేసే ముందు తేదీలు సరిచూసుకోండి.'],
    ],
    caution: 'ఫలితాలు రాలేదా? కార్యాలయం, నంబర్, సంవత్సరం, తేదీలు మళ్లీ చూడండి. యాజమాన్యం లేదా అప్పుల గురించి నిర్ణయం తీసుకునే ముందు SROలో వివరాలు నిర్ధారించుకోండి.',
    open: 'ఈసీ కోసం IGRS తెరవండి',
  },
}
