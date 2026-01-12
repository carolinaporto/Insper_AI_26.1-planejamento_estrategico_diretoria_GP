import React, { useState, useEffect } from 'react';
import { 
  Home, Users, Building2, Shield, Target, Heart, 
  GraduationCap, UserPlus, AlertTriangle, FileText, 
  User, ChevronDown, Calendar, Award, MessageSquare,
  CheckCircle, Clock, ArrowRight, BookOpen, Coffee,
  Rocket, PartyPopper, Trophy, Briefcase, Network,
  ExternalLink
} from 'lucide-react';

// Data
const sections = [
  { id: 'intro', title: 'Introdução', icon: Home },
  { id: 'identidade', title: 'Identidade Organizacional', icon: Building2 },
  { id: 'estrutura', title: 'Estrutura da Diretoria', icon: Network },
  { id: 'metas', title: 'Metas e OKRs', icon: Target },
  { id: 'cultura', title: 'Clima e Cultura', icon: Heart },
  { id: 'desenvolvimento', title: 'Desenvolvimento Pessoal', icon: GraduationCap },
  { id: 'ps', title: 'Processo Seletivo', icon: UserPlus },
  { id: 'governanca', title: 'Governança e Operação', icon: Shield },
  { id: 'riscos', title: 'Plano de Riscos', icon: AlertTriangle },
  { id: 'docs', title: 'Documentos', icon: FileText },
];

// Components
const Accordion = ({ title, icon: Icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="accordion-item">
      <div className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span className="accordion-title">
          {Icon && <Icon size={20} />}
          {title}
        </span>
        <ChevronDown className={`accordion-icon ${isOpen ? 'open' : ''}`} size={20} />
      </div>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
};

// Sections
const IntroSection = () => (
  <div id="intro">
    <div className="hero">
      <div className="hero-content">
        <h2>🚀 Guia Estratégico - Diretoria de Gestão de Pessoas</h2>
        <p>
          Este documento representa muito mais do que um planejamento estratégico — é um 
          compromisso com a construção da cultura organizacional mais forte e sustentável 
          da história da Insper AI.
        </p>
        <p style={{ marginTop: '1rem' }}>
          Candidatar-me à Diretoria de Gestão de Pessoas significa assumir a 
          responsabilidade direta pelo bem-estar, desenvolvimento e experiência de cada 
          membro da entidade.
        </p>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">3</div>
            <div className="stat-label">OKRs Estratégicos</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">7+</div>
            <div className="stat-label">Rituais de Cultura</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">10</div>
            <div className="stat-label">Riscos Mapeados</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">∞</div>
            <div className="stat-label">Compromisso</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const IdentidadeSection = () => (
  <div id="identidade" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#dbeafe' }}>
        <Building2 color="#1e40af" />
      </div>
      <div>
        <h2 className="section-title">Identidade Organizacional</h2>
        <p className="section-subtitle">Visão e interface com outras diretorias</p>
      </div>
    </div>
    
    <div style={{ background: 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem', opacity: 0.9 }}>VISÃO GP 26.1</h3>
      <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>
        Construir uma cultura organizacional mais forte e sustentável na Insper AI, 
        onde cada membro se sinta pertencente, valorizado e em constante desenvolvimento.
      </p>
    </div>

    <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>🤝 Interface com Outras Diretorias</h3>
    
    <div className="card-grid">
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#fef3c7' }}>👑</div>
          <h4 className="card-title">Presidência</h4>
        </div>
        <div className="card-content">
          <strong>GP precisa:</strong>
          <ul>
            <li>Alinhamento estratégico</li>
            <li>Aprovação de desligamentos</li>
            <li>Arbitragem final</li>
            <li>Orçamento para eventos</li>
            <li>Recursos para premiações</li>
          </ul>
          <strong style={{ marginTop: '0.5rem', display: 'block' }}>GP entrega:</strong>
          <ul>
            <li>Indicadores de clima</li>
            <li>Alertas de conflitos</li>
            <li>Relatórios de engajamento</li>
            <li>Justificativas de gastos</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#dbeafe' }}>📚</div>
          <h4 className="card-title">Acadêmica</h4>
        </div>
        <div className="card-content">
          <strong>GP precisa:</strong>
          <ul>
            <li>Conteúdo para trilhas</li>
            <li>Seleção de papers</li>
            <li>Avaliação técnica no PS</li>
          </ul>
          <strong style={{ marginTop: '0.5rem', display: 'block' }}>GP entrega:</strong>
          <ul>
            <li>Membros engajados</li>
            <li>Feedback sobre trilhas</li>
            <li>Presença em aulas</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#d1fae5' }}>💼</div>
          <h4 className="card-title">Projetos</h4>
        </div>
        <div className="card-content">
          <strong>GP precisa:</strong>
          <ul>
            <li>Feedback de desempenho</li>
            <li>Cases para PS</li>
            <li>Demanda de vagas</li>
          </ul>
          <strong style={{ marginTop: '0.5rem', display: 'block' }}>GP entrega:</strong>
          <ul>
            <li>Alocação de membros</li>
            <li>Resolução de conflitos</li>
            <li>Identificação de talentos</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#ede9fe' }}>🌐</div>
          <h4 className="card-title">Institucional</h4>
        </div>
        <div className="card-content">
          <strong>GP precisa:</strong>
          <ul>
            <li>Mentores externos</li>
            <li>Divulgação do PS</li>
            <li>Gestão de Alumni</li>
          </ul>
          <strong style={{ marginTop: '0.5rem', display: 'block' }}>GP entrega:</strong>
          <ul>
            <li>Base Alumni ativa</li>
            <li>Membros representantes</li>
            <li>Networking interno</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
);

const EstruturaSection = () => (
  <div id="estrutura" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#ede9fe' }}>
        <Network color="#7c3aed" />
      </div>
      <div>
        <h2 className="section-title">Estrutura da Diretoria</h2>
        <p className="section-subtitle">Organograma e responsabilidades</p>
      </div>
    </div>

    <div className="organogram">
      <div className="org-box">👤 DIRETOR(A) DE GP</div>
      <div className="org-connector"></div>
      <div className="org-branches">
        <div className="org-branch">
          <strong>🎯 Núcleo de PS</strong>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>um membro</p>
        </div>
        <div className="org-branch">
          <strong>💜 Núcleo Cultura</strong>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>um membro</p>
        </div>
      </div>
      <p className='observacao'>Obs.: Organograma esperado para o futuro da Insper AI. Para 26.1, teremos dois membros que atuarão em ambos os núcleos.</p>
    </div>

    <div className="accordion">
      <Accordion title="Responsabilidades do Diretor(a) GP" icon={Briefcase} defaultOpen>
        <ul>
          <li>Garantir o bem-estar e engajamento de todos os membros</li>
          <li>Conduzir o Processo Seletivo (planejamento, execução, onboarding)</li>
          <li>Gerenciar o sistema de pontuação e penalidades</li>
          <li>Realizar pesquisas de clima e NPS mensais</li>
          <li>Coordenar o sistema de mentoria (matching e acompanhamento)</li>
          <li>Planejar e executar rituais de cultura (eventos, integrações)</li>
          <li>Mediar conflitos interpessoais</li>
          <li>Conduzir conversas de alerta e offboarding quando necessário</li>
          <li>Manter documentação atualizada de todos os processos de GP</li>
          <li>Reportar indicadores de GP nas reuniões de diretoria</li>
        </ul>
      </Accordion>

      <Accordion title="Agenda Semanal" icon={Calendar}>
          <ul>
              <li>
                  <span className="badge badge-primary">1h</span>
                  Reunião do núcleo GP (Processo Seletivo)
              </li>
              <li>
                  <span className="badge badge-purple">1h</span>
                  Reunião do núcleo GP (Engajamento/Cultura)
              </li>
              <li>
                  <span className="badge badge-warning">1h30</span>
                  Reunião de Diretoria Geral
              </li>
              <li>
                  <span className="badge badge-success">30 min</span>
                  Análise de formulários, indicadores e pendências
              </li>
              <li>
                  <span className="badge badge-danger">Variável</span>
                  1:1 com membros (quando necessário)
              </li>
          </ul>
      </Accordion>

      <Accordion title="Tarefas dos Membros do Núcleo" icon={Users}>
        <ul>
          <li>Auxiliar no processo seletivo: desenvolvimento das fases, cases, mentoria</li>
          <li>Participar das reuniões semanais do núcleo (2x por semana)</li>
          <li>Auxiliar no planejamento dos rituais de cultura</li>
          <li>Propor novos rituais e melhorias com base nos feedbacks</li>
          <li>Apoiar na aplicação e análise das pesquisas de clima</li>
          <li>Auxiliar no acompanhamento do sistema de mentoria</li>
        </ul>
      </Accordion>
    </div>
  </div>
);

const GovernancaSection = () => (
  <div id="governanca" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#fee2e2' }}>
        <Shield color="#dc2626" />
      </div>
      <div>
        <h2 className="section-title">Governança e Operação</h2>
        <p className="section-subtitle">Sistema de pontuação, penalidades e ferramentas</p>
      </div>
    </div>

    <h3 style={{ marginBottom: '1rem' }}>⚠️ Escala de Consequências</h3>
    <div className="card-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      {[
        { pontos: 1, acao: 'Mensagem de Aviso', cor: '#fef3c7', emoji: '💬' },
        { pontos: 3, acao: 'Reunião presencial com Diretor de GP', cor: '#fed7aa', emoji: '📅' },
        { pontos: 5, acao: 'Reunião presencial com Diretores + Mentor', cor: '#fecaca', emoji: '🚨' },
        { pontos: 6, acao: 'Convite a se retirar', cor: '#fee2e2', emoji: '🚪' },
      ].map((item, i) => (
        <div key={i} className="card" style={{ background: item.cor }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem' }}>{item.emoji}</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#991b1b' }}>{item.pontos}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1e293b' }}>PONTOS</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>{item.acao}</div>
          </div>
        </div>
      ))}
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>📋 Infrações e Pontuação</h3>
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Infração</th>
            <th style={{ textAlign: 'center' }}>Pontos</th>
            <th>Quem Decide</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Falta em reunião obrigatória sem justificativa</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-warning">+1</span></td>
            <td>Diretor GP</td>
          </tr>
          <tr>
            <td>Atraso em 3 tarefas no Kanban</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-warning">+1</span></td>
            <td>Diretor área</td>
          </tr>
          <tr>
            <td>2 reuniões sem enviar pauta (3h antecedência)</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-warning">+1</span></td>
            <td>Diretor GP</td>
          </tr>
          <tr>
            <td>2 notificações por grupo fora da comunidade</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-warning">+1</span></td>
            <td>Diretor GP</td>
          </tr>
          <tr>
            <td>Não realizar encontro mensal mentor/mentorado</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-warning">+1</span></td>
            <td>Diretor GP</td>
          </tr>
          <tr>
            <td>Comportamento desrespeitoso com colega</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-danger">+2</span></td>
            <td>Diretoria</td>
          </tr>
          <tr>
            <td>Vazamento de informação confidencial</td>
            <td style={{ textAlign: 'center' }}><span className="badge badge-danger">Expulsão</span></td>
            <td>Diretoria + Pres.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>✨ Ações que Removem Pontos</h3>
    <div className="card-grid">
      {[
        { acao: 'Reconhecimento na Reunião Geral', pontos: -1, icon: '🏆' },
        { acao: 'Leitura e apresentação de paper quando sorteados', pontos: -1, icon: '📄' },
        { acao: 'Contribuição excepcional em projeto', pontos: -1, icon: '⭐' },
        { acao: 'Organização voluntária de capacitação para outra entidade', pontos: -1, icon: '🎉' },
        { acao: 'Prospecção de uma parceria/convidado externo importante', pontos: -1, icon: '🤝' },
        { acao: 'Vencer o Hackathon', pontos: -1, icon: '💻' },
        { acao: 'Vencer o Hackweek', pontos: -1, icon: '🚀' },
      ].map((item, i) => (
        <div key={i} className="card" style={{ background: '#d1fae5' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '2rem' }}>{item.icon}</span>
            <div>
              <div style={{ fontWeight: 600, color: '#065f46' }}>{item.acao}</div>
              <span className="badge badge-success">{item.pontos} ponto</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>🛠️ Ferramentas e Sistemas</h3>
    <div className="card-grid">
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#d1fae5' }}>💬</div>
          <h4 className="card-title">WhatsApp</h4>
        </div>
        <div className="card-content">
          <ul>
            <li><strong>Avisos:</strong> Apenas diretoria</li>
            <li><strong>Gestão:</strong> Todos podem enviar</li>
            <li><strong>Descontração:</strong> Grupo informal</li>
            <li><strong>Núcleos:</strong> Um por diretoria</li>
            <li><strong>Conselho:</strong> Ex-diretores</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#dbeafe' }}>📁</div>
          <h4 className="card-title">Microsoft Teams/SIGE</h4>
        </div>
        <div className="card-content">
          <ul>
            <li>Canal por diretoria</li>
            <li>PS privado (sensível)</li>
            <li>Canal GERAL para todos</li>
            <li>Pastas por gestão</li>
            <li>Kanban Task Board</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#1e293b', color: 'white' }}>🐙</div>
          <h4 className="card-title">GitHub</h4>
        </div>
        <div className="card-content">
          <ul>
            <li>Repositórios de código</li>
            <li>Handouts e materiais</li>
            <li>Links organizados no Teams</li>
          <p style={{paddingTop:'1rem'}}>Obs.: Responsabilidade do Diretor Acadêmico</p>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const MetasSection = () => {
  const [expandedOKR, setExpandedOKR] = useState(null);

  const objetivos = [
    {
      id: 1,
      titulo: 'Aumentar Diversidade e Inclusão',
      descricao: 'Tornar a Insper AI mais diversa e representativa na comunidade Insper',
      emoji: '👩🏼',
      cor: '#7c3aed',
      corBg: '#ede9fe',
      krs: [
        { 
          id: 'KR1.1', 
          meta: '20% de candidatas mulheres inscritas no PS',
          baseline: '~12,7% em 25.2 (8 de 63 inscritos)',
          comoMedir: 'Formulário de inscrição do PS',
          frequencia: 'Única (fim das inscrições)',
        },
        { 
          id: 'KR1.2', 
          meta: 'Proporção 70%/30% alunos de computação/alunos não computação inscritos',
          baseline: '63%/37% em 25.2 (40/63 inscritos de computação)',
          comoMedir: 'Planilha de avaliação do PS',
          frequencia: 'Única (fim do PS)',
        },
        { 
          id: 'KR1.3', 
          meta: '25% de membras na entidade',
          baseline: '12,5% (2 de 16 membros)',
          comoMedir: 'Planilha de membros ativos',
          frequencia: 'Mensal',
        }
      ],
      acoes: [
        'Divulgação direcionada em grupos de mulheres em tech',
        'Depoimentos de membras atuais nas redes sociais',
        'Monitoramento de funil: onde há dropout de candidatas?'
      ]
    },
    {
      id: 2,
      titulo: 'Elevar Retenção',
      descricao: 'Garantir que membros permaneçam engajados e ativos ao longo do semestre',
      emoji: '📈',
      cor: '#10b981',
      corBg: '#d1fae5',
      krs: [
        { 
          id: 'KR2.1', 
          meta: 'Máximo 2 desligamentos por pontuação',
          baseline: '1 desligamento em 25.2',
          comoMedir: 'Planilha de pontuação + registros de desligamento',
          frequencia: 'Acompanhamento semanal da pontuação',
        },
        { 
          id: 'KR2.2', 
          meta: 'Zero desligamentos voluntários',
          baseline: '1 desligamento voluntário em 25.2',
          comoMedir: 'Formulário de offboarding + registros',
          frequencia: 'Contínuo (quando ocorrer)',
        },
        { 
          id: 'KR2.3', 
          meta: '50% de retenção de 26.1 para 26.2',
          baseline: '~68% histórico (estimado)',
          comoMedir: 'Comparação de quadro ativo entre semestres',
          frequencia: 'Única (transição de semestre)',
        }
      ],
      acoes: [
        'Pesquisas mensais de clima para detectar insatisfação cedo',
        '1:1s sob demanda quando sinais de alerta aparecerem',
        'Acompanhamento de pontuação: alertar membros antes de atingir 4 pontos'
      ]
    },
    {
      id: 3,
      titulo: 'Fortalecer Engajamento em Rituais',
      descricao: 'Garantir que rituais sejam valorizados e tenham alta participação',
      emoji: '🔥',
      cor: '#f59e0b',
      corBg: '#fef3c7',
      krs: [
        { 
          id: 'KR3.1', 
          meta: '80% presença nas reuniões gerais',
          baseline: 'Sem baseline (novo indicador)',
          comoMedir: 'Planilha de presença por evento',
          frequencia: 'Mensal (após cada RG)',
        },
        { 
          id: 'KR3.2', 
          meta: '≥4.0/5.0 satisfação média com rituais',
          baseline: 'Sem baseline (novo indicador)',
          comoMedir: 'Pesquisa pós-evento (1-5 estrelas)',
          frequencia: 'Mensal',
        },
        { 
          id: 'KR3.3', 
          meta: '70% taxa de leitura nos papers quinzenais',
          baseline: 'Sem baseline (novo indicador)',
          comoMedir: 'Confirmação no encontro de discussão',
          frequencia: 'Quinzenal',
        }
      ],
      acoes: [
        'Enquetes de horário antes de agendar eventos',
        'Comunicação antecipada (mín 1 semana)',
        'Tornar rituais valiosos: conteúdo relevante, dinâmicas engajadoras',
        'Coletar feedback e iterar rapidamente'
      ]
    }
  ];

  return (
    <div id="metas" className="section">
      <div className="section-header">
        <div className="section-icon" style={{ background: '#d1fae5' }}>
          <Target color="#059669" />
        </div>
        <div>
          <h2 className="section-title">Metas e Indicadores (OKRs)</h2>
          <p className="section-subtitle">Objetivos estratégicos para o semestre 26.1</p>
        </div>
      </div>

      {/* Dica */}
      <div style={{ 
        background: '#dbeafe', 
        border: '1px solid #3b82f6', 
        borderRadius: '8px', 
        padding: '1rem 1.25rem', 
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <span style={{ fontSize: '1.25rem' }}>💡</span>
        <span style={{ color: '#1e40af', fontSize: '0.9rem' }}>
          <strong>Dica:</strong> Clique em cada objetivo para ver os Key Results detalhados, formas de acompanhamento e ações planejadas.
        </span>
      </div>

      {/* Cards de Objetivos */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {objetivos.map((obj) => (
          <div 
            key={obj.id}
            style={{ 
              background: 'white', 
              borderRadius: '16px', 
              border: `2px solid ${expandedOKR === obj.id ? obj.cor : '#e2e8f0'}`,
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              boxShadow: expandedOKR === obj.id ? `0 10px 40px ${obj.cor}20` : '0 2px 8px rgba(0,0,0,0.05)'
            }}
          >
            {/* Header do Card - Sempre visível */}
            <div 
              onClick={() => setExpandedOKR(expandedOKR === obj.id ? null : obj.id)}
              style={{ 
                padding: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: expandedOKR === obj.id ? obj.corBg : 'white',
                transition: 'background 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  fontSize: '2.5rem',
                  width: '60px',
                  height: '60px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: obj.corBg,
                  borderRadius: '12px'
                }}>
                  {obj.emoji}
                </div>
                <div>
                  <div style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 600, 
                    color: obj.cor, 
                    marginBottom: '0.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Objetivo {obj.id}
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#1e293b' }}>{obj.titulo}</h3>
                  <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>{obj.descricao}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  background: obj.corBg, 
                  color: obj.cor, 
                  padding: '0.5rem 1rem', 
                  borderRadius: '20px',
                  fontWeight: 700,
                  fontSize: '0.9rem'
                }}>
                  {obj.krs.length} KRs
                </div>
                <ChevronDown 
                  size={24} 
                  color={obj.cor}
                  style={{ 
                    transform: expandedOKR === obj.id ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }}
                />
              </div>
            </div>

            {/* Conteúdo Expandido */}
            {expandedOKR === obj.id && (
              <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
                {/* Key Results */}
                <h4 style={{ 
                  color: obj.cor, 
                  marginBottom: '1rem', 
                  paddingBottom: '0.5rem', 
                  borderBottom: `2px solid ${obj.corBg}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Target size={18} /> Key Results
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                  {obj.krs.map((kr) => (
                    <div 
                      key={kr.id}
                      style={{ 
                        background: '#f8fafc', 
                        borderRadius: '12px', 
                        padding: '1.25rem',
                        borderLeft: `4px solid ${obj.cor}`
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                          <span style={{ 
                            background: obj.cor, 
                            color: 'white', 
                            padding: '0.25rem 0.5rem', 
                            borderRadius: '4px', 
                            fontSize: '0.7rem', 
                            fontWeight: 700,
                            marginRight: '0.5rem'
                          }}>
                            {kr.id}
                          </span>
                          <span style={{ fontWeight: 600, color: '#1e293b' }}>{kr.meta}</span>
                        </div>
                      </div>
                      
                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                        gap: '0.75rem',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <span style={{ color: '#64748b' }}>📊</span>
                          <div>
                            <div style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 600 }}>BASELINE</div>
                            <div style={{ color: '#1e293b' }}>{kr.baseline}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <span style={{ color: '#64748b' }}>📏</span>
                          <div>
                            <div style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 600 }}>COMO MEDIR</div>
                            <div style={{ color: '#1e293b' }}>{kr.comoMedir}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <span style={{ color: '#64748b' }}>🔄</span>
                          <div>
                            <div style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 600 }}>FREQUÊNCIA</div>
                            <div style={{ color: '#1e293b' }}>{kr.frequencia}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ações */}
                <h4 style={{ 
                  color: obj.cor, 
                  marginBottom: '1rem', 
                  paddingBottom: '0.5rem', 
                  borderBottom: `2px solid ${obj.corBg}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Rocket size={18} /> Ações para Atingir
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {obj.acoes.map((acao, i) => (
                    <div 
                      key={i}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem',
                        padding: '0.75rem 1rem',
                        background: obj.corBg,
                        borderRadius: '8px'
                      }}
                    >
                      <CheckCircle size={18} color={obj.cor} />
                      <span style={{ color: '#1e293b' }}>{acao}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Box de Acompanhamento */}
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
        <h4 style={{ color: '#166534', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={20} /> Acompanhamento dos Indicadores
        </h4>
        <p style={{ color: '#15803d', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Os indicadores serão acompanhados mensalmente e reportados na Reunião Geral, 
          de forma que todos os membros saibam como a entidade está progredindo.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#dcfce7', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
            <span style={{ fontSize: '0.85rem', color: '#166534' }}>No caminho certo</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fef9c3', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
            <span style={{ fontSize: '0.85rem', color: '#854d0e' }}>Atenção necessária</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fee2e2', padding: '0.5rem 1rem', borderRadius: '20px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
            <span style={{ fontSize: '0.85rem', color: '#991b1b' }}>Ação corretiva urgente</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const CulturaSection = () => (
  <div id="cultura" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#fce7f3' }}>
        <Heart color="#db2777" />
      </div>
      <div>
        <h2 className="section-title">Clima, Cultura e Engajamento</h2>
        <p className="section-subtitle">Rituais, feedback, reconhecimentos e bem-estar</p>
      </div>
    </div>

    <h3 style={{ marginBottom: '1rem' }}>🎉 Rituais e Tradições</h3>
    <div className="card-grid">
      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#dbeafe' }}>✈️</div>
          <h4 className="card-title">Viagem de Abertura</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-primary">Semestral</span>
          <p style={{ marginTop: '0.5rem' }}>
            Final de semana para planejar o semestre, integrar membros e organizar a casa.
            Realizado antes do início das aulas.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#d1fae5' }}>👥</div>
          <h4 className="card-title">Reunião Geral</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-success">Mensal</span>
          <p style={{ marginTop: '0.5rem' }}>
            Alinhamento da entidade, reconhecimentos, atualização de OKRs e 
            sorteio de membros para compartilhar aprendizados.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#fef3c7' }}>🎳</div>
          <h4 className="card-title">Rolê da Insper AI</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-warning">Mensal</span>
          <p style={{ marginTop: '0.5rem' }}>
            Integração fora do ambiente acadêmico. Enquete com opções: 
            esporte, passeio, bar, integração, festa.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#ede9fe' }}>💻</div>
          <h4 className="card-title">Hackathon</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-purple">Semestral</span>
          <p style={{ marginTop: '0.5rem' }}>
            Sábado e Domingo, powered by 'Empresa X'. 
            Mentores externos, votação e premiação simbólica.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#fee2e2' }}>🚀</div>
          <h4 className="card-title">Hackweek</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-danger">Semestral</span>
          <p style={{ marginTop: '0.5rem' }}>
            Uma semana de experimentação. Suspensão de 50% das atividades. 
            Demo na sexta, votação e troféu. 
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#dbeafe' }}>📄</div>
          <h4 className="card-title">Leitura de Papers</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-primary">Quinzenal</span>
          <p style={{ marginTop: '0.5rem' }}>
            Cultura acadêmica e discussão intelectual. Nos 15 min finais de uma 
            reunião já existente, 2-3 membros sorteados compartilham aprendizados. 
            Pode remover 1 ponto.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-icon" style={{ background: '#d1fae5' }}>🎊</div>
          <h4 className="card-title">Encerramento do Semestre</h4>
        </div>
        <div className="card-content">
          <span className="badge badge-success">Semestral</span>
          <p style={{ marginTop: '0.5rem' }}>
            2-3h, aberto à comunidade. Retrospectiva, demos de projetos, 
            premiações e reconhecimentos.
          </p>
        </div>
      </div>
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>👂 Escuta Ativa e Feedback</h3>
    <div className="accordion">
      <Accordion title="Pesquisa Mensal (3-5 min)" icon={MessageSquare}>
        <ul>
          <li>Satisfação de 1-10 com a experiência no mês</li>
          <li>O que mais animou/orgulhou?</li>
          <li>O que mais frustrou/preocupou?</li>
          <li>Está sobrecarregado(a)?</li>
          <li>O que gostaria que mudasse?</li>
          <li>Comentários sobre mentoria (opção de rematch)</li>
        </ul>
      </Accordion>
      <Accordion title="Formulário Anônimo Permanente" icon={MessageSquare}>
        <p><em>"Tem algo que você quer compartilhar, mas não se sente confortável dizendo diretamente? 
        Use este formulário 100% anônimo."</em></p>
        <ul>
          <li>Assunto: Sugestão / Reclamação / Elogio / Alerta</li>
          <li>Mensagem aberta</li>
          <li>(Opcional) Nome para contato</li>
        </ul>
      </Accordion>
      <Accordion title="Retrospectiva de Projetos" icon={MessageSquare}>
        <p>Formato: 30-45 min com toda a equipe ao final de cada projeto.</p>
        <ul>
          <li>O que funcionou bem?</li>
          <li>O que não funcionou?</li>
          <li>O que vamos fazer diferente?</li>
          <li>Reconhecimento para alguém do time?</li>
        </ul>
      </Accordion>
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>🏆 Premiações Semestrais</h3>
    
    
    <div className="card-grid">
      {[
        { titulo: 'Cultura Insper AI', criterio: 'Maior engajamento com a cultura da entidade', premio: '🏆 Troféu + post especial', cor: '#fef3c7' },
        { titulo: 'Mente Brilhante', criterio: 'Maior contribuição acadêmica e intelectual', premio: '📚 Livro + redes', cor: '#dbeafe' },
        { titulo: 'Mão na Massa', criterio: 'Entrega excepcional em projetos práticos', premio: '🏆 Troféu + redes', cor: '#d1fae5' },
        { titulo: 'Revelação', criterio: 'Trainee com maior evolução no semestre', premio: '⭐ Menção + redes', cor: '#fce7f3' },
        { titulo: 'Embaixador(a)', criterio: 'Quem mais conectou pessoas e áreas', premio: '🤝 Reconhecimento + redes', cor: '#fed7aa' },
      ].map((premio, i) => (
        <div key={i} className="card" style={{ background: premio.cor }}>
          <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{premio.titulo}</h4>
          <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{premio.criterio}</p>
          <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>{premio.premio}</p>
        </div>
      ))}
    </div>

  {/* Observação */}
      <div style={{ 
        background: '#dbeafe', 
        border: '1px solid #3b82f6', 
        borderRadius: '8px', 
        padding: '1rem 1.25rem', 
        marginTop: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <span style={{ fontSize: '1.25rem' }}>💡</span>
        <span style={{ color: '#1e40af', fontSize: '0.9rem' }}>
          <strong>Obs.:</strong> Membro Destaque escolhido pela diretoria, demais premiações escolhidos por votação dos membros
        </span>
      </div>
    </div>

);

const DesenvolvimentoSection = () => (
  <div id="desenvolvimento" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#dbeafe' }}>
        <GraduationCap color="#1e40af" />
      </div>
      <div>
        <h2 className="section-title">Desenvolvimento Pessoal</h2>
        <p className="section-subtitle">Mentoria, capacitações e gestão do conhecimento</p>
      </div>
    </div>

    <div style={{ background: 'linear-gradient(135deg, #1e40af 0%, #06b6d4 100%)', color: 'white', padding: '2rem', borderRadius: '16px', marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>🤝 Buddy System (Trainees) — 26.1</h3>
      <p style={{ opacity: 0.95 }}>
        Para 26.1, devido à quantidade de membros na entidade, o programa de acompanhamento será aplicado para os <strong>trainees</strong>. 
        Ao se tornarem trainees, eles receberão um <strong>Buddy</strong> — um membro veterano que auxiliará no processo de integração 
        e familiarização com a Insper AI. Os Buddies deverão incentivar os trainees a comparecer nos rolês mensais, hackathon e reuniões de discussão de papers.
      </p>
      <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '10px', marginTop: '1rem', marginBottom: '1rem' }}>
        <p style={{ fontSize: '0.9rem', opacity: 0.95, margin: 0 }}>
          💡 <strong>Por que "Buddy System"?</strong> O termo "mentor/mentorado" passa a ideia de hierarquia. 
          Na verdade, o Buddy é apenas um veterano disponível para ajudar — uma relação de parceria, não de subordinação. 
          Se o experimento for bem-sucedido, implementaremos o Buddy System para trainees em todos os semestres.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.15)', padding: '1rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>1:2</div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Buddy : Trainees</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', padding: '1rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>1x</div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Encontro/mês (obrigatório)</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', padding: '1rem', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>5 dias</div>
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Para 1º encontro</div>
        </div>
      </div>
    </div>

    <div className="accordion">
      <Accordion title="Processo de Matching (Buddies)" icon={Users} defaultOpen>
        <ul>
          <li>Realizado pelo Diretor(a) de GP <strong>com auxílio de LLMs</strong> para evitar vieses</li>
          <li>Baseado nas respostas dos formulários de trainees e Buddies</li>
          <li>LLM analisa compatibilidades de interesses, disponibilidade e perfil</li>
          <li>Alocação compartilhada na primeira semana do período trainee</li>
          <li>Primeiro encontro em até 5 dias após a alocação</li>
          <li><strong>Penalidade:</strong> 1 ponto para ambos se não houver encontro mensal</li>
        </ul>
      </Accordion>

      <Accordion title="Formulário de Alocação - Trainees" icon={User}>
        <ul>
          <li>O que deseja desenvolver durante o período trainee?</li>
          <li>Quais áreas da Insper AI mais te interessam?</li>
          <li>Perfil de Buddy ideal (mais técnico, mais acolhedor, etc.)?</li>
          <li>Disponibilidade para encontros?</li>
        </ul>
      </Accordion>

      <Accordion title="Formulário de Alocação - Buddies (Membros)" icon={User}>
        <ul>
          <li>O que se sente confortável em ajudar trainees?</li>
          <li>Áreas de expertise na entidade?</li>
          <li>Quantos trainees consegue acompanhar?</li>
          <li>Disponibilidade para encontros?</li>
        </ul>
      </Accordion>

      <Accordion title="Offboarding" icon={ArrowRight}>
        <p>Acontece quando: saída voluntária, desligamento por pontuação (6 pontos), ou formatura.</p>
        <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Formulário de Saída:</h4>
        <ul>
          <li>O que você mais gostou na Insper AI?</li>
          <li>O que poderia ter sido melhor?</li>
          <li>Como foi sua experiência com seu Buddy/Mentor?</li>
          <li>Você indicaria a Insper AI para colegas? (NPS)</li>
          <li>Gostaria de participar do grupo Alumni?</li>
        </ul>
      </Accordion>
    </div>
  </div>
);

const PSSection = () => (
  <div id="ps" className="section">
    <div className="section-header">
      <div className="section-icon" style={{ background: '#d1fae5' }}>
        <UserPlus color="#059669" />
      </div>
      <div>
        <h2 className="section-title">Processo Seletivo</h2>
        <p className="section-subtitle">Perfil ideal, estrutura do PS, trainee e onboarding</p>
      </div>
    </div>

    <h3 style={{ marginBottom: '1rem' }}>🎯 Critérios de Avaliação</h3>
    <div className="card-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      {[
        { dimensao: 'Mindset e Atitude', peso: '40%', cor: '#7c3aed', itens: ['Curiosidade intelectual', 'Colaboração', 'Iniciativa', 'Resiliência'] },
        { dimensao: 'Habilidades Técnicas', peso: '30%', cor: '#1e40af', itens: ['Python básico', 'Raciocínio lógico', 'Familiaridade IA/ML', 'Git básico'] },
        { dimensao: 'Soft Skills', peso: '20%', cor: '#059669', itens: ['Comunicação clara', 'Trabalho em equipe', 'Gestão do tempo', 'Critério'] },
        { dimensao: 'Alinhamento Cultural', peso: '10%', cor: '#db2777', itens: ['Conexão com valores', 'Interesse em pesquisa'] },
      ].map((item, i) => (
        <div key={i} className="card" style={{ borderTop: `4px solid ${item.cor}` }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: item.cor }}>{item.peso}</div>
            <div style={{ fontWeight: 600 }}>{item.dimensao}</div>
          </div>
          <ul style={{ fontSize: '0.8rem', color: '#64748b' }}>
            {item.itens.map((subitem, j) => (
              <li key={j} style={{ padding: '0.25rem 0' }}>{subitem}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>📋 Estrutura do Processo Seletivo</h3>
    <div className="timeline">
      <div className="timeline-item">
        <div className="timeline-title">1ª Fase - Prova + Texto</div>
        <div className="timeline-description">
          70% prova lógica + 30% programação básica + texto de motivação (desempate)
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-title">2ª Fase - Case + Entrevista</div>
        <div className="timeline-description">
          Case 48h "Aprender a Aprender": candidato recebe tema de IA, estuda e prepara uma aula
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-title">Trainee (~2 meses)</div>
        <div className="timeline-description">
          Foco técnico e aplicacional de IA. Conteúdo: Acadêmica. Projetos: Projetos. 
          Inclui integração cultural.
        </div>
      </div>
      <div className="timeline-item">
        <div className="timeline-title">Efetivação</div>
        <div className="timeline-description">
          Avaliação final pelas Diretorias Acadêmica e de Projetos
        </div>
      </div>
    </div>

    <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>🎮 Onboarding - Desafio de Integração com Vídeos</h3>
    <p style={{ color: '#64748b', marginBottom: '1rem' }}>
      Gamificação com sorteio de missões. Todos os desafios envolvem gravar um vídeo curto (2-5 min) sobre o tema sorteado. 
      Novos membros apresentam o vídeo na reunião de integração e descobrem seus mentores.
    </p>
    <div className="card-grid">
      {[
        { missao: '🎤 Vozes da Insper AI', descricao: 'Entrevistar 3 membros veteranos e contar sobre a experiência deles na Insper AI', emoji: '👥' },
        { missao: '📜 História da IA', descricao: 'Gravar um vídeo contando a história da Inteligência Artificial de forma criativa', emoji: '🤖' },
        { missao: '📄 Explica Paper', descricao: 'Ler um paper indicado pela diretoria acadêmica e explicar no vídeo de forma acessível', emoji: '📚' },
        { missao: '🌍 IA no Mundo', descricao: 'Pesquisar e apresentar uma notícia ou avanço recente de IA no mundo', emoji: '🚀' },
      ].map((item, i) => (
        <div key={i} className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: '#ede9fe', fontSize: '1.5rem' }}>{item.emoji}</div>
            <h4 className="card-title">{item.missao}</h4>
          </div>
          <div className="card-content">{item.descricao}</div>
        </div>
      ))}
    </div>
  </div>
);

const RiscosSection = () => {
  const riscos = [
    { risco: 'Sobrecarga em provas', sinal: 'Membros relatando estresse', prevencao: 'Calendário alinhado, reduzir demandas em P1/P2', planoA: 'Pausar atividades não essenciais', planoB: 'Estender prazos, redistribuir tarefas', nivel: 'high', emoji: '📚' },
    { risco: 'Perda de conhecimento', sinal: 'Saída de pessoa-chave sem documentação', prevencao: 'Documentação obrigatória, offboarding estruturado', planoA: 'Período de transição de 2 semanas', planoB: 'Mentor Alumni para sucessor', nivel: 'high', emoji: '🧠' },
    { risco: 'Queda no NPS', sinal: 'NPS <60 em pesquisa mensal', prevencao: 'Escuta ativa, ações rápidas', planoA: 'Diagnóstico + plano em 1 semana', planoB: 'Reunião extraordinária com toda entidade', nivel: 'high', emoji: '📉' },
    { risco: 'Baixa adesão a rituais', sinal: '<50% presença em 2 eventos seguidos', prevencao: 'Enquetes de horário, divulgação antecipada', planoA: 'Ajustar formato/horário', planoB: 'Reduzir frequência, fazer virtual', nivel: 'medium', emoji: '👥' },
    { risco: 'Conflitos entre membros', sinal: 'Reclamações, clima tenso', prevencao: 'Cultura de feedback, canal anônimo', planoA: 'Mediação 1:1 pelo GP', planoB: 'Triangulação com Presidência', nivel: 'medium', emoji: '⚡' },
    { risco: 'PS com poucos candidatos', sinal: '<20 inscritos até metade do prazo', prevencao: 'Divulgação massiva, parcerias', planoA: 'Estender prazo, segunda onda', planoB: 'Reduzir número de vagas', nivel: 'medium', emoji: '📝' },
    { risco: 'PS com baixa diversidade', sinal: '<20% mulheres inscritas', prevencao: 'Divulgação direcionada, depoimentos de membras', planoA: 'Ações afirmativas na divulgação', planoB: 'Parcerias com grupos de mulheres em tech', nivel: 'medium', emoji: '🌈' },
    { risco: 'Mentoria não funcionando', sinal: 'Duplas sem encontros', prevencao: 'Acompanhamento mensal, formulário simples', planoA: 'Rematch de duplas', planoB: 'Reduzir frequência obrigatória', nivel: 'low', emoji: '🤝' },
  ];

  const nivelColors = {
    high: { bg: '#fee2e2', border: '#ef4444', text: '#991b1b', label: 'Alto Risco' },
    medium: { bg: '#fef3c7', border: '#f59e0b', text: '#92400e', label: 'Médio Risco' },
    low: { bg: '#d1fae5', border: '#10b981', text: '#065f46', label: 'Baixo Risco' }
  };

  return (
    <div id="riscos" className="section">
      <div className="section-header">
        <div className="section-icon" style={{ background: '#fee2e2' }}>
          <AlertTriangle color="#dc2626" />
        </div>
        <div>
          <h2 className="section-title">Plano de Riscos e Mitigações</h2>
          <p className="section-subtitle">Sinais de alerta, prevenção e planos de contingência</p>
        </div>
      </div>

      {/* Resumo por nível */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {['high', 'medium', 'low'].map(nivel => (
          <div key={nivel} style={{ 
            background: nivelColors[nivel].bg, 
            borderLeft: `4px solid ${nivelColors[nivel].border}`,
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            flex: 1,
            minWidth: '150px'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: nivelColors[nivel].text }}>
              {riscos.filter(r => r.nivel === nivel).length}
            </div>
            <div style={{ fontSize: '0.85rem', color: nivelColors[nivel].text }}>
              {nivelColors[nivel].label}
            </div>
          </div>
        ))}
      </div>

      {/* Cards de Risco */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1rem' }}>
        {riscos.map((item, i) => (
          <div key={i} style={{ 
            background: 'white', 
            borderRadius: '12px', 
            border: `2px solid ${nivelColors[item.nivel].border}`,
            overflow: 'hidden',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            {/* Header do card */}
            <div style={{ 
              background: nivelColors[item.nivel].bg, 
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>
                <span style={{ fontWeight: 700, color: nivelColors[item.nivel].text }}>{item.risco}</span>
              </div>
              <span style={{ 
                background: nivelColors[item.nivel].border, 
                color: 'white', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '20px', 
                fontSize: '0.7rem',
                fontWeight: 600
              }}>
                {nivelColors[item.nivel].label}
              </span>
            </div>
            
            {/* Body do card */}
            <div style={{ padding: '1.25rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', marginBottom: '0.25rem' }}>⚠️ SINAL DE ALERTA</div>
                <div style={{ fontSize: '0.9rem', color: '#1e293b' }}>{item.sinal}</div>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', marginBottom: '0.25rem' }}>🛡️ PREVENÇÃO</div>
                <div style={{ fontSize: '0.9rem', color: '#1e293b' }}>{item.prevencao}</div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{ background: '#f0fdf4', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#166534', marginBottom: '0.25rem' }}>PLANO A</div>
                  <div style={{ fontSize: '0.8rem', color: '#15803d' }}>{item.planoA}</div>
                </div>
                <div style={{ background: '#fef3c7', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#92400e', marginBottom: '0.25rem' }}>PLANO B</div>
                  <div style={{ fontSize: '0.8rem', color: '#b45309' }}>{item.planoB}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DocsSection = () => {
  // Documentos com links (substitua # pelo link real quando criar os documentos)
  const documentos = {
    formularios: [
      { nome: 'Pesquisa de clima mensal', link: '#' },
      { nome: 'Formulário anônimo permanente', link: '#' },
      { nome: 'Matching mentoria (mentor)', link: '#' },
      { nome: 'Matching mentoria (mentorado)', link: '#' },
      { nome: 'Pós-encontro mentoria', link: '#' },
      { nome: 'Offboarding', link: '#' },
      { nome: 'Retrospectiva de projetos', link: '#' },
      { nome: 'Votação premiações', link: '#' },
      { nome: 'Confirmação presença eventos', link: '#' }
    ],
    planilhas: [
      { nome: 'Controle de pontuação', link: '#' },
      { nome: 'Controle de presença', link: '#' },
      { nome: 'Presença trainees', link: '#' },
      { nome: 'Tracking de entregas', link: '#' },
      { nome: 'Histórico NPS e indicadores', link: '#' }
    ],
    calendarios: [
      { nome: 'Calendário geral (Google Calendar)', link: '#' },
      { nome: 'Calendário do PS', link: '#' },
      { nome: 'Calendário de rituais', link: '#' }
    ],
    guias: [
      { nome: 'Guia de conduta do membro', link: '#' },
      { nome: 'Guia do mentor', link: '#' },
      { nome: 'Guia do novo membro', link: '#' },
      { nome: 'Regras de pontuação (resumida)', link: '#' }
    ]
  };

  const DocLink = ({ item }) => (
    <a 
      href={item.link} 
      target="_blank" 
      rel="noopener noreferrer"
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        background: '#f8fafc',
        borderRadius: '8px',
        marginBottom: '0.5rem',
        textDecoration: 'none',
        color: '#1e293b',
        border: '1px solid #e2e8f0',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={e => { 
        e.currentTarget.style.background = '#dbeafe'; 
        e.currentTarget.style.borderColor = '#3b82f6';
        e.currentTarget.style.transform = 'translateX(4px)';
      }}
      onMouseLeave={e => { 
        e.currentTarget.style.background = '#f8fafc'; 
        e.currentTarget.style.borderColor = '#e2e8f0';
        e.currentTarget.style.transform = 'translateX(0)';
      }}
    >
      <span style={{ fontSize: '0.9rem' }}>{item.nome}</span>
      <ExternalLink size={16} color="#3b82f6" />
    </a>
  );

  return (
    <div id="docs" className="section">
      <div className="section-header">
        <div className="section-icon" style={{ background: '#fef3c7' }}>
          <FileText color="#b45309" />
        </div>
        <div>
          <h2 className="section-title">Documentos Complementares</h2>
          <p className="section-subtitle">Formulários, planilhas, calendários e guias a criar</p>
        </div>
      </div>

      {/* Observação */}
      <div style={{ 
        background: '#dbeafe', 
        border: '1px solid #3b82f6', 
        borderRadius: '8px', 
        padding: '1rem 1.25rem', 
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <span style={{ fontSize: '1.25rem' }}>💡</span>
        <span style={{ color: '#1e40af', fontSize: '0.9rem' }}>
          <strong>Dica:</strong> Clique em qualquer documento para abri-lo em uma nova aba. Os links serão atualizados conforme os documentos forem criados.
        </span>
      </div>

      <div className="card-grid">
        <div className="card">
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>📝</span> Formulários
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#64748b' }}>{documentos.formularios.length} docs</span>
          </h4>
          {documentos.formularios.map((item, i) => <DocLink key={i} item={item} />)}
        </div>

        <div className="card">
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>📊</span> Planilhas
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#64748b' }}>{documentos.planilhas.length} docs</span>
          </h4>
          {documentos.planilhas.map((item, i) => <DocLink key={i} item={item} />)}
        </div>

        <div className="card">
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>📅</span> Calendários
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#64748b' }}>{documentos.calendarios.length} docs</span>
          </h4>
          {documentos.calendarios.map((item, i) => <DocLink key={i} item={item} />)}
        </div>

        <div className="card">
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>📖</span> Guias
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#64748b' }}>{documentos.guias.length} docs</span>
          </h4>
          {documentos.guias.map((item, i) => <DocLink key={i} item={item} />)}
        </div>
      </div>
    </div>
  );
};

// Main App
function App() {
  const [activeSection, setActiveSection] = useState('intro');

  // Scroll tracking - atualiza a navegação conforme o usuário rola a página
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = sections.map(s => s.id);
      const scrollPosition = window.scrollY + 150; // offset para considerar o header

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">AI</div>
            <div className="logo-text">
              <h1>Insper AI</h1>
              <span>Diretoria de Gestão de Pessoas</span>
            </div>
          </div>
          <div className="header-badge">Gestão 26.1</div>
        </div>
      </header>

      <div className="main-layout">
        <nav className="sidebar">
          <div className="nav-section">
            <div className="nav-section-title">Navegação</div>
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => scrollToSection(section.id)}
              >
                <span className="nav-item-number">{index + 1}</span>
                <span>{section.title}</span>
              </div>
            ))}
          </div>
        </nav>

        <main className="content">
          <IntroSection />
          <IdentidadeSection />
          <EstruturaSection />
          <MetasSection />
          <CulturaSection />
          <DesenvolvimentoSection />
          <PSSection />
          <GovernancaSection />
          <RiscosSection />
          <DocsSection />
          
          <div className="section" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)', color: 'white' }}>
            <h2 style={{ marginBottom: '1rem' }}>💜 Obrigada por ler até aqui!</h2>
            <p style={{ opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
              Este guia representa meu compromisso com a construção de uma cultura 
              organizacional forte e sustentável na Insper AI.
            </p>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>
              Documento elaborado para a Gestão 26.1 • Maria Carolina Porto
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
