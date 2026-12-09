import React from 'react';

// Marca do SESTRD (dez/2026): o logo oficial "Plan, Sync & Control" redesenhado em vetor —
// mesma agenda com grade, engrenagem e círculo de controles; traço uniforme e cores gov.br.
// O símbolo fica em public/marca/simbolo-sestrd.svg; o nome é texto (Raleway), não imagem.
export default function Marca({ vertical = false, tam = 56, claro = false }) {
  const cor = claro ? '#FFFFFF' : '#071D41';
  return (
    <div className={'gv-marca' + (vertical ? ' gv-marca-vertical' : '')}>
      <img src="./marca/simbolo-sestrd.svg" width={tam} height={tam} alt="" aria-hidden="true" />
      <div>
        <span className="gv-marca-nome" style={{ color: cor }}>SESTRD</span>
        <span className="gv-marca-slogan" style={{ color: claro ? '#DBE8FB' : '#071D41' }}>
          Plan, <b style={{ color: claro ? '#8FB8FF' : '#1351B4' }}>Sync</b> <i style={{ color: claro ? '#C5D4EB' : '#8FA3C0' }}>&amp;</i> Control
        </span>
      </div>
    </div>
  );
}
