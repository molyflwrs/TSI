import { createClient, type Session, type User } from '@supabase/supabase-js';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const app = document.querySelector<HTMLDivElement>('#app')!;

type Lot = {
  renasem: string; cultivar: string; categoria: string; lote: string;
  peneira: string | number; peso: string | number;
  data_emissao?: string | null; campo?: string | null;
};

if (!supabaseUrl || !supabaseAnonKey) {
  app.innerHTML = `<main class="setup"><div class="brandmark"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M31.8 7.5C19.1 7.8 9.5 13.2 9.5 23.1c0 5.1 3.4 8.7 8.2 8.7 9.1 0 14.1-11.1 14.1-24.3Z" fill="#D9E8B6"/><path d="M7.5 33c4.2-8.3 10.3-13.4 18.7-18.1" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></div><h1>Sementes Maná</h1><p>Configure a conexão com o Supabase para iniciar.</p><p>Copie <code>.env.example</code> para <code>.env</code> e informe a URL do projeto e a chave pública (anon).</p></main>`;
  throw new Error('Configuração Supabase ausente.');
}
const supabase = createClient(supabaseUrl, supabaseAnonKey);
let session: Session | null = null;
let currentModule: 'etiquetas' | 'folhetos' = 'etiquetas';
let lotsCache: Lot[] = [];
let frameReady = false;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
}

function renderLogin(message = '') {
  app.innerHTML = `
    <main class="login-page">
      <div class="login-layout">
        <aside class="login-aside">
          <div class="login-brand"><div class="brandmark"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M31.8 7.5C19.1 7.8 9.5 13.2 9.5 23.1c0 5.1 3.4 8.7 8.2 8.7 9.1 0 14.1-11.1 14.1-24.3Z" fill="#D9E8B6"/><path d="M7.5 33c4.2-8.3 10.3-13.4 18.7-18.1" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></div><div><strong>Sementes Maná</strong><span>Plataforma de emissão</span></div></div>
          <div class="aside-copy"><div class="aside-kicker">Gestão de documentos</div><h2>Da semente<br>à impressão.</h2><p>Consulte lotes, prepare informações e gere documentos com praticidade e precisão.</p></div>
          <div class="aside-foot">AMBIENTE INTERNO · ACESSO AUTORIZADO</div>
        </aside>
        <section class="login-card">
        
        <p class="eyebrow">PLATAFORMA INTERNA</p>
        <h1>Sementes Maná</h1>
        <p class="muted">Acesse seu módulo de trabalho</p>
        <form id="login-form">
          <label for="module">Módulo</label>
          <select id="module" name="module">
            <option value="etiquetas">Geração de Etiquetas</option>
            <option value="folhetos">Geração de Folhetos</option>
          </select>
          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" autocomplete="username" required placeholder="seu@email.com">
          <label for="password">Senha</label>
          <input id="password" name="password" type="password" autocomplete="current-password" required placeholder="Sua senha">
          <button class="primary" type="submit">Entrar no sistema</button>
          <p class="feedback" id="login-feedback" role="status">${escapeHtml(message)}</p>
        </form>
        <p class="security-note">Acesso restrito a usuários autorizados.</p>
        </section>
      </div>
    </main>`;
  const form = document.querySelector<HTMLFormElement>('#login-form')!;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector<HTMLButtonElement>('button')!;
    const feedback = document.querySelector<HTMLElement>('#login-feedback')!;
    const fd = new FormData(form);
    currentModule = fd.get('module') === 'folhetos' ? 'folhetos' : 'etiquetas';
    button.disabled = true; button.textContent = 'Validando acesso...'; feedback.textContent = '';
    const { error } = await supabase.auth.signInWithPassword({
      email: String(fd.get('email')), password: String(fd.get('password'))
    });
    if (error) {
      feedback.textContent = 'Não foi possível entrar. Verifique e-mail e senha ou fale com o administrador.';
      button.disabled = false; button.textContent = 'Entrar no sistema';
    }
  });
}

function renderWorkspace(user: User) {
  const moduleTitle = currentModule === 'etiquetas' ? 'Geração de Etiquetas' : 'Geração de Folhetos';
  app.innerHTML = `
    <main class="workspace">
      <header class="topbar">
        <div class="brand"><div class="brandmark small"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M31.8 7.5C19.1 7.8 9.5 13.2 9.5 23.1c0 5.1 3.4 8.7 8.2 8.7 9.1 0 14.1-11.1 14.1-24.3Z" fill="#D9E8B6"/><path d="M7.5 33c4.2-8.3 10.3-13.4 18.7-18.1" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></div><div><h1>Sementes Maná</h1><p>Plataforma de emissão</p></div></div>
        <div class="user-area"><span>${escapeHtml(user.email ?? '')}</span><button id="logout" class="outline">Sair</button></div>
      </header>
      <section class="modulebar">
        <div><p class="eyebrow">MÓDULO ACESSADO</p><h2>${moduleTitle}</h2></div>
        <nav class="module-switch" aria-label="Módulos">
          <button data-module="etiquetas" class="${currentModule==='etiquetas'?'selected':''}">Etiquetas</button>
          <button data-module="folhetos" class="${currentModule==='folhetos'?'selected':''}">Folhetos</button>
        </nav>
      </section>
      <section class="framebox">
        <iframe id="module-frame" title="${moduleTitle}" src="./${currentModule}.html" scrolling="no"></iframe>
      </section>
      <footer>Sementes Maná · Sistema interno autenticado</footer>
    </main>`;
  document.querySelector<HTMLButtonElement>('#logout')!.addEventListener('click', async () => {
    await supabase.auth.signOut();
  });
  document.querySelectorAll<HTMLButtonElement>('[data-module]').forEach(button => {
    button.addEventListener('click', () => {
      const next = button.dataset.module as 'etiquetas' | 'folhetos';
      if (next === currentModule) return;
      currentModule = next; frameReady = false;
      renderWorkspace(user);
    });
  });
  const frame = document.querySelector<HTMLIFrameElement>('#module-frame')!;
  let frameResizeObserver: ResizeObserver | null = null;
  const fitModuleFrame = () => {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      const height = Math.max(doc.documentElement.scrollHeight, doc.body?.scrollHeight ?? 0);
      frame.style.height = `${height + 12}px`;
    } catch { /* same-origin module frame */ }
  };
  frame.addEventListener('load', () => {
    frameReady = true;
    sendLots();
    fitModuleFrame();
    try {
      const doc = frame.contentDocument;
      if (doc?.body) {
        frameResizeObserver?.disconnect();
        frameResizeObserver = new ResizeObserver(fitModuleFrame);
        frameResizeObserver.observe(doc.body);
        if (doc.documentElement) frameResizeObserver.observe(doc.documentElement);
      }
    } catch { /* same-origin module frame */ }
  });
  window.addEventListener('resize', fitModuleFrame);
  window.addEventListener('message', handleModuleMessage);
}

function sendLots() {
  const frame = document.querySelector<HTMLIFrameElement>('#module-frame');
  if (!frame?.contentWindow || !frameReady) return;
  const target = currentModule;
  frame.contentWindow.postMessage({target, type:'lots', value:lotsCache}, window.location.origin);
}

async function loadLots() {
  const { data, error } = await supabase.from('lotes')
    .select('renasem,cultivar,categoria,lote,peneira,peso,data_emissao,campo')
    .order('lote');
  if (error) {
    console.error(error);
    return;
  }
  lotsCache = (data ?? []) as Lot[];
  sendLots();
}

async function saveLots(rows: unknown[]) {
  const cleaned = rows.map((raw: any) => ({
    renasem: String(raw.renasem ?? ''),
    cultivar: String(raw.cultivar ?? ''),
    categoria: String(raw.categoria ?? ''),
    lote: String(raw.lote ?? '').trim(),
    peneira: String(raw.peneira ?? ''),
    peso: String(raw.peso ?? ''),
    data_emissao: raw.data_emissao || raw.data || null,
    campo: raw.campo ? String(raw.campo) : null
  })).filter(row => row.lote);
  if (!cleaned.length) return;
  const { error } = await supabase.from('lotes').upsert(cleaned, { onConflict: 'lote' });
  if (error) {
    alert(`Não foi possível salvar a planilha no Supabase: ${error.message}`);
    return;
  }
  await loadLots();
}

async function recordEmission(module: 'etiquetas' | 'folhetos', detail: any) {
  if (!session?.user) return;
  const { error } = await supabase.from('emissoes').insert({
    user_id: session.user.id,
    modulo: module,
    lote: String(detail?.lot ?? detail?.lote ?? ''),
    tratamento: String(detail?.treatment ?? detail?.tratamento ?? '')
  });
  if (error) console.warn('Não foi possível registrar a emissão:', error.message);
}

function handleModuleMessage(event: MessageEvent) {
  if (event.origin !== window.location.origin) return;
  const data = event.data || {};
  if (data.from === 'etiquetas' && data.type === 'lots-imported' ||
      data.from === 'folhetos' && data.type === 'lots-imported') {
    void saveLots(Array.isArray(data.value) ? data.value : []);
  }
  if (data.from === 'etiquetas' && data.type === 'label-generated') {
    void recordEmission('etiquetas', {lot: data.value});
  }
  if (data.from === 'folhetos' && data.type === 'printLeaflet') {
    void recordEmission('folhetos', data.value ?? {});
  }
}

supabase.auth.onAuthStateChange((_event, nextSession) => {
  session = nextSession;
  if (nextSession?.user) {
    renderWorkspace(nextSession.user);
    window.setTimeout(() => { void loadLots(); }, 0);
  } else {
    window.removeEventListener('message', handleModuleMessage);
    frameReady = false;
    renderLogin();
  }
});
void supabase.auth.getSession().then(({data}) => {
  session = data.session;
  if (session?.user) {
    renderWorkspace(session.user);
    void loadLots();
  } else renderLogin();
});