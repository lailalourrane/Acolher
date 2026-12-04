import { useMemo, useState } from 'react';
import {
  Users,
  Target,
  HeartHandshake,
  AlertTriangle,
  Download,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import { useAcolher } from '../../contexts/AcolherContext';

export function DashboardPage() {
  const { alunos, metasPei, registrosRapidos, crises } = useAcolher();

  const [turmaFiltro, setTurmaFiltro] = useState<string>('Todas');
  const [turnoFiltro, setTurnoFiltro] = useState<string>('Todos');
  const [nivelFiltro, setNivelFiltro] = useState<string>('Todos');

  // Opções dinâmicas de turmas existentes
  const turmasDisponiveis = useMemo(
    () => Array.from(new Set(alunos.map((a) => a.turma))).sort(),
    [alunos]
  );

  // Alunos filtrados pelos 3 selects
  const alunosFiltrados = useMemo(() => {
    return alunos.filter((aluno) => {
      const matchTurma = turmaFiltro === 'Todas' || aluno.turma === turmaFiltro;
      const matchTurno = turnoFiltro === 'Todos' || aluno.turno === turnoFiltro;
      const matchNivel =
        nivelFiltro === 'Todos' || String(aluno.nivelSuporte) === nivelFiltro;
      return matchTurma && matchTurno && matchNivel;
    });
  }, [alunos, turmaFiltro, turnoFiltro, nivelFiltro]);

  const idsFiltrados = useMemo(
    () => new Set(alunosFiltrados.map((a) => a.id)),
    [alunosFiltrados]
  );

  // KPIs calculados dinamicamente a partir do contexto
  const kpis = useMemo(() => {
    const totalAlunos = alunosFiltrados.length;

    const metasFiltradas = metasPei.filter((m) => idsFiltrados.has(m.alunoId));
    const metasAlcancadas = metasFiltradas.filter(
      (m) => m.status === 'Alcançada'
    ).length;
    const percentualMetas =
      metasFiltradas.length > 0
        ? Math.round((metasAlcancadas / metasFiltradas.length) * 100)
        : 0;

    const mediaInclusao =
      totalAlunos > 0
        ? Math.round(
            alunosFiltrados.reduce((acc, a) => acc + a.indiceInclusao, 0) /
              totalAlunos
          )
        : 0;

    const gatilhosFiltrados = registrosRapidos.filter(
      (r) =>
        idsFiltrados.has(r.alunoId) &&
        (r.tipo === 'Gatilho Sensorial' || r.tipo === 'Ocorrência')
    ).length;
    const crisesFiltradas = crises.filter((c) =>
      idsFiltrados.has(c.alunoId)
    ).length;
    const totalAlertas = gatilhosFiltrados + crisesFiltradas;

    return {
      totalAlunos,
      percentualMetas,
      mediaInclusao,
      totalAlertas,
    };
  }, [alunosFiltrados, idsFiltrados, metasPei, registrosRapidos, crises]);

  // Dados do Gráfico 1: Desempenho Pedagógico por Bimestre (PEI/PAEE)
  const dadosBimestre = useMemo(() => {
    const bimestres = ['1º Bim', '2º Bim', '3º Bim', '4º Bim'] as const;
    return bimestres.map((bim, idx) => {
      const metasDoBim = metasPei.filter(
        (m) => m.bimestre === bim && idsFiltrados.has(m.alunoId)
      );
      const base = metasDoBim.length > 0 ? Math.round(metasDoBim.reduce((a, m) => a + m.progresso, 0) / metasDoBim.length) : 65 + idx * 7;

      return {
        bimestre: bim,
        alcancadas: Math.min(100, base),
        emAndamento: Math.max(20, Math.round(base * 0.75)),
        participacao: Math.min(100, Math.round((kpis.mediaInclusao || 75) * (0.85 + idx * 0.05))),
      };
    });
  }, [metasPei, idsFiltrados, kpis.mediaInclusao]);

  // Dados do Gráfico 2: Indicadores de Inclusão e Participação
  const dadosInclusao = useMemo(() => {
    const fator = (kpis.mediaInclusao || 80) / 84;
    return [
      { mes: 'Jan', participacao: Math.round(28 * fator), interacao: Math.round(18 * fator) },
      { mes: 'Fev', participacao: Math.round(45 * fator), interacao: Math.round(26 * fator) },
      { mes: 'Mar', participacao: Math.round(54 * fator), interacao: Math.round(32 * fator) },
      { mes: 'Abr', participacao: Math.round(60 * fator), interacao: Math.round(35 * fator) },
      { mes: 'Mai', participacao: Math.round(64 * fator), interacao: Math.round(38 * fator) },
      { mes: 'Jun', participacao: Math.round(74 * fator), interacao: Math.round(44 * fator) },
      { mes: 'Set', participacao: Math.round(80 * fator), interacao: Math.round(54 * fator) },
      { mes: 'Out', participacao: Math.round(85 * fator), interacao: Math.round(60 * fator) },
      { mes: 'Nov', participacao: Math.round(90 * fator), interacao: Math.round(66 * fator) },
      { mes: 'Dez', participacao: Math.round(96 * fator), interacao: Math.round(74 * fator) },
    ];
  }, [kpis.mediaInclusao]);

  // Dados da Tabela: Panorama Geral por Turma
  const panoramaTurmas = useMemo(() => {
    const mapa = new Map<
      string,
      { turma: string; total: number; somaInclusao: number; statusPei: string }
    >();

    alunosFiltrados.forEach((aluno) => {
      const atual = mapa.get(aluno.turma);
      if (!atual) {
        mapa.set(aluno.turma, {
          turma: aluno.turma,
          total: 1,
          somaInclusao: aluno.indiceInclusao,
          statusPei: aluno.statusPei,
        });
      } else {
        atual.total += 1;
        atual.somaInclusao += aluno.indiceInclusao;
        if (aluno.statusPei === 'Em revisão') atual.statusPei = 'Em revisão';
        else if (
          aluno.statusPei === 'Em andamento' &&
          atual.statusPei === 'Concluído'
        ) {
          atual.statusPei = 'Em andamento';
        }
      }
    });

    return Array.from(mapa.values()).map((item) => {
      const media = item.somaInclusao / item.total;
      const engajamento = media >= 85 ? 'Alto' : media >= 70 ? 'Médio' : 'Baixo';
      return { ...item, engajamento };
    });
  }, [alunosFiltrados]);

  const limparFiltros = () => {
    setTurmaFiltro('Todas');
    setTurnoFiltro('Todos');
    setNivelFiltro('Todos');
  };

  const temFiltroAtivo =
    turmaFiltro !== 'Todas' || turnoFiltro !== 'Todos' || nivelFiltro !== 'Todos';

  return (
    <div className="space-y-6">
      {/* 4 Cards de Indicadores (KPIs) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#DDF0E3] text-[#1B5E3A] flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Alunos com TEA</p>
            <p className="text-3xl font-bold text-slate-800">
              {String(kpis.totalAlunos).padStart(2, '0')}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#DDF0E3] text-[#1B5E3A] flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">
              Metas PEI Alcançadas
            </p>
            <p className="text-3xl font-bold text-slate-800">
              {kpis.percentualMetas}%
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#DDF0E3] text-[#1B5E3A] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">
              Índice de Inclusão
            </p>
            <p className="text-3xl font-bold text-slate-800">
              {kpis.mediaInclusao}%
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-5 flex items-center gap-4 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#DDF0E3] text-[#1B5E3A] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">
              Alertas de Sobrecarga
            </p>
            <p className="text-3xl font-bold text-slate-800">
              {String(kpis.totalAlertas).padStart(2, '0')}
            </p>
          </div>
        </div>
      </section>

      {/* Barra de Filtros + Exportar PDF */}
      <section className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={turmaFiltro}
            onChange={(e) => setTurmaFiltro(e.target.value)}
            className="bg-white border border-[#D4E2D8] rounded-xl px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]/30"
          >
            <option value="Todas">Turma: Todas</option>
            {turmasDisponiveis.map((turma) => (
              <option key={turma} value={turma}>
                {turma}
              </option>
            ))}
          </select>

          <select
            value={turnoFiltro}
            onChange={(e) => setTurnoFiltro(e.target.value)}
            className="bg-white border border-[#D4E2D8] rounded-xl px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]/30"
          >
            <option value="Todos">Turno: Todos</option>
            <option value="Manhã">Manhã</option>
            <option value="Tarde">Tarde</option>
          </select>

          <select
            value={nivelFiltro}
            onChange={(e) => setNivelFiltro(e.target.value)}
            className="bg-white border border-[#D4E2D8] rounded-xl px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1B5E3A]/30"
          >
            <option value="Todos">Nível de Suporte: Todos</option>
            <option value="1">Nível 1</option>
            <option value="2">Nível 2</option>
            <option value="3">Nível 3</option>
          </select>

          {temFiltroAtivo && (
            <button
              type="button"
              onClick={limparFiltros}
              className="inline-flex items-center gap-1.5 text-sm text-[#1B5E3A] hover:underline px-2 py-1"
            >
              <RotateCcw className="w-4 h-4" />
              Limpar filtros
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-[#1B5E3A] hover:bg-[#14472B] text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Exportar Relatório PDF
        </button>
      </section>

      {/* Gráficos */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-6 shadow-xs">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Desempenho Pedagógico por Bimestre (PEI/PAEE)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosBimestre} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2EE" />
                <XAxis dataKey="bimestre" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="alcancadas" name="Metas Alcançadas (%)" fill="#90D278" radius={[6, 6, 0, 0]} />
                <Bar dataKey="emAndamento" name="Em Andamento (%)" fill="#7EA38C" radius={[6, 6, 0, 0]} />
                <Bar dataKey="participacao" name="Participação (%)" fill="#243B4A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E2ECE5] rounded-2xl p-6 shadow-xs">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Indicadores de Inclusão e Participação
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dadosInclusao}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2EE" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="participacao"
                  name="Participação em Sala (%)"
                  stroke="#6A9C78"
                  fill="#A3C4AE"
                  fillOpacity={0.7}
                />
                <Area
                  type="monotone"
                  dataKey="interacao"
                  name="Interação em Grupo (%)"
                  stroke="#1B5E3A"
                  fill="#1F603D"
                  fillOpacity={0.85}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Tabela: Panorama Geral por Turma */}
      <section className="bg-white border border-[#E2ECE5] rounded-2xl p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-800 mb-4">
          Panorama Geral por Turma
        </h2>

        {panoramaTurmas.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            Nenhum aluno encontrado com os filtros selecionados.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2ECE5] text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Turma</th>
                  <th className="py-3 px-4">Alunos TEA</th>
                  <th className="py-3 px-4">Engajamento</th>
                  <th className="py-3 px-4">Status PEI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF3EF] text-sm">
                {panoramaTurmas.map((item) => (
                  <tr key={item.turma} className="hover:bg-[#F8FBF9]">
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {item.turma}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {String(item.total).padStart(2, '0')}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          item.engajamento === 'Alto'
                            ? 'bg-[#DDF0E3] text-[#1B5E3A]'
                            : item.engajamento === 'Médio'
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {item.engajamento}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          item.statusPei === 'Concluído'
                            ? 'bg-[#DDF0E3] text-[#1B5E3A]'
                            : item.statusPei === 'Em andamento'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {item.statusPei}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}