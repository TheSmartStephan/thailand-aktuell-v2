import type { LangCode } from '../data/types';

export type PhraseCategoryId = 'emergency' | 'transport' | 'food' | 'pharmacy';

export interface ThaiPhraseEntry {
  id: string;
  category: PhraseCategoryId;
  thai: string;
  phonetic: string;
  meaning: Record<LangCode, string>;
}

export const PHRASE_CATEGORIES: readonly PhraseCategoryId[] = [
  'emergency',
  'transport',
  'food',
  'pharmacy',
] as const;

export const THAI_PHRASES: readonly ThaiPhraseEntry[] = [
  // Emergency & Help
  {
    id: 'em-help',
    category: 'emergency',
    thai: 'ช่วยด้วยครับ / ค่ะ กรุณาเรียกตำรวจท่องเที่ยว 1155',
    phonetic: 'Chuai duai khrap/kha — ka-ru-na riak tam-ruat thong-thiao 1155',
    meaning: {
      de: 'Bitte helfen Sie mir! Rufen Sie die Touristenpolizei (1155).',
      th: 'ขอความช่วยเหลือ — เรียกตำรวจท่องเที่ยว 1155',
      en: 'Please help me! Please call the Tourist Police (1155).',
      ru: 'Помогите, пожалуйста! Вызовите туристическую полицию (1155).',
      zh: '请帮帮我！请拨打泰国旅游警察电话 1155。',
      fr: 'À l’aide s’il vous plaît ! Appelez la police touristique (1155).',
      es: '¡Ayuda, por favor! Llame a la Policía Turística (1155).',
      it: 'Aiuto, per favore! Chiami la Polizia Turistica (1155).',
    },
  },
  {
    id: 'em-hospital',
    category: 'emergency',
    thai: 'กรุณาพาไปโรงพยาบาลที่ใกล้ที่สุดครับ / ค่ะ',
    phonetic: 'Ka-ru-na pha pai rong-pha-ya-ban thi klai thi sut khrap/kha',
    meaning: {
      de: 'Bitte bringen Sie mich zum nächsten Krankenhaus.',
      th: 'ขอให้พาไปโรงพยาบาลที่ใกล้ที่สุด',
      en: 'Please take me to the nearest hospital.',
      ru: 'Пожалуйста, отвезите меня в ближайшую больницу.',
      zh: '请送我去最近的医院。',
      fr: 'Veuillez m’emmener à l’hôpital le plus proche.',
      es: 'Por favor, lléveme al hospital más cercano.',
      it: 'Per favore, mi porti all’ospedale più vicino.',
    },
  },
  {
    id: 'em-lost-passport',
    category: 'emergency',
    thai: 'หนังสือเดินทางของฉันหาย ต้องการไปสถานีตำรวจ',
    phonetic: 'Nang-sue doen-thang khong chan hai — tong-kan pai sa-tha-ni tam-ruat',
    meaning: {
      de: 'Mein Reisepass ist weg — ich muss zur Polizeiwache.',
      th: 'แจ้งหนังสือเดินทางหายที่สถานีตำรวจ',
      en: 'My passport is lost — I need to go to the police station.',
      ru: 'Я потерял(а) паспорт — мне нужно в полицейский участок.',
      zh: '我的护照丢了，我需要去警察局报案。',
      fr: 'J’ai perdu mon passeport — je dois aller au commissariat.',
      es: 'He perdido mi pasaporte — necesito ir a la comisaría.',
      it: 'Ho perso il passaporto — devo andare alla stazione di polizia.',
    },
  },

  // Transport & Taxi
  {
    id: 'tr-meter',
    category: 'transport',
    thai: 'เปิดมิเตอร์ด้วยครับ / ค่ะ',
    phonetic: 'Poet mi-toe duai khrap/kha',
    meaning: {
      de: 'Bitte schalten Sie das Taxameter ein.',
      th: 'ขอให้แท็กซี่เปิดมิเตอร์',
      en: 'Please turn on the taxi meter.',
      ru: 'Включите, пожалуйста, счётчик.',
      zh: '请打表计费。',
      fr: 'Veuillez mettre le compteur, s’il vous plaît.',
      es: 'Por favor, encienda el taxímetro.',
      it: 'Per favore, accenda il tassametro.',
    },
  },
  {
    id: 'tr-stop',
    category: 'transport',
    thai: 'จอดตรงนี้ได้เลยครับ / ค่ะ ขอบคุณมาก',
    phonetic: 'Chot trong ni dai loei khrap/kha — khop khun mak',
    meaning: {
      de: 'Sie können genau hier anhalten, vielen Dank.',
      th: 'บอกคนขับให้จอดส่งตรงจุดนี้',
      en: 'You can stop right here, thank you very much.',
      ru: 'Остановите прямо здесь, большое спасибо.',
      zh: '请就在这里停车，非常感谢。',
      fr: 'Vous pouvez vous arrêter juste ici, merci beaucoup.',
      es: 'Puede parar justo aquí, muchas gracias.',
      it: 'Può fermarsi proprio qui, molte grazie.',
    },
  },
  {
    id: 'tr-price',
    category: 'transport',
    thai: 'ไปที่นี่ราคาเท่าไหร่ครับ / ค่ะ',
    phonetic: 'Pai thi ni ra-kha thao-rai khrap/kha',
    meaning: {
      de: 'Wie viel kostet die Fahrt dorthin?',
      th: 'สอบถามค่าโดยสารก่อนเดินทาง',
      en: 'How much is the fare to go here?',
      ru: 'Сколько стоит поездка сюда?',
      zh: '去这里车费多少钱？',
      fr: 'Combien coûte le trajet jusqu’ici ?',
      es: '¿Cuánto cuesta ir hasta aquí?',
      it: 'Quanto costa andare fino a qui?',
    },
  },

  // Restaurant & Market
  {
    id: 'fd-not-spicy',
    category: 'food',
    thai: 'ไม่เผ็ดครับ / ค่ะ (เผ็ดนิดหน่อยได้)',
    phonetic: 'Mai phet khrap/kha (phet nit noi dai)',
    meaning: {
      de: 'Bitte nicht scharf (ein kleines bisschen scharf ist okay).',
      th: 'สั่งอาหารไม่เผ็ด หรือเผ็ดเล็กน้อย',
      en: 'Not spicy, please (a tiny bit spicy is okay).',
      ru: 'Не остро, пожалуйста (чуть-чуть остро можно).',
      zh: '请不要放辣（微辣可以）。',
      fr: 'Pas épicé s’il vous plaît (très légèrement épicé ça va).',
      es: 'Sin picante, por favor (un poco picante está bien).',
      it: 'Non piccante, per favore (un pochino piccante va bene).',
    },
  },
  {
    id: 'fd-allergy',
    category: 'food',
    thai: 'ฉันแพ้ถั่วและอาหารทะเล กรุณาอย่าใส่ครับ / ค่ะ',
    phonetic: 'Chan phae thua lae a-han tha-le — ka-ru-na ya sai khrap/kha',
    meaning: {
      de: 'Ich bin allergisch gegen Nüsse und Meeresfrüchte — bitte weglassen.',
      th: 'แจ้งร้านอาหารว่าแพ้ถั่วและอาหารทะเล',
      en: 'I am allergic to nuts and seafood — please do not add them.',
      ru: 'У меня аллергия на орехи и морепродукты — пожалуйста, без них.',
      zh: '我对坚果和海鲜过敏，请一定不要放。',
      fr: 'Je suis allergique aux noix et fruits de mer — sans, s’il vous plaît.',
      es: 'Soy alérgico a los frutos secos y mariscos — sin ellos, por favor.',
      it: 'Sono allergico a frutta secca e frutti di mare — senza, per favore.',
    },
  },
  {
    id: 'fd-bill',
    category: 'food',
    thai: 'เก็บเงินด้วยครับ / ค่ะ',
    phonetic: 'Kep ngoen duai khrap/kha',
    meaning: {
      de: 'Die Rechnung bitte!',
      th: 'เรียกพนักงานคิดเงิน',
      en: 'Check / bill, please!',
      ru: 'Счёт, пожалуйста!',
      zh: '请买单！',
      fr: 'L’addition, s’il vous plaît !',
      es: '¡La cuenta, por favor!',
      it: 'Il conto, per favore!',
    },
  },

  // Pharmacy & Doctor
  {
    id: 'ph-stomach',
    category: 'pharmacy',
    thai: 'ปวดท้องและท้องเสีย มียาแก้ท้องเสียไหมครับ / ค่ะ',
    phonetic: 'Puat thong lae thong sia — mi ya kae thong sia mai khrap/kha',
    meaning: {
      de: 'Ich habe Bauchschmerzen und Durchfall — haben Sie ein Medikament?',
      th: 'สอบถามเภสัชกรเรื่องยาแก้ท้องเสีย',
      en: 'I have stomach pain and diarrhea — do you have medicine for it?',
      ru: 'У меня болит живот и расстройство — есть лекарство?',
      zh: '我肚子痛且腹泻，请问有止泻药吗？',
      fr: 'J’ai mal au ventre et de la diarrhée — avez-vous un médicament ?',
      es: 'Tengo dolor de estómago y diarrea — ¿tiene algún medicamento?',
      it: 'Ho mal di stomaco e diarrea — ha un medicinale?',
    },
  },
  {
    id: 'ph-fever',
    category: 'pharmacy',
    thai: 'มีไข้และปวดหัว ขอยาลดไข้ด้วยครับ / ค่ะ',
    phonetic: 'Mi khai lae puat hua — kho ya lot khai duai khrap/kha',
    meaning: {
      de: 'Ich habe Fieber und Kopfschmerzen — bitte ein fiebersenkendes Mittel.',
      th: 'ขอยาลดไข้และแก้ปวดหัวที่ร้านขายยา',
      en: 'I have a fever and headache — please give me fever medicine.',
      ru: 'У меня температура и головная боль — дайте, пожалуйста, жаропонижающее.',
      zh: '我发烧而且头疼，请给我退烧药。',
      fr: 'J’ai de la fièvre et mal à la tête — un médicament contre la fièvre SVP.',
      es: 'Tengo fiebre y dolor de cabeza — un medicamento para la fiebre, por favor.',
      it: 'Ho febbre e mal di testa — un farmaco per la febbre, per favore.',
    },
  },
  {
    id: 'ph-med-allergy',
    category: 'pharmacy',
    thai: 'ฉันแพ้ยาเพนิซิลลิน กรุณาตรวจสอบก่อนครับ / ค่ะ',
    phonetic: 'Chan phae ya phe-ni-sin-lin — ka-ru-na truat sop kon khrap/kha',
    meaning: {
      de: 'Ich habe eine Medikamenten-Allergie (z. B. Penicillin) — bitte prüfen.',
      th: 'แจ้งแพทย์หรือเภสัชกรว่าแพ้ยาเพนิซิลลิน',
      en: 'I am allergic to penicillin / certain drugs — please check first.',
      ru: 'У меня аллергия на пенициллин — пожалуйста, проверьте состав.',
      zh: '我对青霉素等药物过敏，开药前请先核对。',
      fr: 'Je suis allergique à la pénicilline — veuillez vérifier avant.',
      es: 'Soy alérgico a la penicilina — por favor, revíselo antes.',
      it: 'Sono allergico alla penicillina — controlli prima, per favore.',
    },
  },
] as const;

export function filterThaiPhrases(category: PhraseCategoryId | 'all'): ThaiPhraseEntry[] {
  if (category === 'all') return [...THAI_PHRASES];
  return THAI_PHRASES.filter((p) => p.category === category);
}

export interface PhraseCardLabels {
  heading: string;
  subtitle: string;
  allLabel: string;
  categories: Record<PhraseCategoryId, string>;
  speakLabel: string;
  speakingLabel: string;
  showBigLabel: string;
  closeBigLabel: string;
  showScreenHint: string;
  unsupportedSpeechHint: string;
}

export const PHRASE_CARD_LABELS: Record<LangCode, PhraseCardLabels> = {
  de: {
    heading: 'Thai-Phrasen- & Notfallkarte mit Sprachausgabe',
    subtitle: 'Tippen Sie auf „Thai sprechen“ zum direkten Vorlesen oder „Groß zeigen“, um den Text vor Ort vorzuzeigen',
    allLabel: 'Alle (12)',
    categories: {
      emergency: 'Notfall & Polizei',
      transport: 'Taxi & Fahrt',
      food: 'Restaurant',
      pharmacy: 'Apotheke & Arzt',
    },
    speakLabel: 'Thai sprechen',
    speakingLabel: 'Spricht…',
    showBigLabel: 'Groß zeigen',
    closeBigLabel: 'Schließen',
    showScreenHint: 'Zeigen Sie diese Karte einfach direkt dem Fahrer, Arzt oder Apotheker:',
    unsupportedSpeechHint: 'Ihr Browser unterstützt keine Sprachausgabe — nutzen Sie „Groß zeigen“ zum Vorzeigen.',
  },
  th: {
    heading: 'การ์ดประโยคฉุกเฉินและสื่อสารภาษาไทยพร้อมเสียงอ่าน',
    subtitle: 'แตะ “อ่านออกเสียงไทย” เพื่อฟังเสียง หรือ “ขยายใหญ่” เพื่อยื่นหน้าจอให้คู่สนทนาอ่านได้ทันที',
    allLabel: 'ทั้งหมด (12)',
    categories: {
      emergency: 'ฉุกเฉินและตำรวจ',
      transport: 'แท็กซี่และเดินทาง',
      food: 'ร้านอาหาร',
      pharmacy: 'ร้านยาและแพทย์',
    },
    speakLabel: 'อ่านออกเสียงไทย',
    speakingLabel: 'กำลังอ่าน…',
    showBigLabel: 'ขยายใหญ่',
    closeBigLabel: 'ปิด',
    showScreenHint: 'ยื่นหน้าจอนี้ให้คนขับ แพทย์ หรือเภสัชกรอ่านได้โดยตรง:',
    unsupportedSpeechHint: 'เบราว์เซอร์นี้ไม่รองรับเสียงอ่าน กรุณาใช้ปุ่ม “ขยายใหญ่” แทน',
  },
  en: {
    heading: 'Thai Phrase & Emergency Card with Audio',
    subtitle: 'Tap “Speak Thai” for instant Thai pronunciation or “Show large” to display on screen locally',
    allLabel: 'All (12)',
    categories: {
      emergency: 'Emergency & Police',
      transport: 'Taxi & Transit',
      food: 'Restaurant',
      pharmacy: 'Pharmacy & Doctor',
    },
    speakLabel: 'Speak Thai',
    speakingLabel: 'Speaking…',
    showBigLabel: 'Show large',
    closeBigLabel: 'Close',
    showScreenHint: 'Simply show this enlarged card to the driver, doctor, or pharmacist:',
    unsupportedSpeechHint: 'Browser speech synthesis is unavailable — use “Show large” to display the Thai script.',
  },
  ru: {
    heading: 'Карта тайских фраз и экстренной помощи с озвучкой',
    subtitle: 'Нажмите «Озвучить» для произношения на тайском или «Крупно», чтобы показать экран на месте',
    allLabel: 'Все (12)',
    categories: {
      emergency: 'Экстренно и полиция',
      transport: 'Такси и дорога',
      food: 'Ресторан',
      pharmacy: 'Аптека и врач',
    },
    speakLabel: 'Озвучить',
    speakingLabel: 'Говорит…',
    showBigLabel: 'Крупно',
    closeBigLabel: 'Закрыть',
    showScreenHint: 'Просто покажите этот экран водителю, врачу или фармацевту:',
    unsupportedSpeechHint: 'Озвучка не поддерживается в браузере — нажмите «Крупно» для показа текста.',
  },
  zh: {
    heading: '泰语应急与实用短语卡（支持泰语朗读）',
    subtitle: '点击“泰语朗读”直接播报，或点“放大出示”直接将屏幕递给司机、医生或药剂师查看',
    allLabel: '全部 (12)',
    categories: {
      emergency: '紧急求助',
      transport: '打车出行',
      food: '餐厅点菜',
      pharmacy: '药店就医',
    },
    speakLabel: '泰语朗读',
    speakingLabel: '朗读中…',
    showBigLabel: '放大出示',
    closeBigLabel: '关闭',
    showScreenHint: '直接将以下放大泰文出示给司机、医生或店员即可：',
    unsupportedSpeechHint: '当前浏览器不支持语音朗读，请点击“放大出示”直接展示泰文。',
  },
  fr: {
    heading: 'Carte de phrases thaï & urgences avec prononciation',
    subtitle: 'Cliquez sur « Prononcer » en thaï ou « Agrandir » pour montrer directement votre écran sur place',
    allLabel: 'Toutes (12)',
    categories: {
      emergency: 'Urgence & Police',
      transport: 'Taxi & Trajet',
      food: 'Restaurant',
      pharmacy: 'Pharmacie & Médecin',
    },
    speakLabel: 'Prononcer',
    speakingLabel: 'Lecture…',
    showBigLabel: 'Agrandir',
    closeBigLabel: 'Fermer',
    showScreenHint: 'Montrez simplement cette carte agrandie au chauffeur, médecin ou pharmacien :',
    unsupportedSpeechHint: 'Synthèse vocale indisponible — utilisez « Agrandir » pour afficher le texte thaï.',
  },
  es: {
    heading: 'Tarjeta de frases en tailandés y emergencias con audio',
    subtitle: 'Pulse «Pronunciar» en tailandés o «Ampliar» para mostrar el texto directamente en pantalla',
    allLabel: 'Todas (12)',
    categories: {
      emergency: 'Emergencia y Policía',
      transport: 'Taxi y trayecto',
      food: 'Restaurante',
      pharmacy: 'Farmacia y médico',
    },
    speakLabel: 'Pronunciar',
    speakingLabel: 'Hablando…',
    showBigLabel: 'Ampliar',
    closeBigLabel: 'Cerrar',
    showScreenHint: 'Muestre esta tarjeta ampliada al conductor, médico o farmacéutico:',
    unsupportedSpeechHint: 'La lectura por voz no está disponible — use «Ampliar» para mostrar el texto tailandés.',
  },
  it: {
    heading: 'Scheda frasi thai ed emergenze con pronuncia audio',
    subtitle: 'Tocca «Pronuncia thai» per l’audio o «Ingrandisci» per mostrare il testo direttamente sullo schermo',
    allLabel: 'Tutte (12)',
    categories: {
      emergency: 'Emergenza e Polizia',
      transport: 'Taxi e spostamenti',
      food: 'Ristorante',
      pharmacy: 'Farmacia e medico',
    },
    speakLabel: 'Pronuncia thai',
    speakingLabel: 'In lettura…',
    showBigLabel: 'Ingrandisci',
    closeBigLabel: 'Chiudi',
    showScreenHint: 'Mostra semplicemente questa scheda ingrandita al tassista, al medico o al farmacista:',
    unsupportedSpeechHint: 'Sintesi vocale non disponibile — usa «Ingrandisci» per mostrare il testo in thailandese.',
  },
};

export function speakThaiPhrase(text: string, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
    return false;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'th-TH';
    utterance.rate = 0.92;
    const voices = synth.getVoices?.() ?? [];
    const thaiVoice =
      voices.find((v) => v.lang.toLowerCase() === 'th-th' && v.localService) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('th')) ??
      null;
    if (thaiVoice) {
      utterance.voice = thaiVoice;
    }
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
