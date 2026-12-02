import { useLocation } from 'react-router-dom';
import { Bell, User } from 'lucide-react';

const routeTitles: Record<string, string> = {
  '/': 'Dashboard da Gestão Pedagógica',
  '/alunos': 'Prontuário Unificado do Aluno',
  '/transicoes': 'Central de Transição Escolar',
  '/pei-paee': 'Painel de Gestão e Acompanhamento do PEI/PAEE',
  '/registro-rapido': 'Registro Rápido',
  '/crises': 'Registrar Novo Episódio de Crise',
  '/comunicacao': 'Portal da Família e Rede Terapêutica',
  '/relatorios': 'Relatórios',
  '/configuracoes': 'Configurações',
};

export function Header() {
  const { pathname } = useLocation();

  // Trata rotas dinâmicas como /alunos/1
  const pageTitle = pathname.startsWith('/alunos/')
    ? 'Prontuário Unificado do Aluno'
    : routeTitles[pathname] ?? 'Acolher';

  return (
    <header className="h-16 bg-[#DDF0E3] border-b border-[#C6E3D0] px-6 flex items-center justify-between shrink-0">
      <h1 className="text-lg font-semibold text-[#1B5E3A]">{pageTitle}</h1>

      <div className="flex items-center gap-5">
        <button
          type="button"
          className="relative p-2 text-[#1B5E3A] hover:bg-white/50 rounded-full transition-colors"
          aria-label="Notificações"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white text-[#1B5E3A] flex items-center justify-center border border-[#C6E3D0]">
            <User className="w-5 h-5" />
          </div>
          <div className="leading-tight hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Mariana Costa</p>
            <p className="text-xs text-slate-600">Coordenação Pedagógica</p>
          </div>
        </div>
      </div>
    </header>
  );
}