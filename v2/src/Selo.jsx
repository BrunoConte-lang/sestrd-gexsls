import React from 'react';
import { SITUACAO } from './regras.js';

export function Selo({ cor }) {
  const s = SITUACAO[cor] || SITUACAO.v;
  return (
    <span className="gv-selo" style={{ background: s.bg, color: s.fg }}>
      <i style={{ background: s.fg }} aria-hidden="true" />{s.rotulo}
    </span>
  );
}
