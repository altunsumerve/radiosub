/* ══════════════════════════════════════════════
   RADIOSUB — arayüz dilleri / interface languages
   Yeni dil eklemek için: LANG_META'ya bir satır,
   STRINGS ve GUIDE'a birer paket ekle.
══════════════════════════════════════════════ */

const LANG_META = [
  { code: 'tr', label: 'TR — Türkçe' },
  { code: 'en', label: 'EN — English' },
  { code: 'de', label: 'DE — Deutsch' },
  { code: 'es', label: 'ES — Español' },
  { code: 'fr', label: 'FR — Français' },
  { code: 'it', label: 'IT — Italiano' },
  { code: 'pt', label: 'PT — Português' },
  { code: 'ru', label: 'RU — Русский' },
  { code: 'zh', label: 'ZH — 中文' },
  { code: 'ja', label: 'JA — 日本語' },
];

const STRINGS = {
  tr: {
    'page-title':        'RADIOSUB-1 // Gerçek Zamanlı Radyo Altyazı ve Çevirisi',
    'ui-lang-label':     'Arayüz dili',
    'ctrl-unit':         '// KONTROL ÜNİTESİ',
    'mode-select':       '// MOD SEÇ',
    'source-lang-label': '// KAYNAK DİL (SES)',
    'target-lang-label': '// HEDEF DİL',
    'scan-window':       'TARAMA',
    'sec':               'SN',
    'detected-label':    'ALGILANDI:',
    'vu-label':          'SİN',
    'rx-title':          '// ALIM TRANSKRİPTİ',
    'trans-title':       '// ÇEVİRİ',
    'history-title':     '// OTURUM KAYDI',
    'manual-title':      '// OPERATÖR KILAVUZU',
    'tab-auto':          'OTO MOD',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'AMATÖR RADYO',
    'tab-morse':         'MORS CW',
    'btn-mode-auto':     '⬡ OTO',
    'btn-mode-speech':   '▶ SES',
    'btn-mode-morse':    '·-· MORS',
    'footer-2-short':    'SUNUCU YOK // %100 ÜCRETSİZ',
    'btn-start':         'BAŞLAT',
    'btn-stop':          'DURDUR',
    'copy':              '[ KOPYALA ]',
    'clr':               '[ TEMİZLE ]',
    'awaiting':          '// SİNYAL BEKLENİYOR_',
    'trans-empty':       '// ÇEVİRİ TAMPONU BOŞ_',
    'history-empty':     '// OTURUM KAYDI BOŞ',
    'footer-1':          'RADIOSUB-1 // AÇIK KAYNAK RADYO ALTYAZI ARACI // MIT LİSANSI',
    'msg-ready':         'RADIOSUB v1.1 — HAZIR',
    'msg-standby':       'BEKLEMEDE',
    'msg-not-supported': 'WEB SPEECH API DESTEKLENMİYOR — CHROME VEYA EDGE KULLANIN',
    'msg-mic-denied':    'MİKROFON ERİŞİMİ REDDEDİLDİ — İZİN VERİP TEKRAR DENEYİN',
    'msg-audio-err':     e => `SES HATASI: ${e}`,
    'msg-speech-err':    e => `SES API HATASI: ${e}`,
    'msg-scanning':      l => `TARANIYOR [${l}] — NET SES GEREKLİ...`,
    'msg-detected':      n => `DİL ALGILANDI: ${n} — ÇEVRİLİYOR`,
    'msg-not-detected':  'DİL ALGILANAMADI — LÜTFEN TEKRAR DENEYİN',
    'msg-receiving':     'SES İLETİMİ ALINIYOR...',
    'msg-cw-active':     'CW ÇÖZÜCÜ AKTİF — WPM KALİBRE EDİLİYOR...',
    'msg-cw-locked':     w => `CW SİNYALİ KİLİTLENDİ — ${w} WPM`,
    'not-detected-disp': 'ALGILANAMADI',
  },

  en: {
    'page-title':        'RADIOSUB-1 // Real-Time Radio Subtitles and Translation',
    'ui-lang-label':     'Interface language',
    'ctrl-unit':         '// CONTROL UNIT',
    'mode-select':       '// MODE SELECT',
    'source-lang-label': '// SOURCE LANG (VOICE)',
    'target-lang-label': '// TARGET LANG',
    'scan-window':       'SCAN WINDOW',
    'sec':               'SEC',
    'detected-label':    'DETECTED:',
    'vu-label':          'SIG',
    'rx-title':          '// RX TRANSCRIPT',
    'trans-title':       '// TRANSLATION',
    'history-title':     '// SESSION LOG',
    'manual-title':      '// OPERATOR MANUAL',
    'tab-auto':          'AUTO MODE',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'HAM RADIO',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ VOICE',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'NO BACKEND // 100% FREE',
    'btn-start':         'START RX',
    'btn-stop':          'STOP',
    'copy':              '[ COPY ]',
    'clr':               '[ CLR ]',
    'awaiting':          '// AWAITING SIGNAL_',
    'trans-empty':       '// TRANSLATION BUFFER EMPTY_',
    'history-empty':     '// SESSION LOG EMPTY',
    'footer-1':          'RADIOSUB-1 // OPEN SOURCE RADIO SUBTITLE TOOL // MIT LICENSE',
    'msg-ready':         'RADIOSUB v1.1 — READY',
    'msg-standby':       'STANDING BY',
    'msg-not-supported': 'WEB SPEECH API NOT SUPPORTED — USE CHROME OR EDGE',
    'msg-mic-denied':    'MICROPHONE ACCESS DENIED — PLEASE ALLOW AND RETRY',
    'msg-audio-err':     e => `AUDIO ERROR: ${e}`,
    'msg-speech-err':    e => `SPEECH ERR: ${e}`,
    'msg-scanning':      l => `SCANNING [${l}] — CLEAR AUDIO NEEDED...`,
    'msg-detected':      n => `LANGUAGE DETECTED: ${n} — TRANSLATING`,
    'msg-not-detected':  'LANGUAGE NOT DETECTED — PLEASE TRY AGAIN',
    'msg-receiving':     'RECEIVING VOICE TRANSMISSION...',
    'msg-cw-active':     'CW DECODER ACTIVE — AUTO-CALIBRATING WPM...',
    'msg-cw-locked':     w => `CW SIGNAL LOCKED — ${w} WPM`,
    'not-detected-disp': 'NOT DETECTED',
  },

  de: {
    'page-title':        'RADIOSUB-1 // Funk-Untertitel und Übersetzung in Echtzeit',
    'ui-lang-label':     'Sprache der Oberfläche',
    'ctrl-unit':         '// STEUEREINHEIT',
    'mode-select':       '// MODUS WÄHLEN',
    'source-lang-label': '// QUELLSPRACHE (STIMME)',
    'target-lang-label': '// ZIELSPRACHE',
    'scan-window':       'SCAN',
    'sec':               'SEK',
    'detected-label':    'ERKANNT:',
    'vu-label':          'SIG',
    'rx-title':          '// RX-TRANSKRIPT',
    'trans-title':       '// ÜBERSETZUNG',
    'history-title':     '// SITZUNGSPROTOKOLL',
    'manual-title':      '// BEDIENUNGSANLEITUNG',
    'tab-auto':          'AUTO-MODUS',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'AMATEURFUNK',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ STIMME',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'KEIN SERVER // 100% KOSTENLOS',
    'btn-start':         'START RX',
    'btn-stop':          'STOPP',
    'copy':              '[ KOPIEREN ]',
    'clr':               '[ LÖSCHEN ]',
    'awaiting':          '// WARTE AUF SIGNAL_',
    'trans-empty':       '// ÜBERSETZUNGSPUFFER LEER_',
    'history-empty':     '// SITZUNGSPROTOKOLL LEER',
    'footer-1':          'RADIOSUB-1 // OPEN-SOURCE-UNTERTITEL FÜR FUNK // MIT-LIZENZ',
    'msg-ready':         'RADIOSUB v1.1 — BEREIT',
    'msg-standby':       'BEREITSCHAFT',
    'msg-not-supported': 'WEB SPEECH API NICHT UNTERSTÜTZT — CHROME ODER EDGE VERWENDEN',
    'msg-mic-denied':    'MIKROFONZUGRIFF VERWEIGERT — BITTE ERLAUBEN UND ERNEUT VERSUCHEN',
    'msg-audio-err':     e => `AUDIOFEHLER: ${e}`,
    'msg-speech-err':    e => `SPRACHFEHLER: ${e}`,
    'msg-scanning':      l => `SCANNE [${l}] — KLARER TON NÖTIG...`,
    'msg-detected':      n => `SPRACHE ERKANNT: ${n} — ÜBERSETZE`,
    'msg-not-detected':  'SPRACHE NICHT ERKANNT — BITTE ERNEUT VERSUCHEN',
    'msg-receiving':     'EMPFANGE SPRACHÜBERTRAGUNG...',
    'msg-cw-active':     'CW-DECODER AKTIV — WPM WIRD KALIBRIERT...',
    'msg-cw-locked':     w => `CW-SIGNAL ERFASST — ${w} WPM`,
    'not-detected-disp': 'NICHT ERKANNT',
  },

  es: {
    'page-title':        'RADIOSUB-1 // Subtítulos y traducción de radio en tiempo real',
    'ui-lang-label':     'Idioma de la interfaz',
    'ctrl-unit':         '// UNIDAD DE CONTROL',
    'mode-select':       '// ELEGIR MODO',
    'source-lang-label': '// IDIOMA DE ORIGEN (VOZ)',
    'target-lang-label': '// IDIOMA DE DESTINO',
    'scan-window':       'ESCANEO',
    'sec':               'S',
    'detected-label':    'DETECTADO:',
    'vu-label':          'SEÑ',
    'rx-title':          '// TRANSCRIPCIÓN RX',
    'trans-title':       '// TRADUCCIÓN',
    'history-title':     '// REGISTRO DE SESIÓN',
    'manual-title':      '// MANUAL DEL OPERADOR',
    'tab-auto':          'MODO AUTO',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'RADIOAFICIÓN',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ VOZ',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'SIN SERVIDOR // 100% GRATIS',
    'btn-start':         'INICIAR RX',
    'btn-stop':          'DETENER',
    'copy':              '[ COPIAR ]',
    'clr':               '[ BORRAR ]',
    'awaiting':          '// ESPERANDO SEÑAL_',
    'trans-empty':       '// BÚFER DE TRADUCCIÓN VACÍO_',
    'history-empty':     '// REGISTRO DE SESIÓN VACÍO',
    'footer-1':          'RADIOSUB-1 // SUBTÍTULOS DE RADIO DE CÓDIGO ABIERTO // LICENCIA MIT',
    'msg-ready':         'RADIOSUB v1.1 — LISTO',
    'msg-standby':       'EN ESPERA',
    'msg-not-supported': 'WEB SPEECH API NO COMPATIBLE — USA CHROME O EDGE',
    'msg-mic-denied':    'ACCESO AL MICRÓFONO DENEGADO — PERMÍTELO Y REINTENTA',
    'msg-audio-err':     e => `ERROR DE AUDIO: ${e}`,
    'msg-speech-err':    e => `ERROR DE VOZ: ${e}`,
    'msg-scanning':      l => `ESCANEANDO [${l}] — SE NECESITA AUDIO CLARO...`,
    'msg-detected':      n => `IDIOMA DETECTADO: ${n} — TRADUCIENDO`,
    'msg-not-detected':  'IDIOMA NO DETECTADO — INTÉNTALO DE NUEVO',
    'msg-receiving':     'RECIBIENDO TRANSMISIÓN DE VOZ...',
    'msg-cw-active':     'DECODIFICADOR CW ACTIVO — CALIBRANDO WPM...',
    'msg-cw-locked':     w => `SEÑAL CW ENGANCHADA — ${w} WPM`,
    'not-detected-disp': 'NO DETECTADO',
  },

  fr: {
    'page-title':        'RADIOSUB-1 // Sous-titres et traduction radio en temps réel',
    'ui-lang-label':     "Langue de l'interface",
    'ctrl-unit':         '// UNITÉ DE CONTRÔLE',
    'mode-select':       '// CHOIX DU MODE',
    'source-lang-label': '// LANGUE SOURCE (VOIX)',
    'target-lang-label': '// LANGUE CIBLE',
    'scan-window':       'BALAYAGE',
    'sec':               'S',
    'detected-label':    'DÉTECTÉE :',
    'vu-label':          'SIG',
    'rx-title':          '// TRANSCRIPTION RX',
    'trans-title':       '// TRADUCTION',
    'history-title':     '// JOURNAL DE SESSION',
    'manual-title':      "// MANUEL DE L'OPÉRATEUR",
    'tab-auto':          'MODE AUTO',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'RADIOAMATEUR',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ VOIX',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'SANS SERVEUR // 100% GRATUIT',
    'btn-start':         'DÉMARRER RX',
    'btn-stop':          'ARRÊTER',
    'copy':              '[ COPIER ]',
    'clr':               '[ EFFACER ]',
    'awaiting':          '// EN ATTENTE DE SIGNAL_',
    'trans-empty':       '// TAMPON DE TRADUCTION VIDE_',
    'history-empty':     '// JOURNAL DE SESSION VIDE',
    'footer-1':          'RADIOSUB-1 // SOUS-TITRES RADIO OPEN SOURCE // LICENCE MIT',
    'msg-ready':         'RADIOSUB v1.1 — PRÊT',
    'msg-standby':       'EN VEILLE',
    'msg-not-supported': 'WEB SPEECH API NON PRISE EN CHARGE — UTILISEZ CHROME OU EDGE',
    'msg-mic-denied':    'ACCÈS AU MICRO REFUSÉ — AUTORISEZ-LE ET RÉESSAYEZ',
    'msg-audio-err':     e => `ERREUR AUDIO : ${e}`,
    'msg-speech-err':    e => `ERREUR VOCALE : ${e}`,
    'msg-scanning':      l => `BALAYAGE [${l}] — SON CLAIR NÉCESSAIRE...`,
    'msg-detected':      n => `LANGUE DÉTECTÉE : ${n} — TRADUCTION`,
    'msg-not-detected':  'LANGUE NON DÉTECTÉE — RÉESSAYEZ',
    'msg-receiving':     'RÉCEPTION DE LA TRANSMISSION VOCALE...',
    'msg-cw-active':     'DÉCODEUR CW ACTIF — CALIBRAGE WPM...',
    'msg-cw-locked':     w => `SIGNAL CW VERROUILLÉ — ${w} WPM`,
    'not-detected-disp': 'NON DÉTECTÉE',
  },

  it: {
    'page-title':        'RADIOSUB-1 // Sottotitoli e traduzione radio in tempo reale',
    'ui-lang-label':     "Lingua dell'interfaccia",
    'ctrl-unit':         '// UNITÀ DI CONTROLLO',
    'mode-select':       '// SCELTA MODALITÀ',
    'source-lang-label': '// LINGUA SORGENTE (VOCE)',
    'target-lang-label': '// LINGUA DI DESTINAZIONE',
    'scan-window':       'SCANSIONE',
    'sec':               'S',
    'detected-label':    'RILEVATA:',
    'vu-label':          'SEG',
    'rx-title':          '// TRASCRIZIONE RX',
    'trans-title':       '// TRADUZIONE',
    'history-title':     '// REGISTRO SESSIONE',
    'manual-title':      "// MANUALE DELL'OPERATORE",
    'tab-auto':          'MODO AUTO',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'RADIOAMATORI',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ VOCE',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'NESSUN SERVER // 100% GRATIS',
    'btn-start':         'AVVIA RX',
    'btn-stop':          'FERMA',
    'copy':              '[ COPIA ]',
    'clr':               '[ CANCELLA ]',
    'awaiting':          '// IN ATTESA DEL SEGNALE_',
    'trans-empty':       '// BUFFER DI TRADUZIONE VUOTO_',
    'history-empty':     '// REGISTRO SESSIONE VUOTO',
    'footer-1':          'RADIOSUB-1 // SOTTOTITOLI RADIO OPEN SOURCE // LICENZA MIT',
    'msg-ready':         'RADIOSUB v1.1 — PRONTO',
    'msg-standby':       'IN ATTESA',
    'msg-not-supported': 'WEB SPEECH API NON SUPPORTATA — USA CHROME O EDGE',
    'msg-mic-denied':    'ACCESSO AL MICROFONO NEGATO — CONSENTI E RIPROVA',
    'msg-audio-err':     e => `ERRORE AUDIO: ${e}`,
    'msg-speech-err':    e => `ERRORE VOCALE: ${e}`,
    'msg-scanning':      l => `SCANSIONE [${l}] — SERVE AUDIO CHIARO...`,
    'msg-detected':      n => `LINGUA RILEVATA: ${n} — TRADUZIONE IN CORSO`,
    'msg-not-detected':  'LINGUA NON RILEVATA — RIPROVA',
    'msg-receiving':     'RICEZIONE TRASMISSIONE VOCALE...',
    'msg-cw-active':     'DECODER CW ATTIVO — CALIBRAZIONE WPM...',
    'msg-cw-locked':     w => `SEGNALE CW AGGANCIATO — ${w} WPM`,
    'not-detected-disp': 'NON RILEVATA',
  },

  pt: {
    'page-title':        'RADIOSUB-1 // Legendas e tradução de rádio em tempo real',
    'ui-lang-label':     'Idioma da interface',
    'ctrl-unit':         '// UNIDADE DE CONTROLE',
    'mode-select':       '// ESCOLHER MODO',
    'source-lang-label': '// IDIOMA DE ORIGEM (VOZ)',
    'target-lang-label': '// IDIOMA DE DESTINO',
    'scan-window':       'VARREDURA',
    'sec':               'S',
    'detected-label':    'DETECTADO:',
    'vu-label':          'SIN',
    'rx-title':          '// TRANSCRIÇÃO RX',
    'trans-title':       '// TRADUÇÃO',
    'history-title':     '// REGISTRO DA SESSÃO',
    'manual-title':      '// MANUAL DO OPERADOR',
    'tab-auto':          'MODO AUTO',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'RADIOAMADOR',
    'tab-morse':         'MORSE CW',
    'btn-mode-auto':     '⬡ AUTO',
    'btn-mode-speech':   '▶ VOZ',
    'btn-mode-morse':    '·-· MORSE',
    'footer-2-short':    'SEM SERVIDOR // 100% GRÁTIS',
    'btn-start':         'INICIAR RX',
    'btn-stop':          'PARAR',
    'copy':              '[ COPIAR ]',
    'clr':               '[ LIMPAR ]',
    'awaiting':          '// AGUARDANDO SINAL_',
    'trans-empty':       '// BUFFER DE TRADUÇÃO VAZIO_',
    'history-empty':     '// REGISTRO DA SESSÃO VAZIO',
    'footer-1':          'RADIOSUB-1 // LEGENDAS DE RÁDIO DE CÓDIGO ABERTO // LICENÇA MIT',
    'msg-ready':         'RADIOSUB v1.1 — PRONTO',
    'msg-standby':       'EM ESPERA',
    'msg-not-supported': 'WEB SPEECH API NÃO SUPORTADA — USE CHROME OU EDGE',
    'msg-mic-denied':    'ACESSO AO MICROFONE NEGADO — PERMITA E TENTE DE NOVO',
    'msg-audio-err':     e => `ERRO DE ÁUDIO: ${e}`,
    'msg-speech-err':    e => `ERRO DE VOZ: ${e}`,
    'msg-scanning':      l => `VARRENDO [${l}] — É PRECISO ÁUDIO CLARO...`,
    'msg-detected':      n => `IDIOMA DETECTADO: ${n} — TRADUZINDO`,
    'msg-not-detected':  'IDIOMA NÃO DETECTADO — TENTE DE NOVO',
    'msg-receiving':     'RECEBENDO TRANSMISSÃO DE VOZ...',
    'msg-cw-active':     'DECODIFICADOR CW ATIVO — CALIBRANDO WPM...',
    'msg-cw-locked':     w => `SINAL CW TRAVADO — ${w} WPM`,
    'not-detected-disp': 'NÃO DETECTADO',
  },

  ru: {
    'page-title':        'RADIOSUB-1 // Субтитры и перевод радиоэфира в реальном времени',
    'ui-lang-label':     'Язык интерфейса',
    'ctrl-unit':         '// БЛОК УПРАВЛЕНИЯ',
    'mode-select':       '// ВЫБОР РЕЖИМА',
    'source-lang-label': '// ЯЗЫК ИСТОЧНИКА (ГОЛОС)',
    'target-lang-label': '// ЯЗЫК ПЕРЕВОДА',
    'scan-window':       'СКАН',
    'sec':               'СЕК',
    'detected-label':    'ОПРЕДЕЛЁН:',
    'vu-label':          'СИГ',
    'rx-title':          '// ПРИНЯТЫЙ ТЕКСТ',
    'trans-title':       '// ПЕРЕВОД',
    'history-title':     '// ЖУРНАЛ СЕАНСА',
    'manual-title':      '// РУКОВОДСТВО ОПЕРАТОРА',
    'tab-auto':          'АВТОРЕЖИМ',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'ЛЮБИТЕЛЬСКОЕ РАДИО',
    'tab-morse':         'МОРЗЕ CW',
    'btn-mode-auto':     '⬡ АВТО',
    'btn-mode-speech':   '▶ ГОЛОС',
    'btn-mode-morse':    '·-· МОРЗЕ',
    'footer-2-short':    'БЕЗ СЕРВЕРА // 100% БЕСПЛАТНО',
    'btn-start':         'СТАРТ',
    'btn-stop':          'СТОП',
    'copy':              '[ КОПИЯ ]',
    'clr':               '[ ОЧИСТИТЬ ]',
    'awaiting':          '// ОЖИДАНИЕ СИГНАЛА_',
    'trans-empty':       '// БУФЕР ПЕРЕВОДА ПУСТ_',
    'history-empty':     '// ЖУРНАЛ СЕАНСА ПУСТ',
    'footer-1':          'RADIOSUB-1 // ОТКРЫТЫЙ ИНСТРУМЕНТ СУБТИТРОВ ДЛЯ РАДИО // ЛИЦЕНЗИЯ MIT',
    'msg-ready':         'RADIOSUB v1.1 — ГОТОВ',
    'msg-standby':       'ОЖИДАНИЕ',
    'msg-not-supported': 'WEB SPEECH API НЕ ПОДДЕРЖИВАЕТСЯ — ИСПОЛЬЗУЙТЕ CHROME ИЛИ EDGE',
    'msg-mic-denied':    'ДОСТУП К МИКРОФОНУ ЗАПРЕЩЁН — РАЗРЕШИТЕ И ПОВТОРИТЕ',
    'msg-audio-err':     e => `ОШИБКА ЗВУКА: ${e}`,
    'msg-speech-err':    e => `ОШИБКА РАСПОЗНАВАНИЯ: ${e}`,
    'msg-scanning':      l => `СКАНИРОВАНИЕ [${l}] — НУЖЕН ЧИСТЫЙ ЗВУК...`,
    'msg-detected':      n => `ЯЗЫК ОПРЕДЕЛЁН: ${n} — ПЕРЕВОЖУ`,
    'msg-not-detected':  'ЯЗЫК НЕ ОПРЕДЕЛЁН — ПОПРОБУЙТЕ ЕЩЁ РАЗ',
    'msg-receiving':     'ПРИЁМ ГОЛОСОВОЙ ПЕРЕДАЧИ...',
    'msg-cw-active':     'ДЕКОДЕР CW АКТИВЕН — КАЛИБРОВКА WPM...',
    'msg-cw-locked':     w => `СИГНАЛ CW ЗАХВАЧЕН — ${w} WPM`,
    'not-detected-disp': 'НЕ ОПРЕДЕЛЁН',
  },

  zh: {
    'page-title':        'RADIOSUB-1 // 实时无线电字幕与翻译',
    'ui-lang-label':     '界面语言',
    'ctrl-unit':         '// 控制单元',
    'mode-select':       '// 模式选择',
    'source-lang-label': '// 源语言(语音)',
    'target-lang-label': '// 目标语言',
    'scan-window':       '扫描',
    'sec':               '秒',
    'detected-label':    '已检测:',
    'vu-label':          '信号',
    'rx-title':          '// 接收文本',
    'trans-title':       '// 翻译',
    'history-title':     '// 会话记录',
    'manual-title':      '// 操作手册',
    'tab-auto':          '自动模式',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         '业余无线电',
    'tab-morse':         '摩尔斯 CW',
    'btn-mode-auto':     '⬡ 自动',
    'btn-mode-speech':   '▶ 语音',
    'btn-mode-morse':    '·-· 摩尔斯',
    'footer-2-short':    '无服务器 // 100% 免费',
    'btn-start':         '开始接收',
    'btn-stop':          '停止',
    'copy':              '[ 复制 ]',
    'clr':               '[ 清除 ]',
    'awaiting':          '// 等待信号_',
    'trans-empty':       '// 翻译缓冲区为空_',
    'history-empty':     '// 会话记录为空',
    'footer-1':          'RADIOSUB-1 // 开源无线电字幕工具 // MIT 许可证',
    'msg-ready':         'RADIOSUB v1.1 — 就绪',
    'msg-standby':       '待机中',
    'msg-not-supported': '不支持 WEB SPEECH API — 请使用 CHROME 或 EDGE',
    'msg-mic-denied':    '麦克风访问被拒绝 — 请允许后重试',
    'msg-audio-err':     e => `音频错误:${e}`,
    'msg-speech-err':    e => `语音识别错误:${e}`,
    'msg-scanning':      l => `正在扫描 [${l}] — 需要清晰的声音...`,
    'msg-detected':      n => `检测到语言:${n} — 正在翻译`,
    'msg-not-detected':  '未检测到语言 — 请重试',
    'msg-receiving':     '正在接收语音信号...',
    'msg-cw-active':     'CW 解码器已启动 — 正在校准 WPM...',
    'msg-cw-locked':     w => `CW 信号已锁定 — ${w} WPM`,
    'not-detected-disp': '未检测到',
  },

  ja: {
    'page-title':        'RADIOSUB-1 // リアルタイム無線字幕・翻訳',
    'ui-lang-label':     '表示言語',
    'ctrl-unit':         '// コントロールユニット',
    'mode-select':       '// モード選択',
    'source-lang-label': '// 入力言語(音声)',
    'target-lang-label': '// 翻訳先言語',
    'scan-window':       'スキャン',
    'sec':               '秒',
    'detected-label':    '検出:',
    'vu-label':          '信号',
    'rx-title':          '// 受信テキスト',
    'trans-title':       '// 翻訳',
    'history-title':     '// セッションログ',
    'manual-title':      '// オペレーターマニュアル',
    'tab-auto':          '自動モード',
    'tab-websdr':        'WEBSDR',
    'tab-radio':         'アマチュア無線',
    'tab-morse':         'モールス CW',
    'btn-mode-auto':     '⬡ 自動',
    'btn-mode-speech':   '▶ 音声',
    'btn-mode-morse':    '·-· モールス',
    'footer-2-short':    'サーバー不要 // 100% 無料',
    'btn-start':         '受信開始',
    'btn-stop':          '停止',
    'copy':              '[ コピー ]',
    'clr':               '[ クリア ]',
    'awaiting':          '// 信号待機中_',
    'trans-empty':       '// 翻訳バッファは空です_',
    'history-empty':     '// セッションログは空です',
    'footer-1':          'RADIOSUB-1 // オープンソース無線字幕ツール // MIT ライセンス',
    'msg-ready':         'RADIOSUB v1.1 — 準備完了',
    'msg-standby':       '待機中',
    'msg-not-supported': 'WEB SPEECH API 非対応 — CHROME または EDGE を使用してください',
    'msg-mic-denied':    'マイクへのアクセスが拒否されました — 許可して再試行してください',
    'msg-audio-err':     e => `音声エラー:${e}`,
    'msg-speech-err':    e => `音声認識エラー:${e}`,
    'msg-scanning':      l => `スキャン中 [${l}] — クリアな音声が必要です...`,
    'msg-detected':      n => `言語を検出:${n} — 翻訳中`,
    'msg-not-detected':  '言語を検出できません — もう一度お試しください',
    'msg-receiving':     '音声を受信中...',
    'msg-cw-active':     'CW デコーダー作動中 — WPM を自動調整中...',
    'msg-cw-locked':     w => `CW 信号をロック — ${w} WPM`,
    'not-detected-disp': '未検出',
  },
};

/* ── Operatör kılavuzu / operator guide ───────────────
   Her sekme: h (başlık), steps (adımlar), tips (ipuçları).
   Metinlerde yalnızca <strong>, <em> ve <a> kullanılır.
──────────────────────────────────────────────────── */
const WEBSDR_LINK = '<a href="http://websdr.org" target="_blank" rel="noopener">websdr.org</a>';

const GUIDE = {
  tr: {
    auto: {
      h: '// OTO MOD',
      steps: [
        '<strong>OTO</strong> modunu ve hedef dilini seç',
        "<strong>BAŞLAT</strong>'a bas, mikrofon iznine izin ver",
        'Telefonu radyo hoparlörüne yaklaştır — sistem <strong>35 saniye</strong> boyunca 7 dili sırayla dener',
        'Dil tespit edilince: <em>DİL ALGILANDI: İTALYANCA</em>',
        "Çeviri hemen başlar, DURDUR'a basana kadar devam eder",
        '35 saniyede bulunamazsa: <em>DİL ALGILANAMADI — TEKRAR DENEYİN</em>',
      ],
      tips: [
        '⬡ Net, tek konuşmacılı ses için en iyi sonucu verir',
        '⬡ Mors kodu için MORS modunu kullan — Oto mod sadece ses içindir',
      ],
    },
    websdr: {
      h: '// WEBSDR KULLANIMI',
      steps: [
        `PC'nde ${WEBSDR_LINK} aç ve bir istasyona tun yap`,
        "<strong>Telefonunda</strong> RadioSub'ı aç",
        "<strong>OTO</strong> veya <strong>SES</strong> modunu seç, <strong>BAŞLAT</strong>'a bas",
        'Telefon mikrofonunu PC hoparlörüne yaklaştır',
        'Altyazılar gerçek zamanlı görünür — net USB/LSB sinyaller için en iyi sonuç',
      ],
      tips: [
        "▶ Ses sinyalleri için WebSDR'de USB veya LSB modunu kullan",
        "·-· Mors için WebSDR'i CW moduna alıp MORS modunu seç",
      ],
    },
    radio: {
      h: '// AMATÖR RADYO / TARAYICI',
      steps: [
        'Radyonu istediğin frekansa ayarla',
        "Telefonunda RadioSub'ı aç — <strong>BAŞLAT</strong>'a bas",
        'Telefonu radyo hoparlörüne yaklaştır',
        'Dil bilinmiyorsa <strong>OTO</strong> modunu, biliyorsan <strong>SES</strong> modunu kullan',
      ],
      tips: [
        '▶ Radyo kulaklık çıkışından telefon mikrofon girişine 3.5mm kablo daha temiz ses verir',
        '▶ Kısa dalga, tarayıcı, PMR, deniz VHF — hepsinde çalışır',
      ],
    },
    morse: {
      h: '// MORS CW ÇÖZÜCÜ',
      steps: [
        "<strong>MORS</strong> modunu seç ve <strong>BAŞLAT</strong>'a bas",
        'Telefonu CW sinyaline ayarlı radyo hoparlörüne yaklaştır',
        'Çözücü otomatik kalibre olur — karakterler tek tek görünür',
        'Çeviri yok — sadece ham çözülmüş Latin karakterleri gösterir',
      ],
      tips: [
        "⚙ 5'ten 50+ WPM'e kadar otomatik uyum sağlar",
        '⚙ En iyi CW ton aralığı: 400–1200 Hz',
      ],
    },
  },

  en: {
    auto: {
      h: '// AUTO MODE',
      steps: [
        'Select <strong>AUTO</strong> mode and your target language',
        'Click <strong>START RX</strong> and allow microphone access',
        'Hold your phone near the radio speaker — the system tries 7 languages in turn for <strong>35 seconds</strong>',
        'When identified: <em>LANGUAGE DETECTED: ITALIAN</em>',
        'Translation starts immediately and continues until you click STOP',
        'If no language is found in 35 seconds: <em>LANGUAGE NOT DETECTED — TRY AGAIN</em>',
      ],
      tips: [
        '⬡ Works best with clear, single-speaker audio',
        '⬡ For Morse code, use MORSE mode — Auto mode is voice only',
      ],
    },
    websdr: {
      h: '// WEBSDR SETUP',
      steps: [
        `Open ${WEBSDR_LINK} on your PC and tune to a station`,
        'Open RadioSub on your <strong>phone</strong>',
        'Select <strong>AUTO</strong> or <strong>VOICE</strong> mode and click <strong>START RX</strong>',
        'Hold the phone microphone close to your PC speaker',
        'Subtitles appear in real time — best results with clear USB/LSB voice signals',
      ],
      tips: [
        '▶ For voice signals: use USB or LSB mode in WebSDR',
        '·-· For Morse: switch WebSDR to CW mode and select MORSE above',
      ],
    },
    radio: {
      h: '// HAM RADIO / SCANNER',
      steps: [
        'Tune your radio to the target frequency',
        'Open RadioSub on your phone — click <strong>START RX</strong>',
        'Hold the phone near the radio speaker',
        'Use <strong>AUTO</strong> to detect the language, or <strong>VOICE</strong> if you know it',
      ],
      tips: [
        '▶ A 3.5mm cable from the radio headphone jack to the phone mic gives cleaner audio',
        '▶ Works with any receiver: shortwave, scanner, PMR, marine VHF',
      ],
    },
    morse: {
      h: '// MORSE CW DECODER',
      steps: [
        'Select <strong>MORSE</strong> mode and click <strong>START RX</strong>',
        'Hold your phone near the radio speaker tuned to a CW signal',
        'The decoder calibrates itself — decoded text appears character by character',
        'No translation — shows raw decoded Latin characters only',
      ],
      tips: [
        '⚙ Adapts automatically to any speed from 5 to 50+ WPM',
        '⚙ Optimal CW tone range: 400–1200 Hz',
      ],
    },
  },

  de: {
    auto: {
      h: '// AUTO-MODUS',
      steps: [
        '<strong>AUTO</strong>-Modus und Zielsprache wählen',
        '<strong>START RX</strong> drücken und den Mikrofonzugriff erlauben',
        'Telefon an den Lautsprecher des Funkgeräts halten — das System probiert <strong>35 Sekunden</strong> lang 7 Sprachen nacheinander',
        'Bei Erkennung: <em>SPRACHE ERKANNT: ITALIENISCH</em>',
        'Die Übersetzung startet sofort und läuft, bis du STOPP drückst',
        'Wird in 35 Sekunden nichts gefunden: <em>SPRACHE NICHT ERKANNT — ERNEUT VERSUCHEN</em>',
      ],
      tips: [
        '⬡ Funktioniert am besten mit klarem Ton und nur einem Sprecher',
        '⬡ Für Morsecode den MORSE-Modus verwenden — der Auto-Modus ist nur für Sprache',
      ],
    },
    websdr: {
      h: '// WEBSDR-EINRICHTUNG',
      steps: [
        `${WEBSDR_LINK} am PC öffnen und einen Sender einstellen`,
        'RadioSub auf dem <strong>Telefon</strong> öffnen',
        '<strong>AUTO</strong> oder <strong>STIMME</strong> wählen und <strong>START RX</strong> drücken',
        'Das Mikrofon des Telefons nah an den PC-Lautsprecher halten',
        'Untertitel erscheinen in Echtzeit — am besten mit klaren USB/LSB-Sprachsignalen',
      ],
      tips: [
        '▶ Für Sprachsignale: im WebSDR den Modus USB oder LSB verwenden',
        '·-· Für Morse: WebSDR auf CW stellen und oben MORSE wählen',
      ],
    },
    radio: {
      h: '// AMATEURFUNK / SCANNER',
      steps: [
        'Funkgerät auf die gewünschte Frequenz einstellen',
        'RadioSub auf dem Telefon öffnen — <strong>START RX</strong> drücken',
        'Telefon an den Lautsprecher des Funkgeräts halten',
        '<strong>AUTO</strong> nutzen, wenn die Sprache unbekannt ist, sonst <strong>STIMME</strong>',
      ],
      tips: [
        '▶ Ein 3,5-mm-Kabel vom Kopfhörerausgang des Funkgeräts zum Mikrofoneingang des Telefons liefert saubereren Ton',
        '▶ Funktioniert mit jedem Empfänger: Kurzwelle, Scanner, PMR, Seefunk (VHF)',
      ],
    },
    morse: {
      h: '// MORSE-CW-DECODER',
      steps: [
        '<strong>MORSE</strong>-Modus wählen und <strong>START RX</strong> drücken',
        'Telefon an den Lautsprecher halten, der auf ein CW-Signal eingestellt ist',
        'Der Decoder kalibriert sich selbst — der Text erscheint Zeichen für Zeichen',
        'Keine Übersetzung — zeigt nur die dekodierten lateinischen Zeichen',
      ],
      tips: [
        '⚙ Passt sich automatisch an jede Geschwindigkeit von 5 bis über 50 WPM an',
        '⚙ Optimaler CW-Tonbereich: 400–1200 Hz',
      ],
    },
  },

  es: {
    auto: {
      h: '// MODO AUTO',
      steps: [
        'Elige el modo <strong>AUTO</strong> y tu idioma de destino',
        'Pulsa <strong>INICIAR RX</strong> y permite el acceso al micrófono',
        'Acerca el teléfono al altavoz de la radio — el sistema prueba 7 idiomas por turnos durante <strong>35 segundos</strong>',
        'Cuando lo identifica: <em>IDIOMA DETECTADO: ITALIANO</em>',
        'La traducción empieza al instante y sigue hasta que pulses DETENER',
        'Si no se encuentra en 35 segundos: <em>IDIOMA NO DETECTADO — INTÉNTALO DE NUEVO</em>',
      ],
      tips: [
        '⬡ Funciona mejor con audio claro y un solo hablante',
        '⬡ Para código Morse usa el modo MORSE — el modo Auto es solo para voz',
      ],
    },
    websdr: {
      h: '// USO CON WEBSDR',
      steps: [
        `Abre ${WEBSDR_LINK} en tu PC y sintoniza una emisora`,
        'Abre RadioSub en tu <strong>teléfono</strong>',
        'Elige el modo <strong>AUTO</strong> o <strong>VOZ</strong> y pulsa <strong>INICIAR RX</strong>',
        'Acerca el micrófono del teléfono al altavoz del PC',
        'Los subtítulos aparecen en tiempo real — mejor con señales de voz USB/LSB claras',
      ],
      tips: [
        '▶ Para señales de voz: usa el modo USB o LSB en WebSDR',
        '·-· Para Morse: pon WebSDR en modo CW y elige MORSE arriba',
      ],
    },
    radio: {
      h: '// RADIOAFICIÓN / ESCÁNER',
      steps: [
        'Sintoniza tu radio en la frecuencia deseada',
        'Abre RadioSub en tu teléfono — pulsa <strong>INICIAR RX</strong>',
        'Acerca el teléfono al altavoz de la radio',
        'Usa <strong>AUTO</strong> si no conoces el idioma, o <strong>VOZ</strong> si lo conoces',
      ],
      tips: [
        '▶ Un cable de 3,5 mm de la salida de auriculares de la radio a la entrada de micrófono del teléfono da un audio más limpio',
        '▶ Funciona con cualquier receptor: onda corta, escáner, PMR, VHF marino',
      ],
    },
    morse: {
      h: '// DECODIFICADOR MORSE CW',
      steps: [
        'Elige el modo <strong>MORSE</strong> y pulsa <strong>INICIAR RX</strong>',
        'Acerca el teléfono al altavoz de la radio sintonizada en una señal CW',
        'El decodificador se calibra solo — el texto aparece carácter a carácter',
        'Sin traducción — muestra solo los caracteres latinos decodificados',
      ],
      tips: [
        '⚙ Se adapta automáticamente a cualquier velocidad de 5 a más de 50 WPM',
        '⚙ Rango de tono CW óptimo: 400–1200 Hz',
      ],
    },
  },

  fr: {
    auto: {
      h: '// MODE AUTO',
      steps: [
        'Choisissez le mode <strong>AUTO</strong> et votre langue cible',
        "Appuyez sur <strong>DÉMARRER RX</strong> et autorisez l'accès au micro",
        'Approchez le téléphone du haut-parleur de la radio — le système essaie 7 langues à tour de rôle pendant <strong>35 secondes</strong>',
        'Une fois identifiée : <em>LANGUE DÉTECTÉE : ITALIEN</em>',
        "La traduction démarre aussitôt et continue jusqu'à ce que vous appuyiez sur ARRÊTER",
        'Si rien n\'est trouvé en 35 secondes : <em>LANGUE NON DÉTECTÉE — RÉESSAYEZ</em>',
      ],
      tips: [
        '⬡ Fonctionne mieux avec un son clair et un seul locuteur',
        '⬡ Pour le code Morse, utilisez le mode MORSE — le mode Auto ne traite que la voix',
      ],
    },
    websdr: {
      h: '// UTILISATION AVEC WEBSDR',
      steps: [
        `Ouvrez ${WEBSDR_LINK} sur votre PC et réglez-vous sur une station`,
        'Ouvrez RadioSub sur votre <strong>téléphone</strong>',
        'Choisissez le mode <strong>AUTO</strong> ou <strong>VOIX</strong> et appuyez sur <strong>DÉMARRER RX</strong>',
        'Approchez le micro du téléphone du haut-parleur du PC',
        'Les sous-titres apparaissent en temps réel — meilleurs résultats avec des signaux vocaux USB/LSB clairs',
      ],
      tips: [
        '▶ Pour la voix : utilisez le mode USB ou LSB dans WebSDR',
        '·-· Pour le Morse : passez WebSDR en mode CW et choisissez MORSE ci-dessus',
      ],
    },
    radio: {
      h: '// RADIOAMATEUR / SCANNER',
      steps: [
        'Réglez votre radio sur la fréquence voulue',
        'Ouvrez RadioSub sur votre téléphone — appuyez sur <strong>DÉMARRER RX</strong>',
        'Approchez le téléphone du haut-parleur de la radio',
        'Utilisez <strong>AUTO</strong> si la langue est inconnue, sinon <strong>VOIX</strong>',
      ],
      tips: [
        "▶ Un câble 3,5 mm entre la sortie casque de la radio et l'entrée micro du téléphone donne un son plus propre",
        '▶ Fonctionne avec tout récepteur : ondes courtes, scanner, PMR, VHF marine',
      ],
    },
    morse: {
      h: '// DÉCODEUR MORSE CW',
      steps: [
        'Choisissez le mode <strong>MORSE</strong> et appuyez sur <strong>DÉMARRER RX</strong>',
        'Approchez le téléphone du haut-parleur de la radio réglée sur un signal CW',
        'Le décodeur se calibre tout seul — le texte apparaît caractère par caractère',
        'Pas de traduction — affiche uniquement les caractères latins décodés',
      ],
      tips: [
        "⚙ S'adapte automatiquement à toute vitesse de 5 à plus de 50 WPM",
        '⚙ Plage de tonalité CW optimale : 400–1200 Hz',
      ],
    },
  },

  it: {
    auto: {
      h: '// MODO AUTO',
      steps: [
        'Scegli la modalità <strong>AUTO</strong> e la lingua di destinazione',
        "Premi <strong>AVVIA RX</strong> e consenti l'accesso al microfono",
        "Avvicina il telefono all'altoparlante della radio — il sistema prova 7 lingue a turno per <strong>35 secondi</strong>",
        'Quando la riconosce: <em>LINGUA RILEVATA: ITALIANO</em>',
        'La traduzione parte subito e continua finché non premi FERMA',
        'Se in 35 secondi non trova nulla: <em>LINGUA NON RILEVATA — RIPROVA</em>',
      ],
      tips: [
        '⬡ Funziona meglio con audio chiaro e un solo parlante',
        '⬡ Per il codice Morse usa la modalità MORSE — la modalità Auto è solo per la voce',
      ],
    },
    websdr: {
      h: '// USO CON WEBSDR',
      steps: [
        `Apri ${WEBSDR_LINK} sul PC e sintonizza una stazione`,
        'Apri RadioSub sul <strong>telefono</strong>',
        'Scegli la modalità <strong>AUTO</strong> o <strong>VOCE</strong> e premi <strong>AVVIA RX</strong>',
        "Avvicina il microfono del telefono all'altoparlante del PC",
        'I sottotitoli compaiono in tempo reale — risultati migliori con segnali vocali USB/LSB chiari',
      ],
      tips: [
        '▶ Per i segnali vocali: usa la modalità USB o LSB in WebSDR',
        '·-· Per il Morse: imposta WebSDR su CW e scegli MORSE qui sopra',
      ],
    },
    radio: {
      h: '// RADIOAMATORI / SCANNER',
      steps: [
        'Sintonizza la radio sulla frequenza desiderata',
        'Apri RadioSub sul telefono — premi <strong>AVVIA RX</strong>',
        "Avvicina il telefono all'altoparlante della radio",
        'Usa <strong>AUTO</strong> se non conosci la lingua, altrimenti <strong>VOCE</strong>',
      ],
      tips: [
        "▶ Un cavo da 3,5 mm dall'uscita cuffie della radio all'ingresso microfono del telefono dà un audio più pulito",
        '▶ Funziona con qualsiasi ricevitore: onde corte, scanner, PMR, VHF marino',
      ],
    },
    morse: {
      h: '// DECODER MORSE CW',
      steps: [
        'Scegli la modalità <strong>MORSE</strong> e premi <strong>AVVIA RX</strong>',
        "Avvicina il telefono all'altoparlante della radio sintonizzata su un segnale CW",
        'Il decoder si calibra da solo — il testo compare carattere per carattere',
        'Nessuna traduzione — mostra solo i caratteri latini decodificati',
      ],
      tips: [
        '⚙ Si adatta automaticamente a qualsiasi velocità da 5 a oltre 50 WPM',
        '⚙ Intervallo di tono CW ottimale: 400–1200 Hz',
      ],
    },
  },

  pt: {
    auto: {
      h: '// MODO AUTO',
      steps: [
        'Escolha o modo <strong>AUTO</strong> e o idioma de destino',
        'Toque em <strong>INICIAR RX</strong> e permita o acesso ao microfone',
        'Aproxime o telefone do alto-falante do rádio — o sistema testa 7 idiomas em sequência durante <strong>35 segundos</strong>',
        'Quando identifica: <em>IDIOMA DETECTADO: ITALIANO</em>',
        'A tradução começa na hora e continua até você tocar em PARAR',
        'Se nada for encontrado em 35 segundos: <em>IDIOMA NÃO DETECTADO — TENTE DE NOVO</em>',
      ],
      tips: [
        '⬡ Funciona melhor com áudio claro e um único falante',
        '⬡ Para código Morse use o modo MORSE — o modo Auto é só para voz',
      ],
    },
    websdr: {
      h: '// USO COM WEBSDR',
      steps: [
        `Abra ${WEBSDR_LINK} no PC e sintonize uma estação`,
        'Abra o RadioSub no <strong>telefone</strong>',
        'Escolha o modo <strong>AUTO</strong> ou <strong>VOZ</strong> e toque em <strong>INICIAR RX</strong>',
        'Aproxime o microfone do telefone do alto-falante do PC',
        'As legendas aparecem em tempo real — melhores resultados com sinais de voz USB/LSB claros',
      ],
      tips: [
        '▶ Para sinais de voz: use o modo USB ou LSB no WebSDR',
        '·-· Para Morse: coloque o WebSDR em CW e escolha MORSE acima',
      ],
    },
    radio: {
      h: '// RADIOAMADOR / SCANNER',
      steps: [
        'Sintonize o rádio na frequência desejada',
        'Abra o RadioSub no telefone — toque em <strong>INICIAR RX</strong>',
        'Aproxime o telefone do alto-falante do rádio',
        'Use <strong>AUTO</strong> se não souber o idioma, ou <strong>VOZ</strong> se souber',
      ],
      tips: [
        '▶ Um cabo de 3,5 mm da saída de fone do rádio para a entrada de microfone do telefone dá um áudio mais limpo',
        '▶ Funciona com qualquer receptor: ondas curtas, scanner, PMR, VHF marítimo',
      ],
    },
    morse: {
      h: '// DECODIFICADOR MORSE CW',
      steps: [
        'Escolha o modo <strong>MORSE</strong> e toque em <strong>INICIAR RX</strong>',
        'Aproxime o telefone do alto-falante do rádio sintonizado em um sinal CW',
        'O decodificador se calibra sozinho — o texto aparece caractere por caractere',
        'Sem tradução — mostra apenas os caracteres latinos decodificados',
      ],
      tips: [
        '⚙ Adapta-se automaticamente a qualquer velocidade de 5 a mais de 50 WPM',
        '⚙ Faixa de tom CW ideal: 400–1200 Hz',
      ],
    },
  },

  ru: {
    auto: {
      h: '// АВТОРЕЖИМ',
      steps: [
        'Выберите режим <strong>АВТО</strong> и язык перевода',
        'Нажмите <strong>СТАРТ</strong> и разрешите доступ к микрофону',
        'Поднесите телефон к динамику приёмника — система по очереди пробует 7 языков в течение <strong>35 секунд</strong>',
        'Когда язык найден: <em>ЯЗЫК ОПРЕДЕЛЁН: ИТАЛЬЯНСКИЙ</em>',
        'Перевод начинается сразу и идёт, пока вы не нажмёте СТОП',
        'Если за 35 секунд язык не найден: <em>ЯЗЫК НЕ ОПРЕДЕЛЁН — ПОПРОБУЙТЕ ЕЩЁ РАЗ</em>',
      ],
      tips: [
        '⬡ Лучше всего работает с чистым звуком и одним говорящим',
        '⬡ Для азбуки Морзе используйте режим МОРЗЕ — авторежим только для голоса',
      ],
    },
    websdr: {
      h: '// РАБОТА С WEBSDR',
      steps: [
        `Откройте ${WEBSDR_LINK} на компьютере и настройтесь на станцию`,
        'Откройте RadioSub на <strong>телефоне</strong>',
        'Выберите режим <strong>АВТО</strong> или <strong>ГОЛОС</strong> и нажмите <strong>СТАРТ</strong>',
        'Поднесите микрофон телефона к динамику компьютера',
        'Субтитры появляются в реальном времени — лучший результат на чистых голосовых сигналах USB/LSB',
      ],
      tips: [
        '▶ Для голосовых сигналов: используйте в WebSDR режим USB или LSB',
        '·-· Для Морзе: переключите WebSDR в режим CW и выберите МОРЗЕ выше',
      ],
    },
    radio: {
      h: '// ЛЮБИТЕЛЬСКОЕ РАДИО / СКАНЕР',
      steps: [
        'Настройте приёмник на нужную частоту',
        'Откройте RadioSub на телефоне — нажмите <strong>СТАРТ</strong>',
        'Поднесите телефон к динамику приёмника',
        'Если язык неизвестен — режим <strong>АВТО</strong>, если известен — <strong>ГОЛОС</strong>',
      ],
      tips: [
        '▶ Кабель 3,5 мм от выхода на наушники приёмника к микрофонному входу телефона даёт более чистый звук',
        '▶ Работает с любым приёмником: короткие волны, сканер, PMR, морской УКВ',
      ],
    },
    morse: {
      h: '// ДЕКОДЕР МОРЗЕ CW',
      steps: [
        'Выберите режим <strong>МОРЗЕ</strong> и нажмите <strong>СТАРТ</strong>',
        'Поднесите телефон к динамику приёмника, настроенного на CW-сигнал',
        'Декодер калибруется сам — текст появляется символ за символом',
        'Перевода нет — показываются только декодированные латинские символы',
      ],
      tips: [
        '⚙ Автоматически подстраивается под скорость от 5 до 50+ WPM',
        '⚙ Оптимальный диапазон тона CW: 400–1200 Гц',
      ],
    },
  },

  zh: {
    auto: {
      h: '// 自动模式',
      steps: [
        '选择<strong>自动</strong>模式和目标语言',
        '点击<strong>开始接收</strong>并允许使用麦克风',
        '把手机靠近收音机扬声器 — 系统会在 <strong>35 秒</strong>内依次尝试 7 种语言',
        '识别成功时显示:<em>检测到语言:意大利语</em>',
        '翻译立即开始,直到你点击停止',
        '如果 35 秒内没有识别出来:<em>未检测到语言 — 请重试</em>',
      ],
      tips: [
        '⬡ 声音清晰、只有一个人说话时效果最好',
        '⬡ 摩尔斯电码请使用摩尔斯模式 — 自动模式只处理语音',
      ],
    },
    websdr: {
      h: '// 配合 WEBSDR 使用',
      steps: [
        `在电脑上打开 ${WEBSDR_LINK} 并调到一个电台`,
        '在<strong>手机</strong>上打开 RadioSub',
        '选择<strong>自动</strong>或<strong>语音</strong>模式,点击<strong>开始接收</strong>',
        '把手机麦克风靠近电脑扬声器',
        '字幕实时显示 — 清晰的 USB/LSB 语音信号效果最好',
      ],
      tips: [
        '▶ 语音信号:在 WebSDR 中使用 USB 或 LSB 模式',
        '·-· 摩尔斯:把 WebSDR 切换到 CW 模式,并在上方选择摩尔斯',
      ],
    },
    radio: {
      h: '// 业余无线电 / 扫描接收机',
      steps: [
        '把收音机调到目标频率',
        '在手机上打开 RadioSub — 点击<strong>开始接收</strong>',
        '把手机靠近收音机扬声器',
        '不知道语言时用<strong>自动</strong>模式,知道时用<strong>语音</strong>模式',
      ],
      tips: [
        '▶ 用 3.5 毫米音频线把收音机耳机输出接到手机麦克风输入,声音更干净',
        '▶ 适用于各种接收机:短波、扫描接收机、PMR、海事 VHF',
      ],
    },
    morse: {
      h: '// 摩尔斯 CW 解码器',
      steps: [
        '选择<strong>摩尔斯</strong>模式并点击<strong>开始接收</strong>',
        '把手机靠近已调到 CW 信号的收音机扬声器',
        '解码器会自动校准 — 文字逐个字符显示',
        '不提供翻译 — 只显示解码出的拉丁字符',
      ],
      tips: [
        '⚙ 自动适应 5 到 50+ WPM 的任何速度',
        '⚙ 最佳 CW 音调范围:400–1200 Hz',
      ],
    },
  },

  ja: {
    auto: {
      h: '// 自動モード',
      steps: [
        '<strong>自動</strong>モードと翻訳先の言語を選びます',
        '<strong>受信開始</strong>を押し、マイクの使用を許可します',
        'スマートフォンを無線機のスピーカーに近づけます — <strong>35 秒間</strong>、7 つの言語を順番に試します',
        '判別できたとき:<em>言語を検出:イタリア語</em>',
        '翻訳はすぐに始まり、停止を押すまで続きます',
        '35 秒で判別できないとき:<em>言語を検出できません — もう一度お試しください</em>',
      ],
      tips: [
        '⬡ クリアな音声で、話者が 1 人のときに最もよく動作します',
        '⬡ モールス信号にはモールスモードを使ってください — 自動モードは音声専用です',
      ],
    },
    websdr: {
      h: '// WEBSDR での使い方',
      steps: [
        `パソコンで ${WEBSDR_LINK} を開き、局に同調します`,
        '<strong>スマートフォン</strong>で RadioSub を開きます',
        '<strong>自動</strong>または<strong>音声</strong>モードを選び、<strong>受信開始</strong>を押します',
        'スマートフォンのマイクをパソコンのスピーカーに近づけます',
        '字幕がリアルタイムで表示されます — クリアな USB/LSB の音声信号で最良の結果が得られます',
      ],
      tips: [
        '▶ 音声信号:WebSDR で USB または LSB モードを使います',
        '·-· モールス:WebSDR を CW モードにして、上でモールスを選びます',
      ],
    },
    radio: {
      h: '// アマチュア無線 / 受信機',
      steps: [
        '無線機を目的の周波数に合わせます',
        'スマートフォンで RadioSub を開き、<strong>受信開始</strong>を押します',
        'スマートフォンを無線機のスピーカーに近づけます',
        '言語が分からないときは<strong>自動</strong>、分かっているときは<strong>音声</strong>モードを使います',
      ],
      tips: [
        '▶ 無線機のヘッドホン出力とスマートフォンのマイク入力を 3.5mm ケーブルでつなぐと、よりクリアな音になります',
        '▶ 短波、受信機、PMR、海上 VHF など、どの受信機でも使えます',
      ],
    },
    morse: {
      h: '// モールス CW デコーダー',
      steps: [
        '<strong>モールス</strong>モードを選び、<strong>受信開始</strong>を押します',
        'CW 信号に合わせた無線機のスピーカーにスマートフォンを近づけます',
        'デコーダーは自動で調整されます — 文字が 1 文字ずつ表示されます',
        '翻訳はありません — 解読したラテン文字だけを表示します',
      ],
      tips: [
        '⚙ 5 から 50+ WPM までの速度に自動で追従します',
        '⚙ 最適な CW トーン範囲:400–1200 Hz',
      ],
    },
  },
};

const GUIDE_TABS = ['auto', 'websdr', 'radio', 'morse'];

/* ── Çekirdek / core ──────────────────────────────── */

function _stored() {
  try { return localStorage.getItem('radiosub-lang'); } catch (_) { return null; }
}
function _store(lang) {
  try { localStorage.setItem('radiosub-lang', lang); } catch (_) {}
}
function _known(lang) { return !!(lang && STRINGS[lang] && GUIDE[lang]); }

/* İlk açılış: kayıtlı seçim → tarayıcının dili → Türkçe */
function _initialLang() {
  const saved = _stored();
  if (_known(saved)) return saved;
  const prefs = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
  for (const p of prefs) {
    const short = String(p || '').split('-')[0].toLowerCase();
    if (_known(short)) return short;
  }
  return 'tr';
}

let _lang = _initialLang();

window.t = function (key, arg) {
  let val = STRINGS[_lang][key];
  if (val === undefined) val = STRINGS.en[key];
  if (typeof val === 'function') return val(arg);
  return val !== undefined ? val : key;
};

window.getLang = () => _lang;

/* Bir dilin adını arayüz dilinde ve büyük harfle verir (ör. 'it' → 'İTALYANCA') */
window.langName = function (code) {
  const c = String(code || '').split('-')[0].toLowerCase();
  let name = '';
  try {
    if (typeof Intl !== 'undefined' && Intl.DisplayNames)
      name = new Intl.DisplayNames([_lang], { type: 'language' }).of(c) || '';
  } catch (_) {}
  if (!name || name.toLowerCase() === c) name = c;
  try { return name.toLocaleUpperCase(_lang); } catch (_) { return name.toUpperCase(); }
};

function guideHtml(g) {
  return `<h3>${g.h}</h3>` +
    `<ol>${g.steps.map(s => `<li>${s}</li>`).join('')}</ol>` +
    g.tips.map(tip => `<p class="tip">${tip}</p>`).join('');
}

function _placeholder(id, cls, key) {
  const box = document.getElementById(id);
  const ph = box && box.querySelector('.' + cls);
  if (ph) ph.textContent = STRINGS[_lang][key];
}

function applyLang(lang) {
  if (!_known(lang)) lang = 'tr';
  _lang = lang;
  _store(lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  document.title = STRINGS[lang]['page-title'];

  // data-i18n etiketli sabit metinler
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = STRINGS[lang][el.dataset.i18n];
    if (val !== undefined && typeof val !== 'function') el.textContent = val;
  });

  // Kılavuz sekmeleri
  const activeEl = document.querySelector('.guide-tab.active');
  const activeTab = (activeEl && activeEl.dataset.tab) || 'auto';
  GUIDE_TABS.forEach(tab => {
    const pane = document.querySelector(`.guide-tab-content[data-tab="${tab}"]`);
    if (!pane) return;
    pane.innerHTML = guideHtml(GUIDE[lang][tab]);
    pane.style.display = tab === activeTab ? 'block' : 'none';
  });

  // Dinamik metinler (yalnızca uygulama boştayken)
  const idle = !window.app || !window.app.isRunning;
  if (idle) {
    const btnText = document.querySelector('#mainBtn .btn-text');
    if (btnText) btnText.textContent = STRINGS[lang]['btn-start'];
    const msg = document.getElementById('statusMsg');
    if (msg) msg.textContent = STRINGS[lang]['msg-ready'];
  }

  _placeholder('subtitleBox', 'ph-text', 'awaiting');
  _placeholder('translationBox', 'ph-text', 'trans-empty');
  _placeholder('historyBox', 'ph', 'history-empty');

  // Dil kutusu
  const sel = document.getElementById('uiLang');
  if (sel) {
    sel.value = lang;
    sel.setAttribute('aria-label', STRINGS[lang]['ui-lang-label']);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('uiLang');
  if (sel) {
    sel.innerHTML = '';
    LANG_META.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m.code;
      opt.textContent = m.label;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', () => applyLang(sel.value));
  }
  applyLang(_lang);
});

/* Node altında test için (tarayıcıda etkisiz) */
if (typeof module !== 'undefined' && module.exports)
  module.exports = { LANG_META, STRINGS, GUIDE, GUIDE_TABS, guideHtml };
