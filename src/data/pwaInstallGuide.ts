import type { LangCode } from '../data/types';

export type PwaPlatform = 'ios' | 'android' | 'windows' | 'mac';

export const PWA_PLATFORMS: readonly PwaPlatform[] = ['ios', 'android', 'windows', 'mac'] as const;

export const PWA_OPEN_WIZARD_EVENT = 'thailand-aktuell:open-pwa-wizard';

export interface PwaGuideStep {
  title: string;
  description: string;
  /** Short localized UI callout rendered inside the step diagram SVG */
  callout: string;
}

export interface PwaPlatformGuide {
  tabLabel: string;
  browserHint: string;
  steps: readonly [PwaGuideStep, PwaGuideStep, PwaGuideStep];
}

export interface PwaWizardLangData {
  kicker: string;
  modalTitle: string;
  modalSubtitle: string;
  detectedSuffix: string;
  tabsAriaLabel: string;
  directInstallTitle: string;
  directInstallDesc: string;
  directInstallCta: string;
  offlineNote: string;
  closeLabel: string;
  subscribeBoxButtonLabel: string;
  platforms: Record<PwaPlatform, PwaPlatformGuide>;
}

/**
 * Pure platform detector used identically in React, static HTML, and unit tests.
 */
export function detectPwaPlatform(userAgent: string = '', platformHint: string = ''): PwaPlatform {
  const ua = userAgent.toLowerCase();
  const hint = platformHint.toLowerCase();

  if (/iphone|ipad|ipod/.test(ua) || /iphone|ipad|ipod/.test(hint)) {
    return 'ios';
  }
  if (/android/.test(ua) || /android/.test(hint)) {
    return 'android';
  }
  if (/macintosh|mac os x|macintel|macarm|darwin/.test(ua) || /mac/.test(hint)) {
    return 'mac';
  }
  return 'windows';
}

export const PWA_INSTALL_WIZARD_DATA: Record<LangCode, PwaWizardLangData> = {
  de: {
    kicker: 'PWA-Installationsassistent · Offline-App',
    modalTitle: 'THAILAND AKTUELL als App speichern',
    modalSubtitle:
      'Wählen Sie Ihr Gerät: In drei Schritten erscheint unser Symbol direkt auf Ihrem Startbildschirm, Desktop oder im Dock — kostenlos und ohne App Store.',
    detectedSuffix: 'Ihr Gerät',
    tabsAriaLabel: 'Plattform für die Installationsanleitung wählen',
    directInstallTitle: 'Schnell-Installation verfügbar',
    directInstallDesc:
      'Ihr Browser unterstützt die direkte 1-Klick-Installation — oder nutzen Sie die bebilderte Anleitung unten.',
    directInstallCta: 'Jetzt direkt installieren',
    offlineNote:
      'Datensparsam ohne Tracking: Einmal geöffnet, bleibt die aktuelle Ausgabe auch im Flugzeug oder ohne Mobilfunknetz offline lesbar.',
    closeLabel: 'Schließen',
    subscribeBoxButtonLabel: 'Als App speichern (Anleitung)',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Empfohlen: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'In Safari auf „Teilen“ tippen',
            description:
              'Öffnen Sie trindo.de in Safari und tippen Sie unten in der Leiste (auf dem iPad oben rechts) auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).',
            callout: 'Teilen',
          },
          {
            title: '„Zum Home-Bildschirm“ wählen',
            description:
              'Scrollen Sie im Teilen-Menü leicht nach unten und tippen Sie auf „Zum Home-Bildschirm“ (+).',
            callout: 'Zum Home-Bildschirm',
          },
          {
            title: 'Mit „Hinzufügen“ bestätigen',
            description:
              'Tippen Sie oben rechts auf „Hinzufügen“. Das THAILAND-AKTUELL-Emblem erscheint sofort als App-Symbol auf Ihrem Startbildschirm.',
            callout: 'Hinzufügen',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Empfohlen: Google Chrome oder Edge',
        steps: [
          {
            title: 'Browser-Menü (⋮) öffnen',
            description:
              'Öffnen Sie trindo.de in Chrome und tippen Sie oben rechts neben der Adresszeile auf die drei Punkte (⋮).',
            callout: 'Menü ⋮',
          },
          {
            title: '„App installieren“ antippen',
            description:
              'Wählen Sie im Menü den Eintrag „App installieren“ (oder „Zum Startbildschirm hinzufügen“).',
            callout: 'App installieren',
          },
          {
            title: 'Installation bestätigen',
            description:
              'Tippen Sie im Bestätigungsfenster auf „Installieren“. THAILAND AKTUELL startet danach im Vollbild wie eine native App.',
            callout: 'Installieren',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Empfohlen: Google Chrome oder Microsoft Edge',
        steps: [
          {
            title: 'Install-Symbol in der Adressleiste',
            description:
              'Klicken Sie rechts in der Adresszeile von Chrome oder Edge auf das kleine Monitor-/App-Symbol (oder öffnen Sie das Menü ⋮ → „Speichern und teilen“).',
            callout: 'Installieren',
          },
          {
            title: 'Dialog mit „Installieren“ bestätigen',
            description:
              'Im kleinen Pop-up neben der Adresszeile erscheint unser Logo. Klicken Sie auf „Installieren“.',
            callout: 'App speichern',
          },
          {
            title: 'Im Startmenü & an Taskleiste',
            description:
              'THAILAND AKTUELL öffnet sich im eigenen Zeitungsfenster und lässt sich per Rechtsklick fest an die Windows-Taskleiste oder den Desktop anheften.',
            callout: 'Taskleiste',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Empfohlen: Safari (macOS Sonoma+) oder Chrome',
        steps: [
          {
            title: '„Teilen“ oder Menü „Ablage“ öffnen',
            description:
              'Klicken Sie in Safari oben rechts auf das Teilen-Symbol (oder in der Menüleiste auf „Ablage“). In Chrome finden Sie das Install-Symbol rechts in der Adresszeile.',
            callout: 'Ablage / Teilen',
          },
          {
            title: '„Zum Dock hinzufügen“ wählen',
            description:
              'Wählen Sie „Zum Dock hinzufügen…“ (in Chrome: „THAILAND AKTUELL installieren“) und prüfen Sie Namen und Symbol.',
            callout: 'Zum Dock',
          },
          {
            title: 'Mit „Hinzufügen“ im Dock sichern',
            description:
              'Klicken Sie auf „Hinzufügen“. Ab sofort liegt THAILAND AKTUELL direkt neben Ihren anderen Mac-Programmen im Dock.',
            callout: 'Im macOS-Dock',
          },
        ],
      },
    },
  },
  th: {
    kicker: 'คู่มือติดตั้งแอป PWA · อ่านออฟไลน์',
    modalTitle: 'บันทึก THAILAND AKTUELL เป็นแอป',
    modalSubtitle:
      'เลือกอุปกรณ์ของคุณ ทำตาม 3 ขั้นตอนง่ายๆ เพื่อวางไอคอนช้างสีทองบนหน้าจอหลักหรือเดสก์ท็อป ฟรีและไม่ต้องผ่าน App Store',
    detectedSuffix: 'อุปกรณ์นี้',
    tabsAriaLabel: 'เลือกอุปกรณ์สำหรับคู่มือการติดตั้ง',
    directInstallTitle: 'พร้อมติดตั้งด้วย 1 คลิก',
    directInstallDesc:
      'เบราว์เซอร์ของคุณรองรับการติดตั้งโดยตรงทันที หรือดูภาพขั้นตอนประกอบด้านล่างได้',
    directInstallCta: 'ติดตั้งแอปทันที',
    offlineNote:
      'ไม่มีตัวติดตามภายนอก: เมื่อเปิดอ่านแล้ว ฉบับปัจจุบันจะถูกเก็บไว้ให้อ่านออฟไลน์ได้แม้ไม่มีอินเทอร์เน็ต',
    closeLabel: 'ปิด',
    subscribeBoxButtonLabel: 'วิธีบันทึกเป็นแอป',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'แนะนำ: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'แตะปุ่ม “แชร์” ใน Safari',
            description:
              'เปิด trindo.de ด้วย Safari แล้วแตะไอคอนแชร์ (สี่เหลี่ยมมีลูกศรชี้ขึ้น) ที่แถบด้านล่าง (หรือมุมขวาบนบน iPad)',
            callout: 'แชร์',
          },
          {
            title: 'เลือก “เพิ่มไปยังหน้าจอโฮม”',
            description:
              'เลื่อนเมนูลงเล็กน้อยแล้วแตะ “เพิ่มไปยังหน้าจอโฮม” (Add to Home Screen)',
            callout: 'เพิ่มหน้าจอโฮม',
          },
          {
            title: 'แตะ “เพิ่ม” เพื่อยืนยัน',
            description:
              'แตะ “เพิ่ม” มุมขวาบน ไอคอน THAILAND AKTUELL จะปรากฏบนหน้าจอหลักพร้อมใช้งานทันที',
            callout: 'เพิ่ม',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'แนะนำ: Google Chrome หรือ Edge',
        steps: [
          {
            title: 'เปิดเมนูเบราว์เซอร์ (⋮)',
            description:
              'เปิด trindo.de ใน Chrome แล้วแตะจุดสามจุด (⋮) ที่มุมขวาบนข้างแถบที่อยู่',
            callout: 'เมนู ⋮',
          },
          {
            title: 'แตะ “ติดตั้งแอป”',
            description:
              'เลือกเมนู “ติดตั้งแอป” (Install app) หรือ “เพิ่มลงในหน้าจอหลัก”',
            callout: 'ติดตั้งแอป',
          },
          {
            title: 'ยืนยันการติดตั้ง',
            description:
              'แตะ “ติดตั้ง” ในหน้าต่างยืนยัน จากนั้นเปิดอ่านแบบเต็มหน้าจอเหมือนแอปทั่วไปได้ทันที',
            callout: 'ติดตั้ง',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'แนะนำ: Google Chrome หรือ Microsoft Edge',
        steps: [
          {
            title: 'คลิกไอคอนติดตั้งในแถบที่อยู่',
            description:
              'คลิกไอคอนรูปหน้าจอ/แอปทางด้านขวาของแถบที่อยู่ใน Chrome หรือ Edge (หรือเปิดเมนู ⋮ → บันทึกและแชร์)',
            callout: 'ติดตั้ง',
          },
          {
            title: 'ยืนยัน “ติดตั้ง” ในหน้าต่างย่อย',
            description:
              'เมื่อเห็นหน้าต่างที่มีโลโก้ของเราปรากฏขึ้น ให้คลิกปุ่ม “ติดตั้ง” (Install)',
            callout: 'บันทึกแอป',
          },
          {
            title: 'ปักหมุดไว้ที่ทาสก์บาร์หรือเดสก์ท็อป',
            description:
              'THAILAND AKTUELL จะเปิดในหน้าต่างเฉพาะ และสามารถคลิกขวาเพื่อปักหมุดบนทาสก์บาร์ Windows ได้ทันที',
            callout: 'ทาสก์บาร์',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'แนะนำ: Safari (macOS Sonoma+) หรือ Chrome',
        steps: [
          {
            title: 'คลิก “แชร์” หรือเมนู “ไฟล์”',
            description:
              'ใน Safari คลิกไอคอนแชร์มุมขวาบน หรือเลือกเมนู “ไฟล์” (File) ส่วนใน Chrome คลิกไอคอนติดตั้งในแถบที่อยู่',
            callout: 'ไฟล์ / แชร์',
          },
          {
            title: 'เลือก “เพิ่มไปยัง Dock”',
            description:
              'คลิก “เพิ่มไปยัง Dock…” (Add to Dock) หรือใน Chrome เลือกติดตั้งแอป THAILAND AKTUELL',
            callout: 'เพิ่มไปที่ Dock',
          },
          {
            title: 'กด “เพิ่ม” เพื่อวางใน Dock',
            description:
              'กด “เพิ่ม” ไอคอนหนังสือพิมพ์ของเราจะไปอยู่ใน Dock บน Mac พร้อมเปิดอ่านทุกเช้า',
            callout: 'ใน macOS Dock',
          },
        ],
      },
    },
  },
  en: {
    kicker: 'PWA Installation Guide · Offline App',
    modalTitle: 'Save THAILAND AKTUELL as an App',
    modalSubtitle:
      'Choose your device: in three quick steps, our golden-elephant emblem appears on your Home Screen, desktop, or Dock — free and without an app store.',
    detectedSuffix: 'Your device',
    tabsAriaLabel: 'Choose device for installation instructions',
    directInstallTitle: '1-Click Install Available',
    directInstallDesc:
      'Your browser supports instant installation — click below or browse the visual guide for all devices.',
    directInstallCta: 'Install Now',
    offlineNote:
      'Zero trackers, zero app-store lock-in: once opened, the current issue stays readable offline on flights or without mobile signal.',
    closeLabel: 'Close',
    subscribeBoxButtonLabel: 'Save as App (Guide)',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Recommended: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'Tap “Share” in Safari',
            description:
              'Open trindo.de in Safari and tap the Share icon (square with an upward arrow) in the bottom toolbar (top-right on iPad).',
            callout: 'Share',
          },
          {
            title: 'Choose “Add to Home Screen”',
            description:
              'Scroll slightly down the Share sheet and tap “Add to Home Screen” (+).',
            callout: 'Add to Home Screen',
          },
          {
            title: 'Confirm with “Add”',
            description:
              'Tap “Add” in the top-right corner. The THAILAND AKTUELL emblem now sits right on your Home Screen.',
            callout: 'Add',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Recommended: Google Chrome or Edge',
        steps: [
          {
            title: 'Open the browser menu (⋮)',
            description:
              'Open trindo.de in Chrome and tap the three-dot menu (⋮) in the top-right corner next to the address bar.',
            callout: 'Menu ⋮',
          },
          {
            title: 'Tap “Install app”',
            description:
              'Select “Install app” (or “Add to Home screen”) from the menu list.',
            callout: 'Install app',
          },
          {
            title: 'Confirm installation',
            description:
              'Tap “Install” in the prompt. THAILAND AKTUELL now launches full-screen like a native newspaper app.',
            callout: 'Install',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Recommended: Google Chrome or Microsoft Edge',
        steps: [
          {
            title: 'Click the Install icon in the address bar',
            description:
              'Click the small screen/app install icon on the right side of the Chrome or Edge address bar (or open menu ⋮ → “Cast, save, and share”).',
            callout: 'Install icon',
          },
          {
            title: 'Confirm “Install” in the dialog',
            description:
              'A compact dialog displays our golden emblem. Click “Install” to save the web app.',
            callout: 'Install app',
          },
          {
            title: 'Pin to Start Menu or Taskbar',
            description:
              'THAILAND AKTUELL opens in its own standalone window and can be pinned straight to your Windows Taskbar or Desktop.',
            callout: 'Taskbar',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Recommended: Safari (macOS Sonoma+) or Chrome',
        steps: [
          {
            title: 'Click “Share” or open “File” menu',
            description:
              'In Safari, click the Share button in the top-right toolbar (or open the “File” menu). In Chrome, click the install icon inside the address bar.',
            callout: 'File / Share',
          },
          {
            title: 'Select “Add to Dock”',
            description:
              'Choose “Add to Dock…” (in Chrome: “Install THAILAND AKTUELL”) and verify the title and icon.',
            callout: 'Add to Dock',
          },
          {
            title: 'Click “Add” to keep it in your Dock',
            description:
              'Click “Add”. THAILAND AKTUELL now lives right inside your macOS Dock alongside your everyday apps.',
            callout: 'In macOS Dock',
          },
        ],
      },
    },
  },
  ru: {
    kicker: 'Помощник установки PWA · Офлайн-приложение',
    modalTitle: 'Сохранить THAILAND AKTUELL как приложение',
    modalSubtitle:
      'Выберите ваше устройство: за три простых шага наш значок появится на главном экране, рабочем столе или в Dock — бесплатно и без магазина приложений.',
    detectedSuffix: 'Ваше устройство',
    tabsAriaLabel: 'Выберите устройство для инструкции по установке',
    directInstallTitle: 'Доступна быстрая установка',
    directInstallDesc:
      'Ваш браузер поддерживает установку в один клик — нажмите ниже или посмотрите пошаговую инструкцию.',
    directInstallCta: 'Установить сейчас',
    offlineNote:
      'Без трекеров и App Store: открытый выпуск автоматически сохраняется для чтения офлайн в полёте или без связи.',
    closeLabel: 'Закрыть',
    subscribeBoxButtonLabel: 'Сохранить как приложение',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Рекомендуется: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'Нажмите «Поделиться» в Safari',
            description:
              'Откройте trindo.de в Safari и нажмите значок «Поделиться» (квадрат со стрелкой вверх) на нижней панели (на iPad — справа вверху).',
            callout: 'Поделиться',
          },
          {
            title: 'Выберите «На экран „Домой“»',
            description:
              'Прокрутите меню вниз и нажмите «На экран „Домой“» (+).',
            callout: 'На экран Домой',
          },
          {
            title: 'Нажмите «Добавить»',
            description:
              'Подтвердите кнопкой «Добавить» в правом верхнем углу — эмблема THAILAND AKTUELL появится на главном экране.',
            callout: 'Добавить',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Рекомендуется: Google Chrome или Edge',
        steps: [
          {
            title: 'Откройте меню браузера (⋮)',
            description:
              'Откройте trindo.de в Chrome и нажмите три точки (⋮) в правом верхнем углу рядом с адресной строкой.',
            callout: 'Меню ⋮',
          },
          {
            title: 'Нажмите «Установить приложение»',
            description:
              'Выберите в списке «Установить приложение» (или «Добавить на главный экран»).',
            callout: 'Установить',
          },
          {
            title: 'Подтвердите установку',
            description:
              'Нажмите «Установить» в диалоге. Газета будет открываться на весь экран как полноценное приложение.',
            callout: 'Готово',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Рекомендуется: Google Chrome или Microsoft Edge',
        steps: [
          {
            title: 'Значок установки в адресной строке',
            description:
              'Нажмите значок монитора/приложения справа в адресной строке Chrome или Edge (или откройте меню ⋮ → «Сохранить и поделиться»).',
            callout: 'Установить',
          },
          {
            title: 'Подтвердите «Установить»',
            description:
              'Во всплывающем окне с нашим логотипом нажмите «Установить».',
            callout: 'Сохранить',
          },
          {
            title: 'Закрепите на панели задач',
            description:
              'THAILAND AKTUELL откроется в отдельном окне, а значок можно закрепить в меню «Пуск», на рабочем столе или панели задач.',
            callout: 'Панель задач',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Рекомендуется: Safari (macOS Sonoma+) или Chrome',
        steps: [
          {
            title: 'Откройте «Поделиться» или «Файл»',
            description:
              'В Safari нажмите «Поделиться» справа на панели или меню «Файл». В Chrome нажмите значок установки в адресной строке.',
            callout: 'Файл / Поделиться',
          },
          {
            title: 'Выберите «Добавить в Dock»',
            description:
              'Нажмите «Добавить в Dock…» (в Chrome — «Установить THAILAND AKTUELL»).',
            callout: 'В Dock',
          },
          {
            title: 'Нажмите «Добавить»',
            description:
              'Подтвердите кнопкой «Добавить» — значок THAILAND AKTUELL закрепится прямо в macOS Dock.',
            callout: 'В macOS Dock',
          },
        ],
      },
    },
  },
  zh: {
    kicker: 'PWA 安装向导 · 离线阅读应用',
    modalTitle: '将《泰国今日》保存为桌面应用',
    modalSubtitle:
      '选择您的设备：只需 3 步，即可将金色大象徽标添加到主屏幕、桌面或程序坞——免费且无需应用商店。',
    detectedSuffix: '当前设备',
    tabsAriaLabel: '选择设备查看安装步骤',
    directInstallTitle: '支持一键直接安装',
    directInstallDesc:
      '您当前的浏览器支持直接安装，可点击下方按钮，或查看各平台图文说明。',
    directInstallCta: '立即一键安装',
    offlineNote:
      '零追踪、无需商店：打开过的当日报纸将自动缓存，乘机或无网络时依然流畅阅读。',
    closeLabel: '关闭',
    subscribeBoxButtonLabel: '保存为应用（图文教程）',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: '推荐浏览器：Safari（iOS / iPadOS）',
        steps: [
          {
            title: '在 Safari 点击“共享”图标',
            description:
              '使用 Safari 打开 trindo.de，点击底部工具栏（iPad 在右上角）的共享图标（带向上箭头的方框）。',
            callout: '共享',
          },
          {
            title: '选择“添加到主屏幕”',
            description:
              '在共享菜单中向下轻滑，点击“添加到主屏幕”（+）。',
            callout: '添加到主屏幕',
          },
          {
            title: '点击右上角“添加”完成',
            description:
              '点击“添加”，《泰国今日》金色大象图标将立即出现在您的主屏幕上。',
            callout: '添加',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: '推荐浏览器：Google Chrome 或 Edge',
        steps: [
          {
            title: '打开浏览器菜单 (⋮)',
            description:
              '在 Chrome 打开 trindo.de，点击右上角地址栏旁的三点菜单 (⋮)。',
            callout: '菜单 ⋮',
          },
          {
            title: '点击“安装应用”',
            description:
              '在下拉菜单中选择“安装应用”（或“添加到主屏幕”）。',
            callout: '安装应用',
          },
          {
            title: '确认安装',
            description:
              '在弹窗中点击“安装”，即可像原生新闻应用一样全屏启动并离线阅读。',
            callout: '安装',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: '推荐浏览器：Google Chrome 或 Microsoft Edge',
        steps: [
          {
            title: '点击地址栏右侧的安装图标',
            description:
              '在 Chrome 或 Edge 地址栏最右侧点击小电脑/应用安装图标（或点菜单 ⋮ →“投放、保存和分享”）。',
            callout: '安装图标',
          },
          {
            title: '在弹窗中点击“安装”',
            description:
              '弹出带有我们徽标的确认框后，点击“安装”按钮。',
            callout: '安装应用',
          },
          {
            title: '固定到任务栏或桌面',
            description:
              '《泰国今日》将以独立窗口打开，并可右键固定在 Windows 任务栏或开始菜单中。',
            callout: '任务栏',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: '推荐浏览器：Safari（macOS Sonoma+）或 Chrome',
        steps: [
          {
            title: '点击“共享”或顶部“文件”菜单',
            description:
              '在 Safari 点击右上角共享按钮（或菜单栏“文件”）；在 Chrome 点击地址栏右侧的安装图标。',
            callout: '文件 / 共享',
          },
          {
            title: '选择“添加到程序坞”',
            description:
              '点击“添加到程序坞…”（Chrome 中为“安装 THAILAND AKTUELL”）。',
            callout: '添加到程序坞',
          },
          {
            title: '点击“添加”常驻程序坞',
            description:
              '点击“添加”，金色大象图标将直接出现在 macOS 程序坞中，一键打开当日报纸。',
            callout: 'macOS 程序坞',
          },
        ],
      },
    },
  },
  fr: {
    kicker: 'Assistant d’installation PWA · Application hors ligne',
    modalTitle: 'Enregistrer THAILAND AKTUELL comme application',
    modalSubtitle:
      'Choisissez votre appareil : en trois étapes, notre emblème apparaît sur votre écran d’accueil, votre bureau ou le Dock — gratuitement et sans App Store.',
    detectedSuffix: 'Votre appareil',
    tabsAriaLabel: 'Choisir un appareil pour le guide d’installation',
    directInstallTitle: 'Installation en 1 clic disponible',
    directInstallDesc:
      'Votre navigateur prend en charge l’installation directe — cliquez ci-dessous ou suivez le guide illustré.',
    directInstallCta: 'Installer maintenant',
    offlineNote:
      'Sans traceurs ni magasin d’applications : une fois ouverte, l’édition du jour reste lisible hors ligne en avion ou sans réseau.',
    closeLabel: 'Fermer',
    subscribeBoxButtonLabel: 'Enregistrer en appli (Guide)',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Recommandé : Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'Touchez « Partager » dans Safari',
            description:
              'Ouvrez trindo.de dans Safari puis touchez l’icône Partager (carré avec flèche vers le haut) en bas de l’écran (en haut à droite sur iPad).',
            callout: 'Partager',
          },
          {
            title: 'Choisissez « Sur l’écran d’accueil »',
            description:
              'Faites légèrement défiler le menu et touchez « Sur l’écran d’accueil » (+).',
            callout: 'Écran d’accueil',
          },
          {
            title: 'Confirmez avec « Ajouter »',
            description:
              'Touchez « Ajouter » en haut à droite. L’emblème THAILAND AKTUELL s’affiche aussitôt sur votre écran d’accueil.',
            callout: 'Ajouter',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Recommandé : Google Chrome ou Edge',
        steps: [
          {
            title: 'Ouvrez le menu du navigateur (⋮)',
            description:
              'Ouvrez trindo.de dans Chrome et touchez les trois points (⋮) en haut à droite près de la barre d’adresse.',
            callout: 'Menu ⋮',
          },
          {
            title: 'Touchez « Installer l’application »',
            description:
              'Sélectionnez « Installer l’application » (ou « Ajouter à l’écran d’accueil »).',
            callout: 'Installer',
          },
          {
            title: 'Confirmez l’installation',
            description:
              'Touchez « Installer » dans la fenêtre de confirmation. Le journal s’ouvre ensuite en plein écran comme une appli native.',
            callout: 'Confirmer',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Recommandé : Google Chrome ou Microsoft Edge',
        steps: [
          {
            title: 'Icône d’installation dans la barre d’adresse',
            description:
              'Cliquez sur la petite icône d’écran à droite de la barre d’adresse Chrome ou Edge (ou menu ⋮ → « Enregistrer et partager »).',
            callout: 'Installer',
          },
          {
            title: 'Cliquez sur « Installer »',
            description:
              'Dans la fenêtre affichant notre logo, confirmez en cliquant sur « Installer ».',
            callout: 'Enregistrer',
          },
          {
            title: 'Épinglé au bureau ou à la barre des tâches',
            description:
              'THAILAND AKTUELL s’ouvre dans sa propre fenêtre dédiée et peut être épinglé à la barre des tâches Windows.',
            callout: 'Barre des tâches',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Recommandé : Safari (macOS Sonoma+) ou Chrome',
        steps: [
          {
            title: 'Cliquez sur « Partager » ou « Fichier »',
            description:
              'Dans Safari, cliquez sur l’icône Partager en haut à droite (ou le menu « Fichier »). Dans Chrome, cliquez sur l’icône d’installation dans la barre d’adresse.',
            callout: 'Fichier / Partager',
          },
          {
            title: 'Choisissez « Ajouter au Dock »',
            description:
              'Sélectionnez « Ajouter au Dock… » (dans Chrome : « Installer THAILAND AKTUELL »).',
            callout: 'Ajouter au Dock',
          },
          {
            title: 'Validez avec « Ajouter »',
            description:
              'Cliquez sur « Ajouter ». THAILAND AKTUELL apparaît immédiatement dans votre Dock macOS.',
            callout: 'Dans le Dock',
          },
        ],
      },
    },
  },
  es: {
    kicker: 'Asistente de instalación PWA · App sin conexión',
    modalTitle: 'Guardar THAILAND AKTUELL como aplicación',
    modalSubtitle:
      'Elija su dispositivo: en tres breves pasos nuestro emblema aparecerá en su pantalla de inicio, escritorio o Dock — gratis y sin App Store.',
    detectedSuffix: 'Su dispositivo',
    tabsAriaLabel: 'Elegir dispositivo para la guía de instalación',
    directInstallTitle: 'Instalación en 1 clic disponible',
    directInstallDesc:
      'Su navegador permite instalarla al instante — pulse abajo o consulte la guía ilustrada.',
    directInstallCta: 'Instalar ahora',
    offlineNote:
      'Sin rastreadores ni tiendas: una vez abierta, la edición actual sigue disponible sin conexión en vuelos o sin cobertura.',
    closeLabel: 'Cerrar',
    subscribeBoxButtonLabel: 'Guardar como app (Guía)',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Recomendado: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'Pulse «Compartir» en Safari',
            description:
              'Abra trindo.de en Safari y pulse el icono Compartir (cuadrado con flecha hacia arriba) en la barra inferior (arriba a la derecha en iPad).',
            callout: 'Compartir',
          },
          {
            title: 'Elija «Añadir a pantalla de inicio»',
            description:
              'Deslice ligeramente el menú y toque «Añadir a pantalla de inicio» (+).',
            callout: 'Pantalla de inicio',
          },
          {
            title: 'Confirme con «Añadir»',
            description:
              'Pulse «Añadir» arriba a la derecha. El emblema de THAILAND AKTUELL aparecerá al instante en su pantalla de inicio.',
            callout: 'Añadir',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Recomendado: Google Chrome o Edge',
        steps: [
          {
            title: 'Abra el menú del navegador (⋮)',
            description:
              'Abra trindo.de en Chrome y toque los tres puntos (⋮) arriba a la derecha junto a la barra de direcciones.',
            callout: 'Menú ⋮',
          },
          {
            title: 'Toque «Instalar aplicación»',
            description:
              'Seleccione «Instalar aplicación» (o «Añadir a pantalla de inicio»).',
            callout: 'Instalar app',
          },
          {
            title: 'Confirme la instalación',
            description:
              'Pulse «Instalar» en el aviso. THAILAND AKTUELL se abrirá a pantalla completa como una app nativa.',
            callout: 'Instalar',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Recomendado: Google Chrome o Microsoft Edge',
        steps: [
          {
            title: 'Icono de instalación en la barra',
            description:
              'Haga clic en el pequeño icono de pantalla/app a la derecha de la barra de direcciones de Chrome o Edge (o menú ⋮ → «Guardar y compartir»).',
            callout: 'Instalar',
          },
          {
            title: 'Confirme «Instalar» en el cuadro',
            description:
              'En la ventana emergente con nuestro logotipo, haga clic en «Instalar».',
            callout: 'Guardar app',
          },
          {
            title: 'Anclada en Inicio y barra de tareas',
            description:
              'THAILAND AKTUELL se abre en su propia ventana y puede anclarse directamente a la barra de tareas o al escritorio.',
            callout: 'Barra de tareas',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Recomendado: Safari (macOS Sonoma+) o Chrome',
        steps: [
          {
            title: 'Abra «Compartir» o el menú «Archivo»',
            description:
              'En Safari pulse el icono Compartir arriba a la derecha (o el menú «Archivo»). En Chrome haga clic en el icono de instalación en la barra de direcciones.',
            callout: 'Archivo / Compartir',
          },
          {
            title: 'Seleccione «Añadir al Dock»',
            description:
              'Elija «Añadir al Dock…» (en Chrome: «Instalar THAILAND AKTUELL»).',
            callout: 'Añadir al Dock',
          },
          {
            title: 'Pulse «Añadir» para guardarla',
            description:
              'Haga clic en «Añadir». Desde ahora THAILAND AKTUELL vivirá directamente en su Dock de macOS.',
            callout: 'En macOS Dock',
          },
        ],
      },
    },
  },
  it: {
    kicker: 'Guida installazione PWA · App offline',
    modalTitle: 'Salva THAILAND AKTUELL come app',
    modalSubtitle:
      'Scegli il tuo dispositivo: in tre brevi passaggi il nostro emblema apparirà sulla schermata Home, sul desktop o nel Dock — gratis e senza App Store.',
    detectedSuffix: 'Il tuo dispositivo',
    tabsAriaLabel: 'Scegli dispositivo per le istruzioni di installazione',
    directInstallTitle: 'Installazione rapida in 1 clic disponibile',
    directInstallDesc:
      'Il tuo browser supporta l’installazione diretta — clicca qui sotto oppure segui la guida illustrata.',
    directInstallCta: 'Installa subito',
    offlineNote:
      'Zero tracker e nessuno store: una volta aperta, l’edizione corrente resta leggibile offline anche in volo o senza segnale mobile.',
    closeLabel: 'Chiudi',
    subscribeBoxButtonLabel: 'Salva come app (Guida)',
    platforms: {
      ios: {
        tabLabel: 'iPhone / iPad',
        browserHint: 'Consigliato: Safari (iOS / iPadOS)',
        steps: [
          {
            title: 'Tocca «Condividi» in Safari',
            description:
              'Apri trindo.de in Safari e tocca l’icona Condividi (quadrato con freccia verso l’alto) nella barra in basso (in alto a destra su iPad).',
            callout: 'Condividi',
          },
          {
            title: 'Scegli «Aggiungi alla schermata Home»',
            description:
              'Scorri leggermente verso il basso nel menu Condividi e tocca «Aggiungi alla schermata Home» (+).',
            callout: 'Schermata Home',
          },
          {
            title: 'Conferma con «Aggiungi»',
            description:
              'Tocca «Aggiungi» in alto a destra. L’emblema di THAILAND AKTUELL apparirà subito sulla schermata Home.',
            callout: 'Aggiungi',
          },
        ],
      },
      android: {
        tabLabel: 'Android',
        browserHint: 'Consigliato: Google Chrome o Edge',
        steps: [
          {
            title: 'Apri il menu del browser (⋮)',
            description:
              'Apri trindo.de in Chrome e tocca i tre puntini (⋮) in alto a destra accanto alla barra degli indirizzi.',
            callout: 'Menu ⋮',
          },
          {
            title: 'Tocca «Installa app»',
            description:
              'Seleziona «Installa app» (oppure «Aggiungi a schermata Home») dall’elenco.',
            callout: 'Installa app',
          },
          {
            title: 'Conferma l’installazione',
            description:
              'Tocca «Installa» nella finestra di conferma. THAILAND AKTUELL si aprirà a schermo intero come un’app nativa.',
            callout: 'Installa',
          },
        ],
      },
      windows: {
        tabLabel: 'Windows',
        browserHint: 'Consigliato: Google Chrome o Microsoft Edge',
        steps: [
          {
            title: 'Icona di installazione nella barra',
            description:
              'Fai clic sulla piccola icona schermo/app a destra della barra degli indirizzi di Chrome o Edge (oppure menu ⋮ → «Salva e condividi»).',
            callout: 'Installa',
          },
          {
            title: 'Conferma «Installa» nella finestra',
            description:
              'Nel riquadro con il nostro logo fai clic su «Installa» per salvare la web app.',
            callout: 'Salva app',
          },
          {
            title: 'Nel menu Start e barra applicazioni',
            description:
              'THAILAND AKTUELL si apre in una finestra dedicata e può essere fissata alla barra delle applicazioni o al desktop di Windows.',
            callout: 'Barra app',
          },
        ],
      },
      mac: {
        tabLabel: 'Mac',
        browserHint: 'Consigliato: Safari (macOS Sonoma+) o Chrome',
        steps: [
          {
            title: 'Apri «Condividi» o il menu «File»',
            description:
              'In Safari clicca sul pulsante Condividi in alto a destra (o sul menu «File»). In Chrome clicca sull’icona di installazione nella barra degli indirizzi.',
            callout: 'File / Condividi',
          },
          {
            title: 'Seleziona «Aggiungi al Dock»',
            description:
              'Scegli «Aggiungi al Dock…» (in Chrome: «Installa THAILAND AKTUELL») e verifica nome e icona.',
            callout: 'Aggiungi al Dock',
          },
          {
            title: 'Clicca su «Aggiungi» per fissarla',
            description:
              'Fai clic su «Aggiungi». Da ora THAILAND AKTUELL sarà sempre a portata di clic nel Dock di macOS.',
            callout: 'Nel Dock macOS',
          },
        ],
      },
    },
  },
};
