const API_URL =
  window.APP_CONFIG?.API_URL ||
  (import.meta?.env?.VITE_API_URL ? import.meta.env.VITE_API_URL : 'http://localhost:5001/api');

const state = {
  user: JSON.parse(localStorage.getItem('yks360_user') ?? 'null'),
  token: localStorage.getItem('yks360_token'),
  route: getRouteFromHash(),
  flash: null,
};

const navLinks = [
  { route: 'home', label: 'Ana Sayfa', visibility: 'public' },
  { route: 'dashboard', label: 'Panel', visibility: 'auth' },
  { route: 'subjects', label: 'Dersler', visibility: 'auth' },
  { route: 'trials', label: 'Denemeler', visibility: 'auth' },
  { route: 'admin', label: 'Admin', visibility: 'admin' },
];

const routes = {
  home: renderLanding,
  auth: renderAuth,
  dashboard: requireAuth(renderDashboard),
  subjects: requireAuth(renderSubjects),
  trials: requireAuth(renderTrials),
  admin: requireAdmin(renderAdmin),
};

window.addEventListener('hashchange', () => {
  state.route = getRouteFromHash();
  renderApp();
});

renderApp();

function renderApp() {
  const root = document.getElementById('app');
  root.innerHTML = `
    ${renderNavbar()}
    <main id="view">
      ${state.flash ? renderFlash(state.flash) : ''}
    </main>
    <footer class="footer">
      © ${new Date().getFullYear()} YKS360 · Akıllı çalışma platformu
    </footer>
  `;

  bindGlobalEvents(root);
  const viewEl = root.querySelector('#view');
  renderRoute(viewEl);
}

function renderNavbar() {
  return `
    <header class="navbar">
      <div class="navbar-inner">
        <a href="#home" class="brand">YKS360</a>
        <nav class="nav-links">
          ${navLinks
            .filter((link) => shouldShowLink(link))
            .map(
              (link) => `
                <a class="nav-link ${state.route === link.route ? 'active' : ''}" href="#${link.route}">
                  ${link.label}
                </a>
              `,
            )
            .join('')}
        </nav>
        <div class="nav-actions">
          ${
            state.user
              ? `
                <span class="muted" style="margin-right:0.75rem;">
                  ${state.user.fullName} · ${state.user.role}
                </span>
                <button class="button button-secondary" data-action="logout">Çıkış</button>
              `
              : `
                <a class="button button-primary" href="#auth">Giriş Yap</a>
              `
          }
        </div>
      </div>
    </header>
  `;
}

function bindGlobalEvents(root) {
  const logoutBtn = root.querySelector('[data-action="logout"]');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearAuth();
      setFlash('Çıkış yapıldı.', 'success');
      navigate('home');
    });
  }

  const closeFlashBtn = root.querySelector('[data-action="close-flash"]');
  if (closeFlashBtn) {
    closeFlashBtn.addEventListener('click', () => setFlash(null));
  }
}

function renderFlash(flash) {
  if (!flash) return '';
  return `
    <div class="alert ${flash.type === 'error' ? 'alert-error' : 'alert-success'}">
      ${flash.message}
      <button data-action="close-flash" class="button button-secondary" style="padding:0.2rem 0.7rem; font-size:0.75rem; margin-left:0.5rem;">×</button>
    </div>
  `;
}

function renderRoute(container) {
  const route = routes[state.route] ? state.route : 'home';
  routes[route](container);
}

function renderLanding(container) {
  container.innerHTML = `
    ${state.flash ? '' : ''}
    <section class="hero">
      <div>
        <p class="badge badge-blue">AI destekli YKS hazırlık</p>
        <h1>Hedefine göre akıllı çalışma planı.</h1>
        <p>Video + mini test önerileri, deneme takibi ve admin panelini içeren mock verilerle çalışan demo.</p>
        <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
          <a href="#auth" class="button button-primary">Hemen Başla</a>
          <a href="#dashboard" class="button button-secondary">Örnek Paneli Gör</a>
        </div>
      </div>
      <div>
        <div class="card" style="background:rgba(255,255,255,0.15); color:#fff; border:none;">
          <p class="muted" style="color:rgba(255,255,255,0.75);">Bu hafta</p>
          <h2 style="margin:0; font-size:2.5rem;">780 dk</h2>
          <p>Toplam çalışma süresi</p>
          <div class="stats-grid" style="margin-top:1rem;">
            ${['Matematik', 'Fizik', 'Kimya', 'Biyoloji']
              .map(
                (lesson) => `
                <div style="background:rgba(255,255,255,0.1); padding:0.8rem 1rem; border-radius:1rem;">
                  <p style="margin:0; font-weight:600;">${lesson}</p>
                  <p style="margin:0; font-size:0.85rem; color:rgba(255,255,255,0.75);">${4 +
                    Math.floor(Math.random() * 4)} saat</p>
                </div>
              `,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section style="margin-top:2.5rem;">
      <div class="card-grid">
        ${[
          {
            title: 'Akıllı program',
            desc: 'Haftalık görevler, seri takibi, otomatik hatırlatma.',
          },
          {
            title: 'Video + test entegrasyonu',
            desc: 'Her konu için YouTube linkleri ve mini testler.',
          },
          {
            title: 'Deneme analitiği',
            desc: 'Net grafikleri, zayıf ders önerileri.',
          },
          {
            title: 'Admin paneli',
            desc: 'Kullanıcı yönetimi ve içerik metrikleri.',
          },
        ]
          .map(
            (feature) => `
            <div class="card">
              <p class="badge badge-blue">${feature.title}</p>
              <p class="muted">${feature.desc}</p>
            </div>
          `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderAuth(container) {
  if (state.user && state.token) {
    navigate('dashboard');
    return;
  }

  container.innerHTML = `
    <section class="card">
      <h2>Giriş / Kayıt</h2>
      <p class="muted">Demo kullanıcı: <strong>student@yks360.com</strong> · Şifre: <strong>YKS360!</strong></p>
      <div class="form-grid">
        <form id="login-form">
          <h3>Giriş Yap</h3>
          <label>E-posta
            <input type="email" name="email" value="student@yks360.com" required />
          </label>
          <label>Şifre
            <input type="password" name="password" value="YKS360!" required minlength="6" />
          </label>
          <button class="button button-primary" type="submit">Giriş yap</button>
          <div class="muted form-message" data-form="login"></div>
        </form>
        <form id="register-form">
          <h3>Yeni Hesap Oluştur</h3>
          <label>Ad Soyad *
            <input type="text" name="fullName" placeholder="En az 3 karakter" required minlength="3" />
          </label>
          <label>E-posta
            <input type="email" name="email" placeholder="ornek@mail.com" required />
          </label>
          <label>Şifre
            <input type="password" name="password" required minlength="6" />
          </label>
          <label>Hedef
            <select name="track">
              <option value="TYT+AYT">TYT + AYT</option>
              <option value="TYT">TYT</option>
              <option value="AYT">AYT</option>
            </select>
          </label>
          <button class="button button-secondary" type="submit">Hesap oluştur</button>
          <div class="muted form-message" data-form="register"></div>
        </form>
      </div>
    </section>
  `;

  container.querySelector('#login-form').addEventListener('submit', handleLogin);
  container.querySelector('#register-form').addEventListener('submit', handleRegister);
}

async function renderDashboard(container) {
  container.innerHTML = `<p class="loading">Özet verisi alınıyor...</p>`;
  try {
    const summary = await apiRequest('/dashboard/summary');
    const plan = await apiRequest('/dashboard/study-plan');
    container.innerHTML = `
      <section class="card">
        <h2>Çalışma Özeti</h2>
        <div class="stats-grid">
          <div>
            <p class="muted">Bu hafta tamamlanan görev</p>
            <h3>${summary.tasksCompletedThisWeek}</h3>
          </div>
          <div>
            <p class="muted">Toplam süre</p>
            <h3>${Math.round(summary.totalStudyMinutes / 60)} saat</h3>
          </div>
          <div>
            <p class="muted">Seri</p>
            <h3>${summary.streakDays} gün</h3>
          </div>
        </div>
      </section>
      <section class="card" style="margin-top:1.5rem;">
        <h3>Önerilen Konular</h3>
        <div class="card-grid">
          ${summary.recommendedTopics
            .map(
              (topic) => `
                <div class="card">
                  <p class="muted">${topic.title}</p>
                  <p>${topic.reason}</p>
                </div>
              `,
            )
            .join('')}
        </div>
      </section>
      <section class="card" style="margin-top:1.5rem;">
        <h3>Yaklaşan Görevler</h3>
        <div class="card-grid">
          ${plan.tasks
            .map(
              (task) => `
                <div class="card">
                  <strong>${task.title}</strong>
                  <p class="muted">${new Date(task.scheduledAt).toLocaleString('tr-TR')} · ${
                task.durationMinutes
              } dk</p>
                  <span class="badge ${task.status === 'completed' ? 'badge-green' : 'badge-blue'}">${
                task.status
              }</span>
                </div>
              `,
            )
            .join('')}
        </div>
      </section>
    `;
  } catch (error) {
    container.innerHTML = renderError(error);
  }
}

async function renderSubjects(container) {
  container.innerHTML = `<p class="loading">Dersler yükleniyor...</p>`;
  try {
    const { subjects } = await apiRequest('/subjects');
    container.innerHTML = subjects
      .map(
        (subject) => `
        <section class="card" style="margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
            <div>
              <h3>${subject.title}</h3>
              <p class="muted">Haftalık önerilen süre: ${subject.weeklyHoursRecommended} saat</p>
            </div>
            <span class="badge badge-blue">${subject.topics.length} konu</span>
          </div>
          <div class="card-grid" style="margin-top:1rem;">
            ${subject.topics
              .map(
                (topic) => `
                  <div class="card">
                    <strong>${topic.title}</strong>
                    <p class="muted">${topic.description}</p>
                    <p>Başarı: %${Math.round(topic.mastery * 100)}</p>
                    <div>
                      ${topic.videos
                        .map(
                          (video) => `
                            <a href="${video.url}" target="_blank" rel="noopener" class="badge badge-blue" style="display:inline-block; margin:0.2rem 0;">
                              ▶ ${video.title}
                            </a>
                          `,
                        )
                        .join('')}
                    </div>
                  </div>
                `,
              )
              .join('')}
          </div>
        </section>
      `,
      )
      .join('');
  } catch (error) {
    container.innerHTML = renderError(error);
  }
}

async function renderTrials(container) {
  container.innerHTML = `<p class="loading">Denemeler yükleniyor...</p>`;
  try {
    const { trials } = await apiRequest('/trials');
    container.innerHTML = `
      <section class="card">
        <h2>Deneme Geçmişi</h2>
        <div class="card-grid">
          ${trials
            .map(
              (trial) => `
                <div class="card">
                  <strong>${trial.name}</strong>
                  <p class="muted">${new Date(trial.date).toLocaleDateString('tr-TR')}</p>
                  <p>TYT Net: ${trial.tytNet}</p>
                  <p>AYT SAY: ${trial.aytSayNet} · SÖZ: ${trial.aytSozNet} · EA: ${trial.aytEaNet}</p>
                </div>
              `,
            )
            .join('')}
        </div>
      </section>
      <section class="card" style="margin-top:1.5rem;">
        <h3>Yeni Deneme Ekle</h3>
        <form id="trial-form">
          ${renderTrialInputs()}
          <button class="button button-primary" type="submit">Kaydet</button>
          <div class="muted form-message" data-form="trial"></div>
        </form>
      </section>
    `;
    container.querySelector('#trial-form').addEventListener('submit', handleTrialSubmit);
  } catch (error) {
    container.innerHTML = renderError(error);
  }
}

async function renderAdmin(container) {
  container.innerHTML = `<p class="loading">Admin verileri yükleniyor...</p>`;
  try {
    const metrics = await apiRequest('/admin/metrics');
    const users = await apiRequest('/admin/users');
    container.innerHTML = `
      <section class="card">
        <h2>Admin Dashboard</h2>
        <div class="stats-grid">
          <div>
            <p class="muted">Toplam kullanıcı</p>
            <h3>${metrics.users.total}</h3>
          </div>
          <div>
            <p class="muted">Aktif / Yeni</p>
            <h3>${metrics.users.active} · +${metrics.users.newThisWeek}</h3>
          </div>
          <div>
            <p class="muted">Günlük süre</p>
            <h3>${metrics.study.avgMinutesPerDay} dk</h3>
          </div>
          <div>
            <p class="muted">Deneme</p>
            <h3>${metrics.tests.trialCount} · Ort ${metrics.tests.avgTrialNet}</h3>
          </div>
        </div>
      </section>
      <section class="card" style="margin-top:1.5rem;">
        <h3>Kullanıcı Listesi</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Ad Soyad</th>
              <th>E-posta</th>
              <th>Rol</th>
              <th>Hedef</th>
            </tr>
          </thead>
          <tbody>
            ${users.users
              .map(
                (user) => `
                  <tr>
                    <td>${user.fullName}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>${user.goal.track}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </section>
    `;
  } catch (error) {
    container.innerHTML = renderError(error);
  }
}

function renderNotFound(container) {
  container.innerHTML = `
    <section class="card" style="text-align:center;">
      <h2>Sayfa bulunamadı</h2>
      <p class="muted">Aradığınız sayfa artık mevcut değil.</p>
      <a class="button button-primary" href="#home">Ana sayfaya dön</a>
    </section>
  `;
}

function requireAuth(handler) {
  return (container) => {
    if (!state.token) {
      setFlash('Bu sayfa için giriş gerekli.', 'error');
      navigate('auth');
      return;
    }
    handler(container);
  };
}

function requireAdmin(handler) {
  return (container) => {
    if (!state.token || state.user?.role !== 'admin') {
      setFlash('Admin yetkisi gereklidir.', 'error');
      navigate('dashboard');
      return;
    }
    handler(container);
  };
}

async function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitBtn = form.querySelector('button');
  submitBtn.disabled = true;

  try {
    const payload = {
      email: form.email.value.trim(),
      password: form.password.value.trim(),
    };
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: payload,
    });
    setAuth(data);
    form.reset();
    setFlash('Giriş başarılı.', 'success');
    navigate('dashboard');
  } catch (error) {
    showFormMessage('login', error.message);
  } finally {
    submitBtn.disabled = false;
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitBtn = form.querySelector('button');
  submitBtn.disabled = true;

  try {
    const payload = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      password: form.password.value.trim(),
      goal: {
        track: form.track.value,
        targetScore: 450,
        dailyStudyMinutes: 300,
      },
    };
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: payload,
    });
    setAuth(data);
    form.reset();
    setFlash('Kayıt başarılı.', 'success');
    navigate('dashboard');
  } catch (error) {
    showFormMessage('register', error.message);
  } finally {
    submitBtn.disabled = false;
  }
}

async function handleTrialSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitBtn = form.querySelector('button');
  submitBtn.disabled = true;

  try {
    const payload = {
      name: form.name.value.trim(),
      date: form.date.value,
      tytNet: Number(form.tytNet.value),
      aytSayNet: Number(form.aytSayNet.value),
      aytSozNet: Number(form.aytSozNet.value),
      aytEaNet: Number(form.aytEaNet.value),
    };
    await apiRequest('/trials', { method: 'POST', body: payload });
    setFlash('Deneme kaydedildi.', 'success');
    navigate('trials');
  } catch (error) {
    showFormMessage('trial', error.message);
  } finally {
    submitBtn.disabled = false;
  }
}

function showFormMessage(formKey, message) {
  const el = document.querySelector(`.form-message[data-form="${formKey}"]`);
  if (el) {
    el.textContent = message;
    el.style.color = '#dc2626';
  }
}

function clearAuth() {
  localStorage.removeItem('yks360_token');
  localStorage.removeItem('yks360_user');
  state.token = null;
  state.user = null;
}

function setAuth(data) {
  state.token = data.token;
  state.user = data.user;
  localStorage.setItem('yks360_token', data.token);
  localStorage.setItem('yks360_user', JSON.stringify(data.user));
}

function setFlash(message, type = 'success') {
  state.flash = message ? { message, type } : null;
  renderApp();
}

function renderTrialInputs() {
  const fields = [
    { name: 'name', label: 'Deneme adı', type: 'text' },
    { name: 'date', label: 'Tarih', type: 'date' },
    { name: 'tytNet', label: 'TYT Net', type: 'number' },
    { name: 'aytSayNet', label: 'AYT SAY', type: 'number' },
    { name: 'aytSozNet', label: 'AYT SÖZ', type: 'number' },
    { name: 'aytEaNet', label: 'AYT EA', type: 'number' },
  ];
  return fields
    .map(
      (field) => `
      <label>${field.label}
        <input type="${field.type}" name="${field.name}" value="${field.type === 'number' ? 0 : ''}" required />
      </label>
    `,
    )
    .join('');
}

function renderError(error) {
  return `
    <div class="alert alert-error">
      ${error.message || 'Beklenmedik hata oluştu.'}
    </div>
  `;
}

function renderSubjectsList(subjects) {
  return subjects
    .map(
      (subject) => `
      <div class="card">
        <strong>${subject.title}</strong>
        <p class="muted">${subject.topics.length} konu · ${subject.weeklyHoursRecommended} saat</p>
      </div>
    `,
    )
    .join('');
}

function shouldShowLink(link) {
  if (link.visibility === 'public') return true;
  if (link.visibility === 'auth') return Boolean(state.user && state.token);
  if (link.visibility === 'admin') return state.user?.role === 'admin';
  return false;
}

function getRouteFromHash() {
  const hash = window.location.hash.replace('#', '');
  return hash || 'home';
}

function navigate(route) {
  if (route === 'home') {
    window.location.hash = '';
    state.route = 'home';
    renderApp();
    return;
  }
  if (state.route === route) {
    renderApp();
  } else {
    window.location.hash = `#${route}`;
  }
}

async function apiRequest(path, options = {}) {
  const config = { ...options };
  config.headers = new Headers(config.headers || {});

  if (config.body && !(config.body instanceof FormData) && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
    config.headers.set('Content-Type', 'application/json');
  }

  if (state.token) {
    config.headers.set('Authorization', `Bearer ${state.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, config);
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401) {
      clearAuth();
      if (state.route !== 'auth') {
        setFlash('Oturum süresi doldu. Lütfen tekrar giriş yapın.', 'error');
        navigate('auth');
      }
    }
    const message = data?.message || `Sunucu hatası (${response.status})`;
    throw new Error(message);
  }

  return data;
}


