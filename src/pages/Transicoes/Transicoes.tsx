
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAcolher } from '../../contexts/AcolherContext';

const field =
    'rounded-xl border border-[#D4E2D8] bg-white px-3 py-2 text-sm';

const btn =
    'rounded-xl bg-[#1B5E3A] px-4 py-2 text-sm font-semibold text-white';

const card =
    'rounded-2xl border border-[#E2ECE5] bg-white p-5 shadow-sm';

export function TransicoesPage() {
    const {
        alunos,
        transicoes,
        adicionarTransicao,
        confirmarLeituraTransicao,
        atualizarStatusTransicao,
    } = useAcolher();

    const [q, setQ] = useState('');
    const [status, setStatus] = useState('Todos');
    const [show, setShow] = useState(false);

    const [form, setForm] = useState<{
        alunoId: string;
        tipo:
            | 'Mudança de Professor'
            | 'Mudança de Turma'
            | 'Mudança de Turno'
            | 'Mudança de Série'
            | 'Mudança de Escola';
        professorAnterior: string;
        novoProfessor: string;
        dataPrevista: string;
    }>({
        alunoId: alunos[0]?.id || '',
        tipo: 'Mudança de Professor',
        professorAnterior: '',
        novoProfessor: '',
        dataPrevista: '2026-12-10',
    });

    const [historias, setHistorias] = useState<Record<string, string>>({});
    const [cronogramas, setCronogramas] = useState<Record<string, string>>(
        {}
    );
    const [notificacoes, setNotificacoes] = useState<string[]>([]);
    const [tipoFiltro, setTipoFiltro] = useState('Todos');

    const lista = useMemo(
        () =>
            transicoes.filter((t) => {
                const a = alunos.find((x) => x.id === t.alunoId);

                return (
                    (
                        a?.nome.toLowerCase().includes(q.toLowerCase()) ||
                        t.tipo.toLowerCase().includes(q.toLowerCase())
                    ) &&
                    (status === 'Todos' || t.status === status) &&
                    (tipoFiltro === 'Todos' || t.tipo === tipoFiltro)
                );
            }),
        [transicoes, alunos, q, status, tipoFiltro]
    );

    const salvar = (e: React.FormEvent) => {
        e.preventDefault();

        adicionarTransicao({
            ...form,
            dataPrevista: new Date(
                form.dataPrevista + 'T12:00:00'
            ).toLocaleDateString('pt-BR'),
            status: 'Programada',
            confirmacaoLeitura: false,
        });

        setShow(false);
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-[#1B5E3A]">
                        Central de Transição Escolar
                    </h2>

                    <p className="text-sm text-slate-500">
                        Planejamento, preparação e confirmação das mudanças
                        escolares.
                    </p>
                </div>

                <button
                    className={btn}
                    onClick={() => setShow(true)}
                >
                    ＋ Registrar nova transição
                </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
                {[
                    {
                        label: 'Transições ativas',
                        v: transicoes.filter(
                            (t) => t.status !== 'Concluída'
                        ).length,
                    },
                    {
                        label: 'Programadas',
                        v: transicoes.filter(
                            (t) => t.status === 'Programada'
                        ).length,
                    },
                    {
                        label: 'Confirmações pendentes',
                        v: transicoes.filter(
                            (t) => !t.confirmacaoLeitura
                        ).length,
                    },
                ].map((x) => (
                    <div className={card} key={x.label}>
                        <p className="text-sm text-slate-500">
                            {x.label}
                        </p>

                        <p className="text-3xl font-bold text-[#1B5E3A]">
                            {x.v.toString().padStart(2, '0')}
                        </p>
                    </div>
                ))}
            </div>

            <div className={`${card} flex flex-wrap gap-3`}>
                <input
                    className={field + ' min-w-56 flex-1'}
                    placeholder="Buscar aluno ou tipo de transição"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />

                <select
                    className={field}
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>Todos</option>
                    <option>Programada</option>
                    <option>Em andamento</option>
                    <option>Concluída</option>
                </select>

                <select
                    className={field}
                    value={tipoFiltro}
                    onChange={(e) => setTipoFiltro(e.target.value)}
                >
                    <option>Todos</option>

                    {[
                        'Mudança de Professor',
                        'Mudança de Turma',
                        'Mudança de Turno',
                        'Mudança de Série',
                        'Mudança de Escola',
                    ].map((x) => (
                        <option key={x}>{x}</option>
                    ))}
                </select>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                <div className="space-y-3">
                    {lista.map((t) => {
                        const a = alunos.find(
                            (x) => x.id === t.alunoId
                        );

                        return (
                            <article className={card} key={t.id}>
                                <div className="flex flex-wrap justify-between gap-2">
                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            {a?.nome || 'Aluno não localizado'}
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            {t.tipo} • prevista para{' '}
                                            {t.dataPrevista}
                                        </p>
                                    </div>

                                    <span className="h-fit rounded-full bg-[#E8F4EB] px-3 py-1 text-xs text-[#1B5E3A]">
                                        {t.status}
                                    </span>
                                </div>

                                <div className="my-4 grid gap-2 text-sm sm:grid-cols-2">
                                    <p>
                                        <b>Responsável anterior:</b>{' '}
                                        {t.professorAnterior || 'Não informado'}
                                    </p>

                                    <p>
                                        <b>Novo responsável:</b>{' '}
                                        {t.novoProfessor || 'Não informado'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-4 gap-1 text-center text-[11px]">
                                    {[
                                        'Registro',
                                        'Notificação',
                                        'Preparação',
                                        'Confirmação',
                                    ].map((s, i) => (
                                        <div key={s}>
                                            <div
                                                className={`mx-auto mb-1 h-2 rounded-full ${
                                                    i === 0 ||
                                                    t.status === 'Em andamento' ||
                                                    t.status === 'Concluída'
                                                        ? 'bg-[#39865B]'
                                                        : 'bg-slate-200'
                                                }`}
                                            />

                                            {s}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs text-slate-500">
                                        {t.confirmacaoLeitura
                                            ? '✓ Recebimento confirmado'
                                            : 'Aguardando ciência do profissional'}
                                    </span>

                                    <div className="flex flex-wrap gap-2">
                                        {!notificacoes.includes(t.id) && (
                                            <button
                                                className="rounded-lg border px-3 py-2 text-xs"
                                                onClick={() =>
                                                    setNotificacoes((ns) => [
                                                        ...ns,
                                                        t.id,
                                                    ])
                                                }
                                            >
                                                Enviar notificação
                                            </button>
                                        )}

                                        {!t.confirmacaoLeitura && (
                                            <button
                                                className="rounded-lg border border-[#1B5E3A] px-3 py-2 text-xs font-semibold text-[#1B5E3A]"
                                                onClick={() =>
                                                    confirmarLeituraTransicao(
                                                        t.id
                                                    )
                                                }
                                            >
                                                Confirmar recebimento
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {notificacoes.includes(t.id) && (
                                    <p className="mt-2 rounded-lg bg-blue-50 p-2 text-xs text-blue-800">
                                        Notificação simulada enviada ao
                                        profissional responsável em{' '}
                                        {new Date().toLocaleString('pt-BR')}.
                                    </p>
                                )}

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {t.status === 'Programada' && (
                                        <button
                                            className="rounded-lg border px-3 py-2 text-xs"
                                            onClick={() =>
                                                atualizarStatusTransicao(
                                                    t.id,
                                                    'Em andamento'
                                                )
                                            }
                                        >
                                            Iniciar transição
                                        </button>
                                    )}

                                    {t.status === 'Em andamento' && (
                                        <button
                                            className="rounded-lg border px-3 py-2 text-xs"
                                            onClick={() =>
                                                atualizarStatusTransicao(
                                                    t.id,
                                                    'Concluída'
                                                )
                                            }
                                        >
                                            Marcar como concluída
                                        </button>
                                    )}

                                    <button
                                        className="rounded-lg bg-[#EDF6EF] px-3 py-2 text-xs text-[#1B5E3A]"
                                        onClick={() =>
                                            setHistorias((p) => ({
                                                ...p,
                                                [t.id]:
                                                    p[t.id] === undefined
                                                        ? `Olá! Em breve você terá um novo ${t.tipo.toLowerCase()}. Vamos conhecer o novo ambiente, as pessoas e a rotina com antecedência. Você poderá fazer perguntas e contar como está se sentindo.`
                                                        : '',
                                            }))
                                        }
                                    >
                                        História Social Digital
                                    </button>

                                    <button
                                        className="rounded-lg bg-[#EDF6EF] px-3 py-2 text-xs text-[#1B5E3A]"
                                        onClick={() =>
                                            setCronogramas((p) => ({
                                                ...p,
                                                [t.id]:
                                                    p[t.id] === undefined
                                                        ? '1. Apresentação da mudança\n2. Visita ao novo ambiente\n3. Conhecer o profissional\n4. Início acompanhado\n5. Acompanhamento e avaliação'
                                                        : '',
                                            }))
                                        }
                                    >
                                        Cronograma visual
                                    </button>

                                    <Link
                                        className="self-center text-xs text-[#1B5E3A]"
                                        to={`/alunos/${t.alunoId}`}
                                    >
                                        Ver prontuário →
                                    </Link>
                                </div>

                                {historias[t.id] !== undefined && (
                                    <textarea
                                        className="mt-3 w-full rounded-xl border p-3 text-sm"
                                        rows={4}
                                        value={historias[t.id]}
                                        placeholder="Escreva a história social..."
                                        onChange={(e) =>
                                            setHistorias((p) => ({
                                                ...p,
                                                [t.id]: e.target.value,
                                            }))
                                        }
                                    />
                                )}

                                {cronogramas[t.id] !== undefined && (
                                    <textarea
                                        className="mt-3 w-full rounded-xl border p-3 text-sm"
                                        rows={5}
                                        value={cronogramas[t.id]}
                                        placeholder="Etapas do cronograma..."
                                        onChange={(e) =>
                                            setCronogramas((p) => ({
                                                ...p,
                                                [t.id]: e.target.value,
                                            }))
                                        }
                                    />
                                )}
                            </article>
                        );
                    })}

                    {!lista.length && (
                        <div className={card + ' text-sm text-slate-500'}>
                            Nenhuma transição encontrada.
                        </div>
                    )}
                </div>

                <aside className={card}>
                    <h3 className="mb-3 font-bold text-[#1B5E3A]">
                        Histórico de transições
                    </h3>

                    <p className="mb-3 text-xs text-slate-500">
                        Registros consultáveis das mudanças cadastradas para
                        cada estudante.
                    </p>

                    {transicoes.map((t) => (
                        <div
                            className="border-t py-3 text-sm"
                            key={t.id}
                        >
                            <b>
                                {alunos.find(
                                    (a) => a.id === t.alunoId
                                )?.nome}
                            </b>

                            <p className="text-slate-500">
                                {t.tipo} • {t.dataPrevista}
                            </p>

                            <span className="text-xs">
                                {t.status}
                            </span>
                        </div>
                    ))}
                </aside>
            </div>

            {show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <form
                        onSubmit={salvar}
                        className="w-full max-w-lg space-y-3 rounded-2xl bg-white p-6"
                    >
                        <h3 className="text-xl font-bold text-[#1B5E3A]">
                            Nova transição
                        </h3>

                        <label className="block text-sm">
                            Aluno

                            <select
                                required
                                className={field + ' mt-1 w-full'}
                                value={form.alunoId}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        alunoId: e.target.value,
                                    })
                                }
                            >
                                {alunos.map((a) => (
                                    <option value={a.id} key={a.id}>
                                        {a.nome}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm">
                            Tipo

                            <select
                                className={field + ' mt-1 w-full'}
                                value={form.tipo}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        tipo: e.target.value as typeof form.tipo,
                                    })
                                }
                            >
                                {[
                                    'Mudança de Professor',
                                    'Mudança de Turma',
                                    'Mudança de Turno',
                                    'Mudança de Série',
                                    'Mudança de Escola',
                                ].map((x) => (
                                    <option key={x}>{x}</option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm">
                            Responsável anterior

                            <input
                                className={field + ' mt-1 w-full'}
                                value={form.professorAnterior}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        professorAnterior: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="block text-sm">
                            Novo responsável

                            <input
                                className={field + ' mt-1 w-full'}
                                value={form.novoProfessor}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        novoProfessor: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="block text-sm">
                            Data prevista

                            <input
                                type="date"
                                className={field + ' mt-1 w-full'}
                                value={form.dataPrevista}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        dataPrevista: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                className="rounded-xl border px-4 py-2 text-sm"
                                onClick={() => setShow(false)}
                            >
                                Cancelar
                            </button>

                            <button className={btn}>
                                Salvar transição
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
