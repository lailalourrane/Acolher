import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { DashboardPage } from '../pages/Dashboard';

function Placeholder({ title }: { title: string }) {
  return (
    <div className="bg-white border border-[#E2ECE5] rounded-2xl p-8">
      <h2 className="text-xl font-semibold text-[#1B5E3A]">{title}</h2>
      <p className="text-sm text-slate-500 mt-1">
        Módulo pronto para desenvolvimento.
      </p>
    </div>
  );
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/alunos" element={<Placeholder title="Lista de Alunos" />} />
          <Route path="/alunos/:id" element={<Placeholder title="Prontuário Unificado do Aluno" />} />
          <Route path="/transicoes" element={<Placeholder title="Central de Transição Escolar" />} />
          <Route path="/pei-paee" element={<Placeholder title="Painel de Gestão do PEI/PAEE" />} />
          <Route path="/registro-rapido" element={<Placeholder title="Registro Rápido" />} />
          <Route path="/crises" element={<Placeholder title="Registrar Novo Episódio de Crise" />} />
          <Route path="/comunicacao" element={<Placeholder title="Portal da Família e Rede Terapêutica" />} />
          <Route path="/relatorios" element={<Placeholder title="Relatórios" />} />
          <Route path="/configuracoes" element={<Placeholder title="Configurações" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}