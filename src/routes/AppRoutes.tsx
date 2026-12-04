
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { MainLayout } from '../components/layout/MainLayout';

import { DashboardPage } from '../pages/Dashboard/Dashboard.tsx';
import {
    AlunosPage,
    ProntuarioPage,
} from '../pages/Alunos/Alunos.tsx';
import { TransicoesPage } from '../pages/Transicoes/Transicoes.tsx';
import { ComunicacaoPage } from '../pages/Comunicacao/Comunicacao.tsx';

function Placeholder({ title }: { title: string }) {
    return (
        <div className="rounded-2xl border border-[#E2ECE5] bg-white p-8">
            <h2 className="text-xl font-semibold text-[#1B5E3A]">
                {title}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
                Módulo demonstrativo em desenvolvimento.
            </p>
        </div>
    );
}

export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route
                        path="/"
                        element={<DashboardPage />}
                    />

                    <Route
                        path="/alunos"
                        element={<AlunosPage />}
                    />

                    <Route
                        path="/alunos/:id"
                        element={<ProntuarioPage />}
                    />

                    <Route
                        path="/transicoes"
                        element={<TransicoesPage />}
                    />

                    <Route
                        path="/comunicacao"
                        element={<ComunicacaoPage />}
                    />

                    <Route
                        path="/pei-paee"
                        element={
                            <Placeholder title="Painel de Gestão do PEI/PAEE" />
                        }
                    />

                    <Route
                        path="/registro-rapido"
                        element={<Placeholder title="Registro Rápido" />}
                    />

                    <Route
                        path="/crises"
                        element={
                            <Placeholder title="Registrar Novo Episódio de Crise" />
                        }
                    />

                    <Route
                        path="/relatorios"
                        element={<Placeholder title="Relatórios" />}
                    />

                    <Route
                        path="/configuracoes"
                        element={<Placeholder title="Configurações" />}
                    />
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}
