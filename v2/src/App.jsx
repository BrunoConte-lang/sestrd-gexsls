import React, { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { assinar, instalarPonte, legadoPronto, telaLegadaTitulo } from './ponte.js';
import Login from './Login.jsx';
import Casca from './Casca.jsx';
import Painel from './Painel.jsx';
import Lista from './Lista.jsx';
import Documentos from './Documentos.jsx';

export default function App() {
  const [tela, setTela] = useState('painel');      // 'painel' | 'lista' | 'documentos' | 'legado'
  const [docRoi, setDocRoi] = useState(null);
  const [, redesenhar] = useReducer((n) => n + 1, 0);
  const [filtroLista, setFiltroLista] = useState({ situacao: 'todas' });
  const pronto = legadoPronto();

  useEffect(() => {
    if (!pronto) return undefined;
    instalarPonte(setTela, (id) => { setDocRoi(id); setTela('documentos'); });
    return assinar(redesenhar);
  }, [pronto]);

  const user = pronto ? window.state.user : null;

  if (!pronto) {
    return (
      <div className="gv-login-form-area" role="alert">
        <p>Não foi possível carregar o sistema. Verifique a conexão e recarregue a página.</p>
      </div>
    );
  }
  if (!user) return <Login />;

  function abrirLista(filtro) {
    setFiltroLista(Object.assign({ situacao: 'todas' }, filtro || {}));
    window.state.view = 'rois';
    setTela('lista');
  }

  return (
    <Casca tela={tela} titulo={tela === 'legado' ? telaLegadaTitulo() : ''} abrirLista={abrirLista} filtroLista={filtroLista}>
      {tela === 'painel' && <Painel abrirLista={abrirLista} />}
      {tela === 'lista' && <Lista filtroInicial={filtroLista} />}
      {tela === 'documentos' && <Documentos key={docRoi || 'avulso'} roiId={docRoi} />}
      <section className="gv-legado" hidden={tela !== 'legado'} aria-label={telaLegadaTitulo()}>
        <div className="gv-topo">
          <div>
            <div className="gv-trilha"><button type="button" onClick={() => window.showView('dashboard')}>Início</button> › {telaLegadaTitulo()}</div>
            <h1>{telaLegadaTitulo()}</h1>
          </div>
        </div>
        <HostLegado />
      </section>
    </Casca>
  );
}

// A área das telas antigas (#main-content) passa a morar dentro da casca nova enquanto ela existe;
// ao sair, volta para #legado-dom (o app atual sempre a encontra pelo id).
function HostLegado() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const mc = document.getElementById('main-content');
    if (mc && ref.current) ref.current.appendChild(mc);
    return () => {
      const casa = document.getElementById('legado-dom');
      if (mc && casa) casa.appendChild(mc);
    };
  }, []);
  return <div ref={ref} />;
}
