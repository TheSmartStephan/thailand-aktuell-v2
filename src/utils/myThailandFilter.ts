import type { LangCode, RubricId } from '../data/types';

export const MY_THAILAND_STORAGE_KEY = 'thailand-aktuell-my-thailand-v1';

export const VALID_RUBRIC_IDS: readonly RubricId[] = [
  'ueberregional',
  'bangkok',
  'pattaya',
  'koh-samui',
  'koh-chang',
  'phuket',
  'chiang-mai',
  'isaan',
] as const;

export interface MyThailandPrefs {
  rubrics: RubricId[];
  enabled: boolean;
}

export const DEFAULT_MY_THAILAND_PREFS: MyThailandPrefs = {
  rubrics: [],
  enabled: false,
};

export interface MyThailandLabels {
  toolbarButtonLabel: string;
  panelHeading: string;
  panelSubtitle: string;
  applyFilterLabel: string;
  showAllLabel: string;
  selectAllLabel: string;
  resetLabel: string;
  closeLabel: string;
  selectedCountLabel: (selected: number, total: number) => string;
  activeSummaryLabel: (selected: number, total: number) => string;
  emptySelectionHint: string;
}

export const MY_THAILAND_LABELS: Record<LangCode, MyThailandLabels> = {
  de: {
    toolbarButtonLabel: 'Mein Thailand',
    panelHeading: 'Mein Thailand — Wunsch-Rubriken',
    panelSubtitle: 'Wählen Sie Ihre bevorzugten Regionen. Ihre Auswahl bleibt bei jedem Besuch lokal gespeichert.',
    applyFilterLabel: 'Nur meine Rubriken',
    showAllLabel: 'Alle Rubriken zeigen',
    selectAllLabel: 'Alle wählen',
    resetLabel: 'Zurücksetzen',
    closeLabel: 'Schließen',
    selectedCountLabel: (s, t) => `${s}/${t} gewählt`,
    activeSummaryLabel: (s, t) => `Mein Thailand aktiv (${s} von ${t} Rubriken)`,
    emptySelectionHint: 'Tippen Sie auf eine oder mehrere Rubriken, um Ihre persönliche Ausgabe zusammenzustellen.',
  },
  th: {
    toolbarButtonLabel: 'ไทยแลนด์ของฉัน',
    panelHeading: 'ไทยแลนด์ของฉัน — เลือกหมวดข่าวโปรด',
    panelSubtitle: 'เลือกภูมิภาคที่สนใจ ระบบจะบันทึกการตั้งค่าไว้ในเบราว์เซอร์ของคุณโดยอัตโนมัติ',
    applyFilterLabel: 'แสดงเฉพาะหมวดของฉัน',
    showAllLabel: 'แสดงทุกหมวด',
    selectAllLabel: 'เลือกทั้งหมด',
    resetLabel: 'ล้างค่า',
    closeLabel: 'ปิด',
    selectedCountLabel: (s, t) => `เลือกแล้ว ${s}/${t}`,
    activeSummaryLabel: (s, t) => `กำลังกรองไทยแลนด์ของฉัน (${s} จาก ${t} หมวด)`,
    emptySelectionHint: 'แตะเลือกภูมิภาคที่ต้องการเพื่อจัดหน้าหนังสือพิมพ์ส่วนตัวของคุณ',
  },
  en: {
    toolbarButtonLabel: 'My Thailand',
    panelHeading: 'My Thailand — Preferred Sections',
    panelSubtitle: 'Choose your favorite Thai regions. Your selection stays saved locally for your daily return.',
    applyFilterLabel: 'My sections only',
    showAllLabel: 'Show all sections',
    selectAllLabel: 'Select all',
    resetLabel: 'Reset',
    closeLabel: 'Close',
    selectedCountLabel: (s, t) => `${s}/${t} selected`,
    activeSummaryLabel: (s, t) => `My Thailand active (${s} of ${t} sections)`,
    emptySelectionHint: 'Pick one or more sections below to personalize your daily front page.',
  },
  ru: {
    toolbarButtonLabel: 'Мой Таиланд',
    panelHeading: 'Мой Таиланд — Избранные рубрики',
    panelSubtitle: 'Выберите любимые регионы Таиланда. Выбор сохраняется локально в вашем браузере.',
    applyFilterLabel: 'Только мои рубрики',
    showAllLabel: 'Показать все рубрики',
    selectAllLabel: 'Выбрать все',
    resetLabel: 'Сбросить',
    closeLabel: 'Закрыть',
    selectedCountLabel: (s, t) => `Выбрано ${s}/${t}`,
    activeSummaryLabel: (s, t) => `Мой Таиланд активен (${s} из ${t} рубрик)`,
    emptySelectionHint: 'Нажмите на одну или несколько рубрик, чтобы настроить свою ленту выпуска.',
  },
  zh: {
    toolbarButtonLabel: '我的泰国',
    panelHeading: '我的泰国 — 自定义关注板块',
    panelSubtitle: '勾选您最关注的泰国地区，设置将保存在本地以便每日回访直接阅读。',
    applyFilterLabel: '仅看我的板块',
    showAllLabel: '显示全部板块',
    selectAllLabel: '全选',
    resetLabel: '重置',
    closeLabel: '关闭',
    selectedCountLabel: (s, t) => `已选 ${s}/${t}`,
    activeSummaryLabel: (s, t) => `已开启「我的泰国」（${s}/${t} 个板块）`,
    emptySelectionHint: '点击下方任意地区板块，即可定制您的专属头条视野。',
  },
  fr: {
    toolbarButtonLabel: 'Ma Thaïlande',
    panelHeading: 'Ma Thaïlande — Rubriques favorites',
    panelSubtitle: 'Sélectionnez vos régions préférées. Votre choix reste enregistré localement à chaque visite.',
    applyFilterLabel: 'Mes rubriques seulement',
    showAllLabel: 'Tout afficher',
    selectAllLabel: 'Tout sélectionner',
    resetLabel: 'Réinitialiser',
    closeLabel: 'Fermer',
    selectedCountLabel: (s, t) => `${s}/${t} choisies`,
    activeSummaryLabel: (s, t) => `Ma Thaïlande actif (${s} sur ${t} rubriques)`,
    emptySelectionHint: 'Cliquez sur une ou plusieurs rubriques pour personnaliser votre édition du jour.',
  },
  es: {
    toolbarButtonLabel: 'Mi Tailandia',
    panelHeading: 'Mi Tailandia — Secciones favoritas',
    panelSubtitle: 'Elija sus regiones preferidas. Su selección se guarda localmente para cada visita diaria.',
    applyFilterLabel: 'Solo mis secciones',
    showAllLabel: 'Mostrar todas',
    selectAllLabel: 'Seleccionar todas',
    resetLabel: 'Restablecer',
    closeLabel: 'Cerrar',
    selectedCountLabel: (s, t) => `${s}/${t} elegidas`,
    activeSummaryLabel: (s, t) => `Mi Tailandia activo (${s} de ${t} secciones)`,
    emptySelectionHint: 'Pulse en una o más secciones para personalizar su edición diaria.',
  },
  it: {
    toolbarButtonLabel: 'La mia Thailandia',
    panelHeading: 'La mia Thailandia — Sezioni preferite',
    panelSubtitle: 'Scegli le tue regioni preferite. La selezione resta salvata localmente a ogni visita.',
    applyFilterLabel: 'Solo le mie sezioni',
    showAllLabel: 'Mostra tutte le sezioni',
    selectAllLabel: 'Seleziona tutte',
    resetLabel: 'Reimposta',
    closeLabel: 'Chiudi',
    selectedCountLabel: (s, t) => `${s}/${t} scelte`,
    activeSummaryLabel: (s, t) => `La mia Thailandia attiva (${s} di ${t} sezioni)`,
    emptySelectionHint: 'Tocca una o più sezioni qui sotto per personalizzare la tua prima pagina quotidiana.',
  },
};

function isValidRubricId(value: unknown): value is RubricId {
  return typeof value === 'string' && (VALID_RUBRIC_IDS as readonly string[]).includes(value);
}

export function sanitizeRubricSelection(list: unknown): RubricId[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<RubricId>();
  const cleaned: RubricId[] = [];
  for (const item of list) {
    if (isValidRubricId(item) && !seen.has(item)) {
      seen.add(item);
      cleaned.push(item);
    }
  }
  return cleaned;
}

export function parseMyThailandPrefs(raw: string | null | undefined): MyThailandPrefs {
  if (!raw) return DEFAULT_MY_THAILAND_PREFS;
  try {
    const parsed = JSON.parse(raw) as Partial<MyThailandPrefs> | null;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_MY_THAILAND_PREFS;
    const rubrics = sanitizeRubricSelection(parsed.rubrics);
    const enabled = Boolean(parsed.enabled) && rubrics.length > 0;
    return { rubrics, enabled };
  } catch {
    return DEFAULT_MY_THAILAND_PREFS;
  }
}

export function loadMyThailandPrefs(
  storage: Pick<Storage, 'getItem'> | undefined = typeof window !== 'undefined' ? window.localStorage : undefined
): MyThailandPrefs {
  if (!storage) return DEFAULT_MY_THAILAND_PREFS;
  try {
    return parseMyThailandPrefs(storage.getItem(MY_THAILAND_STORAGE_KEY));
  } catch {
    return DEFAULT_MY_THAILAND_PREFS;
  }
}

export function saveMyThailandPrefs(
  prefs: MyThailandPrefs,
  storage: Pick<Storage, 'setItem'> | undefined = typeof window !== 'undefined' ? window.localStorage : undefined
): MyThailandPrefs {
  const rubrics = sanitizeRubricSelection(prefs.rubrics);
  const normalized: MyThailandPrefs = {
    rubrics,
    enabled: Boolean(prefs.enabled) && rubrics.length > 0,
  };
  if (storage) {
    try {
      storage.setItem(MY_THAILAND_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore quota / sandbox errors
    }
  }
  return normalized;
}

export function toggleMyThailandRubric(current: MyThailandPrefs, rubricId: RubricId): MyThailandPrefs {
  const exists = current.rubrics.includes(rubricId);
  const nextRubrics = exists
    ? current.rubrics.filter((r) => r !== rubricId)
    : [...current.rubrics, rubricId];
  return {
    rubrics: nextRubrics,
    enabled: nextRubrics.length > 0 ? true : false,
  };
}

export function isRubricVisibleInMyThailand(rubricId: RubricId, prefs: MyThailandPrefs): boolean {
  if (!prefs.enabled || prefs.rubrics.length === 0) return true;
  return prefs.rubrics.includes(rubricId);
}
