import React, { useState } from 'react';
import { entrar } from './ponte.js';
import { Selo } from './Selo.jsx';
import Marca from './Marca.jsx';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    if (!usuario.trim() || !senha) { setErro('Preencha usuário e senha.'); return; }
    setErro(''); setEnviando(true);
    try {
      const r = await entrar(usuario.trim(), senha);
      if (r.ok === false) setErro(r.erro);
    } catch (err) {
      setErro('Erro de conexão. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="gv-login">
      <section className="gv-login-marca">
        <div className="gv-login-org"><img src="./marca/simbolo-sestrd.svg" width="44" height="44" alt="" aria-hidden="true" />INSS · GEXSLS · Supervisão Técnica</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 520 }}>
          <h1>Controle de ROIs e AROs do SEST-RD</h1>
          <p>Notificações, prazos em dias úteis, processos SEI e revisões de ofício num só lugar, com o semáforo de prazos que a equipe já conhece.</p>
          <div className="gv-pills" aria-hidden="true">
            <Selo cor="v" /><Selo cor="a" /><Selo cor="r" /><Selo cor="x" />
          </div>
        </div>
        <p className="gv-login-rodape">Desenvolvido por Mirlane Mendes e Bruno Conte · SEST-RD / GEXSLS · 2026</p>
      </section>
      <section className="gv-login-form-area">
        <form className="gv-login-form" onSubmit={enviar} noValidate>
          <h1 className="gv-oculto">SESTRD — Plan, Sync &amp; Control</h1>
          <Marca vertical tam={120} />
          <hr className="gv-login-sep" />
          <div>
            <h2>Entrar</h2>
            <p style={{ margin: '6px 0 0', fontSize: 14, color: '#555' }}>Use o usuário e a senha cadastrados pela chefia.</p>
          </div>
          {erro && <div className="gv-alerta" role="alert">{erro}</div>}
          <label className="gv-campo">Usuário
            <input type="text" autoComplete="username" value={usuario} onChange={(e) => setUsuario(e.target.value)} autoFocus />
          </label>
          <label className="gv-campo">Senha
            <input type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} />
          </label>
          <button type="submit" className="gv-btn gv-btn-pri" style={{ minHeight: 48, fontSize: 16 }} disabled={enviando}>
            {enviando ? 'Entrando…' : 'Entrar'}
          </button>
          <p className="gv-nota">O perfil (Chefia ou Notificador) é reconhecido automaticamente.<br />Esqueceu a senha? Peça à chefia para redefinir.</p>
        </form>
      </section>
    </div>
  );
}
