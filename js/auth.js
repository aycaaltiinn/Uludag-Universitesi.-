/* Üye Ol / Giriş Yap / Hesabın Oluşturuldu pencereleri.
   Sağ üstteki kullanıcı ikonuna (ve üst bardaki "Üye Ol" bağlantısına) basınca açılır. */
(function () {
  var EYE = '<svg viewBox="0 0 24 24"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
  var CLOSE = '<svg viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13"/></svg>';
  var GOOGLE = '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
  var APPLE = '<svg viewBox="0 0 24 24"><path d="M16.4 12.7c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1.1-2.8-4.1zM13.9 5.2c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3.1-1.5z"/></svg>';
  var CHECK = '<svg viewBox="0 0 100 100"><path d="M22 52l19 19 38-42"/></svg>';

  var HOME = 'index.html';
  var onHome = /(^|\/)(index\.html)?$/.test(location.pathname);

  function pw(id, ph) {
    return '<div class="auth__input-wrap"><input class="auth__input auth__input--pw" id="' + id + '" type="password" placeholder="' + ph + '" autocomplete="off">' +
           '<button type="button" class="auth__eye" aria-label="Şifreyi göster">' + EYE + '</button></div>';
  }
  function social() {
    return '<div class="auth__or">veya</div>' +
      '<button type="button" class="auth__social">' + GOOGLE + 'Google ile devam et</button>' +
      '<button type="button" class="auth__social">' + APPLE + 'Apple ile devam et</button>';
  }
  function head(cls) {
    return '<a class="auth__close" href="' + HOME + '" aria-label="Kapat" data-close>' + CLOSE + '</a>' +
           '<img class="auth__logo" src="images/nike-swoosh-black.png" alt="Nike">';
  }

  var html =
  '<div class="auth__panel" data-view="signup" role="dialog" aria-label="Hesabını Oluştur">' + head() +
    '<h2 class="auth__title">Hesabını Oluştur</h2>' +
    '<p class="auth__sub">Daha iyi bir alışveriş deneyimi için hemen üye ol.</p>' +
    '<div class="auth__field"><label class="auth__label" for="su-ad">Adın</label><input class="auth__input" id="su-ad" placeholder="Adın"><div class="auth__error">Lütfen adını gir.</div></div>' +
    '<div class="auth__field"><label class="auth__label" for="su-soyad">Soyadın</label><input class="auth__input" id="su-soyad" placeholder="Soyadın"><div class="auth__error">Lütfen soyadını gir.</div></div>' +
    '<div class="auth__field"><label class="auth__label" for="su-mail">E-posta</label><input class="auth__input" id="su-mail" type="email" placeholder="E-posta"><div class="auth__error">Geçerli bir e-posta gir.</div></div>' +
    '<div class="auth__field"><label class="auth__label" for="su-pw">Şifre Oluştur</label>' + pw('su-pw', 'En az 8 karakter') + '<div class="auth__error">Şifre en az 8 karakter olmalı.</div></div>' +
    '<button type="button" class="auth__main-btn" data-action="signup">Üye Ol</button>' + social() +
    '<div class="auth__switch">Zaten hesabın var mı? <a data-go="login">Giriş yap</a></div>' +
  '</div>' +

  '<div class="auth__panel" data-view="login" role="dialog" aria-label="Giriş Yap">' + head() +
    '<h2 class="auth__title">Giriş Yap</h2>' +
    '<p class="auth__sub">Hesabına giriş yap ve alışverişe devam et.</p>' +
    '<div class="auth__field"><label class="auth__label" for="gi-mail">E-posta</label><input class="auth__input" id="gi-mail" type="email" placeholder="E-posta"></div>' +
    '<div class="auth__field"><label class="auth__label" for="gi-pw">Şifre</label>' + pw('gi-pw', 'Şifre') + '</div>' +
    '<button type="button" class="auth__main-btn" data-action="login">Giriş Yap</button>' + social() +
    '<div class="auth__switch">Hesabın yok mu? <a data-go="signup">Üye Ol</a></div>' +
  '</div>' +

  '<div class="auth__panel" data-view="success" role="dialog" aria-label="Hesabın Oluşturuldu">' + head() +
    '<div class="auth__check">' + CHECK + '</div>' +
    '<h2 class="auth__title">Hesabın Oluşturuldu!</h2>' +
    '<p class="auth__sub">Artık Nike dünyasına katıldın.</p>' +
    '<a class="auth__main-btn" href="' + HOME + '" style="display:flex;align-items:center;justify-content:center" data-close>Devam Et</a>' +
  '</div>';

  var overlay = document.createElement('div');
  overlay.className = 'auth';
  overlay.innerHTML = html;
  document.body.appendChild(overlay);

  function show(view) {
    overlay.classList.add('is-open');
    overlay.querySelectorAll('.auth__panel').forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-view') === view);
    });
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('auth-open');
  }
  function hide() {
    overlay.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('auth-open');
  }

  // Açma: kullanıcı ikonu + üst bardaki "Üye Ol"
  var triggers = document.querySelectorAll('.hicon--user, .topbar__links li:nth-child(2) a');
  triggers.forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); show('signup'); });
  });

  overlay.addEventListener('click', function (e) {
    var t = e.target;
    var go = t.closest('[data-go]');
    if (go) { e.preventDefault(); show(go.getAttribute('data-go')); return; }

    var eye = t.closest('.auth__eye');
    if (eye) {
      var inp = eye.parentNode.querySelector('input');
      var showing = inp.type === 'text';
      inp.type = showing ? 'password' : 'text';
      eye.innerHTML = showing ? EYE : EYE_OFF;
      return;
    }

    var close = t.closest('[data-close]');
    if (close) {              // çarpı / Devam Et → ana sayfa
      if (onHome) { e.preventDefault(); hide(); }
      return;                 // diğer sayfalarda bağlantı index.html'e götürür
    }

    var act = t.closest('[data-action]');
    if (act && act.getAttribute('data-action') === 'signup') {
      var panel = act.closest('.auth__panel');
      var ok = true;
      function check(id, test) {
        var f = panel.querySelector('#' + id).closest('.auth__field');
        var good = test(panel.querySelector('#' + id).value.trim());
        f.classList.toggle('has-error', !good);
        if (!good) ok = false;
      }
      check('su-ad', function (v) { return v.length > 0; });
      check('su-soyad', function (v) { return v.length > 0; });
      check('su-mail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
      check('su-pw', function (v) { return v.length >= 8; });
      if (ok) show('success');
    }
    // "Giriş Yap" butonu yalnızca tasarım: bir şey yapmaz.
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) hide();
  });
})();
