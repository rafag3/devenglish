// All curriculum data for DevEnglish
const CURRICULUM = {
  levels: [

    /* ═══════════════════════════════════════════
       LEVEL 1 — A1  Iniciante
    ═══════════════════════════════════════════ */
    {
      id: 1,
      code: 'A1',
      name: 'Iniciante',
      icon: '🌱',
      lessons: [
        {
          id: 1,
          title: 'Hello, Developer!',
          sub: 'Apresentações e estrutura básica',
          exercises: [
            {
              type: 'grammar',
              title: 'A estrutura básica do inglês: SVO',
              body: 'Em inglês, a ordem das palavras é quase sempre <strong>Sujeito + Verbo + Objeto</strong>. Diferente do português, você não pode inverter livremente.',
              examples: [
                { en: 'I use a laptop.', pt: 'Eu uso um laptop.' },
                { en: 'She writes clean code.', pt: 'Ela escreve código limpo.' },
                { en: 'We fix bugs every day.', pt: 'Nós consertamos bugs todo dia.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'developer',
              phonetic: '/dɪˈveləpər/',
              translation: 'desenvolvedor(a)',
              example: 'I am a {developer} at a tech startup.',
              tip: 'Dica: "software developer" é o termo mais usado em vagas internacionais.'
            },
            {
              type: 'flashcard',
              word: 'computer',
              phonetic: '/kəmˈpjuːtər/',
              translation: 'computador',
              example: 'My {computer} crashed during the demo.',
              tip: 'Dica: "laptop" é o notebook, "desktop" é o computador de mesa.'
            },
            {
              type: 'flashcard',
              word: 'keyboard',
              phonetic: '/ˈkiːbɔːrd/',
              translation: 'teclado',
              example: 'I spilled coffee on the {keyboard}.',
              tip: 'Dica: "shortcut" = atalho de teclado. "I use keyboard shortcuts to code faster."'
            },
            {
              type: 'quiz',
              question: 'Como se diz "Eu uso um laptop" em inglês?',
              context: 'Lembre da ordem SVO: Sujeito + Verbo + Objeto',
              options: ['I laptop use.', 'I use a laptop.', 'Use I a laptop.', 'A laptop I use.'],
              correct: 1,
              explanation: '"I" = sujeito, "use" = verbo, "a laptop" = objeto. Ordem sempre SVO.'
            },
            {
              type: 'speak',
              sentence: 'I am a software developer.',
              translation: 'Eu sou um desenvolvedor de software.',
              tip: 'Pronuncie "developer" como "di-VEL-o-per". O stress é na segunda sílaba.'
            }
          ]
        },
        {
          id: 2,
          title: 'Verbo To Be',
          sub: 'I am, you are, she is...',
          exercises: [
            {
              type: 'grammar',
              title: 'O verbo To Be (ser/estar)',
              body: 'O verbo <strong>to be</strong> é o mais usado em inglês. Ele muda conforme o sujeito: <strong>I am</strong> · <strong>You/We/They are</strong> · <strong>He/She/It is</strong>',
              examples: [
                { en: 'I am a backend developer.', pt: 'Eu sou um desenvolvedor backend.' },
                { en: 'She is the tech lead.', pt: 'Ela é a tech lead.' },
                { en: 'The server is down.', pt: 'O servidor está fora do ar.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'meeting',
              phonetic: '/ˈmiːtɪŋ/',
              translation: 'reunião',
              example: 'We have a {meeting} at 10 AM.',
              tip: 'Dica: "stand-up meeting" ou só "stand-up" é a reunião diária de ~15 min.'
            },
            {
              type: 'flashcard',
              word: 'team',
              phonetic: '/tiːm/',
              translation: 'equipe / time',
              example: 'Our {team} ships features every two weeks.',
              tip: 'Dica: "team player" = alguém que trabalha bem em equipe.'
            },
            {
              type: 'listen',
              sentence: 'I am a software developer on the backend team.',
              hint: 'Sobre apresentação profissional'
            },
            {
              type: 'quiz',
              question: 'Como dizer "Ela é a tech lead"?',
              context: 'He/She/It → IS',
              options: ['She am the tech lead.', 'She are the tech lead.', 'She is the tech lead.', 'She be the tech lead.'],
              correct: 2,
              explanation: 'Com "she" sempre usamos "is". Nunca "am" ou "are" com she/he/it.'
            },
            {
              type: 'speak',
              sentence: 'Our team is working on a new feature.',
              translation: 'Nossa equipe está trabalhando em uma nova funcionalidade.',
              tip: 'Pronuncie "our" como "auer". Soa parecido com "hour".'
            }
          ]
        },
        {
          id: 3,
          title: 'Ações do Dia a Dia',
          sub: 'Simple Present e verbos de tech',
          exercises: [
            {
              type: 'grammar',
              title: 'Simple Present — rotinas e fatos',
              body: 'Use o Simple Present para ações rotineiras ou fatos. Com <strong>I/You/We/They</strong> use o verbo base. Com <strong>He/She/It</strong> adicione <strong>-s</strong> no verbo.',
              examples: [
                { en: 'I fix bugs every morning.', pt: 'Eu conserto bugs toda manhã.' },
                { en: 'She reviews pull requests.', pt: 'Ela revisa pull requests.' },
                { en: 'The CI runs automatically.', pt: 'O CI roda automaticamente.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'fix',
              phonetic: '/fɪks/',
              translation: 'consertar / corrigir',
              example: 'I need to {fix} this bug before the deploy.',
              tip: 'Dica: "hotfix" = correção urgente em produção.'
            },
            {
              type: 'flashcard',
              word: 'run',
              phonetic: '/rʌn/',
              translation: 'executar / rodar',
              example: '{Run} the tests before committing.',
              tip: 'Irregular no passado: run → ran. "I ran the tests."'
            },
            {
              type: 'flashcard',
              word: 'deploy',
              phonetic: '/dɪˈplɔɪ/',
              translation: 'fazer deploy / publicar',
              example: 'We {deploy} to production every Friday.',
              tip: 'Pronuncie como "di-PLOY". O stress é na segunda sílaba.'
            },
            {
              type: 'quiz',
              question: 'Como dizer "Ela executa os testes"?',
              context: 'He/She/It → verbo + s',
              options: ['She run the tests.', 'She runs the tests.', 'She running the tests.', 'She is runs the tests.'],
              correct: 1,
              explanation: 'Com "she" o verbo recebe -s: "runs". Simples!'
            },
            {
              type: 'speak',
              sentence: 'I fix bugs and run tests every day.',
              translation: 'Eu conserto bugs e rodo testes todo dia.',
              tip: 'Pronuncie "every" como "EV-ri" (3 sílabas, rápido).'
            }
          ]
        },
        {
          id: 4,
          title: 'Tempo e Prazos',
          sub: 'Deadlines, sprints e horas',
          exercises: [
            {
              type: 'grammar',
              title: 'Falando sobre tempo em inglês',
              body: 'Para dizer horas: <strong>at [hora]</strong>. Para prazos: <strong>by [data]</strong> = até. <strong>in [tempo]</strong> = daqui a. <strong>on [dia]</strong> = em (dia).',
              examples: [
                { en: 'The deploy is at 3 PM.', pt: 'O deploy é às 15h.' },
                { en: 'Finish it by Friday.', pt: 'Termine até sexta.' },
                { en: 'The sprint ends in two days.', pt: 'O sprint termina em dois dias.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'deadline',
              phonetic: '/ˈdedlaɪn/',
              translation: 'prazo / data limite',
              example: 'The {deadline} for this feature is next Monday.',
              tip: 'Expressão: "We missed the deadline." = Perdemos o prazo.'
            },
            {
              type: 'flashcard',
              word: 'sprint',
              phonetic: '/sprɪnt/',
              translation: 'sprint (ciclo de desenvolvimento)',
              example: 'This {sprint} ends on Friday.',
              tip: 'Um sprint geralmente dura 1–2 semanas no Scrum.'
            },
            {
              type: 'listen',
              sentence: 'The deadline is next Friday at five PM.',
              hint: 'Sobre prazo de entrega'
            },
            {
              type: 'quiz',
              question: 'Como dizer "A reunião é às 9h"?',
              context: 'Horários → at',
              options: ['The meeting is in 9 AM.', 'The meeting is on 9 AM.', 'The meeting is at 9 AM.', 'The meeting is by 9 AM.'],
              correct: 2,
              explanation: 'Para horários específicos sempre usamos "at": at 9 AM, at noon, at midnight.'
            },
            {
              type: 'speak',
              sentence: 'The sprint ends on Friday and the deadline is at noon.',
              translation: 'O sprint termina na sexta e o prazo é ao meio-dia.',
              tip: 'Pronuncie "Friday" como "FRAI-dei". Nunca esqueça o "y" no final.'
            }
          ]
        }
      ]
    },

    /* ═══════════════════════════════════════════
       LEVEL 2 — A2  Básico
    ═══════════════════════════════════════════ */
    {
      id: 2,
      code: 'A2',
      name: 'Básico',
      icon: '🔧',
      lessons: [
        {
          id: 5,
          title: 'Git & Version Control',
          sub: 'Commit, push, pull, merge...',
          exercises: [
            {
              type: 'grammar',
              title: 'Simple Past — o que você fez',
              body: 'Use o Simple Past para falar sobre o que aconteceu. Verbos regulares: adicione <strong>-ed</strong>. Irregulares: forme muda (find → found, make → made).',
              examples: [
                { en: 'I committed my changes.', pt: 'Eu fiz o commit das minhas mudanças.' },
                { en: 'She merged the branch.', pt: 'Ela fez o merge do branch.' },
                { en: 'We found a critical bug.', pt: 'Nós encontramos um bug crítico.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'commit',
              phonetic: '/kəˈmɪt/',
              translation: 'commit (salvar mudanças no git)',
              example: 'I {committed} all my changes with a clear message.',
              tip: 'Dica: bons commits têm mensagem no imperativo: "Fix login bug", não "Fixed login bug".'
            },
            {
              type: 'flashcard',
              word: 'branch',
              phonetic: '/bræntʃ/',
              translation: 'branch (ramificação do código)',
              example: 'Create a new {branch} for each feature.',
              tip: 'Expressão: "to branch off" = criar um branch a partir de outro.'
            },
            {
              type: 'flashcard',
              word: 'pull request',
              phonetic: '/pʊl rɪˈkwest/',
              translation: 'pull request (PR)',
              example: 'Submit a {pull request} when your feature is ready.',
              tip: 'Abreviação: PR. "Can you review my PR?" é muito comum no dia a dia.'
            },
            {
              type: 'listen',
              sentence: 'I pushed my changes to the feature branch and opened a pull request.',
              hint: 'Sobre o fluxo do Git'
            },
            {
              type: 'speak',
              sentence: 'I created a new branch and committed my code.',
              translation: 'Eu criei um novo branch e fiz o commit do meu código.',
              tip: 'Pronuncie "committed" como "co-MIT-id" — 3 sílabas.'
            }
          ]
        },
        {
          id: 6,
          title: 'Falando Sobre Código',
          sub: 'Present Continuous — o que está acontecendo agora',
          exercises: [
            {
              type: 'grammar',
              title: 'Present Continuous — ações em progresso',
              body: 'Use <strong>is/am/are + verbo-ing</strong> para falar sobre o que está acontecendo agora ou o que está em progresso neste período.',
              examples: [
                { en: 'I am working on a new feature.', pt: 'Estou trabalhando em uma nova funcionalidade.' },
                { en: 'The build is running.', pt: 'O build está rodando.' },
                { en: 'She is reviewing the code.', pt: 'Ela está revisando o código.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'refactor',
              phonetic: '/ˌriːˈfæktər/',
              translation: 'refatorar (melhorar código sem mudar comportamento)',
              example: 'We need to {refactor} this module — it\'s too complex.',
              tip: 'Dica: "technical debt" acumula quando você não refatora.'
            },
            {
              type: 'flashcard',
              word: 'debug',
              phonetic: '/ˌdiːˈbʌɡ/',
              translation: 'debugar / depurar',
              example: 'I\'ve been {debugging} this issue for two hours.',
              tip: 'Dica: "rubber duck debugging" = explicar o código a um pato de borracha para achar o bug.'
            },
            {
              type: 'quiz',
              question: 'Como dizer "Estou debugando o código"?',
              context: 'Present Continuous: am/is/are + verbo-ing',
              options: ['I debug the code.', 'I am debugging the code.', 'I debugs the code.', 'I was debug the code.'],
              correct: 1,
              explanation: '"am + debugging" = Present Continuous. Mostra que a ação está em andamento agora.'
            },
            {
              type: 'speak',
              sentence: 'I am working on a new feature and debugging an issue.',
              translation: 'Estou trabalhando em uma nova funcionalidade e debugando um problema.',
              tip: '"Working" — o "w" é silencioso. Soa como "WER-king".'
            }
          ]
        },
        {
          id: 7,
          title: 'Daily Stand-up',
          sub: 'Ontem, hoje e bloqueios',
          exercises: [
            {
              type: 'grammar',
              title: 'Futuro: will vs. going to',
              body: '<strong>Will</strong>: decisão tomada na hora, previsão. <strong>Going to</strong>: plano já decidido antes.\nNa prática do stand-up ambas são aceitas.',
              examples: [
                { en: 'I will fix the bug today.', pt: 'Vou consertar o bug hoje. (decidindo agora)' },
                { en: 'I am going to refactor the auth module.', pt: 'Vou refatorar o módulo de auth. (já planejado)' },
                { en: 'The deploy will happen at noon.', pt: 'O deploy vai acontecer ao meio-dia.' }
              ]
            },
            {
              type: 'grammar',
              title: 'Template do Stand-up em inglês',
              body: 'Use esta estrutura clássica:\n<strong>Yesterday</strong> I worked on...\n<strong>Today</strong> I will / I\'m going to...\n<strong>I\'m blocked by...</strong> / No blockers.',
              examples: [
                { en: 'Yesterday I finished the login API.', pt: 'Ontem eu terminei a API de login.' },
                { en: 'Today I will start the dashboard.', pt: 'Hoje vou começar o dashboard.' },
                { en: 'I\'m blocked by the design review.', pt: 'Estou bloqueado pela revisão de design.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'blocker',
              phonetic: '/ˈblɒkər/',
              translation: 'bloqueio / impedimento',
              example: 'I have a {blocker} — I\'m waiting for API credentials.',
              tip: '"No blockers" é uma frase muito comum no stand-up diário.'
            },
            {
              type: 'listen',
              sentence: 'Yesterday I worked on the authentication module. Today I will fix the failing tests. No blockers.',
              hint: 'Stand-up completo em inglês'
            },
            {
              type: 'speak',
              sentence: 'Today I am going to fix the failing tests and review two pull requests.',
              translation: 'Hoje vou consertar os testes falhando e revisar dois pull requests.',
              tip: '"Failing" = "FAIL-ing". Tests that fail = failing tests.'
            }
          ]
        },
        {
          id: 8,
          title: 'Pedindo Ajuda',
          sub: 'Como perguntar de forma educada',
          exercises: [
            {
              type: 'grammar',
              title: 'Fazendo perguntas em inglês',
              body: 'A estrutura é: <strong>Auxiliar + Sujeito + Verbo?</strong>. Para pedidos educados use <strong>Can / Could / Would you...</strong> — "Could" soa mais formal e educado.',
              examples: [
                { en: 'Can you help me with this?', pt: 'Você pode me ajudar com isso?' },
                { en: 'Could you review my PR?', pt: 'Poderia revisar meu PR? (mais educado)' },
                { en: 'What does this error mean?', pt: 'O que significa esse erro?' }
              ]
            },
            {
              type: 'flashcard',
              word: 'documentation',
              phonetic: '/ˌdɒkjʊmenˈteɪʃən/',
              translation: 'documentação',
              example: 'Have you checked the {documentation} for this library?',
              tip: 'Abreviação muito usada: "docs". "Read the docs" ou "RTFM" (leia o manual).'
            },
            {
              type: 'flashcard',
              word: 'issue',
              phonetic: '/ˈɪʃuː/',
              translation: 'problema / issue (ticket)',
              example: 'I opened an {issue} on GitHub to track this bug.',
              tip: '"Issue" pode ser tanto um problema quanto um ticket no GitHub/Jira.'
            },
            {
              type: 'listen',
              sentence: 'Could you help me understand this error? I\'ve been stuck for a while.',
              hint: 'Pedido de ajuda educado'
            },
            {
              type: 'quiz',
              question: 'Qual a forma MAIS educada de pedir uma revisão de código?',
              context: 'Can = pode, Could = poderia (mais formal)',
              options: [
                'Review my code!',
                'Can you review my code?',
                'Could you review my code when you have a moment?',
                'I need you to review my code.'
              ],
              correct: 2,
              explanation: '"Could you... when you have a moment?" é a forma mais educada. Usa "could" (condicional) e reconhece que a pessoa tem outras prioridades.'
            },
            {
              type: 'speak',
              sentence: 'Could you review my pull request? I think it\'s ready.',
              translation: 'Poderia revisar meu pull request? Acho que está pronto.',
              tip: '"Think" — o "th" soa como um "d/f" suave. Coloque a língua entre os dentes: "θɪŋk".'
            }
          ]
        }
      ]
    },

    /* ═══════════════════════════════════════════
       LEVEL 3 — B1  Intermediário
    ═══════════════════════════════════════════ */
    {
      id: 3,
      code: 'B1',
      name: 'Intermediário',
      icon: '⚡',
      lessons: [
        {
          id: 9,
          title: 'Code Review',
          sub: 'Sugestões e aprovações educadas',
          exercises: [
            {
              type: 'grammar',
              title: 'Modal verbs para sugestões',
              body: 'Em code reviews, use modais para não soar agressivo:\n<strong>Should</strong> = deveria (mais forte)\n<strong>Could</strong> = poderia (sugestão)\n<strong>Might want to</strong> = talvez queira (mais suave)',
              examples: [
                { en: 'This function should be split into two.', pt: 'Esta função deveria ser dividida em duas.' },
                { en: 'You could extract this into a helper.', pt: 'Você poderia extrair isso em um helper.' },
                { en: 'You might want to add error handling here.', pt: 'Talvez queira adicionar tratamento de erros aqui.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'LGTM',
              phonetic: '/el dʒiː tiː em/',
              translation: 'Looks Good To Me — aprovado',
              example: '{LGTM}! Great implementation, well tested.',
              tip: '"Approved" é a versão formal. "LGTM" é muito usada em times de tech informais.'
            },
            {
              type: 'flashcard',
              word: 'nit',
              phonetic: '/nɪt/',
              translation: 'detalhe pequeno / nitpick',
              example: '{Nit}: this variable name could be more descriptive.',
              tip: '"Nit:" no início de um comentário sinaliza que é algo pequeno, não bloqueante.'
            },
            {
              type: 'listen',
              sentence: 'This function is doing too much. It should be split into smaller, more focused pieces.',
              hint: 'Feedback de code review'
            },
            {
              type: 'quiz',
              question: 'Como dar feedback construtivo sem soar agressivo?',
              context: 'Prefira "could" / "might" a ordens diretas',
              options: [
                'This is wrong. Fix it.',
                'You must change this immediately.',
                'This could be improved by extracting it into a separate function.',
                'Why did you write it this way?'
              ],
              correct: 2,
              explanation: '"Could be improved" = sugestão, não crítica. Usar voz passiva e modais suaviza o feedback.'
            },
            {
              type: 'speak',
              sentence: 'I think this method could be refactored into two separate functions.',
              translation: 'Acho que esse método poderia ser refatorado em duas funções separadas.',
              tip: '"Refactored" — pronuncie "ri-FAK-tord". O stress é em "FAK".'
            }
          ]
        },
        {
          id: 10,
          title: 'Debug Mode',
          sub: 'Condicionais e investigação de bugs',
          exercises: [
            {
              type: 'grammar',
              title: 'First Conditional — situações reais',
              body: 'Use para situações possíveis e reais: <strong>If + Simple Present, will + verb</strong>.\nNo contexto de debugging é muito útil para descrever comportamentos.',
              examples: [
                { en: 'If the test fails, check the logs.', pt: 'Se o teste falhar, verifique os logs.' },
                { en: 'If you restart the server, it will work.', pt: 'Se você reiniciar o servidor, vai funcionar.' },
                { en: 'If the token is expired, the API will return 401.', pt: 'Se o token estiver expirado, a API vai retornar 401.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'root cause',
              phonetic: '/ruːt kɔːz/',
              translation: 'causa raiz',
              example: 'We need to find the {root cause} before fixing it.',
              tip: '"Root cause analysis" = RCA. Análise para achar a origem do problema.'
            },
            {
              type: 'flashcard',
              word: 'reproduce',
              phonetic: '/ˌriːprəˈdjuːs/',
              translation: 'reproduzir (o bug)',
              example: 'Can you {reproduce} this issue in a fresh environment?',
              tip: '"Can\'t reproduce" ou "Cannot repro" = bug que não consegue ser reproduzido.'
            },
            {
              type: 'flashcard',
              word: 'stack trace',
              phonetic: '/stæk treɪs/',
              translation: 'stack trace (rastro de erro)',
              example: 'The {stack trace} points to line 42 of auth.js.',
              tip: 'Dica: "look at the stack trace" é o primeiro passo para debugar qualquer erro.'
            },
            {
              type: 'listen',
              sentence: 'If you set the DEBUG environment variable to true, the issue should be easier to trace.',
              hint: 'Instrução de debugging'
            },
            {
              type: 'speak',
              sentence: 'I think the issue is in the authentication middleware. I will add some logs to trace it.',
              translation: 'Acho que o problema está no middleware de autenticação. Vou adicionar alguns logs para rastrear.',
              tip: '"Middleware" — pronuncie "MID-el-wair". Três sílabas.'
            }
          ]
        },
        {
          id: 11,
          title: 'Reuniões e Comunicação',
          sub: 'Voz passiva e vocabulário de meetings',
          exercises: [
            {
              type: 'grammar',
              title: 'Voz Passiva — descrever processos',
              body: 'A voz passiva é muito usada em tech para descrever processos sem focar em quem fez: <strong>sujeito + is/was/are + particípio</strong>.',
              examples: [
                { en: 'The PR was reviewed and merged.', pt: 'O PR foi revisado e feito o merge.' },
                { en: 'Tests are run automatically on each commit.', pt: 'Os testes são rodados automaticamente a cada commit.' },
                { en: 'The feature will be released next week.', pt: 'A funcionalidade será lançada na próxima semana.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'stakeholder',
              phonetic: '/ˈsteɪkˌhəʊldər/',
              translation: 'parte interessada / stakeholder',
              example: 'We need to align with {stakeholders} before the launch.',
              tip: 'Dica: "to align" = alinhar expectativas. "Are we aligned?" = estamos na mesma página?'
            },
            {
              type: 'flashcard',
              word: 'agenda',
              phonetic: '/əˈdʒendə/',
              translation: 'pauta / agenda da reunião',
              example: 'Can someone share the meeting {agenda} in advance?',
              tip: '"Heads up" = aviso antecipado. "Heads up: the meeting was moved to 3 PM."'
            },
            {
              type: 'listen',
              sentence: 'The feature was deployed to production last night and is being monitored by the team.',
              hint: 'Update de produto em reunião'
            },
            {
              type: 'quiz',
              question: 'Como dizer "A funcionalidade foi lançada" usando voz passiva?',
              context: 'Sujeito + was/were + particípio passado',
              options: [
                'The feature launched.',
                'We launched the feature.',
                'The feature was launched.',
                'The feature is launching.'
              ],
              correct: 2,
              explanation: '"Was launched" = voz passiva no passado. Quem lançou não é mencionado.'
            },
            {
              type: 'speak',
              sentence: 'The bug was fixed and the patch was deployed to all environments.',
              translation: 'O bug foi corrigido e o patch foi feito deploy em todos os ambientes.',
              tip: '"Patch" rima com "catch". Pronuncie "PÆTƩ".'
            }
          ]
        },
        {
          id: 12,
          title: 'Escrita Técnica',
          sub: 'Artigos, tickets e comentários de código',
          exercises: [
            {
              type: 'grammar',
              title: 'Artigos: a / an / the',
              body: '<strong>A/An</strong> = artigo indefinido (qualquer um). <strong>The</strong> = artigo definido (específico).\nUse <strong>an</strong> antes de sons de vogal: an API, an error, an issue.',
              examples: [
                { en: 'I found a bug.', pt: 'Encontrei um bug. (qualquer bug)' },
                { en: 'I fixed the bug you reported.', pt: 'Corrigi o bug que você reportou. (bug específico)' },
                { en: 'We need an API key to access it.', pt: 'Precisamos de uma chave de API para acessar.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'workaround',
              phonetic: '/ˈwɜːkəraʊnd/',
              translation: 'contorno / solução alternativa temporária',
              example: 'This is a {workaround} until we fix the root cause.',
              tip: 'Diferente de "fix" (solução definitiva). Workaround = gambiarra elegante.'
            },
            {
              type: 'flashcard',
              word: 'edge case',
              phonetic: '/edʒ keɪs/',
              translation: 'caso extremo / situação limite',
              example: 'We missed an {edge case} where the user has no profile photo.',
              tip: '"Corner case" é sinônimo. São situações raras mas que precisam ser tratadas.'
            },
            {
              type: 'listen',
              sentence: 'Please update the README with the new environment variables and an example configuration.',
              hint: 'Tarefa de documentação'
            },
            {
              type: 'speak',
              sentence: 'I found an edge case where the API returns an empty array instead of an error.',
              translation: 'Encontrei um caso extremo onde a API retorna um array vazio em vez de um erro.',
              tip: '"Array" — pronuncie como "uh-RAY". O stress é na segunda sílaba.'
            }
          ]
        }
      ]
    },

    /* ═══════════════════════════════════════════
       LEVEL 4 — B2  Avançado-Intermediário
    ═══════════════════════════════════════════ */
    {
      id: 4,
      code: 'B2',
      name: 'Avançado-Int.',
      icon: '🚀',
      lessons: [
        {
          id: 13,
          title: 'System Design',
          sub: 'Discutindo arquitetura em inglês',
          exercises: [
            {
              type: 'grammar',
              title: 'Hedging Language — falar com cautela',
              body: 'Em discussões técnicas, expressões de cautela mostram maturidade: <strong>might, could, tends to, it\'s worth considering, there\'s a risk that</strong>.',
              examples: [
                { en: 'This approach might cause bottlenecks at scale.', pt: 'Essa abordagem pode causar gargalos em escala.' },
                { en: 'It\'s worth considering a caching layer here.', pt: 'Vale considerar uma camada de cache aqui.' },
                { en: 'There\'s a risk that this won\'t scale beyond 10K users.', pt: 'Há um risco de que isso não escale além de 10K usuários.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'scalability',
              phonetic: '/ˌskeɪləˈbɪlɪti/',
              translation: 'escalabilidade',
              example: '{Scalability} is a concern with this monolithic approach.',
              tip: 'Adjetivo: "scalable". "Is this solution scalable?" = Essa solução é escalável?'
            },
            {
              type: 'flashcard',
              word: 'bottleneck',
              phonetic: '/ˈbɒtlnek/',
              translation: 'gargalo (ponto de limite de desempenho)',
              example: 'The database is the main {bottleneck} in our current setup.',
              tip: 'Literalmente "pescoço de garrafa". Onde o fluxo fica mais lento.'
            },
            {
              type: 'flashcard',
              word: 'trade-off',
              phonetic: '/ˈtreɪdɒf/',
              translation: 'trade-off / compensação (ganhar em algo, perder em outro)',
              example: 'There\'s always a {trade-off} between consistency and availability.',
              tip: 'CAP theorem: qualquer sistema distribuído enfrenta trade-offs entre Consistency, Availability, Partition tolerance.'
            },
            {
              type: 'listen',
              sentence: 'The current architecture might not scale beyond a million users without significant changes to the database layer.',
              hint: 'Discussão de arquitetura e limitações'
            },
            {
              type: 'speak',
              sentence: 'I think we should consider using a message queue to decouple the services and improve scalability.',
              translation: 'Acho que deveríamos considerar usar uma fila de mensagens para desacoplar os serviços e melhorar a escalabilidade.',
              tip: '"Decouple" = "di-CUP-el". Separar componentes para reduzir dependência.'
            }
          ]
        },
        {
          id: 14,
          title: 'Phrasal Verbs em Tech',
          sub: 'Os verbos compostos mais usados por devs',
          exercises: [
            {
              type: 'grammar',
              title: 'Phrasal Verbs — verbo + partícula',
              body: 'Phrasal verbs = verbo + preposição/advérbio. O significado muda completamente. Em tech eles são muito frequentes em conversas informais e documentação.',
              examples: [
                { en: 'We need to set up the CI/CD pipeline.', pt: 'Precisamos configurar o pipeline de CI/CD.' },
                { en: 'The server went down at midnight.', pt: 'O servidor caiu à meia-noite.' },
                { en: 'I will look into this issue tomorrow.', pt: 'Vou investigar esse problema amanhã.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'set up',
              phonetic: '/set ʌp/',
              translation: 'configurar / montar / instalar',
              example: 'Can you {set up} the local environment for the new developer?',
              tip: '"Setup" (substantivo) vs "set up" (verbo): "The setup took one hour." / "Set up the app."'
            },
            {
              type: 'flashcard',
              word: 'roll out',
              phonetic: '/rəʊl aʊt/',
              translation: 'lançar gradualmente / fazer rollout',
              example: 'We\'ll {roll out} the new feature to 10% of users first.',
              tip: 'Rollout gradual = feature flag + % de usuários. Reduz risco de incidentes.'
            },
            {
              type: 'flashcard',
              word: 'run into',
              phonetic: '/rʌn ɪntʊ/',
              translation: 'encontrar um problema / se deparar com',
              example: 'I {ran into} a weird race condition in the tests.',
              tip: '"Ran into" = passado de "run into". "I ran into a bug" = me deparei com um bug.'
            },
            {
              type: 'quiz',
              question: '"The server went down" significa:',
              context: '"go down" = baixar, cair',
              options: [
                'O servidor foi atualizado.',
                'O servidor ficou mais lento.',
                'O servidor parou / caiu.',
                'O servidor reiniciou.'
              ],
              correct: 2,
              explanation: '"Go down" = parar de funcionar. "The site is down" = o site está fora do ar.'
            },
            {
              type: 'speak',
              sentence: 'I ran into a problem while setting up the CI pipeline. I will look into it today.',
              translation: 'Me deparei com um problema ao configurar o pipeline de CI. Vou investigar hoje.',
              tip: '"Pipeline" — pronuncie "PIPE-line". Duas sílabas claras.'
            }
          ]
        },
        {
          id: 15,
          title: 'Apresentações e Demos',
          sub: 'Guiar alguém por uma feature ou arquitetura',
          exercises: [
            {
              type: 'grammar',
              title: 'Signposting — guiar a audiência',
              body: 'Em apresentações técnicas, use palavras de sinalização para organizar o discurso e manter a audiência orientada.',
              examples: [
                { en: 'Let me walk you through the architecture.', pt: 'Deixa eu te guiar pela arquitetura.' },
                { en: 'As you can see here, the latency dropped by 40%.', pt: 'Como você pode ver aqui, a latência caiu 40%.' },
                { en: 'Moving on to the next part...', pt: 'Avançando para a próxima parte...' }
              ]
            },
            {
              type: 'flashcard',
              word: 'walk through',
              phonetic: '/wɔːk θruː/',
              translation: 'percorrer / guiar passo a passo',
              example: 'Let me {walk you through} the deployment process.',
              tip: '"Walkthrough" (substantivo): "Here\'s a walkthrough of the new feature."'
            },
            {
              type: 'flashcard',
              word: 'overhead',
              phonetic: '/ˌəʊvəˈhed/',
              translation: 'overhead / custo adicional (processamento, complexidade)',
              example: 'Adding a new service introduces operational {overhead}.',
              tip: 'Não confunda com "overhead" = céu (English). Em tech = custo adicional de performance ou operação.'
            },
            {
              type: 'listen',
              sentence: 'As you can see in this diagram, the request goes through three services before reaching the database.',
              hint: 'Explicação de arquitetura em uma apresentação'
            },
            {
              type: 'speak',
              sentence: 'Let me walk you through how this feature works and the trade-offs we considered.',
              translation: 'Deixa eu te guiar por como essa funcionalidade funciona e os trade-offs que consideramos.',
              tip: '"Walk you through" — o "th" em "through" soa como "θruː". Língua entre os dentes.'
            }
          ]
        },
        {
          id: 16,
          title: 'Negociação e Persuasão',
          sub: 'Discordar e persuadir com elegância',
          exercises: [
            {
              type: 'grammar',
              title: 'Discordar educadamente em inglês',
              body: 'Discordar diretamente ("You\'re wrong") soa agressivo. Use estas estruturas para discordar com elegância e manter a relação profissional.',
              examples: [
                { en: 'I see your point, but I\'m concerned about...', pt: 'Entendo seu ponto, mas estou preocupado com...' },
                { en: 'That\'s a valid concern. What if we tried...?', pt: 'É uma preocupação válida. E se tentássemos...?' },
                { en: 'I understand the approach, however...', pt: 'Entendo a abordagem, porém...' }
              ]
            },
            {
              type: 'flashcard',
              word: 'scope creep',
              phonetic: '/skəʊp kriːp/',
              translation: 'expansão não planejada do escopo',
              example: 'Adding this new feature now would cause {scope creep}.',
              tip: '"Creep" = rastejante/lento. O escopo "rasteija" para além do combinado.'
            },
            {
              type: 'flashcard',
              word: 'pragmatic',
              phonetic: '/præɡˈmætɪk/',
              translation: 'pragmático / focado no que funciona na prática',
              example: 'Let\'s be {pragmatic} — the perfect solution can wait.',
              tip: '"Perfect is the enemy of good" = O perfeito é inimigo do bom. Pragmatismo em tech.'
            },
            {
              type: 'listen',
              sentence: 'I understand your concern about performance, however I think we should prioritize shipping first and optimize later.',
              hint: 'Discordância técnica respeitosa'
            },
            {
              type: 'speak',
              sentence: 'I see your point, but what if we implemented this incrementally to reduce risk?',
              translation: 'Entendo seu ponto, mas e se implementássemos isso incrementalmente para reduzir o risco?',
              tip: '"Incrementally" = "in-kre-MEN-tal-ee". 5 sílabas. O stress é em "MEN".'
            }
          ]
        }
      ]
    },

    /* ═══════════════════════════════════════════
       LEVEL 5 — C1  Avançado
    ═══════════════════════════════════════════ */
    {
      id: 5,
      code: 'C1',
      name: 'Avançado',
      icon: '🏆',
      lessons: [
        {
          id: 17,
          title: 'Expressões Nativas de Tech',
          sub: 'Falar como um dev nativo',
          exercises: [
            {
              type: 'grammar',
              title: 'Idioms de Tech — o que devs nativos dizem',
              body: 'Expressões idiomáticas são combinações de palavras cujo significado não é literal. Em tech, elas aparecem o tempo todo em conversas e Slack.',
              examples: [
                { en: '"Under the hood" — how it works internally.', pt: '"Por baixo dos panos" — como funciona internamente.' },
                { en: '"Ship it" — release / deploy the feature.', pt: '"Joga pro ar" — lança / faz deploy.' },
                { en: '"On the fly" — dynamically, in real time.', pt: '"Dinamicamente / em tempo real."' }
              ]
            },
            {
              type: 'flashcard',
              word: 'under the hood',
              phonetic: '/ˈʌndər ðə hʊd/',
              translation: 'por baixo dos panos / internamente',
              example: '{Under the hood}, this library uses WebSockets for real-time updates.',
              tip: 'Vem do capô do carro. "Under the hood" = o que está escondido, mas faz tudo funcionar.'
            },
            {
              type: 'flashcard',
              word: 'ship it',
              phonetic: '/ʃɪp ɪt/',
              translation: 'lança! / faz deploy! / publica!',
              example: 'The feature looks great. Let\'s {ship it}!',
              tip: 'Filosofia: "If it\'s good enough, ship it and iterate." Melhor do que esperar a perfeição.'
            },
            {
              type: 'flashcard',
              word: 'pain point',
              phonetic: '/peɪn pɔɪnt/',
              translation: 'ponto de dor / maior problema do usuário',
              example: 'The main {pain point} for users is the slow onboarding flow.',
              tip: '"Pain points" são o foco de product discovery. O que mais frustra o usuário?'
            },
            {
              type: 'listen',
              sentence: 'Under the hood, this abstraction uses a connection pool to avoid opening a new database connection on every request.',
              hint: 'Explicação técnica com idiom'
            },
            {
              type: 'speak',
              sentence: 'The feature is good enough to ship. We can iterate based on user feedback.',
              translation: 'A funcionalidade está boa o suficiente para lançar. Podemos iterar com base no feedback dos usuários.',
              tip: '"Iterate" = "IT-er-ate". 3 sílabas. Processo de melhorar continuamente.'
            }
          ]
        },
        {
          id: 18,
          title: 'Escrita Técnica Avançada',
          sub: 'Documentar como um profissional',
          exercises: [
            {
              type: 'grammar',
              title: 'Voz passiva em documentação técnica',
              body: 'Documentação técnica quase sempre usa voz passiva. Isso soa mais formal e neutro — não importa quem faz, mas o que acontece.',
              examples: [
                { en: 'The request is validated before processing.', pt: 'A requisição é validada antes do processamento.' },
                { en: 'An error will be thrown if the token is expired.', pt: 'Um erro será lançado se o token estiver expirado.' },
                { en: 'This method has been deprecated in v3.0.', pt: 'Esse método foi deprecado na v3.0.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'deprecate',
              phonetic: '/ˈdeprəkeɪt/',
              translation: 'deprecar (marcar como obsoleto)',
              example: 'This endpoint will be {deprecated} in the next major version.',
              tip: '"@deprecated" é a anotação comum em código. Avisa que algo será removido em breve.'
            },
            {
              type: 'flashcard',
              word: 'breaking change',
              phonetic: '/ˈbreɪkɪŋ tʃeɪndʒ/',
              translation: 'mudança que quebra compatibilidade',
              example: 'Renaming this parameter is a {breaking change} for existing users.',
              tip: 'Changelog entries: "BREAKING CHANGE: ..." = código dos consumidores pode quebrar.'
            },
            {
              type: 'listen',
              sentence: 'The authentication token must be included in the Authorization header of all API requests.',
              hint: 'Documentação de API'
            },
            {
              type: 'quiz',
              question: 'Qual frase está corretamente escrita para documentação técnica?',
              context: 'Prefira voz passiva e linguagem clara',
              options: [
                'You must call this before doing anything else.',
                'This function must be called before initializing the module.',
                'We call this function first.',
                'Calling this function happens first.'
              ],
              correct: 1,
              explanation: 'Documentação técnica prefere voz passiva e não usa "you" ou "we" — foca no sistema, não no usuário.'
            },
            {
              type: 'speak',
              sentence: 'This method will be deprecated in the next major release. Migrate to the new API before version 4.0.',
              translation: 'Esse método será deprecado no próximo lançamento principal. Migre para a nova API antes da versão 4.0.',
              tip: '"Migrate" = "MY-grate". O stress é na primeira sílaba.'
            }
          ]
        },
        {
          id: 19,
          title: 'Arquitetura Avançada',
          sub: 'Discussões de alto nível em inglês',
          exercises: [
            {
              type: 'grammar',
              title: 'Expressando probabilidade e incerteza',
              body: 'Em discussões de arquitetura, demonstre pensamento crítico usando diferentes graus de certeza:\n<strong>High:</strong> will, is going to\n<strong>Medium:</strong> likely to, should\n<strong>Low:</strong> might, could, may',
              examples: [
                { en: 'This is likely to cause issues at scale.', pt: 'Isso provavelmente vai causar problemas em escala.' },
                { en: 'Moving to microservices could increase our deployment complexity.', pt: 'Migrar para microsserviços pode aumentar a complexidade do deploy.' },
                { en: 'There\'s a chance this won\'t work in distributed environments.', pt: 'Há uma chance de que isso não funcione em ambientes distribuídos.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'eventual consistency',
              phonetic: '/ɪˈventʃʊəl kənˈsɪstənsi/',
              translation: 'consistência eventual',
              example: 'With this distributed setup, we\'ll have {eventual consistency}.',
              tip: 'CAP Theorem: em sistemas distribuídos, "eventual consistency" = dados se sincronizam eventualmente, não imediatamente.'
            },
            {
              type: 'flashcard',
              word: 'monolith',
              phonetic: '/ˈmɒnəlɪθ/',
              translation: 'monolito (aplicação toda em um só serviço)',
              example: 'Our {monolith} is getting too large — time to extract some services.',
              tip: '"The Majestic Monolith" — termo carinhoso. Monolitos bem-feitos escalam muito bem.'
            },
            {
              type: 'listen',
              sentence: 'Moving to a microservices architecture would significantly increase our operational overhead and deployment complexity.',
              hint: 'Argumento contra microsserviços precipitados'
            },
            {
              type: 'speak',
              sentence: 'I think the monolith is still the right choice for now, but we should design it to be modular so we can extract services later.',
              translation: 'Acho que o monolito ainda é a escolha certa agora, mas devemos desenhá-lo de forma modular para que possamos extrair serviços depois.',
              tip: '"Modular" = "MOD-ju-ler". Projetado para ser dividido em partes independentes.'
            }
          ]
        },
        {
          id: 20,
          title: 'Excelência Profissional',
          sub: 'Comunicação nuançada e dívida técnica',
          exercises: [
            {
              type: 'grammar',
              title: 'Linguagem nuançada — suavizar e enfatizar',
              body: '<strong>Suavizar:</strong> "It might be worth...", "Perhaps we could...", "I wonder if..."\n<strong>Enfatizar:</strong> "The key thing is...", "What\'s critical here is...", "Above all..."',
              examples: [
                { en: 'It might be worth revisiting this decision.', pt: 'Talvez valha a pena revisitar essa decisão.' },
                { en: 'What\'s critical here is data consistency.', pt: 'O que é crítico aqui é a consistência dos dados.' },
                { en: 'Above all, we need to ensure reliability.', pt: 'Acima de tudo, precisamos garantir a confiabilidade.' }
              ]
            },
            {
              type: 'flashcard',
              word: 'technical debt',
              phonetic: '/ˈteknɪkəl det/',
              translation: 'dívida técnica',
              example: 'We\'re accumulating {technical debt} by skipping tests.',
              tip: 'Cunhado por Ward Cunningham. Cada atalho hoje = juros no futuro. Precisa ser "pago" via refactoring.'
            },
            {
              type: 'flashcard',
              word: 'iterate',
              phonetic: '/ˈɪtəreɪt/',
              translation: 'iterar / melhorar continuamente',
              example: 'Let\'s ship a simple version and {iterate} based on feedback.',
              tip: '"Iterative development" = desenvolvimento em ciclos curtos com feedback contínuo. Base do Agile.'
            },
            {
              type: 'listen',
              sentence: 'I think the key issue here is that we\'re optimizing for developer experience when we should be focusing on user retention.',
              hint: 'Observação crítica em uma discussão de produto'
            },
            {
              type: 'speak',
              sentence: 'While I appreciate the elegance of that solution, I\'m concerned about the maintenance burden it introduces.',
              translation: 'Embora eu aprecie a elegância dessa solução, estou preocupado com o ônus de manutenção que ela introduz.',
              tip: '"Maintenance burden" = fardo de manutenção. Soluções elegantes às vezes são difíceis de manter.'
            }
          ]
        }
      ]
    }
  ]
};
