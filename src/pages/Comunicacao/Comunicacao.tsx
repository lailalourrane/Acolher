
import { useState } from 'react';
import { useAcolher } from '../../contexts/AcolherContext';

import {
    mensagensIniciais,
    profissionaisIniciais,
    reuniaoInicial,
    ataInicial,
} from '../../data/mockData';

const card =
    'rounded-2xl border border-[#E2ECE5] bg-white p-5 shadow-sm';

const btn =
    'rounded-xl bg-[#1B5E3A] px-4 py-2 text-sm font-semibold text-white';

const field =
    'w-full rounded-xl border border-[#D4E2D8] px-3 py-2 text-sm';

export function ComunicacaoPage() {
    const { alunos } = useAcolher();

    const [aluno, setAluno] = useState(alunos[0]?.id || '');
    const [mensagens, setMensagens] = useState(mensagensIniciais);
    const [texto, setTexto] = useState('');
    const [perfil, setPerfil] = useState('Família');

    const [profissionais, setProfissionais] = useState(
        profissionaisIniciais
    );

    const [nome, setNome] = useState('');
    const [area, setArea] = useState('');

    const [reuniao, setReuniao] = useState(reuniaoInicial);
    const [ata, setAta] = useState(ataInicial);

    const [aba, setAba] = useState('Comunicação');

    
const enviar = () => {
    if (!texto.trim()) return;

    setMensagens((p) => [
        ...p,
        {
            id: Date.now(),
            alunoId: aluno,
            autor:
                perfil === 'Família'
                    ? 'Ana Silva'
                    : perfil === 'Escola'
                        ? 'Prof. Gabriel Santos'
                        : 'Profissional externo',
            perfil,
            texto,
            hora: new Date().toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit',
            }),
            lida: false,
        },
    ]);

    setTexto('');
};


    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-2xl font-bold text-[#1B5E3A]">
                    Portal da Família e Rede Terapêutica
                </h2>

                <p className="text-sm text-slate-500">
                    Canal demonstrativo de comunicação entre família,
                    escola e profissionais externos.
                </p>
            </div>

            {/* Abas de navegação */}
            <div className="flex flex-wrap gap-2">
                {[
                    'Comunicação',
                    'Rede terapêutica',
                    'Autorizações',
                    'Reuniões e atas',
                ].map((x) => (
                    <button
                        key={x}
                        onClick={() => setAba(x)}
                        className={`rounded-xl px-3 py-2 text-sm ${
                            aba === x
                                ? 'bg-[#1B5E3A] text-white'
                                : 'border bg-white text-slate-600'
                        }`}
                    >
                        {x}
                    </button>
                ))}
            </div>

            {/* Seleção do estudante */}
            <div className="flex items-center gap-3 text-sm">
                <label>Estudante:</label>

                <select
                    className={field + ' max-w-xs'}
                    value={aluno}
                    onChange={(e) => setAluno(e.target.value)}
                >
                    {alunos.map((a) => (
                        <option key={a.id} value={a.id}>
                            {a.nome}
                        </option>
                    ))}
                </select>
            </div>

            {/* ABA: COMUNICAÇÃO */}
            {aba === 'Comunicação' && (
                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                    <section className={card}>
                        <div className="mb-4 border-b pb-3">
                            <h3 className="font-bold text-[#1B5E3A]">
                                Canal direto Família & Escola
                            </h3>

                            <p className="text-xs text-slate-500">
                                {alunos.find((a) => a.id === aluno)?.nome}
                                {' '}• Conversa simulada
                            </p>
                        </div>

                        <div className="max-h-[420px] space-y-3 overflow-y-auto">
                            {mensagens.map((m) => (
                                <div
                                    key={m.id}
                                    className={`max-w-[88%] rounded-2xl p-3 text-sm ${
                                        m.perfil === 'Família'
                                            ? 'ml-auto bg-[#E4F3E8]'
                                            : 'bg-slate-100'
                                    }`}
                                >
                                    <div className="mb-1 flex justify-between gap-4 text-[11px] text-slate-500">
                                        <b>{m.autor}</b>
                                        <span>{m.hora}</span>
                                    </div>

                                    {m.texto}

                                    <div className="mt-1 flex items-center justify-end gap-2 text-[10px] text-slate-500">
                                        {m.lida ? '✓✓ Lida' : '✓ Enviada'}

                                        {!m.lida && (
                                            <button
                                                className="underline"
                                                onClick={() =>
                                                    setMensagens((ms) =>
                                                        ms.map((x) =>
                                                            x.id === m.id
                                                                ? {
                                                                    ...x,
                                                                    lida: true,
                                                                }
                                                                : x
                                                        )
                                                    )
                                                }
                                            >
                                                Marcar como lida
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Envio de mensagens */}
                        <div className="mt-4 flex flex-wrap gap-2">
                            <select
                                className={field + ' w-36'}
                                value={perfil}
                                onChange={(e) => setPerfil(e.target.value)}
                            >
                                <option>Família</option>
                                <option>Escola</option>
                                <option>Rede terapêutica</option>
                            </select>

                            <input
                                className={field + ' min-w-0 flex-1'}
                                placeholder="Digite sua mensagem..."
                                value={texto}
                                onChange={(e) => setTexto(e.target.value)}
                                onKeyDown={(e) =>
                                    e.key === 'Enter' && enviar()
                                }
                            />

                            <button className={btn} onClick={enviar}>
                                Enviar ➤
                            </button>
                        </div>
                    </section>

                    <aside className="space-y-4">
                        {/* Rede de apoio */}
                        <div className={card}>
                            <h3 className="font-bold">
                                Rede de apoio terapêutico
                            </h3>

                            {profissionais.map((p) => (
                                <div
                                    key={p.id}
                                    className="flex items-center justify-between border-t py-3 text-sm"
                                >
                                    <div>
                                        <b>{p.nome}</b>

                                        <p className="text-xs text-slate-500">
                                            {p.area}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-2 py-1 text-xs ${
                                            p.autorizado
                                                ? 'bg-green-50 text-green-700'
                                                : 'bg-amber-50 text-amber-700'
                                        }`}
                                    >
                                        {p.autorizado
                                            ? 'Autorizado'
                                            : 'Pendente'}
                                    </span>
                                </div>
                            ))}

                            <button
                                className="text-sm font-semibold text-[#1B5E3A]"
                                onClick={() => setAba('Rede terapêutica')}
                            >
                                Gerenciar profissionais →
                            </button>
                        </div>

                        {/* Próxima reunião */}
                        <div className={card}>
                            <h3 className="font-bold">
                                Próxima reunião
                            </h3>

                            <p className="mt-2 text-sm">
                                Reunião de alinhamento individual
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                {new Date(
                                    reuniao.data + 'T12:00:00'
                                ).toLocaleDateString('pt-BR')}
                                {' '}• {reuniao.hora}
                            </p>

                            <p className="text-xs text-slate-500">
                                {reuniao.local}
                            </p>

                            <button
                                className="mt-3 rounded-xl border border-[#1B5E3A] px-3 py-2 text-sm text-[#1B5E3A]"
                                onClick={() => setAba('Reuniões e atas')}
                            >
                                Ver ata
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {/* ABA: REDE TERAPÊUTICA */}
            {aba === 'Rede terapêutica' && (
                <div className={card}>
                    <h3 className="mb-3 font-bold">
                        Profissionais externos vinculados
                    </h3>

                    {profissionais.map((p) => (
                        <div
                            key={p.id}
                            className="flex flex-wrap items-center justify-between gap-3 border-t py-3 text-sm"
                        >
                            <div>
                                <b>{p.nome}</b>

                                <p className="text-xs text-slate-500">
                                    {p.area}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    className="rounded-lg border px-3 py-2 text-xs"
                                    onClick={() =>
                                        setProfissionais((ps) =>
                                            ps.map((x) =>
                                                x.id === p.id
                                                    ? {
                                                        ...x,
                                                        autorizado: !x.autorizado,
                                                    }
                                                    : x
                                            )
                                        )
                                    }
                                >
                                    {p.autorizado
                                        ? 'Revogar autorização'
                                        : 'Autorizar acesso'}
                                </button>

                                <button
                                    className="rounded-lg border border-red-200 px-3 py-2 text-xs text-red-600"
                                    onClick={() =>
                                        setProfissionais((ps) =>
                                            ps.filter((x) => x.id !== p.id)
                                        )
                                    }
                                >
                                    Excluir
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Cadastro de profissional */}
                    <div className="mt-4 grid gap-2 sm:grid-cols-3">
                        <input
                            className={field}
                            placeholder="Nome do profissional"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            className={field}
                            placeholder="Especialidade"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                        />

                        <button
                            className={btn}
                            onClick={() => {
                                if (nome.trim() && area.trim()) {
                                    setProfissionais((p) => [
                                        ...p,
                                        {
                                            id: Date.now(),
                                            nome,
                                            area,
                                            autorizado: false,
                                        },
                                    ]);

                                    setNome('');
                                    setArea('');
                                }
                            }}
                        >
                            Adicionar profissional
                        </button>
                    </div>
                </div>
            )}

            {/* ABA: AUTORIZAÇÕES */}
            {aba === 'Autorizações' && (
                <div className={card}>
                    <h3 className="font-bold">
                        Gerenciamento de autorizações
                    </h3>

                    <p className="mb-4 mt-1 text-sm text-slate-500">
                        Controle demonstrativo de compartilhamento de
                        informações do estudante selecionado.
                    </p>

                    {profissionais.map((p) => (
                        <div
                            key={p.id}
                            className="flex flex-wrap items-center justify-between gap-3 border-t py-4"
                        >
                            <div>
                                <b className="text-sm">{p.nome}</b>

                                <p className="text-xs text-slate-500">
                                    Acesso ao prontuário e informações
                                    pedagógicas
                                </p>
                            </div>

                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={p.autorizado}
                                    onChange={() =>
                                        setProfissionais((ps) =>
                                            ps.map((x) =>
                                                x.id === p.id
                                                    ? {
                                                        ...x,
                                                        autorizado: !x.autorizado,
                                                    }
                                                    : x
                                            )
                                        )
                                    }
                                />

                                Autorização ativa
                            </label>
                        </div>
                    ))}

                    <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                        Protótipo acadêmico: não realiza controle real de
                        acesso nem substitui procedimentos legais de
                        consentimento e LGPD.
                    </p>
                </div>
            )}

            {/* ABA: REUNIÕES E ATAS */}
            {aba === 'Reuniões e atas' && (
                <div className="grid gap-4 md:grid-cols-2">
                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Agendar reunião de alinhamento
                        </h3>

                        <label className="mb-3 block text-sm">
                            Data

                            <input
                                type="date"
                                className={field + ' mt-1'}
                                value={reuniao.data}
                                onChange={(e) =>
                                    setReuniao({
                                        ...reuniao,
                                        data: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="mb-3 block text-sm">
                            Horário

                            <input
                                type="time"
                                className={field + ' mt-1'}
                                value={reuniao.hora}
                                onChange={(e) =>
                                    setReuniao({
                                        ...reuniao,
                                        hora: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="mb-3 block text-sm">
                            Local

                            <input
                                className={field + ' mt-1'}
                                value={reuniao.local}
                                onChange={(e) =>
                                    setReuniao({
                                        ...reuniao,
                                        local: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <button
                            className={btn}
                            onClick={() =>
                                alert(
                                    `Reunião agendada para ${new Date(
                                        reuniao.data + 'T12:00:00'
                                    ).toLocaleDateString('pt-BR')} às ${
                                        reuniao.hora
                                    }, em ${reuniao.local}.`
                                )
                            }
                        >
                            Salvar agendamento
                        </button>
                    </section>

                    <section className={card}>
                        <h3 className="mb-3 font-bold">
                            Ata da reunião
                        </h3>

                        <textarea
                            className={field}
                            rows={8}
                            value={ata}
                            onChange={(e) => setAta(e.target.value)}
                        />

                        <button
                            className="mt-3 rounded-xl border border-[#1B5E3A] px-4 py-2 text-sm text-[#1B5E3A]"
                            onClick={() => alert('Ata salva na simulação.')}
                        >
                            Salvar ata
                        </button>
                    </section>
                </div>
            )}
        </div>
    );
}
