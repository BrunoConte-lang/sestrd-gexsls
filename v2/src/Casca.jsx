import React, { useState } from 'react';
import { irPara, sair } from './ponte.js';
import { ativa, iniciais } from './regras.js';

const I = {
  painel: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  lista: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  ro: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  sei: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6',
  idme: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  mapa: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 11.5v1',
  analises: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  arquivo: 'M3 4h18v5H3zM5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4',
  log: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
  usuarios: 'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21a7 7 0 0 1 14 0M17 11h6M20 8v6',
  senha: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z',
  sair: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  menu: 'M3 6h18M3 12h18M3 18h18'
};
export function Icone({ d, tam = 18 }) {
  return (
    <svg aria-hidden="true" width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function Casca({ tela, abrirLista, filtroLista, children }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [termo, setTermo] = useState('');
  const st = window.state, u = st.user;
  const ativas = (st.rois || []).filter(ativa).length;
  const viewLegada = tela === 'legado' ? st.view : null;

  function ir(fn) { setMenuAberto(false); fn(); }
  function atual(chave) {
    if (chave === 'dashboard') return tela === 'painel';
    if (chave === 'rois') return tela === 'lista' && filtroLista.situacao !== 'sei';
    if (chave === 'sei') return tela === 'lista' && filtroLista.situacao === 'sei';
    return viewLegada === chave || (chave === 'rois' && viewLegada === 'detail');
  }
  function Item({ chave, rotulo, icone, acao, cont }) {
    return (
      <button type="button" className="gv-menu-item" aria-current={atual(chave) ? 'page' : undefined} onClick={() => ir(acao)}>
        <Icone d={I[icone]} />{rotulo}{cont !== undefined && <span className="gv-cont">{cont}</span>}
      </button>
    );
  }
  const view = (v) => () => irPara(v);

  return (
    <div className="gv-casca">
      <header className="gv-cab">
        <div className="gv-cab-in">
          <button type="button" className="gv-icone gv-menu-btn" aria-label="Abrir menu" aria-expanded={menuAberto} onClick={() => setMenuAberto(!menuAberto)}>
            <Icone d={I.menu} tam={22} />
          </button>
          <button type="button" className="gv-cab-marca" onClick={() => irPara('dashboard')}>
            <span className="gv-logo" aria-hidden="true">SR</span>
            <span><small>INSS · GEXSLS · Supervisão Técnica</small><strong>SESTRD — Gestão de ROI/ARO</strong></span>
          </button>
          <form className="gv-busca" role="search" onSubmit={(e) => { e.preventDefault(); abrirLista({ termo: termo.trim() }); }}>
            <label>
              <span className="gv-oculto">Buscar ROI, ARO, NB, servidor ou matrícula</span>
              <input type="search" value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Buscar ROI, ARO, NB, servidor ou matrícula…" />
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1351B4" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </label>
          </form>
          <div className="gv-usuario">
            <span className="gv-av" aria-hidden="true">{iniciais(u.nome)}</span>
            <div><b>{u.nome}</b><span>{u.perfil === 'chefia' ? 'Chefia' : 'Notificador'}</span></div>
          </div>
        </div>
      </header>
      <div className="gv-corpo">
        <nav aria-label="Menu principal" className={'gv-menu' + (menuAberto ? ' aberto' : '')}>
          <span className="gv-menu-grupo">Acompanhamento</span>
          <Item chave="dashboard" rotulo="Painel" icone="painel" acao={view('dashboard')} />
          <Item chave="rois" rotulo="ROIs / AROs" icone="lista" acao={() => abrirLista({})} cont={ativas} />
          <Item chave="ro" rotulo="Revisão de Ofício" icone="ro" acao={view('ro')} />
          <Item chave="sei" rotulo="Processos SEI" icone="sei" acao={() => abrirLista({ situacao: 'sei' })} />
          <span className="gv-menu-grupo">Indicador</span>
          <Item chave="idme" rotulo="IdME ARO" icone="idme" acao={view('idme')} />
          <Item chave="mapa" rotulo="Mapa estratégico" icone="mapa" acao={view('mapa')} />
          <span className="gv-menu-grupo">Análise</span>
          <Item chave="analises" rotulo="Relatórios e análises" icone="analises" acao={view('analises')} />
          <Item chave="arquivo" rotulo="Arquivo (concluídas)" icone="arquivo" acao={view('arquivo')} />
          <Item chave="log" rotulo="Histórico (log)" icone="log" acao={view('log')} />
          {u.perfil === 'chefia' && <Item chave="usuarios" rotulo="Usuários" icone="usuarios" acao={view('usuarios')} />}
          <div className="gv-menu-rodape">
            <Item chave="-senha" rotulo="Alterar minha senha" icone="senha" acao={() => window.abrirTrocarSenha()} />
            <Item chave="-sair" rotulo="Sair" icone="sair" acao={sair} />
          </div>
        </nav>
        {menuAberto && <div className="gv-fundo-menu" onClick={() => setMenuAberto(false)} aria-hidden="true" />}
        <main className="gv-main" id="conteudo">{children}</main>
      </div>
    </div>
  );
}
