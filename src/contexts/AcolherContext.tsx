import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  Aluno,
  MetaPEI,
  RegistroRapido,
  RegistroCrise,
  TransicaoEscolar,
} from '../types';
import {
  alunosIniciais,
  metasPeiIniciais,
  registrosRapidosIniciais,
  crisesIniciais,
  transicoesIniciais,
} from '../data/mockData';

interface AcolherContextData {
  alunos: Aluno[];
  metasPei: MetaPEI[];
  registrosRapidos: RegistroRapido[];
  crises: RegistroCrise[];
  transicoes: TransicaoEscolar[];
  adicionarAluno: (aluno: Omit<Aluno, 'id'>) => void;
  adicionarMetaPei: (meta: Omit<MetaPEI, 'id'>) => void;
  atualizarStatusMeta: (id: string, status: MetaPEI['status'], progresso: number) => void;
  adicionarRegistroRapido: (registro: Omit<RegistroRapido, 'id'>) => void;
  adicionarCrise: (crise: Omit<RegistroCrise, 'id'>) => void;
  adicionarTransicao: (transicao: Omit<TransicaoEscolar, 'id'>) => void;
  confirmarLeituraTransicao: (id: string) => void;
  resetarDados: () => void;
}

const AcolherContext = createContext<AcolherContextData | undefined>(undefined);

function carregarStorage<T>(chave: string, valorPadrao: T): T {
  try {
    const salvo = localStorage.getItem(chave);
    return salvo ? (JSON.parse(salvo) as T) : valorPadrao;
  } catch {
    return valorPadrao;
  }
}

export function AcolherProvider({ children }: { children: ReactNode }) {
  const [alunos, setAlunos] = useState<Aluno[]>(() =>
    carregarStorage('acolher_alunos', alunosIniciais)
  );
  const [metasPei, setMetasPei] = useState<MetaPEI[]>(() =>
    carregarStorage('acolher_metas', metasPeiIniciais)
  );
  const [registrosRapidos, setRegistrosRapidos] = useState<RegistroRapido[]>(() =>
    carregarStorage('acolher_registros', registrosRapidosIniciais)
  );
  const [crises, setCrises] = useState<RegistroCrise[]>(() =>
    carregarStorage('acolher_crises', crisesIniciais)
  );
  const [transicoes, setTransicoes] = useState<TransicaoEscolar[]>(() =>
    carregarStorage('acolher_transicoes', transicoesIniciais)
  );

  useEffect(() => {
    localStorage.setItem('acolher_alunos', JSON.stringify(alunos));
  }, [alunos]);

  useEffect(() => {
    localStorage.setItem('acolher_metas', JSON.stringify(metasPei));
  }, [metasPei]);

  useEffect(() => {
    localStorage.setItem('acolher_registros', JSON.stringify(registrosRapidos));
  }, [registrosRapidos]);

  useEffect(() => {
    localStorage.setItem('acolher_crises', JSON.stringify(crises));
  }, [crises]);

  useEffect(() => {
    localStorage.setItem('acolher_transicoes', JSON.stringify(transicoes));
  }, [transicoes]);

  const adicionarAluno = (aluno: Omit<Aluno, 'id'>) => {
    setAlunos((prev) => [...prev, { ...aluno, id: crypto.randomUUID() }]);
  };

  const adicionarMetaPei = (meta: Omit<MetaPEI, 'id'>) => {
    setMetasPei((prev) => [...prev, { ...meta, id: crypto.randomUUID() }]);
  };

  const atualizarStatusMeta = (
    id: string,
    status: MetaPEI['status'],
    progresso: number
  ) => {
    setMetasPei((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status,
              progresso,
              ultimaAtualizacao: new Date().toLocaleDateString('pt-BR'),
            }
          : m
      )
    );
  };

  const adicionarRegistroRapido = (registro: Omit<RegistroRapido, 'id'>) => {
    setRegistrosRapidos((prev) => [
      { ...registro, id: crypto.randomUUID() },
      ...prev,
    ]);
  };

  const adicionarCrise = (crise: Omit<RegistroCrise, 'id'>) => {
    setCrises((prev) => [{ ...crise, id: crypto.randomUUID() }, ...prev]);
  };

  const adicionarTransicao = (transicao: Omit<TransicaoEscolar, 'id'>) => {
    setTransicoes((prev) => [
      { ...transicao, id: crypto.randomUUID() },
      ...prev,
    ]);
  };

  const confirmarLeituraTransicao = (id: string) => {
    setTransicoes((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, confirmacaoLeitura: true, status: 'Concluída' } : t
      )
    );
  };

  const resetarDados = () => {
    setAlunos(alunosIniciais);
    setMetasPei(metasPeiIniciais);
    setRegistrosRapidos(registrosRapidosIniciais);
    setCrises(crisesIniciais);
    setTransicoes(transicoesIniciais);
  };

  return (
    <AcolherContext.Provider
      value={{
        alunos,
        metasPei,
        registrosRapidos,
        crises,
        transicoes,
        adicionarAluno,
        adicionarMetaPei,
        atualizarStatusMeta,
        adicionarRegistroRapido,
        adicionarCrise,
        adicionarTransicao,
        confirmarLeituraTransicao,
        resetarDados,
      }}
    >
      {children}
    </AcolherContext.Provider>
  );
}

export function useAcolher() {
  const context = useContext(AcolherContext);
  if (!context) {
    throw new Error('useAcolher deve ser usado dentro de um AcolherProvider');
  }
  return context;
}