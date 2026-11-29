class SpeechHandler extends EventTarget {
  constructor() {
    super();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.supported = !!SR;
    if (!this.supported) return;

    this._SR = SR;
    this._rec = null;
    this._running = false;
    this._restartTimer = null;
    this._currentLang = '';

    // Etkinlik göstergesi: Web Speech API ses seviyesi vermez ve mikrofonu
    // kendisi yönetir. İkinci bir mikrofon akışı açmak yerine (telefonda
    // tanımayı bozabilir, ikinci izin sorabilir) tanıma olaylarından
    // basamaklı bir seviye üretilir: ses var → düşük, konuşma var → yüksek.
    this._actTarget = 0;
    this._actLevel  = 0;
    this._actBumpUntil = 0;
    this._actTimer  = null;
  }

  _create(lang) {
    const rec = new this._SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.lang = lang || '';

    rec.onsoundstart  = () => this._setActivity(0.35);
    rec.onspeechstart = () => this._setActivity(0.7);
    rec.onspeechend   = () => this._setActivity(0.35);
    rec.onsoundend    = () => this._setActivity(0);

    rec.onresult = (e) => {
      this._bumpActivity();
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t;
        else interim += t;
      }
      if (final.trim())
        this.dispatchEvent(new CustomEvent('final', { detail: { text: final.trim() } }));
      this.dispatchEvent(new CustomEvent('interim', { detail: { text: interim } }));
    };

    rec.onerror = (e) => {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      this.dispatchEvent(new CustomEvent('error', { detail: { error: e.error } }));
    };

    rec.onend = () => {
      this._setActivity(0);
      if (this._running) {
        this._restartTimer = setTimeout(() => {
          try { this._rec.start(); } catch (_) {}
        }, 250);
      }
    };
    return rec;
  }

  start(lang) {
    if (!this.supported) return;
    this._running = true;
    this._currentLang = lang || '';
    this._rec = this._create(lang);
    try { this._rec.start(); } catch (_) {}
    this._startActivity();
  }

  changeLang(lang) {
    if (!this.supported || !this._running) return;
    clearTimeout(this._restartTimer);
    this._running = false;          // block onend from scheduling a restart
    try { this._rec.stop(); } catch (_) {}
    this._running = true;
    this._currentLang = lang;
    this._rec = this._create(lang);
    setTimeout(() => { try { this._rec.start(); } catch (_) {} }, 300);
  }

  stop() {
    this._running = false;
    clearTimeout(this._restartTimer);
    try { this._rec.stop(); } catch (_) {}
    this._stopActivity();
  }

  /* ── Etkinlik göstergesi (gerçek ses seviyesi değil) ── */
  _setActivity(level) { this._actTarget = level; }

  // Metin geldiyse bazı tarayıcılar ses/konuşma olaylarını hiç göndermez;
  // sonuç geldiğinde gösterge kısa süre yükseltilir.
  _bumpActivity() { this._actBumpUntil = Date.now() + 600; }

  _startActivity() {
    if (this._actTimer) return;
    this._actTimer = setInterval(() => {
      const target = Date.now() < this._actBumpUntil
        ? Math.max(this._actTarget, 0.8)
        : this._actTarget;
      this._actLevel += (target - this._actLevel) * 0.35;
      if (this._actLevel < 0.02) this._actLevel = 0;
      this.dispatchEvent(new CustomEvent('level', { detail: this._actLevel }));
    }, 80);
  }

  _stopActivity() {
    if (this._actTimer) { clearInterval(this._actTimer); this._actTimer = null; }
    this._actTarget = 0;
    this._actLevel = 0;
    this._actBumpUntil = 0;
    this.dispatchEvent(new CustomEvent('level', { detail: 0 }));
  }

}
