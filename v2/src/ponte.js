// Ponte entre a casca React e o app atual (scripts em public/legado, carregados antes do React).
// O app atual continua dono dos dados (state, roState, IDME), do login e das regras;
// a ponte só observa as mudanças e redireciona a navegação.

const ouvintes = new Set();
let instalada = false;
let mudarTela = () => {};

export function assinar(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
function avisar(motivo) { ouvintes.forEach((f) => { try { f(motivo); } catch (e) { console.error(e); } }); }

export const L = () => window; // globais do app atual

export function legadoPronto() {
  const w = window;
  return typeof w.showView === 'function' && typeof w.tentarLogin === 'function' && typeof w.getColor === 'function' && !!w.state;
}

function embrulhar(nome, depois) {
  const w = window, orig = w[nome];
  if (typeof orig !== 'function' || orig.__ponte) return;
  const novo = function () {
    const r = orig.apply(this, arguments);
    if (r && typeof r.then === 'function') r.then(() => depois(nome), () => depois(nome));
    else depois(nome);
    return r;
  };
  novo.__ponte = true;
  w[nome] = novo;
}

export function instalarPonte(aoMudarTela) {
  mudarTela = aoMudarTela;
  if (instalada) return;
  instalada = true;
  const w = window;

  // Navegação: painel e lista são React; as demais telas seguem no app atual
  const showOrig = w.showView;
  w.showView = function (view, id) {
    if (view === 'dashboard' || view === 'rois') {
      w.state.view = view;
      mudarTela(view === 'dashboard' ? 'painel' : 'lista');
      avisar('tela');
      return;
    }
    mudarTela('legado');
    const r = showOrig.apply(this, arguments);
    avisar('tela');
    try { window.scrollTo(0, 0); } catch (e) { /* sem rolagem em teste */ }
    return r;
  };

  // Dados: qualquer gravação, carga ou sinal de realtime avisa a casca para redesenhar
  ['save', 'saveSingle', 'saveRO', 'saveROSingle', 'load', 'loadRO', 'idmeLoad', 'secRtAplicar',
    'renderDashboard', 'renderROIs', 'baixaOK', 'baixaNO', 'excluirROI', 'reativarROI'].forEach((n) => embrulhar(n, () => avisar('dados')));
  embrulhar('logout', () => avisar('sair'));
}

export function telaLegadaTitulo() {
  const el = document.getElementById('topbar-title');
  return el ? el.textContent : '';
}

// Login pela casca nova: usa o tentarLogin do app atual (sem perfil → reconhecido pelo cadastro)
export async function entrar(usuario, senha) {
  const w = window;
  document.getElementById('inp-username').value = usuario;
  document.getElementById('inp-senha').value = senha;
  const erroEl = document.getElementById('login-erro');
  erroEl.style.display = 'none';
  await w.tentarLogin();
  if (document.getElementById('modal-primeiro')) return { primeiroAcesso: true };
  if (w.state.user) return { ok: true };
  const msg = erroEl.style.display !== 'none' ? erroEl.textContent : 'Não foi possível entrar. Tente de novo.';
  return { ok: false, erro: msg };
}

export function sair() { window.logout(); }

// Botões do app atual que abrem modais (os listeners já estão ligados a eles)
export function acionar(idBotao) {
  const b = document.getElementById(idBotao);
  if (b) b.click();
}

export function irPara(view, id) { window.showView(view, id); }
