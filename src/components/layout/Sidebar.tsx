import { NavLink } from 'react-router-dom';
import {
  Home,
  GraduationCap,
  ArrowLeftRight,
  ClipboardList,
  Zap,
  AlertTriangle,
  MessageSquare,
  BarChart3,
  Settings,
} from 'lucide-react';

const navItems = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Alunos', path: '/alunos', icon: GraduationCap },
  { label: 'Transições', path: '/transicoes', icon: ArrowLeftRight },
  { label: 'PEI/PAEE', path: '/pei-paee', icon: ClipboardList },
  { label: 'Registro Rápido', path: '/registro-rapido', icon: Zap },
  { label: 'Registros de Crise', path: '/crises', icon: AlertTriangle },
  { label: 'Comunicação', path: '/comunicacao', icon: MessageSquare },
  { label: 'Relatórios', path: '/relatorios', icon: BarChart3 },
  { label: 'Configurações', path: '/configuracoes', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-[#E2ECE5] flex flex-col shrink-0">
      <div className="h-16 px-6 flex items-center gap-3 border-b border-[#E2ECE5]">
        <div className="w-8 h-8 rounded-lg bg-[#1B5E3A] text-white flex items-center justify-center font-bold text-sm">
          A
        </div>
        <span className="text-xl font-bold text-[#1B5E3A] tracking-tight">
          Acolher
        </span>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }: { isActive: boolean }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                ? 'bg-[#DDF0E3] text-[#1B5E3A]'
                : 'text-slate-600 hover:bg-[#F5F8F6] hover:text-[#1B5E3A]'
            }`
        }
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}