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
      ['Check the property and dates', 'Match the village, plot or survey number with your deed. Check the search period. Save the statement as a PDF, then return here to read it.'],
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
      ['ఆస్తి వివరాలు, తేదీలు సరిచూసుకోండి', 'గ్రామం, ప్లాట్ లేదా సర్వే నంబర్ మీ పత్రంతో సరిపోల్చండి. తేదీలు సరిచూడండి. ఈసీని PDFగా సేవ్ చేసి, చదవడానికి ఇక్కడికి తిరిగి రండి.'],
    ],
    caution: 'ఫలితాలు రాలేదా? కార్యాలయం, నంబర్, సంవత్సరం, తేదీలు మళ్లీ చూడండి. యాజమాన్యం లేదా అప్పుల గురించి నిర్ణయం తీసుకునే ముందు SROలో వివరాలు నిర్ధారించుకోండి.',
    open: 'ఈసీ కోసం IGRS తెరవండి',
  },
}

export const land: Guide = {
  portal: 'bhubharati.telangana.gov.in',
  url: 'https://bhubharati.telangana.gov.in/login',
  phone: '+91 40 29313999',
  en: {
    name: 'Land records',
    description: 'Find survey details, land area and ownership records on Bhu Bharati.',
    prepare: 'Check your passbook or land papers',
    items: [
      ['Location of the land', 'Find the district, mandal and village where the land is located.'],
      ['Survey or sub-division number', 'Keep the full number, including any letters or slashes, for example 145/A.'],
      ['Phone for Aadhaar verification', 'Have the phone linked to your Aadhaar with you for the one-time password (OTP).'],
    ],
    question: 'Where can I find my survey number?',
    answer: 'Look in your Pattadar passbook or the property schedule of your deed. For help identifying the parcel, contact your local revenue office.',
    steps: [
      ['Sign in to Bhu Bharati', 'Use Aadhaar login on the official website. Enter the OTP there yourself.'],
      ['Choose the record', 'For the Record of Rights (ROR-1B), look under Information Services. For boundaries or parcel maps, look under Survey Services.'],
      ['Match the land', 'Choose the location and survey number when prompted. Check that the sub-division and area match your papers.'],
    ],
    caution: 'If the land details differ from your papers, contact the revenue office. Bhu Bharati also lists correction requests under Revenue Services.',
    open: 'Open Bhu Bharati',
  },
  te: {
    name: 'భూమి రికార్డులు',
    description: 'భూ భారతిలో సర్వే నంబర్, భూమి విస్తీర్ణం, యజమాని వివరాలు చూడండి.',
    prepare: 'పాస్‌బుక్ లేదా భూమి పత్రాలు చూడండి',
    items: [
      ['భూమి ఉన్న ప్రాంతం', 'భూమి ఏ జిల్లా, మండలం, గ్రామంలో ఉందో చూసుకోండి.'],
      ['సర్వే లేదా సబ్ డివిజన్ నంబర్', 'అక్షరాలు, గుర్తులతో సహా పూర్తి నంబర్ చూసుకోండి. ఉదాహరణకు 145/A.'],
      ['ఆధార్‌కు అనుసంధానించిన ఫోన్', 'వన్ టైమ్ పాస్‌వర్డ్ (OTP) వచ్చే ఫోన్ దగ్గర ఉంచుకోండి.'],
    ],
    question: 'సర్వే నంబర్ ఎక్కడ ఉంటుంది?',
    answer: 'పట్టాదారు పాస్‌బుక్‌లో లేదా రిజిస్ట్రేషన్ పత్రంలో ఆస్తి వివరాలు ఉన్న చోట చూడండి. సహాయం కోసం స్థానిక రెవెన్యూ కార్యాలయాన్ని సంప్రదించండి.',
    steps: [
      ['భూ భారతిలో లాగిన్ అవ్వండి', 'ప్రభుత్వ వెబ్‌సైట్‌లో ఆధార్‌తో లాగిన్ అవ్వండి. మీకు వచ్చిన OTP అక్కడ మీరే నమోదు చేయండి.'],
      ['కావాల్సిన రికార్డు ఎంచుకోండి', 'హక్కుల రికార్డు (ROR-1B) కోసం Information Services చూడండి. హద్దులు లేదా మ్యాప్ కోసం Survey Services చూడండి.'],
      ['భూమి వివరాలు సరిపోల్చండి', 'అడిగినప్పుడు ప్రాంతం, సర్వే నంబర్ ఎంచుకోండి. సబ్ డివిజన్, విస్తీర్ణం మీ పత్రాలతో సరిపోల్చండి.'],
    ],
    caution: 'వివరాలు సరిపోలకపోతే రెవెన్యూ కార్యాలయాన్ని సంప్రదించండి. సవరణ కోసం భూ భారతిలో Revenue Services చూడండి.',
    open: 'భూ భారతి తెరవండి',
  },
}

export const copy: Guide = {
  portal: ec.portal,
  url: 'https://registration.telangana.gov.in/certifiedCopy.htm',
  phone: ec.phone,
  en: {
    name: 'Certified copy',
    description: 'Get an official copy of a registered sale deed or other document.',
    prepare: 'Have your registration details ready',
    items: ec.en.items,
    question: 'Which copy should I request?',
    answer: 'IGRS lists a paid service for registered documents and a separate option for new registrations. Check which applies to your document before paying.',
    steps: [
      ['Choose a service', 'On the Certified Copy page, look for On Payment or New Registrations Only. If unsure, contact the registration office.'],
      ['Identify the document', 'Follow the sign-in prompts. Use the document number, year and SRO from your registration papers when asked.'],
      ['Check before confirming', 'Review the document details and any fee shown. Follow the instructions to get the copy and save any receipt.'],
    ],
    caution: 'Make payments only through the official service. If the document cannot be found, check with the SRO before trying again.',
    open: 'Open IGRS for a copy',
  },
  te: {
    name: 'ధ్రువీకృత నకలు',
    description: 'రిజిస్టర్ చేసిన అమ్మకపు పత్రం లేదా ఇతర పత్రం అధికారిక నకలు పొందండి.',
    prepare: 'రిజిస్ట్రేషన్ వివరాలు సిద్ధంగా ఉంచుకోండి',
    items: ec.te.items,
    question: 'నకలు కోసం ఏ సేవను ఎంచుకోవాలి?',
    answer: 'IGRSలో రిజిస్టర్ చేసిన పత్రాలకు రుసుముతో నకలు పొందే సేవ ఉంది. కొత్త రిజిస్ట్రేషన్లకు ప్రత్యేక సేవ ఉంది. చెల్లించే ముందు మీకు ఏది వర్తిస్తుందో చూసుకోండి.',
    steps: [
      ['సేవను ఎంచుకోండి', 'Certified Copy పేజీలో రుసుముతో నకలు కోసం On Payment, కొత్త రిజిస్ట్రేషన్ల కోసం New Registrations Only చూడండి. సందేహం ఉంటే రిజిస్ట్రేషన్ కార్యాలయాన్ని సంప్రదించండి.'],
      ['పత్రం వివరాలు ఇవ్వండి', 'లాగిన్ సూచనలు పాటించండి. అడిగినప్పుడు మీ పత్రంలో ఉన్న డాక్యుమెంట్ నంబర్, సంవత్సరం, SRO నమోదు చేయండి.'],
      ['నిర్ధారించే ముందు సరిచూసుకోండి', 'పత్రం వివరాలు, రుసుము చూసుకోండి. నకలు పొందేందుకు అక్కడి సూచనలు పాటించండి. రసీదు వస్తే భద్రపరచండి.'],
    ],
    caution: 'అధికారిక సేవ ద్వారానే చెల్లించండి. పత్రం కనిపించకపోతే మళ్లీ ప్రయత్నించే ముందు SROలో విచారించండి.',
    open: 'నకలు కోసం IGRS తెరవండి',
  },
}
