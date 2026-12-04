
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAcolher } from '../../contexts/AcolherContext';
import type { Aluno } from '../../types';
import { Eye, Pencil, Trash2 } from 'lucide-react';

const field =
    'w-full rounded-xl border border-[#D4E2D8] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#1B5E3A]/20';

const btn =
    'rounded-xl bg-[#1B5E3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#164b2f]';

const card =
    'rounded-2xl border border-[#E2ECE5] bg-white p-5 shadow-sm';

const blank: Omit<Aluno, 'id'> = {
    nome: '',
    turma: '4º Ano A',
    turno: 'Manhã',
    nivelSuporte: 1,
    comunicacao: 'Comunicação Verbal',
    engajamento: 'Médio',
    indiceInclusao: 75,
    statusPei: 'Em andamento',
    necessidades: [],
    estrategiasEficazes: [],
    gatilhosSensoriais: [],
    medicamentosECuidados: '',
    dataNascimento: '',
    responsavel: '',
    telefoneResponsavel: '',
    endereco: '',
    observacoesComportamentais: '',
    sensibilidadesSensoriais: '',
    informacoesPedagogicas: '',
    documentos: [],
};

export function AlunosPage() {
    const {
        alunos,
        adicionarAluno,
        atualizarAluno,
        removerAluno,
    } = useAcolher();

    const [q, setQ] = useState('');
    const [turma, setTurma] = useState('Todas');
    const [nivel, setNivel] = useState('Todos');
    const [show, setShow] = useState(false);
    const [editing, setEditing] = useState<string | null>(null);
    const [form, setForm] = useState<Omit<Aluno, 'id'>>(blank);

    const filtrados = useMemo(
        () =>
            alunos.filter(
                (a) =>
                    (
                        a.nome.toLowerCase().includes(q.toLowerCase()) ||
                        a.turma.toLowerCase().includes(q.toLowerCase())
                    ) &&
                    (turma === 'Todas' || a.turma === turma) &&
                    (nivel === 'Todos' || String(a.nivelSuporte) === nivel)
            ),
        [alunos, q, turma, nivel]
    );

    const abrir = (a?: Aluno) => {
        setEditing(a?.id ?? null);
        setForm(a ? { ...a } : blank);
        setShow(true);
    };

    const salvar = (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.nome.trim()) return;

        if (editing) {
            atualizarAluno(editing, form);
        } else {
            adicionarAluno(form);
        }

        setShow(false);
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-[#1B5E3A]">
                        Alunos
                    </h2>

                    <p className="text-sm text-slate-500">
                        Cadastro, pesquisa e acompanhamento individual dos estudantes.
                    </p>
                </div>

                <button className={btn} onClick={() => abrir()}>
                    ＋ Novo aluno
                </button>
            </div>

            {/* Filtros e pesquisa */}
            <div className={`${card} flex flex-wrap gap-3`}>
                <input
                    className={`${field} min-w-56 flex-1`}
                    placeholder="Pesquisar por nome ou turma..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />

                <select
                    className={field + ' w-44'}
                    value={turma}
                    onChange={(e) => setTurma(e.target.value)}
                >
                    <option>Todas</option>

                    {Array.from(new Set(alunos.map((a) => a.turma))).map(
                        (t) => (
                            <option key={t}>{t}</option>
                        )
                    )}
                </select>

                <select
                    className={field + ' w-44'}
                    value={nivel}
                    onChange={(e) => setNivel(e.target.value)}
                >
                    <option value="Todos">Todos os suportes</option>
                    <option value="1">Suporte 1</option>
                    <option value="2">Suporte 2</option>
                    <option value="3">Suporte 3</option>
                </select>

                <span className="self-center text-xs text-slate-500">
                    {filtrados.length} aluno(s)
                </span>
            </div>

            {/* Tabela de alunos */}
            <div className={card + ' overflow-x-auto p-0'}>
                <table className="w-full min-w-[900px] text-left text-sm">
                    <thead className="bg-[#F3F8F4] text-slate-600">
                        <tr>
                            {[
                                'Estudante',
                                'Turma / Turno',
                                'Nível de suporte',
                                'Inclusão',
                                'PEI/PAEE',
                                'Ações',
                            ].map((x) => (
                                <th className="px-4 py-3" key={x}>
                                    {x}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {filtrados.map((a) => (
                            <tr
                                className="border-t border-[#E8EFEA] transition hover:bg-[#FAFCFA]"
                                key={a.id}
                            >
                                <td className="px-4 py-4">
                                    <div className="font-semibold text-slate-800">
                                        {a.nome}
                                    </div>

                                    <div className="text-xs text-slate-500">
                                        {a.comunicacao}
                                    </div>
                                </td>

                                <td className="px-4 py-4">
                                    {a.turma}

                                    <div className="text-xs text-slate-500">
                                        {a.turno}
                                    </div>
                                </td>

                                <td className="px-4 py-4">
                                    Nível {a.nivelSuporte}
                                </td>

                                <td className="px-4 py-4">
                                    {a.indiceInclusao}%
                                </td>

                                <td className="px-4 py-4">
                                    {a.statusPei}
                                </td>

                                {/* Ações com novo design */}
                                <td className="px-4 py-4">
                                    <div className="flex min-w-[280px] items-center gap-2">
                                        <Link
                                            to={`/alunos/${a.id}`}
                                            className="inline-flex items-center gap-2 rounded-lg bg-[#1B5E3A] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#164b2f] hover:shadow-md"
                                        >
                                            <Eye size={15} />
                                            Prontuário
                                        </Link>

                                        <button
                                            onClick={() => abrir(a)}
                                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100"
                                        >
                                            <Pencil size={14} />
                                            Editar
                                        </button>

                                        <button
                                            onClick={() => {
                                                if (
                                                    confirm(
                                                        `Deseja realmente excluir ${a.nome}?`
                                                    )
                                                ) {
                                                    removerAluno(a.id);
                                                }
                                            }}
                                            className="inline-flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-100"
                                        >
                                            <Trash2 size={14} />
                                            Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!filtrados.length && (
                    <p className="p-8 text-center text-slate-500">
                        Nenhum aluno encontrado.
                    </p>
                )}
            </div>

            {/* Modal de cadastro e edição */}
            {show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <form
                        onSubmit={salvar}
                        className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6"
                    >
                        <div className="flex justify-between">
                            <h3 className="text-xl font-bold text-[#1B5E3A]">
                                {editing ? 'Editar aluno' : 'Cadastrar aluno'}
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShow(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <label className="text-sm">
                                Nome completo

                                <input
                                    required
                                    className={field}
                                    value={form.nome}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            nome: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Data de nascimento

                                <input
                                    type="date"
                                    className={field}
                                    value={form.dataNascimento || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            dataNascimento: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Responsável legal

                                <input
                                    className={field}
                                    value={form.responsavel || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            responsavel: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Telefone do responsável

                                <input
                                    className={field}
                                    value={form.telefoneResponsavel || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            telefoneResponsavel: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Endereço

                                <input
                                    className={field}
                                    value={form.endereco || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            endereco: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Turma

                                <input
                                    className={field}
                                    value={form.turma}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            turma: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Turno

                                <select
                                    className={field}
                                    value={form.turno}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            turno: e.target.value as Aluno['turno'],
                                        })
                                    }
                                >
                                    <option>Manhã</option>
                                    <option>Tarde</option>
                                </select>
                            </label>

                            <label className="text-sm">
                                Nível de suporte

                                <select
                                    className={field}
                                    value={form.nivelSuporte}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            nivelSuporte: Number(
                                                e.target.value
                                            ) as Aluno['nivelSuporte'],
                                        })
                                    }
                                >
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                </select>
                            </label>

                            <label className="text-sm">
                                Comunicação

                                <input
                                    className={field}
                                    value={form.comunicacao}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            comunicacao: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm">
                                Índice de inclusão (%)

                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    className={field}
                                    value={form.indiceInclusao}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            indiceInclusao: Number(
                                                e.target.value
                                            ),
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Necessidades de apoio (separe por vírgula)

                                <input
                                    className={field}
                                    value={form.necessidades.join(', ')}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            necessidades: e.target.value
                                                .split(',')
                                                .map((x) => x.trim())
                                                .filter(Boolean),
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Estratégias eficazes

                                <input
                                    className={field}
                                    value={form.estrategiasEficazes.join(', ')}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            estrategiasEficazes: e.target.value
                                                .split(',')
                                                .map((x) => x.trim())
                                                .filter(Boolean),
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Gatilhos sensoriais

                                <input
                                    className={field}
                                    value={form.gatilhosSensoriais.join(', ')}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            gatilhosSensoriais: e.target.value
                                                .split(',')
                                                .map((x) => x.trim())
                                                .filter(Boolean),
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Observações comportamentais

                                <textarea
                                    className={field}
                                    rows={2}
                                    value={form.observacoesComportamentais || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            observacoesComportamentais: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Sensibilidades sensoriais

                                <textarea
                                    className={field}
                                    rows={2}
                                    value={form.sensibilidadesSensoriais || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            sensibilidadesSensoriais: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Informações pedagógicas

                                <textarea
                                    className={field}
                                    rows={2}
                                    value={form.informacoesPedagogicas || ''}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            informacoesPedagogicas: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="text-sm sm:col-span-2">
                                Saúde e cuidados

                                <textarea
                                    className={field}
                                    rows={3}
                                    value={form.medicamentosECuidados}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            medicamentosECuidados: e.target.value,
                                        })
                                    }
                                />
                            </label>
                        </div>

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                className="rounded-xl border px-4 py-2 text-sm"
                                onClick={() => setShow(false)}
                            >
                                Cancelar
                            </button>

                            <button className={btn}>
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export function ProntuarioPage() {
    const { id } = useParams();

    const {
        alunos,
        metasPei,
        registrosRapidos,
        crises,
    } = useAcolher();

    const aluno = alunos.find((a) => a.id === id);

    const [tab, setTab] = useState('Visão Geral');
    const [documentos, setDocumentos] = useState<string[]>(
        aluno?.documentos || []
    );
    const [novoDocumento, setNovoDocumento] = useState('');

    const tabs = [
        'Visão Geral',
        'Pedagógico & PEI',
        'Comportamento & Sensorial',
        'Saúde & Medicamentos',
        'Histórico & Documentos',
    ];

    if (!aluno) {
        return (
            <div className={card}>
                Aluno não encontrado.{' '}
                <Link className="text-[#1B5E3A]" to="/alunos">
                    Voltar à lista
                </Link>
            </div>
        );
    }

    const metas = metasPei.filter((m) => m.alunoId === aluno.id);

    const historico = [
        ...registrosRapidos
            .filter((r) => r.alunoId === aluno.id)
            .map((r) => ({
                data: r.dataHora,
                titulo: r.tipo,
                desc: r.observacao || r.local,
            })),

        ...crises
            .filter((c) => c.alunoId === aluno.id)
            .map((c) => ({
                data: `${c.data} • ${c.horaInicio}`,
                titulo: `Crise ${c.intensidade}`,
                desc: c.descricao,
            })),
    ];

    return (
        <div className="space-y-5">
            <div className={card}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#47845F]">
                            Prontuário unificado
                        </p>

                        <h2 className="text-2xl font-bold text-[#1B5E3A]">
                            {aluno.nome}
                        </h2>

                        <p className="text-sm text-slate-500">
                            {aluno.turma} • Nível de suporte{' '}
                            {aluno.nivelSuporte} • {aluno.comunicacao}
                        </p>
                    </div>

                    <button
                        className={btn}
                        onClick={() => window.print()}
                    >
                        Exportar / Imprimir prontuário
                    </button>
                </div>
            </div>

            {/* Abas do prontuário */}
            <div className="flex flex-wrap gap-2">
                {tabs.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`rounded-xl px-3 py-2 text-sm ${
                            tab === t
                                ? 'bg-[#1B5E3A] text-white'
                                : 'bg-white text-slate-600 border border-[#E2ECE5]'
                        }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {/* ABA: VISÃO GERAL */}
            {tab === 'Visão Geral' && (
                <div className="grid gap-4 md:grid-cols-2">
                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Dados pessoais
                        </h3>

                        <p className="text-sm">
                            Nascimento:{' '}
                            {aluno.dataNascimento
                                ? new Date(
                                    aluno.dataNascimento + 'T12:00:00'
                                ).toLocaleDateString('pt-BR')
                                : 'Não informado'}
                        </p>

                        <p className="text-sm">
                            Responsável: {aluno.responsavel || 'Não informado'}
                        </p>

                        <p className="text-sm">
                            Telefone: {aluno.telefoneResponsavel || 'Não informado'}
                        </p>

                        <p className="text-sm">
                            Endereço: {aluno.endereco || 'Não informado'}
                        </p>
                    </section>

                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Necessidades e comunicação
                        </h3>

                        <ul className="list-disc space-y-2 pl-5 text-sm">
                            {aluno.necessidades.map((x) => (
                                <li key={x}>{x}</li>
                            ))}
                        </ul>

                        <p className="mt-3 text-sm">
                            Forma de comunicação: {aluno.comunicacao}
                        </p>
                    </section>

                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Estratégias eficazes
                        </h3>

                        <ul className="list-disc space-y-2 pl-5 text-sm">
                            {aluno.estrategiasEficazes.map((x) => (
                                <li key={x}>{x}</li>
                            ))}
                        </ul>
                    </section>

                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Aspectos sensoriais e gatilhos
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {aluno.gatilhosSensoriais.map((x) => (
                                <span
                                    className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800"
                                    key={x}
                                >
                                    {x}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Saúde e cuidados
                        </h3>

                        <p className="text-sm">
                            {aluno.medicamentosECuidados ||
                                'Nenhuma informação cadastrada.'}
                        </p>
                    </section>
                </div>
            )}

            {/* ABA: PEDAGÓGICO E PEI */}
            {tab === 'Pedagógico & PEI' && (
                <div className={card}>
                    <h3 className="mb-3 font-bold">
                        Metas pedagógicas
                    </h3>

                    <p className="mb-3 text-sm text-slate-600">
                        {aluno.informacoesPedagogicas ||
                            'Sem observações pedagógicas adicionais cadastradas.'}
                    </p>

                    {metas.length ? (
                        metas.map((m) => (
                            <div className="border-t py-3" key={m.id}>
                                <div className="flex justify-between text-sm">
                                    <b>{m.disciplina}</b>

                                    <span>
                                        {m.progresso}% • {m.status}
                                    </span>
                                </div>

                                <p className="text-sm text-slate-600">
                                    {m.objetivo}
                                </p>

                                <div className="mt-2 h-2 rounded-full bg-slate-100">
                                    <div
                                        className="h-2 rounded-full bg-[#36865A]"
                                        style={{
                                            width: `${m.progresso}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500">
                            Nenhuma meta cadastrada.
                        </p>
                    )}
                </div>
            )}

            {/* ABA: COMPORTAMENTO E SENSORIAL */}
            {tab === 'Comportamento & Sensorial' && (
                <div className={card}>
                    <h3 className="mb-3 font-bold">
                        Registros de comportamento e sensorial
                    </h3>

                    <p className="text-sm">
                        Gatilhos identificados:{' '}
                        {aluno.gatilhosSensoriais.join(', ') || 'Não informado.'}
                    </p>

                    <p className="mt-2 text-sm">
                        Sensibilidades:{' '}
                        {aluno.sensibilidadesSensoriais || 'Não informado.'}
                    </p>

                    <p className="mt-2 text-sm">
                        Observações comportamentais:{' '}
                        {aluno.observacoesComportamentais || 'Não informado.'}
                    </p>

                    {historico.map((h, i) => (
                        <p className="mt-3 border-t pt-3 text-sm" key={i}>
                            <b>{h.titulo}</b> — {h.data}
                            <br />
                            {h.desc}
                        </p>
                    ))}
                </div>
            )}

            {/* ABA: SAÚDE E MEDICAMENTOS */}
            {tab === 'Saúde & Medicamentos' && (
                <div className={card}>
                    <h3 className="mb-3 font-bold">
                        Informações de saúde e cuidados
                    </h3>

                    <p className="whitespace-pre-wrap text-sm">
                        {aluno.medicamentosECuidados ||
                            'Nenhuma informação cadastrada.'}
                    </p>

                    <p className="mt-4 text-xs text-amber-700">
                        Dados fictícios para demonstração. Acesso e
                        compartilhamento devem ser autorizados.
                    </p>
                </div>
            )}

            {/* ABA: HISTÓRICO E DOCUMENTOS */}
            {tab === 'Histórico & Documentos' && (
                <div className={card}>
                    <h3 className="mb-3 font-bold">
                        Histórico do estudante
                    </h3>

                    {historico.length ? (
                        historico.map((h, i) => (
                            <div
                                className="border-t py-3 text-sm"
                                key={i}
                            >
                                <b>{h.titulo}</b>

                                <p className="text-xs text-slate-500">
                                    {h.data}
                                </p>

                                {h.desc}
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500">
                            Ainda não há registros para este estudante.
                        </p>
                    )}

                    <div className="mt-4 space-y-2">
                        {documentos.map((d, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between rounded-lg bg-slate-50 p-3 text-sm"
                            >
                                <span>📄 {d}</span>

                                <button
                                    className="text-red-600"
                                    onClick={() =>
                                        setDocumentos((ds) =>
                                            ds.filter((_, j) => j !== i)
                                        )
                                    }
                                >
                                    Remover
                                </button>
                            </div>
                        ))}

                        <div className="flex flex-wrap gap-2">
                            <input
                                className={field + ' min-w-0 flex-1'}
                                placeholder="Nome do documento (ex.: PEI 2026)"
                                value={novoDocumento}
                                onChange={(e) =>
                                    setNovoDocumento(e.target.value)
                                }
                            />

                            <button
                                className="rounded-xl border border-[#1B5E3A] px-3 py-2 text-sm text-[#1B5E3A]"
                                onClick={() => {
                                    if (novoDocumento.trim()) {
                                        setDocumentos((ds) => [
                                            ...ds,
                                            novoDocumento.trim(),
                                        ]);

                                        setNovoDocumento('');
                                    }
                                }}
                            >
                                ＋ Adicionar documento
                            </button>
                        </div>

                        <p className="text-xs text-slate-500">
                            Documentos simulados por nome; não há upload
                            ou armazenamento de arquivos nesta versão.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
