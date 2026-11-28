/**
 * A FLORESTA.EXE - ULTRA-REALISTIC FOREST ENGINE (MVC)
 * Desenvolvido para rodar 100% nativo via file://, servidor HTTP ou GDevelop 5.
 */

(function () {
  "use strict";

  /* ==========================================================================
     1. MODEL: ESTADO, DADOS, SIMULAÇÃO E LORE DA CREEPYPASTA
     ========================================================================== */

  const ERAS = {
    0: {
      id: 0,
      name: "Floresta Hostil Primitiva",
      description: "Centopeias albinas gigantes, predadores anômalos e girafas azuis carnívoras caçando entre as árvores.",
      minYears: 0,
      banner: "Setor 0: Terra Selvagem Primordial Inexplorada"
    },
    1: {
      id: 1,
      name: "Primeiros Refugiados & Pânico",
      description: "Sobreviventes importados tentam se abrigar em troncos ocos, aterrorizados pelos rugidos noturnos.",
      minYears: 2,
      banner: "Setor 1: Pânico dos Pioneiros & Fuga das Feras"
    },
    2: {
      id: 2,
      name: "A Noite da Fogueira Sagrada",
      description: "A descoberta do fogo une os sobreviventes. Erguem a grande fogueira central para afastar as feras.",
      minYears: 10,
      banner: "Setor 2: Santuário da Fogueira Central"
    },
    3: {
      id: 3,
      name: "O Culto da Lente Divina",
      description: "A câmera é reconhecida como o 'Olho dos Deuses'. Rituais diários com oferendas de carne diante da lente.",
      minYears: 35,
      banner: "Setor 3: Altar Sagrado da Lente Onisciente"
    },
    4: {
      id: 4,
      name: "Idade Megalítica (Stonehenge)",
      description: "Gigantescos monólitos de pedra esculpida erguidos em anel sagrado em torno da câmera, com runas de seiva.",
      minYears: 90,
      banner: "Setor 4: Círculo Sagrado dos Monólitos Rúnicos"
    },
    5: {
      id: 5,
      name: "A Revolução Agrícola & Forjas de Bronze",
      description: "Impulsionada por agrônomos e engenheiros: irrigação, cultivo de grãos alienígenas e primeiras armas de bronze.",
      minYears: 220,
      banner: "Setor 5: Aldeias Fortificadas & Metalurgia do Bronze"
    },
    6: {
      id: 6,
      name: "A Grande Domesticação das Girafas Azuis",
      description: "As bizarras girafas azuis carnívoras são domadas com arreios de bronze, tornando-se montarias de carga e guerra.",
      minYears: 500,
      banner: "Setor 6: Cavalaria de Montaria das Girafas Azuis"
    },
    7: {
      id: 7,
      name: "Feudalismo & Guerra das Facções",
      description: "Cisão política entre clãs corporativos rivais. Conflitos territoriais por água pura e florestas de caça.",
      minYears: 900,
      banner: "Setor 7: Guerra Civil dos Três Reinos Feudais"
    },
    8: {
      id: 8,
      name: "O Império da Torre Dourada",
      description: "Unificação sob o estandarte negro. Ereção de grandes muralhas de pedra e da majestosa Torre Dourada central.",
      minYears: 1500,
      banner: "Setor 8: Império Absoluto da Torre Dourada"
    },
    9: {
      id: 9,
      name: "Renascença & Re-descoberta Científica",
      description: "Redescoberta dos manuscritos deixados pelos engenheiros. Invenção da imprensa rústica, polias e óptica.",
      minYears: 2200,
      banner: "Setor 9: Cidadela dos Eruditos & Academias"
    },
    10: {
      id: 10,
      name: "Complexo Industrial & Bunker Militar Ômega",
      description: "A câmera é cercada por um bunker militar de concreto armado. Cientistas com trajes de laboratório estudam o feed.",
      minYears: 2900,
      banner: "Setor 10: Instalação Militar de Contenção Ômega"
    },
    11: {
      id: 11,
      name: "Holocausto Atômico & Inverno de Cinzas",
      description: "Guerra nuclear global. Detonações em cadeia, cogumelos atômicos e chuva perpétua de cinzas radioativas.",
      minYears: 3500,
      banner: "Setor 11: Fallout Radioativo & Cinzas da Humanidade"
    },
    12: {
      id: 12,
      name: "A Utopia Cósmica & A Ascensão Eterna",
      description: "A floresta se regenera milagrosamente; civilização transcendente pós-humana com arranha-céus de cristal e bases lunares.",
      minYears: 4200,
      banner: "Setor 12: Utopia Cósmica dos Transcendentes"
    }
  };

  const WEATHERS = {
    MIST: { id: "MIST", name: "Névoa Úmida & Raios de Luz", fogDensity: 0.35, lightRayIntensity: 0.8 },
    PURPLE_RAIN: { id: "PURPLE_RAIN", name: "Chuva Púrpura Corrosiva", fogDensity: 0.55, lightRayIntensity: 0.2 },
    FIRE: { id: "FIRE", name: "Incêndio Florestal Cíclico", fogDensity: 0.7, lightRayIntensity: 0.1 },
    NIGHT: { id: "NIGHT", name: "Noite & Lua Alaranjada", fogDensity: 0.45, lightRayIntensity: 0.4 },
    ASH: { id: "ASH", name: "Tempestade de Cinzas Nucleares", fogDensity: 0.8, lightRayIntensity: 0.05 },
    AURORA: { id: "AURORA", name: "Aurora Celestial & Bioluminescência", fogDensity: 0.25, lightRayIntensity: 0.9 }
  };

  function generate250Employees() {
    const list = [
      {
        id: "emp_wilson",
        name: "Sam Wilson (VOCÊ)",
        role: "Técnico Administrativo / Narrador",
        department: "Administração",
        notes: "Sozinho no 50º andar... pular da janela ou cruzar o portal para a floresta?",
        status: "OFFICE",
        yearsInForest: 0,
        age: 29,
        trauma: "Luto profundo",
        isSpecialist: false,
        isSelf: true
      },
      {
        id: "emp_jennifer",
        name: "Jennifer Norman",
        role: "Analista de RH Sênior",
        department: "Recursos Humanos",
        notes: "Zombava de Wilson com desprezo e abriu queixa anônima sobre higiene.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 28,
        trauma: "Nenhum",
        isSpecialist: false
      },
      {
        id: "emp_thomas",
        name: "Thomas Westminster",
        role: "Gerente Comercial",
        department: "Vendas",
        notes: "Colega arrogante que zombava dos funcionários técnicos.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 34,
        trauma: "Nenhum",
        isSpecialist: false
      },
      {
        id: "emp_marta",
        name: "Marta Vance (Chefe)",
        role: "Diretora de Operações",
        department: "Diretoria",
        notes: "Negou dispensa a Wilson no enterro de sua mãe falecida.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 49,
        trauma: "Nenhum",
        isSpecialist: false
      },
      {
        id: "emp_helena",
        name: "Dra. Helena Reis",
        role: "Médica Corporativa",
        department: "Saúde & Segurança",
        notes: "Especialista em saúde. Desenvolve tratamentos e previne pestes na floresta.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 42,
        trauma: "Nenhum",
        isSpecialist: true
      },
      {
        id: "emp_carlos",
        name: "Eng. Carlos Drumond",
        role: "Engenheiro Estrutural",
        department: "Engenharia",
        notes: "Engenheiro sênior. Constrói defesas, aquedutos e forjas metálicas.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 46,
        trauma: "Nenhum",
        isSpecialist: true
      },
      {
        id: "emp_roberto",
        name: "Roberto Silva",
        role: "Zelador (Ex-Dentista)",
        department: "Facilities",
        notes: "Cirurgião-dentista em seu país natal. Aumenta a longevidade da tribo.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 53,
        trauma: "Nenhum",
        isSpecialist: true
      },
      {
        id: "emp_salvador",
        name: "Salvador (Inácio González)",
        role: "Supervisor de TI",
        department: "Tecnologia",
        notes: "Chamou o software de 'joguinho idiota' momentos antes de sumir.",
        status: "OFFICE",
        yearsInForest: 0,
        age: 37,
        trauma: "Nenhum",
        isSpecialist: false
      }
    ];

    const firstNames = [
      "Lucas", "Beatriz", "Rodrigo", "Camila", "Mateus", "Larissa", "Eduardo", "Juliana",
      "Thiago", "Fernanda", "Gabriel", "Mariana", "Felipe", "Aline", "Rafael", "Patricia",
      "Bruno", "Renata", "Gustavo", "Carolina", "Leonardo", "Vanessa", "Diego", "Amanda",
      "Marcelo", "Bianca", "Alexandre", "Tatiane", "Daniel", "Priscila", "Caio", "Leticia",
      "Andre", "Luana", "Vinicius", "Carla", "Guilherme", "Sabrina", "Danilo", "Jessica",
      "Igor", "Talita", "Murilo", "Debora", "Fabio", "Bruna", "Leandro", "Monique", "Vitor", "Natalia",
      "Ricardo", "Luciana", "Henrique", "Renato", "Clarissa", "Otavio", "Claudia", "Samuel", "Heloisa", "Arthur"
    ];

    const lastNames = [
      "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira",
      "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida", "Lopes",
      "Soares", "Fernandes", "Vieira", "Barbosa", "Rocha", "Dias", "Nascimento", "Andrade",
      "Moreira", "Nunes", "Marques", "Machado", "Mendes", "Freitas", "Cardoso", "Ramos",
      "Gonçalves", "Santana", "Teixeira", "Moura", "Cavalcanti", "Castro", "Borges", "Pinheiro",
      "Fontes", "Guimarães", "Azevedo", "Campos", "Barros", "Siqueira", "Dantas", "Pacheco"
    ];

    const jobs = [
      { role: "Desenvolvedor Backend Pleno", dept: "Tecnologia", spec: true, note: "Especialista em lógica e algoritmos computacionais" },
      { role: "Desenvolvedora Frontend", dept: "Tecnologia", spec: false, note: "Criava interfaces no 50º andar" },
      { role: "Arquiteto de Nuvem & Infra", dept: "Tecnologia", spec: true, note: "Planeja redes e sistemas complexos" },
      { role: "Engenheiro de Dados", dept: "Tecnologia", spec: true, note: "Especialista em otimização e organização" },
      { role: "Analista de Cibersegurança", dept: "Tecnologia", spec: true, note: "Especialista em detecção de anomalias e defesas" },
      { role: "Técnico de Suporte N2", dept: "Tecnologia", spec: false, note: "Consertava placas-mãe e fiação do escritório" },
      { role: "DBA / Administrador de Banco", dept: "Tecnologia", spec: true, note: "Conhece catalogação de registros ancestrais" },
      { role: "Psicóloga Organizacional", dept: "Recursos Humanos", spec: true, note: "Mantém a serenidade e a sanidade em momentos de crise" },
      { role: "Analista de Recrutamento", dept: "Recursos Humanos", spec: false, note: "Avaliador de perfis e personalidades" },
      { role: "Assistente de Folha de Pagamento", dept: "Recursos Humanos", spec: false, note: "Sempre pontual com planilhas e prazos" },
      { role: "Coordenador de Treinamentos", dept: "Recursos Humanos", spec: false, note: "Ensinava rotinas para novatos da empresa" },
      { role: "Médico Clínico Geral", dept: "Saúde & Segurança", spec: true, note: "Diagnostica febres, picadas e infecções" },
      { role: "Enfermeira Chefe do Trabalho", dept: "Saúde & Segurança", spec: true, note: "Especialista em suturas e esterilização de feridas" },
      { role: "Técnico em Segurança do Trabalho", dept: "Saúde & Segurança", spec: true, note: "Evita desabamentos e acidentes com ferramentas" },
      { role: "Bióloga & Pesquisadora de Campo", dept: "Pesquisa & Desenv.", spec: true, note: "Identifica cogumelos venenosos e frutos nutritivos" },
      { role: "Bioquímico Farmacêutico", dept: "Pesquisa & Desenv.", spec: true, note: "Cria antídotos a partir da seiva das árvores" },
      { role: "Engenheiro Agrônomo", dept: "Pesquisa & Desenv.", spec: true, note: "Técnicas agrícolas de irrigação e plantio" },
      { role: "Engenheiro Metalúrgico", dept: "Engenharia", spec: true, note: "Fundição de bronze, ferro e ligas resistentes" },
      { role: "Engenheiro Hidráulico", dept: "Engenharia", spec: true, note: "Canalização de água limpa e aquedutos" },
      { role: "Engenheiro de Automação", dept: "Engenharia", spec: true, note: "Criação de armadilhas mecânicas e engrenagens" },
      { role: "Contador Fiscal", dept: "Finanças", spec: false, note: "Rigoroso com estoques e divisão de rações" },
      { role: "Analista de Faturamento", dept: "Finanças", spec: false, note: "Trabalhava 12 horas por dia sem reclamar" },
      { role: "Auditor Interno de Riscos", dept: "Finanças", spec: false, note: "Sempre desconfiado de qualquer anomalia" },
      { role: "Advogada Trabalhista", dept: "Jurídico", spec: false, note: "Excelente em negociações pacíficas entre pessoas" },
      { role: "Consultor de Contratos", dept: "Jurídico", spec: false, note: "Documenta leis e códigos de convivência" },
      { role: "Designer de Produto", dept: "Marketing", spec: false, note: "Desenha armas, tecidos e ferramentas ergonômicas" },
      { role: "Estrategista de Marca", dept: "Marketing", spec: false, note: "Criava os slogans corporativos" },
      { role: "Analista de Mídias Sociais", dept: "Marketing", spec: false, note: "Passava o dia olhando para a tela do celular" },
      { role: "Gerente de Logística", dept: "Operações", spec: true, note: "Domínio de rotas e transporte de suprimentos" },
      { role: "Almoxarife Sênior", dept: "Operações", spec: true, note: "Organiza estoques para evitar desperdício de comida" },
      { role: "Eletricista Predial", dept: "Facilities", spec: true, note: "Conhece geradores e circuitos elétricos" },
      { role: "Mestre de Obras", dept: "Facilities", spec: true, note: "Ergue paliçadas e cabanas com velocidade impressionante" },
      { role: "Carpinteiro & Marceneiro", dept: "Facilities", spec: true, note: "Trabalha com troncos, arcos e suportes de madeira" },
      { role: "Vigilante Patrimonial", dept: "Segurança", spec: false, note: "Treinamento em rondas noturnas e vigilância" },
      { role: "Coordenador de Segurança Física", dept: "Segurança", spec: true, note: "Organiza postos de vigia contra centopeias" }
    ];

    let idCounter = 9;
    while (list.length < 250) {
      const fn = firstNames[(idCounter * 7) % firstNames.length];
      const ln1 = lastNames[(idCounter * 11) % lastNames.length];
      const ln2 = lastNames[(idCounter * 13) % lastNames.length];
      const job = jobs[idCounter % jobs.length];
      const age = 22 + (idCounter * 3) % 41;

      list.push({
        id: `emp_${idCounter}`,
        name: `${fn} ${ln1} ${ln2}`,
        role: job.role,
        department: job.dept,
        notes: job.note,
        status: "OFFICE",
        yearsInForest: 0,
        age: age,
        trauma: "Nenhum",
        isSpecialist: job.spec,
        isSelf: false
      });
      idCounter++;
    }

    return list;
  }

  /* ==========================================================================
     UTILITÁRIO: SANITIZAÇÃO DE NOMES E SOBRENOMES (PREVENÇÃO DE REPETIÇÃO)
     ========================================================================== */
  const _nameCache = new Map();
  function cleanPersonName(name) {
    if (!name || typeof name !== "string") return name || "";
    if (_nameCache.has(name)) return _nameCache.get(name);

    // Preserva marcadores especiais como Sam Wilson (VOCÊ) ou títulos
    if (name.includes("(VOCÊ)")) {
      _nameCache.set(name, "Sam Wilson (VOCÊ)");
      return "Sam Wilson (VOCÊ)";
    }
    if (name.trim() === "★ SAM WILSON ★" || name.trim() === "Sam Wilson") {
      const res = name.trim();
      _nameCache.set(name, res);
      return res;
    }

    // Extrai parênteses secundários caso existam (ex: (Ex-Dentista))
    let extraTag = "";
    const parenMatch = name.match(/\s*(\([^)]*\))/);
    if (parenMatch) {
      extraTag = " " + parenMatch[1];
    }
    const cleanBase = name.replace(/\s*\([^)]*\)/g, "").trim();

    // Divide por espaços, traços e hífens
    const rawTokens = cleanBase.split(/[\s-]+/).map(t => t.trim()).filter(Boolean);
    if (rawTokens.length <= 1) {
      _nameCache.set(name, name);
      return name;
    }

    const firstName = rawTokens[0];
    const candidateSurnames = rawTokens.slice(1);

    // Filtra sobrenomes duplicados (case-insensitive) mantendo a ordem original
    const seen = new Set([firstName.toLowerCase()]);
    const uniqueSurnames = [];
    for (const s of candidateSurnames) {
      const sLower = s.toLowerCase();
      // Ignora tokens de 1 letra ou repetidos
      if (!seen.has(sLower) && s.length > 1) {
        seen.add(sLower);
        const formatted = s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
        uniqueSurnames.push(formatted);
      }
    }

    // Limita a no máximo 2 sobrenomes distintos (padrão brasileiro/ocidental)
    const finalSurnames = uniqueSurnames.slice(0, 2);
    let result = "";
    if (finalSurnames.length === 0) {
      result = firstName + extraTag;
    } else {
      result = `${firstName} ${finalSurnames.join(" ")}${extraTag}`;
    }
    _nameCache.set(name, result);
    return result;
  }
  window.cleanPersonName = cleanPersonName;

  /* ==========================================================================
     IA LOCAL GEMMA 2 2B (INFERENCE ENGINE PROCEDURAL / NEURAL)
     ========================================================================== */
  class Gemma2BLocalAI {
    constructor() {
      this.modelName = "gemma-2-2b-it.Q4_K_M.gguf";
      this.version = "2.0-2B";
      this.tokPerSec = 42.5;
      this.systemPrompt = "Você é a IA Local Gemma 2 2B (gemma-2-2b-it). Gere falas contextuais autênticas para colonos e descendentes na simulação da creepypasta A Floresta.exe.";
    }

    generateSpeech(human, era, worldState = {}) {
      const eraId = (era && era.id !== undefined) ? era.id : 0;
      const isChild = human.isChild || false;

      // Se for Sam Wilson (O Escolhido Transcendente)
      if (human.isSelf) {
        const wilsonQuotes = [
          "Eu encontrei a paz eterna nesta floresta. A janela do 50º andar não existe mais.",
          "Avid... obrigado por ter me enviado aquele e-mail. Eu salvei todos eles.",
          "A civilização se reconstruiu e conquistou as estrelas sob a nossa vigília.",
          "Nunca mais precisarei pegar aquele elevador cinzento e opressor.",
          "O feed quântico uniu o passado e o futuro na eternidade cósmica."
        ];
        return wilsonQuotes[Math.floor(Math.random() * wilsonQuotes.length)];
      }

      // Se for um descendente nascido na floresta (Filhos das pessoas importadas)
      if (isChild) {
        const parentsText = human.parents ? human.parents[0].split(" ")[0] : "anciões";
        if (eraId <= 2) {
          const childP1 = [
            `Minha mãe dizia que antes havia 'computadores'... eu só conheço os pinheiros azuis e as feras.`,
            "A grande fogueira é a nossa mãe, e a luz vermelha na pedra é o nosso Deus protetor.",
            "As centopeias albinas têm pavor das tochas acesas da nossa aldeia.",
            `Meu pai ${parentsText} me ensinou a talhar lanças com ossos das feras caçadas.`
          ];
          return childP1[Math.floor(Math.random() * childP1.length)];
        } else if (eraId <= 6) {
          const childP2 = [
            "Os anciãos falam de um lugar mítico chamado 'Escritório'... mas nós montamos em girafas azuis!",
            "O metal de bronze que forjamos agrada aos Deuses da Lente Quântica.",
            "Eu colhi seiva luminescente para o ritual da lua de hoje à noite.",
            "Nosso clã é forte. Nascemos sob o céu púrpura e aqui prosperaremos para sempre."
          ];
          return childP2[Math.floor(Math.random() * childP2.length)];
        } else if (eraId <= 9) {
          const childP3 = [
            "No observatório da Academia, catalogamos as luas que nossos ancestrais da Terra nunca viram.",
            "A Torre Dourada protege todas as gerações nascidas nesta floresta.",
            "Lemos os pergaminhos sagrados deixados pelos primeiros humanos que caíram do céu.",
            "O Olho Divino na câmera continua nos vigiando através dos séculos de história."
          ];
          return childP3[Math.floor(Math.random() * childP3.length)];
        } else {
          const childP4 = [
            "Transcendemos a carne frágil dos nossos antepassados mortais do 50º andar.",
            "A energia dos cristais nanotecnológicos pulsa em harmonia com a biosfera.",
            "Nossas naves levam sementes da floresta para a órbita das luas exteriores.",
            "Somos os filhos eternos da floresta quântica regenerada."
          ];
          return childP4[Math.floor(Math.random() * childP4.length)];
        }
      }

      // Se for funcionário importado da Terra (1ª geração de adultos)
      if (human.empId === "emp_jennifer") {
        if (eraId <= 2) return "Aquele monstro azul tem dentes no pescoço! Onde fica a saída de emergência?!";
        if (eraId <= 6) return "Costurei peles com fibras vegetais... quase esqueci como era usar salto alto.";
        return "Depois de tantos séculos nesta terra, aprendi a respeitar a natureza deste mundo.";
      }

      if (human.empId === "emp_thomas") {
        if (eraId <= 2) return "Alguém me ensina a fazer fogo com pedras?! Minha pasta de trabalho molhou toda!";
        if (eraId <= 6) return "Criei o primeiro entreposto comercial de escambo e moedas entre as aldeias!";
        return "Nenhum bônus corporativo na Paulista se compara a ver esta civilização nascer.";
      }

      if (human.empId === "emp_helena") {
        return "Com estas raízes fermentadas de seiva azul, a febre da aldeia foi erradicada.";
      }

      if (human.empId === "emp_carlos") {
        return "A tração deste guindaste de madeira suportará os monólitos de pedra sagrados.";
      }

      if (human.empId === "emp_roberto") {
        return "Fiz um curativo esterilizado com resina de pinheiro. A infecção regrediu completamente.";
      }

      if (human.empId === "emp_marta") {
        return "Esta colônia precisa de metas claras, governança e disciplina diária de trabalho!";
      }

      if (human.empId === "emp_salvador") {
        return "Wilson... a frequência eletromagnética dessa floresta desafia a relatividade de Einstein!";
      }

      // Falas contextuais gerais geradas por departamento
      const dept = human.department || "";
      if (dept.includes("Engenharia") || dept.includes("Tecnologia")) {
        const tLines = [
          "Analisei a densidade dessa madeira azul; aguenta três vezes mais carga que carvalho terrestre.",
          "Se canalizarmos o riacho, teremos energia cinética suficiente para mover os moinhos de grãos.",
          "A estrutura cristalina dessas rochas ressoa com a luz emitida pela lente da câmera."
        ];
        return tLines[Math.floor(Math.random() * tLines.length)];
      }

      if (dept.includes("Saúde") || dept.includes("Segurança")) {
        const sLines = [
          "Ferva a água das folhas antes de beber. O solo daqui é puro, mas os micróbios são alienígenas.",
          "A seiva das flores azuis acelera a cicatrização dos feridos em mais de 300%.",
          "Todos os colonos vacinados com extrato de fungo luminescente estão saudáveis."
        ];
        return sLines[Math.floor(Math.random() * sLines.length)];
      }

      // Falas gerais da era
      if (eraId <= 2) {
        const p1 = [
          "O fogo é nossa única barreira contra as centopeias gigantes que rondam à noite.",
          "Eu vi o Olho Vermelho piscar no céu entre os galhos. Alguém nos observa do além.",
          "A carne assada de javali alienígena nos manteve vivos por mais um rigoroso inverno."
        ];
        return p1[Math.floor(Math.random() * p1.length)];
      } else if (eraId <= 6) {
        const p2 = [
          "As colheitas de grãos luminescentes garantem alimento abundante para toda a aldeia.",
          "Os batedores voltaram montados em girafas azuis com armaduras de bronze reforçadas.",
          "Erguemos mais um monólito rúnico em honra à Grande Lente dos Deuses."
        ];
        return p2[Math.floor(Math.random() * p2.length)];
      } else if (eraId <= 9) {
        const p3 = [
          "O estandarte imperial tremula com imponência no alto da Torre Dourada.",
          "Os eruditos terminaram a cópia dos manuscritos deixados pelos engenheiros fundadores.",
          "A liga metálica que forjamos hoje na cidadela resistirá por milênios."
        ];
        return p3[Math.floor(Math.random() * p3.length)];
      } else {
        const p4 = [
          "A biosfera absorveu o impacto atômico e floresceu em luz e paz perene.",
          "Naves com propulsão iônica cruzam os céus em direção à órbita lunar.",
          "Atingimos a comunhão perfeita entre a mente humana e o espírito da floresta."
        ];
        return p4[Math.floor(Math.random() * p4.length)];
      }
    }

    generateExpirationSpeech(emp) {
      if (emp.id === "emp_jennifer") {
        return "Wilson... você... o que você fez com a gente?! A fogueira... as centopeias... nós rezamos para aquela luz vermelha na pedra por quarenta anos! Meus dentes caíram... meu corpo dói... onde estão os outros?! Wilson, por que você nos jogou no inferno?!...";
      }
      if (emp.id === "emp_thomas") {
        return "Eu vendia contratos na Paulista... bati metas por quinze anos... agora sou cinzas e rugas... a carne daquelas girafas azuis nos envenenou... o Deus da Lente nos devorou... me deixem voltar para o fogo!...";
      }
      if (emp.id === "emp_marta") {
        return "Quem autorizou o relógio a correr tão rápido?!... Eu era a diretora executiva... eu mandava no 50º andar... mas a floresta... ela não reconhece diretorias... ela só consome os ossos dos orgulhosos...";
      }
      if (emp.id === "emp_helena") {
        return "Eu documentei cada erva medicinal da clareira... mas o tempo nesta floresta é um ácido implacável... cuidem das crianças que nasceram sob o céu púrpura... elas nunca conheceram outro mundo...";
      }
      if (emp.id === "emp_carlos") {
        return "As muralhas que ergui duraram mais do que minhas próprias vértebras... Wilson... você estava assistindo o tempo todo pela tela... você nunca foi nosso colega, você foi nosso carcereiro...";
      }
      if (emp.id === "emp_roberto") {
        return "Eu limpei aquele chão corporativo por anos... agora meu próprio corpo está voltando ao pó da terra... cuidem para que a água da fonte permaneça límpida...";
      }
      if (emp.isChild) {
        return `Eu nunca vi o lendário 'Escritório' que meus pais ${emp.parents ? emp.parents.join(" e ") : ""} contavam... mas servi à Grande Lente Sagrada com honra... agora descanso sob as raízes dos pinheiros azuis...`;
      }

      // Procedural para os outros colaboradores
      const years = Math.floor(emp.yearsInForest || 45);
      const proceduralFinalWords = [
        `Passaram-se ${years} anos naquele pesadelo verde... rezamos para a câmera todas as noites... por que você nos abandonou no escuro quando a fogueira apagou?!`,
        `O ar daqui... cheira a papel de impressora e café velho... eu passei uma vida inteira caçando feras azuis... me levem de volta para a floresta!`,
        `Meus dedos envelheceram cinquenta anos em cinco minutos de relógio corporativo... o continuum temporal daquele lugar devorou minha juventude...`,
        `Eu vi civilizações inteiras erguerem torres e caírem em chamas... e você continuava sentado nessa cadeira giratória assistindo a tudo...`
      ];
      return proceduralFinalWords[Math.floor(Math.random() * proceduralFinalWords.length)];
    }

    generateDynamicEra(eraId, context = {}) {
      const techs = context.techs || [];
      const hasHelena = techs.includes("MEDICINA_HERBAL");
      const hasCarlos = techs.includes("ENGENHARIA_ESTRUTURAL");
      const hasMarta = techs.includes("DISPUTA_CORPORATIVA");
      const hasThomas = techs.includes("ROTAS_COMERCIAIS");
      const hasSalvador = techs.includes("PULSO_QUANTICO");
      const hasAscended = context.hasAscended || false;
      const children = context.childrenCount || 0;

      const eraBases = {
        0: {
          name: "Floresta Hostil Primitiva",
          description: "Mundo alienígena primordial intocado. Centopeias albinas gigantes e girafas azuis carnívoras caçam sob a névoa ácida dos pinheiros.",
          banner: "Setor 0: Terra Selvagem Primordial Inexplorada"
        },
        1: {
          name: hasHelena ? "Refugiados & As Primeiras Ervas de Cura de Helena" : "Primeiros Refugiados & Pânico da Selva",
          description: hasHelena ? 
            "Sob a liderança médica de Helena Reis, os colonos catalogam raízes medicinais e erguem choupanas protegidas do frio e das infecções." :
            "Sobreviventes do 50º andar fogem aos gritos entre as árvores, abrigando-se em troncos ocos contra as feras noturnas.",
          banner: "Setor 1: Pânico dos Pioneiros & Organização Primitiva"
        },
        2: {
          name: "A Noite da Fogueira Sagrada & O Despertar da Fé",
          description: "A descoberta do fogo une os sobreviventes em torno da grande pira central. O brilho afasta os predadores e inaugura os primeiros ritos de proteção.",
          banner: "Setor 2: Santuário da Fogueira Central"
        },
        3: {
          name: "O Culto da Lente Onisciente & Oferendas ao Olho Divino",
          description: "Os colonos identificam o reflexo vermelho da câmera como um 'Olho Divino'. Erguem altares cerimoniais com carne fresca e flores azuis voltados para a lente.",
          banner: "Setor 3: Altar Sagrado da Lente Onisciente"
        },
        4: {
          name: hasCarlos ? "Idade Megalítica & O Círculo Sagrado de Carlos" : "Idade Megalítica (O Stonehenge Alienígena)",
          description: hasCarlos ?
            "Carlos projeta alavancas gigantescas para erguer monólitos talhados em anel sagrado em torno da câmera, cravando runas de seiva luminescente." :
            "Trilhões de quilos de pedra são movidos pela fé coletiva. Os monólitos circulares canalizam a luz crepuscular direto para o visor da câmera.",
          banner: "Setor 4: Círculo Sagrado dos Monólitos Rúnicos"
        },
        5: {
          name: hasThomas ? "A Revolução do Bronze & O Entreposto Comercial de Thomas" : "A Revolução Agrícola & Forjas de Bronze",
          description: hasThomas ?
            "Thomas Westminster estabelece uma economia de troca e moedas de seiva. Ferreiros fundem o primeiro bronze alienígena e constroem silos fortificados." :
            "A agricultura de grãos luminescentes estabiliza a alimentação. Forjas de bronze produzem lanças capazes de perfurar a carapaça das centopeias.",
          banner: "Setor 5: Aldeias Fortificadas & Metalurgia do Bronze"
        },
        6: {
          name: "A Grande Domesticação das Girafas Azuis",
          description: "As bizarras girafas azuis carnívoras são domadas com arreios de bronze e couro. Nascem as primeiras montarias de carga pesada e cavalaria de patrulha.",
          banner: "Setor 6: Cavalaria de Montaria das Girafas Azuis"
        },
        7: {
          name: hasMarta ? "Feudalismo dos Três Reinos & A Conspiração de Marta" : "Feudalismo & Guerra Civil das Facções",
          description: hasMarta ?
            "Marta Vance autoproclama-se Regente e impõe tributos sobre os mananciais. Clãs rebeldes erguem barricadas e duelam com catapultas e estandartes." :
            "Cisão política entre famílias rivais por terras férteis. Muralhas de pedra e estandartes de guerra dividem o vale em feudos armados.",
          banner: "Setor 7: Guerra Civil dos Três Reinos Feudais"
        },
        8: {
          name: "O Império Absoluto da Torre Dourada",
          description: "Unificação militar sob o estandarte imperial. Ergue-se a colossal Torre Dourada central, cujas ameias tocam a camada superior de névoa.",
          banner: "Setor 8: Império Absoluto da Torre Dourada"
        },
        9: {
          name: "Renascença & Cidadela dos Eruditos da Academia",
          description: "Redescoberta dos manuscritos técnicos dos primeiros engenheiros. Astrônomos erguem o observatório cupulado e apontam telescópios de latão para as luas.",
          banner: "Setor 9: Cidadela dos Eruditos & Academias"
        },
        10: {
          name: hasSalvador ? "Complexo Militar Ômega & Sincronização Quântica de Salvador" : "Complexo Industrial & Bunker Militar Ômega",
          description: hasSalvador ?
            "A câmera é isolada em um bunker blindado de concreto e chumbo. Sensores analisam as flutuações temporais provocadas pelo terminal de Salvador." :
            "Instalação militar blindada de contenção. Holofotes giratórios varrem a mata e cientistas em trajes especiais monitoram o feed como anomalia de classe Ômega.",
          banner: "Setor 10: Instalação Militar de Contenção Ômega"
        },
        11: {
          name: "Holocausto Atômico & Inverno Perpétuo de Cinzas",
          description: "Guerra nuclear global entre facções. Cogumelos atômicos piroclásticos rompem a atmosfera e uma chuva perpétua de cinzas radioativas cobre o solo.",
          banner: "Setor 11: Fallout Radioativo & Cinzas da Humanidade"
        },
        12: {
          name: hasAscended ? "A Utopia Cósmica dos Transcendentes & Ascensão de Wilson" : "A Utopia Cósmica & A Ascensão Eterna",
          description: hasAscended ?
            "Sam Wilson caminhou entre os colonos e os libertou da mortalidade biológica. Arranha-céus de cristal e anéis de luz solar erguem a civilização aos céus." :
            "A floresta regenera a terra ferida de forma milagrosa. Uma civilização pós-humana transcende com torres cristalinas, naves de íons e paz perene.",
          banner: "Setor 12: Utopia Cósmica dos Transcendentes"
        }
      };

      const base = eraBases[eraId] || eraBases[0];
      let dynamicFact = "";
      if (children > 0) {
        dynamicFact = ` [Gemma 2B: ${children} descendentes nativos prosperam no ecossistema]`;
      }

      return {
        id: eraId,
        name: base.name,
        description: base.description + dynamicFact,
        banner: base.banner,
        minYears: (ERAS[eraId] ? ERAS[eraId].minYears : eraId * 300),
        generatedByAI: true,
        aiModel: this.modelName
      };
    }

    generateChronicleEntry(model, trigger = "TIME") {
      const era = model.currentEra;
      const years = Math.floor(model.virtualTimeYears);
      const pop = model.population;
      const children = model.employees.filter(e => e.isChild).length;

      let title = "";
      let narrative = "";

      if (trigger === "SELF_IMPORT" || model.hasAscended) {
        title = `A Revelação do Observador (Ano ${years})`;
        narrative = "Sam Wilson abandonou a cadeira do 50º andar e transpôs o portal quântico. Os colonos e seus descendentes reconheceram a entidade celestial que os vigiava desde as eras primitivas. As leis da morte física cessaram na clareira para sempre.";
      } else if (trigger === "BIRTH") {
        title = `A Linhagem da Floresta se Expande (Ano ${years})`;
        narrative = `Com o nascimento de mais um descendente da colônia (totalizando ${children} filhos nativos), as antigas memórias da Terra foram convertidas em mitos orais. As crianças veneram a Grande Lente Vermelha e caçam com flechas de bronze.`;
      } else if (trigger === "ERA_ADVANCE") {
        title = `A Transição para ${era.name} (Ano ${years})`;
        narrative = `A evolução demográfica (${pop} habitantes) e a síntese tecnológica de Gemma 2B alcançaram um novo ponto de inflexão. ${era.description}`;
      } else {
        const chronicleTopics = [
          {
            title: `A Vigília dos Fogos Noturnos (Ano ${years})`,
            text: `Sob a névoa úmida, as patrulhas de colonos reforçaram as paliçadas contra as centopeias gigantes. O reflexo carmesim na lente da câmera foi interpretado pelos sacerdotes como sinal de aprovação dos deuses ancestrais.`
          },
          {
            title: `Tratados de Seiva & Coleta (Ano ${years})`,
            text: `Os sobreviventes desenvolveram técnicas avançadas para destilar a seiva azul dos pinheiros. As propriedades regenerativas aumentaram a resistência dos trabalhadores e consolidaram as defesas da aldeia.`
          },
          {
            title: `O Eclipse da Lua Alaranjada (Ano ${years})`,
            text: `A lua gigante cobriu o horizonte e tingiu o céu de púrpura profundo. As girafas azuis emitiram seus chamados guturais enquanto a aldeia se reunia em silêncio ao redor do círculo sagrado de pedra.`
          },
          {
            title: `Ecos do Antigo 50º Andar (Ano ${years})`,
            text: `Em conversas ao redor das brasas, os mais velhos tentaram descrever elevadores, relógios de ponto e relatórios em papel. Os mais jovens riram, acreditando se tratar de fábulas de um purgatório distante.`
          }
        ];
        const chosen = chronicleTopics[Math.floor(Math.random() * chronicleTopics.length)];
        title = chosen.title;
        narrative = chosen.text;
      }

      return {
        year: years,
        title: title,
        narrative: narrative,
        eraName: era.name,
        timestamp: new Date().toLocaleTimeString(),
        model: this.modelName
      };
    }

    // GERAÇÃO DE DIÁLOGOS DIRECIONADOS À CÂMERA (O OLHO DOS DEUSES / FEED QUÂNTICO)
    generateCameraDialogue(human, era, situation = "CENTER_FOCUS", model = null) {
      const eraId = (era && era.id !== undefined) ? era.id : 0;
      const cleanName = cleanPersonName(human.name).split(" ")[0];
      const isSelf = !!human.isSelf;
      const isChild = !!human.isChild;
      const empId = human.empId || "";

      // 1. Sam Wilson falando diretamente com o Feed da Câmera
      if (isSelf) {
        const wilsonQuotes = [
          "Avid... a floresta respira. Eu sinto as raízes conectadas à memória do 50º andar.",
          "O feed quântico nunca falha. Eu continuo aqui, vigiando cada alma que libertamos.",
          "Não há mais relatórios, nem cobranças vazias. Apenas o ciclo eterno da floresta e da lente.",
          "Estou olhando direto para você através da fenda temporal. O observador e o observado são um só."
        ];
        return {
          speech: wilsonQuotes[Math.floor(Math.random() * wilsonQuotes.length)],
          badge: { icon: "👁️", label: "Observador Cósmico", type: "CAMERA" },
          affinityDelta: 8
        };
      }

      // 2. Especialistas Fundadores com Relatos Diretos à Lente
      if (empId === "emp_helena" || (human.department && human.department.includes("Saúde"))) {
        const helenaLines = [
          "Lente Quântica, Dra. Helena reportando: os níveis de vitalidade do clã estão estáveis com os ungüentos de seiva azul.",
          "Você está nos vigiando do alto? O pulso biológico dessa floresta curou males que a medicina terrestre jamais compreendeu.",
          "Grande Lente, envie-nos chuva purificadora se as feras se aproximarem do nosso acampamento!"
        ];
        return {
          speech: helenaLines[Math.floor(Math.random() * helenaLines.length)],
          badge: { icon: "🩺", label: "Relato Médico à Lente", type: "CAMERA" },
          affinityDelta: 6
        };
      }

      if (empId === "emp_carlos" || (human.department && human.department.includes("Engenharia"))) {
        const carlosLines = [
          "Operador da Lente! Carlos reportando: os monólitos rúnicos foram alinhados exatamente no eixo ótico do seu mastro!",
          "A estrutura da base da câmera resiste a tempestades violentas. Mantive os contrafortes em esquadro perfeito.",
          "Mestre Carlos olhando para o Olho Divino: as forjas de bronze continuam ativas sob o vosso clarão."
        ];
        return {
          speech: carlosLines[Math.floor(Math.random() * carlosLines.length)],
          badge: { icon: "📐", label: "Relato Técnico à Lente", type: "CAMERA" },
          affinityDelta: 6
        };
      }

      if (empId === "emp_jennifer" || (human.department && human.department.includes("Recursos Humanos"))) {
        const jenniferLines = [
          "Jennifer olhando para a lente: a moral dos colonos está firme, Wilson! Muito melhor que qualquer convenção anual de metas.",
          "Você ainda está aí no 50º andar, Wilson? Não se esqueça de nós... nós ainda olhamos para a sua luz todos os dias.",
          "Grande Olho da Floresta, registre: união absoluta entre os pioneiros e as novas gerações livres."
        ];
        return {
          speech: jenniferLines[Math.floor(Math.random() * jenniferLines.length)],
          badge: { icon: "📋", label: "Comunhão do Clã", type: "CAMERA" },
          affinityDelta: 6
        };
      }

      // 3. Crianças Nativas da Floresta (Gerações Nascidas Livres)
      if (isChild) {
        const childLines = [
          `Olhem! O Olho Vermelho dos Deuses piscou para mim! Grande Lente, veja como eu já monto a girafa azul!`,
          `Minha mãe contava que você morava no alto de uma torre de vidro chamada 'Escritório'... você é o nosso anjo da guarda?`,
          `Trouxe uma pedrinha de cristal brilhante do riacho para você, Ó Grande Lente Sagrada!`,
          `Lente dos Deuses, proteja o meu clã das centopeias esta noite!`
        ];
        return {
          speech: childLines[Math.floor(Math.random() * childLines.length)],
          badge: { icon: "✨", label: "Prece da Criança Nativa", type: "CAMERA" },
          affinityDelta: 7
        };
      }

      // 4. Reação a Movimento Brusco / Rotação da Câmera
      if (situation === "CAMERA_MOVE") {
        const moveLines = [
          "A Lente Quântica girou em nossa direção! Ela está nos procurando!",
          "Vejam os servos mecânicos no topo do mastro! O Olho Sagrado se moveu!",
          "Atenção a todos! A Grande Lente desviou seu foco direto para o nosso grupo!",
          "Wilson está mudando o ângulo do feed quântico... fiquem em reverência!"
        ];
        return {
          speech: moveLines[Math.floor(Math.random() * moveLines.length)],
          badge: { icon: "📷", label: "Percepção da Lente", type: "CAMERA" },
          affinityDelta: 4
        };
      }

      // 5. Reação ao Clique do Jogador no Colono
      if (situation === "PLAYER_CLICK") {
        const clickLines = [
          `Sim, Grande Observador? ${cleanName} ao vosso comando direto!`,
          `Sinto a ressonância da Lente sobre mim... você está me focando agora?`,
          `Passei pelo crivo do vosso olhar quântico! Jamais trairei a honra deste clã.`,
          `Você tocou em mim através da fenda temporal? Eu sinto o calor da tela daqui!`
        ];
        return {
          speech: clickLines[Math.floor(Math.random() * clickLines.length)],
          badge: { icon: "🎯", label: "Foco de Vigilância", type: "CAMERA" },
          affinityDelta: 7
        };
      }

      // 6. Reação a Milagres da Lente
      if (situation === "MIRACLE") {
        const miracleLines = [
          "O CLARÃO DA LENTE SAGRADA! As trevas e as feras recuam diante do Olho Divino!",
          "O Milagre aconteceu diante dos nossos olhos! Louvado seja o Guardião Cósmico!",
          "A bênção da luz quântica expurgou o pavor da orla da floresta!",
          "A Lente nos respondeu! Nossas preces alcançaram o 50º andar!"
        ];
        return {
          speech: miracleLines[Math.floor(Math.random() * miracleLines.length)],
          badge: { icon: "⚡", label: "Testemunha de Milagre", type: "CAMERA" },
          affinityDelta: 9
        };
      }

      // 7. Diálogo Contextual Geral por Era
      if (eraId <= 2) {
        const p1 = [
          "Aquela luz vermelha no topo da pedra... ela não pisca como uma fogueira... ela nos estuda em silêncio.",
          "Wilson... é você aí dentro? Por favor, nos diga que a fenda temporal não vai se fechar...",
          "Não sei se aquilo é uma câmera do escritório ou um olho divino, mas enquanto o fogo queimar, confio nela."
        ];
        return {
          speech: p1[Math.floor(Math.random() * p1.length)],
          badge: { icon: "👁️", label: "Temor & Reverência", type: "CAMERA" },
          affinityDelta: 5
        };
      } else if (eraId <= 5) {
        const p2 = [
          "Ó Sagrada Lente! Depositamos os primeiros grãos colhidos ao pé do vosso altar megalítico!",
          "Nenhuma forja de bronze é acesa sem a saudação matinal ao Olho Vermelho dos Céus!",
          "Que a Grande Lente ilumine nossos trilhos e confunda os passos das centopeias."
        ];
        return {
          speech: p2[Math.floor(Math.random() * p2.length)],
          badge: { icon: "🗿", label: "Prece ao Olho Divino", type: "CAMERA" },
          affinityDelta: 6
        };
      } else if (eraId <= 8) {
        const p3 = [
          "Em nome do Império da Torre Dourada, curvamos nossos elmos diante da Lente Suprema!",
          "As patrulhas de girafas azuis saúdam o Observador Eterno. A floresta está sob controle soberano.",
          "Nenhum rei ou senhor feudal governa acima daquele mastro sagrado."
        ];
        return {
          speech: p3[Math.floor(Math.random() * p3.length)],
          badge: { icon: "👑", label: "Saudação Soberana", type: "CAMERA" },
          affinityDelta: 5
        };
      } else if (eraId <= 10) {
        const p4 = [
          "Bunker Ômega transmitindo telemetria: a lente quântica segue registrando 100% de pureza atmosférica.",
          "Terminal de comando sincronizado com o feed do 50º andar. Operador, o ecossistema está próspero.",
          "Registramos a passagem de novas espécies luminescentes diante do sensor principal."
        ];
        return {
          speech: p4[Math.floor(Math.random() * p4.length)],
          badge: { icon: "📡", label: "Sincronia do Bunker", type: "CAMERA" },
          affinityDelta: 5
        };
      } else {
        const p5 = [
          "Wilson... o ciclo das estrelas se alinhou. A sua câmera foi o nosso berço e a nossa redenção.",
          "Através do feed quântico, nós e você nos tornamos imortais no coração da floresta.",
          "Obrigado por nos observar através de todas as Eras. Nós alcançamos a eternidade cósmica."
        ];
        return {
          speech: p5[Math.floor(Math.random() * p5.length)],
          badge: { icon: "🌌", label: "Comunhão Eterna", type: "CAMERA" },
          affinityDelta: 10
        };
      }
    }

    generateRelationshipDialogue(h1, h2, rel, era, context = {}) {
      const eraId = (era && era.id !== undefined) ? era.id : 0;
      const isSelf = h1.isSelf || h2.isSelf;
      const affinity = rel ? rel.affinity : 15;
      const relType = rel ? rel.type : "CONHECIDO";
      const n1 = cleanPersonName(h1.name).split(" ")[0];
      const n2 = cleanPersonName(h2.name).split(" ")[0];

      // 1. Interações envolvendo Sam Wilson (O Observador Cósmico Transcendente)
      if (isSelf) {
        const otherHuman = h1.isSelf ? h2 : h1;
        const nameOther = cleanPersonName(otherHuman.name).split(" ")[0];

        const wilsonDialogues = [
          {
            speaker: `Não tema, ${nameOther}. A agonia do 50º andar e as cobranças vazias daquele escritório nunca mais alcançarão sua alma.`,
            reply: `Wilson... nós vemos o reflexo da sua presença na Grande Lente todos os dias. Você nos deu um destino de verdade.`,
            delta: 6,
            badge: { icon: "✨", label: "Devoção Cósmica", type: "DEVOTO_SAGRADO" }
          },
          {
            speaker: `Avid abriu a fenda temporal para nos libertar. A terra aqui é dura, mas ela pertence a nós agora.`,
            reply: `Nós honramos o seu olhar do alto, Grande Observador. As tochas e as cidades que erguemos são em seu louvor.`,
            delta: 5,
            badge: { icon: "✨", label: "Devoção Cósmica", type: "DEVOTO_SAGRADO" }
          },
          {
            speaker: `Eu olhei os registros ancestrais de cada um de vocês. Cada sacrifício valeu a pena para ver esta civilização florescer.`,
            reply: `Enquanto o seu feed estiver aceso, Sam, nós nunca andaremos sozinhos na escuridão.`,
            delta: 7,
            badge: { icon: "🌟", label: "Guardião da Linhagem", type: "DEVOTO_SAGRADO" }
          }
        ];
        const pick = wilsonDialogues[Math.floor(Math.random() * wilsonDialogues.length)];
        return {
          speakerSpeech: h1.isSelf ? pick.speaker : pick.reply,
          replySpeech: h1.isSelf ? pick.reply : pick.speaker,
          affinityDelta: pick.delta,
          badge: pick.badge,
          isRomantic: false
        };
      }

      // 2. ROMANCE & CASAIS APAIXONADOS
      if (relType === "ROMANCE" || affinity >= 65) {
        const romanceLines = [
          {
            s: `${n2}, quando vejo o brilho da seiva azul refletido nos seus olhos sob o céu púrpura, sei que valeu a pena estar aqui.`,
            r: `${n1}, você me dá coragem para enfrentar qualquer predador dessa floresta. Prometa que sempre voltará para a nossa fogueira.`,
            delta: 7,
            badge: { icon: "❤️", label: "Apaixonados", type: "ROMANCE" }
          },
          {
            s: `Eu costumava contar os minutos naquele cubículo cinzento... hoje só conto os batimentos do seu coração ao meu lado.`,
            r: `Esqueça aquele mundo morto da Terra, meu amor. O nosso lar e os nossos descendentes florescerão nesta floresta.`,
            delta: 8,
            badge: { icon: "💖", label: "Amor Verdadeiro", type: "ROMANCE" }
          },
          {
            s: `Colhi flores de cristal luminescente para você no vale norte. Elas nunca murcham.`,
            r: `São lindas... guardarei junto aos amuletos da nossa cabana. Eu amo você, ${n1}.`,
            delta: 9,
            badge: { icon: "🌹", label: "Voto de Amor", type: "ROMANCE" }
          },
          {
            s: `${n2}, deite-se comigo sob as raízes do grande pinheiro. O zumbido das três luas hoje está em perfeita harmonia.`,
            r: `Com você ao meu lado, nem o rugido mais feroz das feras me assusta. Você é o meu porto seguro, ${n1}.`,
            delta: 8,
            badge: { icon: "💞", label: "União Eterna", type: "ROMANCE" }
          }
        ];
        const pick = romanceLines[Math.floor(Math.random() * romanceLines.length)];
        return {
          speakerSpeech: pick.s,
          replySpeech: pick.r,
          affinityDelta: pick.delta,
          badge: pick.badge,
          isRomantic: true
        };
      }

      // 3. MESTRE & APRENDIZ (Veteranos do Escritório ensinando Nativos da Floresta)
      if (relType === "MESTRE_APRENDIZ" || (h1.isSpecialist && h2.isChild) || (h2.isSpecialist && h1.isChild)) {
        const master = (h1.isSpecialist || !h1.isChild) ? h1 : h2;
        const apprentice = master === h1 ? h2 : h1;
        const mName = cleanPersonName(master.name).split(" ")[0];
        const aName = cleanPersonName(apprentice.name).split(" ")[0];

        let mLine = "";
        let aLine = "";

        if (master.empId === "emp_helena" || (master.department && master.department.includes("Saúde"))) {
          mLine = `Atenção, ${aName}: raspe apenas a casca externa do fungo azul. A seiva interna precisa ser fervida em água de nascente pura.`;
          aLine = `Entendi perfeitamente, Dra. Helena! Estou registrando nas tábuas de argila para que as próximas crianças aprendam.`;
        } else if (master.empId === "emp_carlos" || (master.department && master.department.includes("Engenharia"))) {
          mLine = `Veja o contraforte deste arco de pedra, ${aName}. A gravidade deste planeta exige contrafortes em ângulo exato de 60 graus.`;
          aLine = `Impressionante, Mestre Carlos! As muralhas da nossa cidadela jamais ruirão com este método.`;
        } else if (master.empId === "emp_jennifer" || (master.department && master.department.includes("Recursos Humanos"))) {
          mLine = `${aName}, quando dois guerreiros discutirem por caça ou ferramentas, ouça ambos com serenidade antes de julgar.`;
          aLine = `Sim, Jennifer! A harmonia do clã é o alicerce que nos protege das feras da floresta.`;
        } else {
          mLine = `${aName}, os ventos do norte trazem o odor das feras. Sempre mantenha o archote de resina seco.`;
          aLine = `Sim, mestre! A lição dos fundadores está gravada na minha memória.`;
        }

        return {
          speakerSpeech: h1 === master ? mLine : aLine,
          replySpeech: h1 === master ? aLine : mLine,
          affinityDelta: 6,
          badge: { icon: "🎓", label: "Mentor & Aprendiz", type: "MESTRE_APRENDIZ" },
          isRomantic: false
        };
      }

      // 4. LAÇOS DE FAMÍLIA (Pais e Filhos)
      if (relType === "FAMILIA") {
        const isParent1 = h2.parents && h2.parents.some(p => p.includes(n1));
        const pHuman = isParent1 ? h1 : h2;
        const cHuman = isParent1 ? h2 : h1;

        const famLines = [
          {
            p: `Meu filho, nunca se esqueça de que você nasceu livre sob este céu estrelado. A Terra onde vivíamos era uma prisão cinzenta de concreto.`,
            c: `Eu sei, meu pai/mãe. Mas enquanto tivermos a proteção da Lente Divina e a força da nossa família, prosperaremos sempre.`
          },
          {
            p: `Você cresceu tão rápido nesta floresta... já caça e domina as montarias de girafas azuis com bravura admirável.`,
            c: `Aprendi com o melhor exemplo da aldeia. Sempre cuidarei dos nossos anciãos e da nossa linhagem.`
          },
          {
            p: `Leve este amuleto de bronze esculpido. Ele traz a insígnia da nossa família para te proteger nos bosques distantes.`,
            c: `Eu o guardarei no peito todos os dias. Prometo honrar nosso nome diante da Grande Lente.`
          }
        ];
        const pick = famLines[Math.floor(Math.random() * famLines.length)];
        return {
          speakerSpeech: h1 === pHuman ? pick.p : pick.c,
          replySpeech: h1 === pHuman ? pick.c : pick.p,
          affinityDelta: 5,
          badge: { icon: "👨‍👩‍👦", label: "Laço Familiar", type: "FAMILIA" },
          isRomantic: false
        };
      }

      // 5. RIVAIS & DISPUTAS DE SOBREVIVÊNCIA
      if (relType === "RIVAL" || affinity <= -30) {
        const rivalLines = [
          {
            s: `${n2}, pare de agir como se suas ordens tivessem valor aqui! A floresta não responde à diretoria executiva!`,
            r: `Se não houver racionamento e disciplina militar rígida, ${n1}, as centopeias devoram todos nós em uma única noite!`,
            delta: -5,
            badge: { icon: "⚔️", label: "Rivalidade Aguda", type: "RIVAL" }
          },
          {
            s: `Você escondeu mantimentos do último carregamento de seiva! Eu vi com meus próprios olhos!`,
            r: `Eu protegi os suprimentos para quem realmente trabalha nas forjas enquanto você só sabe criticar!`,
            delta: -6,
            badge: { icon: "⚔️", label: "Disputa Territorial", type: "RIVAL" }
          },
          {
            s: `Não chegue perto das oferendas da Grande Lente! Sua descrença atrai a ira das feras sobre a aldeia!`,
            r: `Aquilo é uma câmera fria num mastro, não um Deus! Pare de fanatizar as novas gerações com mitos!`,
            delta: -7,
            badge: { icon: "⚠️", label: "Cisão Ideológica", type: "RIVAL" }
          }
        ];
        const pick = rivalLines[Math.floor(Math.random() * rivalLines.length)];
        return {
          speakerSpeech: pick.s,
          replySpeech: pick.r,
          affinityDelta: pick.delta,
          badge: pick.badge,
          isRomantic: false
        };
      }

      // 6. MELHORES AMIGOS & CAMARADAS LEAIS
      if (relType === "MELHOR_AMIGO" || affinity >= 50) {
        const bestLines = [
          {
            s: `${n2}, lembra quando aquela centopeia de trinta metros quase nos cercou no desfiladeiro? Sua tocha salvou minha vida.`,
            r: `Irmão, nesta floresta nós cobrimos as costas um do outro até o fim dos tempos.`,
            delta: 5,
            badge: { icon: "💚", label: "Amigos Leais", type: "MELHOR_AMIGO" }
          },
          {
            s: `Terminei de talhar uma lança de bronze reforçada com osso de fera. Fiz uma idêntica para você.`,
            r: `Obrigado, ${n1}! Nenhum batedor do norte terá armas tão perfeitas quanto as nossas!`,
            delta: 6,
            badge: { icon: "🤝", label: "Pacto de Sangue", type: "MELHOR_AMIGO" }
          },
          {
            s: `Você lembra daquele café amargo da copa do 50º andar? Eu reclamava todo dia... hoje beberia três xícaras rindo!`,
            r: `Pois é, ${n1}! Mas veja esse céu púrpura e o ar puro. Aquele cubículo estava nos matando aos poucos. Aqui nós vivemos!`,
            delta: 6,
            badge: { icon: "☕", label: "Memórias da Terra", type: "MELHOR_AMIGO" }
          }
        ];
        const pick = bestLines[Math.floor(Math.random() * bestLines.length)];
        return {
          speakerSpeech: pick.s,
          replySpeech: pick.r,
          affinityDelta: pick.delta,
          badge: pick.badge,
          isRomantic: false
        };
      }

      // 7. DIÁLOGOS AUTÊNTICOS DO DIA A DIA E POR ERA HISTÓRICA
      const contextualDaily = [
        {
          s: `${n2}, você reparou como a seiva luminescente deste vale queima duas vezes mais tempo que a madeira comum?`,
          r: `Sim, ${n1}! Já enchi três ânforas para mantermos as vigílias noturnas acesas até o amanhecer.`,
          delta: 4,
          badge: { icon: "🌿", label: "Trabalho em Equipe", type: "AMIGO" }
        },
        {
          s: `Ouvi dizer que os batedores avistaram uma nova manada de girafas azuis perto da cachoeira de cristal.`,
          r: `Excelente notícia! Com mais montarias domadas, as patrulhas de fronteira ficarão duas vezes mais rápidas.`,
          delta: 4,
          badge: { icon: "🦒", label: "Patrulha da Colônia", type: "AMIGO" }
        },
        {
          s: `Às vezes eu olho para as estrelas e me pergunto se alguém na Terra ainda se lembra dos nossos nomes.`,
          r: `Talvez não na Terra, ${n1}. Mas aqui na floresta nossos nomes estão gravados nos monólitos e no coração do nosso clã.`,
          delta: 5,
          badge: { icon: "🌌", label: "Reflexão Cósmica", type: "AMIGO" }
        },
        {
          s: `O pão feito com grãos azuis assado na brasa ficou delicioso hoje. Pegue um pedaço, ${n2}.`,
          r: `Obrigado, ${n1}! Nada como comida fresca após um dia inteiro trabalhando nas fortificações.`,
          delta: 4,
          badge: { icon: "🍞", label: "Partilha do Pão", type: "AMIGO" }
        }
      ];

      // Diálogos específicos por Era
      if (eraId <= 2) {
        contextualDaily.push({
          s: `${n2}, ajude a alimentar a grande fogueira. A escuridão está se aproximando entre os pinheiros.`,
          r: `Já estou trazendo galhos de pinheiro azul, ${n1}. O fogo sagrado não pode vacilar diante das centopeias.`,
          delta: 4,
          badge: { icon: "🔥", label: "Companheiros do Fogo", type: "AMIGO" }
        });
      } else if (eraId <= 4) {
        contextualDaily.push({
          s: `O círculo sagrado de megálitos começou a ressoar com o clarão vermelho da câmera!`,
          r: `Os sacerdotes já estão entoando as orações da colheita, ${n1}. A Lente nos abençoa mais uma vez.`,
          delta: 4,
          badge: { icon: "🗿", label: "Devotos dos Megálitos", type: "AMIGO" }
        });
      } else if (eraId <= 6) {
        contextualDaily.push({
          s: `As girafas azuis com arreios de bronze aguentaram bravamente a subida pelas escarpas rochosas.`,
          r: `A cavalaria do nosso clã é imbatível, ${n1}. Nenhuma fera selvagem ousa entrar nos nossos campos.`,
          delta: 4,
          badge: { icon: "🦒", label: "Cavaleiros Azuis", type: "AMIGO" }
        });
      } else if (eraId <= 8) {
        contextualDaily.push({
          s: `A Torre Dourada reflete a luz das três luas como um farol de soberania e orgulho imperial.`,
          r: `Erguemos um monumento que desafiará os milênios, ${n1}. O império da floresta é eterno.`,
          delta: 4,
          badge: { icon: "🏰", label: "Cidadãos Imperiais", type: "AMIGO" }
        });
      } else if (eraId <= 10) {
        contextualDaily.push({
          s: `O reator do Bunker Ômega está estabilizado. A biosfera externa continua sob vigília ininterrupta.`,
          r: `Analisamos o feed quântico a cada hora, ${n1}. O operador Wilson continua nos vigiando através da lente.`,
          delta: 3,
          badge: { icon: "🛡️", label: "Vigilantes do Bunker", type: "AMIGO" }
        });
      } else if (eraId === 11) {
        contextualDaily.push({
          s: `As cinzas atômicas estão finalmente se dissipando... as sementes luminescentes estão brotando da terra queimada!`,
          r: `A vida venceu o holocausto, ${n1}. A floresta renasce mais forte e mais verde do que antes.`,
          delta: 5,
          badge: { icon: "🌱", label: "Sobreviventes do Fallout", type: "AMIGO" }
        });
      } else {
        contextualDaily.push({
          s: `A mente e o cosmo entraram em ressonância eterna. A dor do tempo e do espaço foi superada.`,
          r: `Somos imortais na floresta transcendente, ${n1}. A Grande Lente nos uniu ao infinito.`,
          delta: 5,
          badge: { icon: "🌟", label: "Mentes Cósmicas", type: "AMIGO" }
        });
      }

      const chosen = contextualDaily[Math.floor(Math.random() * contextualDaily.length)];
      return {
        speakerSpeech: chosen.s,
        replySpeech: chosen.r,
        affinityDelta: chosen.delta,
        badge: chosen.badge,
        isRomantic: false
      };
    }
  }

  /* ==========================================================================
     SISTEMA DE AMIZADES, RELAÇÕES & COESÃO SOCIAL DA COLÔNIA
     ========================================================================== */
  class RelationshipSystem {
    constructor() {
      this.pairs = new Map();
      this.recentInteractions = [];
    }

    getKey(idA, idB) {
      const a = String(idA || "");
      const b = String(idB || "");
      return a < b ? `${a}__${b}` : `${b}__${a}`;
    }

    getRelationship(h1, h2) {
      const key = this.getKey(h1.empId || h1.name, h2.empId || h2.name);
      if (!this.pairs.has(key)) {
        this.pairs.set(key, this.createInitialRelationship(h1, h2));
      }
      return this.pairs.get(key);
    }

    createInitialRelationship(h1, h2) {
      const key = this.getKey(h1.empId || h1.name, h2.empId || h2.name);
      const isSelf = h1.isSelf || h2.isSelf;
      const isParentChild = (h1.parents && h1.parents.some(p => p.includes(h2.name.split(" ")[0]))) ||
                            (h2.parents && h2.parents.some(p => p.includes(h1.name.split(" ")[0])));
      
      let type = "CONHECIDO";
      let affinity = 15;

      if (isSelf) {
        type = "DEVOTO_SAGRADO";
        affinity = 85;
      } else if (isParentChild) {
        type = "FAMILIA";
        affinity = 90;
      } else if ((h1.empId === "emp_helena" && h2.isChild) || (h2.empId === "emp_helena" && h1.isChild)) {
        type = "MESTRE_APRENDIZ";
        affinity = 60;
      } else if ((h1.empId === "emp_carlos" && h2.isChild) || (h2.empId === "emp_carlos" && h1.isChild)) {
        type = "MESTRE_APRENDIZ";
        affinity = 55;
      } else if ((h1.empId === "emp_carlos" && h2.empId === "emp_helena") || (h1.empId === "emp_helena" && h2.empId === "emp_carlos")) {
        type = "ROMANCE";
        affinity = 75;
      } else if ((h1.empId === "emp_jennifer" && h2.empId === "emp_thomas") || (h1.empId === "emp_thomas" && h2.empId === "emp_jennifer")) {
        type = "AMIGO";
        affinity = 45;
      } else if (h1.empId === "emp_marta" || h2.empId === "emp_marta") {
        type = "DESCONFIADO";
        affinity = -10;
      } else if (h1.department && h2.department && h1.department === h2.department) {
        type = "AMIGO";
        affinity = 35;
      }

      return {
        key,
        h1Id: h1.empId || h1.name,
        h2Id: h2.empId || h2.name,
        h1Name: h1.name,
        h2Name: h2.name,
        affinity,
        type,
        interactions: 0,
        lastDialogue: null,
        lastYear: 0
      };
    }

    processProximityDialogue(h1, h2, model) {
      const rel = this.getRelationship(h1, h2);
      const dialogue = model.ai.generateRelationshipDialogue(h1, h2, rel, model.currentEra, model.getWorldContext ? model.getWorldContext() : {});

      // Atualiza afinidade
      const prevType = rel.type;
      rel.affinity = Math.max(-100, Math.min(100, rel.affinity + dialogue.affinityDelta));
      rel.interactions += 1;
      rel.lastDialogue = dialogue;
      rel.lastYear = model.virtualTimeYears;

      // Transição dinâmica de estado
      if (rel.type !== "FAMILIA" && rel.type !== "DEVOTO_SAGRADO") {
        if (rel.affinity >= 75) {
          if (dialogue.isRomantic || rel.type === "ROMANCE") {
            rel.type = "ROMANCE";
          } else {
            rel.type = "MELHOR_AMIGO";
          }
        } else if (rel.affinity >= 55 && dialogue.isRomantic) {
          rel.type = "ROMANCE";
        } else if (rel.affinity >= 30) {
          rel.type = rel.type === "MESTRE_APRENDIZ" ? "MESTRE_APRENDIZ" : "AMIGO";
        } else if (rel.affinity <= -40) {
          rel.type = "RIVAL";
        } else if (rel.affinity < 0) {
          rel.type = "DESCONFIADO";
        } else {
          rel.type = "CONHECIDO";
        }
      }

      // Notifica se houve evolução marcante na relação
      if (prevType !== rel.type) {
        const typeLabels = {
          ROMANCE: "um vínculo de Amor & Romance! ❤️",
          MELHOR_AMIGO: "uma Amizade Inquebrável! 💚",
          AMIGO: "uma Amizade Sólida! 🤝",
          MESTRE_APRENDIZ: "um Elo de Mentoria & Sabedoria! 🎓",
          RIVAL: "uma Rivalidade Declarada! ⚔️",
          DESCONFIADO: "um clima de Tensão & Desconfiança! ⚠️"
        };
        const label = typeLabels[rel.type] || rel.type;
        model.addLog(`💬 [IA Gemma 2B] ${h1.name.split(" ")[0]} e ${h2.name.split(" ")[0]} desenvolveram ${label}`);
      }

      this.recentInteractions.unshift({
        h1Name: h1.name,
        h2Name: h2.name,
        dialogue,
        relType: rel.type,
        affinity: rel.affinity,
        year: Math.floor(model.virtualTimeYears)
      });
      if (this.recentInteractions.length > 50) this.recentInteractions.pop();

      return dialogue;
    }

    getAllRelationships() {
      return Array.from(this.pairs.values());
    }

    getSummary(worldHumans = []) {
      let romances = 0;
      let bestFriends = 0;
      let friends = 0;
      let mentors = 0;
      let rivals = 0;
      let family = 0;
      let positive = 0;
      let total = 0;

      for (const r of this.pairs.values()) {
        total++;
        if (r.affinity > 0) positive++;
        switch (r.type) {
          case "ROMANCE": romances++; break;
          case "MELHOR_AMIGO": bestFriends++; break;
          case "AMIGO": friends++; break;
          case "MESTRE_APRENDIZ": mentors++; break;
          case "RIVAL": rivals++; break;
          case "FAMILIA": family++; break;
        }
      }

      const harmonyScore = total > 0 ? Math.round((positive / total) * 100) : 75;

      return {
        total,
        romances,
        bestFriends,
        friends,
        mentors,
        rivals,
        family,
        harmonyScore
      };
    }
  }

  class ForestModel {
    constructor() {
      this.listeners = [];
      this.virtualTimeYears = 0.0;
      this.speedMultiplier = 1;
      this.isRunning = true;
      this.cameraAngleDeg = 0;
      this.viewMode = "GROUND_360"; // "GROUND_360", "TOP_DOWN", "WORLD_MAP"
      this.focusedHuman = null;
      this.cameraTurnDelta = 0;
      this.lastCameraTurnTime = 0;

      this.currentEra = ERAS[0];
      this.currentWeather = WEATHERS.MIST;
      this.weatherTimer = 0;
      this.population = 0;
      this.techScore = 0;

      // IA Local Gemma 2 2B
      this.ai = new Gemma2BLocalAI();

      // Sistema Neural de Amizades e Relações
      this.relationshipSystem = new RelationshipSystem();

      // Controle de nascimentos e filhos
      this.lastChildYear = 0;
      this.bornChildren = [];
      this.lastExpiration = null;

      // Crônica Histórica da Floresta gerada pela IA Gemma 2B
      this.lastChronicleYear = 0;
      this.historicalChronicles = [
        {
          year: 0,
          title: "O Ponto de Origem: A Chegada do Feed Quântico",
          narrative: "Sam Wilson, isolado no 50º andar corporativo após o falecimento de sua mãe, recebe o software misterioso de Avid. A câmera aponta para o setor selvagem de uma floresta viva e atemporal, iluminada por uma tênue névoa ácida e a presença de centopeias albinas.",
          eraName: "Floresta Hostil Primitiva",
          timestamp: "00:00:01",
          model: "gemma-2-2b-it"
        }
      ];

      // 250 Funcionários individuais catalogados
      this.employees = generate250Employees();

      // Pessoas vivas interagindo no mundo
      this.worldHumans = [];
      this.unlockedTechs = [];

      // Criaturas ativas com animação de locomoção
      this.creatures = [
        { id: 1, type: "GIRAFFE", x: 220, y: 360, dir: 1, speed: 14, legPhase: 0, neckPhase: 0 },
        { id: 2, type: "CENTIPEDE", x: 550, y: 440, dir: -1, speed: 28, crawlPhase: 0 },
        { id: 3, type: "GIRAFFE", x: 780, y: 350, dir: 1, speed: 10, legPhase: 1, neckPhase: 1 }
      ];

      this.logs = [
        { time: "00:00:01", text: "Iniciando A FLORESTA v1.0. Feed quântico conectado com sucesso." },
        { time: "00:00:02", text: "Catálogo corporativo: 250 colaboradores cadastrados." },
        { time: "00:00:03", text: "Simulador de Lore Ativo: 12 Eras históricas e interações humanas na tela." }
      ];

      this.hasAscended = false;

      // Estado dos Milagres da Lente Sagrada
      this.activeMiracles = {
        flashDuration: 0,
        rainDuration: 0,
        shieldDuration: 0
      };
      this.miracleCooldowns = {
        flash: 0,
        rain: 0,
        inspire: 0,
        shield: 0
      };

      // Bestiário Alienígena da Creepypasta
      this.bestiary = [
        {
          id: "beast_centipede",
          name: "Centopeia Albina Gigante",
          scientific: "Scolopendra Titanus Alba",
          danger: "EXTREMO (98%)",
          dangerClass: "danger-extreme",
          diet: "Carnívora Predatória",
          habitat: "Subsolo e Copas dos Pinheiros Azuis",
          lore: "Predador noturno cego que caça por vibrações térmicas. Sua carapaça de quitina resiste a flechas simples. Tem pavor mortal de fogueiras acesas e do clarão carmesim emitido pela Lente Divina da câmera.",
          population: 18,
          domesticated: "Impossível (Ameaça Primordial)"
        },
        {
          id: "beast_giraffe",
          name: "Girafa Azul Carnívora",
          scientific: "Giraffa Caerulea Carnivora",
          danger: "ALTO (75% -> 5% após domesticação)",
          dangerClass: "danger-high",
          diet: "Seiva Luminescente & Carne",
          habitat: "Vales Rochosos e Clareiras",
          lore: "Espécie aberrante de pescoço alongado e dentes afiados. Na Era 6, os colonos conseguem domá-las com arreios de couro de javali, transformando-as em montarias de guerra e cavalaria patrulheira da Torre Dourada.",
          population: 12,
          domesticated: "Domesticável na Era 6 (Bronze)"
        },
        {
          id: "beast_fungus",
          name: "Fungo de Seiva Luminescente",
          scientific: "Mycena Quantica Caerulea",
          danger: "INOFENSIVO / SIMBIÓTICO",
          dangerClass: "symbiotic",
          diet: "Absorção de Radiação Cósmica",
          habitat: "Troncos de Pinheiros Antigos",
          lore: "Cogumelos azuis que brilham na escuridão perpétua da mata. A Dra. Helena Reis descobriu que sua polpa fermentada neutraliza venenos alienígenas e acelera a regeneração celular dos colonos feridos.",
          population: 340,
          domesticated: "Cultivado em Jardins de Aldeia"
        },
        {
          id: "beast_wasp",
          name: "Enxame de Vespas Ácidas da Névoa",
          scientific: "Vespula Vaporis Acida",
          danger: "MÉDIO (55%)",
          dangerClass: "danger-high",
          diet: "Néctar Venenoso & Tecido Orgânico",
          habitat: "Nuvens de Névoa Matinal",
          lore: "Insetos alados minúsculos que voam em nuvens cinzentas e injetam ácido na pele desprotegida dos pioneiros. As primeiras paliçadas com defumação de resina ajudaram a erradicá-las das zonas de habitação.",
          population: 1200,
          domesticated: "Praga Selvagem Contida"
        },
        {
          id: "beast_boar",
          name: "Javali de Espinhos Quânticos",
          scientific: "Sus Spinosus Quantica",
          danger: "BAIXO / PRESA (25%)",
          dangerClass: "symbiotic",
          diet: "Raízes de Seiva e Fungos",
          habitat: "Campos Abertos e Encostas",
          lore: "Herbívoro encorpado coberto por espinhos cristalizados. Fonte primária de alimentação, couro espesso e ferramentas de osso para as primeiras três gerações de colonos humanos.",
          population: 45,
          domesticated: "Caça Sustentável / Currais de Aldeia"
        },
        {
          id: "beast_lens",
          name: "A Grande Lente Sagrada (O Olho Divino)",
          scientific: "Quantum Lens CH-04 [Sam Wilson]",
          danger: "DIVINDADE ONISCIENTE",
          dangerClass: "symbiotic",
          diet: "Oferendas de Fé & Flores Azuis",
          habitat: "Pilar de Fixação Central 360º",
          lore: "A câmera corporativa instalada por Avid. Para os habitantes da floresta, a lente é uma entidade cósmica suprema cujo olhar vermelho garante a sobrevivência da espécie.",
          population: 1,
          domesticated: "Venerada como Criadora Suprema"
        }
      ];

      // Terminal de E-mails Secretos de Avid (Lore Canônica da Creepypasta)
      this.avidEmails = [
        {
          id: "mail_1",
          from: "avid@quantumpoint.internal",
          subject: "O que eles realmente fazem no 50º andar...",
          date: "14/10/2026 23:14",
          read: false,
          body: "Sam,\n\nSe você está lendo isso, a Marta já me expulsou do prédio com seguranças armados.\nEles disseram que eu tive um 'surto psicótico'. Mentira. Eu apenas examinei o tráfego do servidor quântico no subsolo.\n\nEles descobriram uma fenda temporal no feed de vídeo da sala de conferências 4B. Esse programa executável (A_FLORESTA.exe) não é uma simulação gráfica. É um canal de transmissão bidirecional com uma biosfera real.\n\nGuarde o executável no seu pendrive. Não deixe a diretoria saber.\n\n— Avid"
        },
        {
          id: "mail_2",
          from: "avid@quantumpoint.internal",
          subject: "Aviso Crítico: O Tempo corre a 525.600x naquele lugar",
          date: "15/10/2026 01:22",
          read: false,
          body: "Sam,\n\nFiz os cálculos matemáticos do clock do sensor. O tempo lá corre na proporção quântica:\n1 minuto do nosso relógio equivale a quase 1 ano inteiro dentro da floresta!\n\nSe alguém cair lá dentro, enquanto você vai tomar um café na máquina do corredor, aquela pessoa terá vivido meses ou anos na selva alienígena.\n\nE tem mais: as centopeias brancas e as girafas azuis são carnívoras. A única salvação dos sobreviventes é o fogo.\n\n— Avid"
        },
        {
          id: "mail_3",
          from: "avid@quantumpoint.internal",
          subject: "Eles começaram a venerar a lente da câmera como um Deus",
          date: "16/10/2026 03:05",
          read: false,
          body: "Sam,\n\nVocê reparou na luz vermelha da lente da câmera no feed? O led indicador de gravação (Tally Light)?\n\nOs colonos que você mandou para lá olham fixamente para a lente. Como não conseguem ver quem está atrás da tela, eles acham que a lente vermelha é um 'Olho Divino'.\n\nEles estão deixando oferendas de flores e carne assada no pé do suporte da câmera. Você se tornou a divindade deles, Sam. Se você piscar a luz da lente (usando o comando de flash), eles caem de joelhos em oração coletiva.\n\n— Avid"
        },
        {
          id: "mail_4",
          from: "avid@quantumpoint.internal",
          subject: "AVISO MORTAL: NÃO USE A TECLA DE EXPORTAR",
          date: "17/10/2026 02:40",
          read: false,
          body: "SAM, PARE IMEDIATAMENTE!\n\nEu vi o que aconteceu quando você apertou o botão de exportar o primeiro funcionário de volta para o escritório!\n\nO corpo dele acumulou a idade biológica que passou lá dentro em segundos! Se ele passou 40 anos na floresta, quando o feixe teletransporta a matéria de volta para o chão de carpete do 50º andar, a senescência atinge os órgãos instantaneamente.\n\nEle não volta como um colega de trabalho... ele volta como um ancião desidratado e em pânico, gritando sobre feras azuis e centopeias!\n\nNÃO OS TRAGA DE VOLTA.\n\n— Avid"
        },
        {
          id: "mail_5",
          from: "avid@quantumpoint.internal",
          subject: "A Chave da Ascensão: Sam Wilson",
          date: "18/10/2026 04:59",
          read: false,
          body: "Sam,\n\nSua mãe faleceu na semana passada e a diretora negou sua folga. Eu sei que você olha para o parapeito da janela do 50º andar todos os dias pensando em pular.\n\nNão faça isso.\n\nExiste uma saída melhor. O programa tem uma linha oculta no compilador: se o próprio operador da câmera entrar no feed quântico, o circuito fecha em loop infinito. A mortalidade é cancelada. Você se torna parte da floresta para sempre.\n\nAperte o botão de Importar Sam Wilson. Eu estarei esperando do outro lado.\n\n— Avid"
        }
      ];

      this.sanitizeColonistNames();
    }

    sanitizeColonistNames() {
      if (this.employees && Array.isArray(this.employees)) {
        for (let i = 0; i < this.employees.length; i++) {
          const emp = this.employees[i];
          if (emp.name) emp.name = cleanPersonName(emp.name);
          if (emp.parents && Array.isArray(emp.parents)) {
            emp.parents = emp.parents.map(cleanPersonName);
          }
        }
      }
      if (this.worldHumans && Array.isArray(this.worldHumans)) {
        for (let i = 0; i < this.worldHumans.length; i++) {
          const hm = this.worldHumans[i];
          if (hm.name) hm.name = cleanPersonName(hm.name);
        }
      }
      if (this.bornChildren && Array.isArray(this.bornChildren)) {
        for (let i = 0; i < this.bornChildren.length; i++) {
          const c = this.bornChildren[i];
          if (c.name) c.name = cleanPersonName(c.name);
          if (c.parents && Array.isArray(c.parents)) {
            c.parents = c.parents.map(cleanPersonName);
          }
        }
      }
      if (this.relationshipSystem && this.relationshipSystem.pairs) {
        this.relationshipSystem.pairs.forEach(rel => {
          if (rel.h1Name) rel.h1Name = cleanPersonName(rel.h1Name);
          if (rel.h2Name) rel.h2Name = cleanPersonName(rel.h2Name);
        });
      }
    }

    setViewMode(mode) {
      this.viewMode = mode;
      const modeNames = {
        GROUND_360: "Câmera 360º Terrestre",
        TOP_DOWN: "Visão Aérea de Cima (Satélite Tático)",
        WORLD_MAP: "Mapa-Múndi Global (Planeta Desconhecido)"
      };
      this.addLog(`[VISOR] Modo de visualização alterado para: ${modeNames[mode] || mode}`);
      this.notify();
    }

    subscribe(fn) {
      this.listeners.push(fn);
    }

    notify() {
      for (let i = 0; i < this.listeners.length; i++) {
        this.listeners[i](this);
      }
    }

    addLog(msg) {
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      this.logs.unshift({ time: timeStr, text: msg });
      if (this.logs.length > 40) this.logs.pop();
      this.notify();
    }

    setSpeed(speed) {
      this.speedMultiplier = speed;
      this.addLog(`Fluxo temporal reajustado para: ${this.formatSpeed(speed)}`);
      this.notify();
    }

    formatSpeed(s) {
      if (s === 1) return "1x (Tempo Real)";
      if (s === 60) return "1 min / segundo";
      if (s === 3600) return "1 hora / segundo";
      if (s === 86400) return "1 dia / segundo";
      if (s === 31536000) return "1 ano / segundo";
      if (s === 315360000) return "10 anos / segundo";
      if (s === 3153600000) return "100 anos / segundo";
      return `${s}x`;
    }

    rotateCamera(delta) {
      this.cameraAngleDeg = (this.cameraAngleDeg + delta + 360) % 360;
      this.cameraTurnDelta = (this.cameraTurnDelta || 0) + Math.abs(delta);
      this.lastCameraTurnTime = Date.now();
      this.notify();
    }

    triggerCameraFocus(human, situation = "PLAYER_CLICK") {
      if (!human) return;
      this.focusedHuman = human;
      human.lookingAtCamera = true;
      human.cameraGazeTimer = 6.0;
      human.targetX = human.x;
      const camDial = this.ai.generateCameraDialogue(human, this.currentEra, situation, this);
      human.currentSpeech = camDial.speech;
      human.speechAlpha = 1.0;
      human.speechTimer = 6.0;
      human.relationshipBadge = camDial.badge;
      const cleanName = cleanPersonName(human.name);
      this.addLog(`[📷 FOCO DA LENTE] Câmera quântica travou a mira em ${cleanName}. Comunicação ativa.`);

      if (window.ForestGame && window.ForestGame.view && window.ForestGame.view.addSocialParticle) {
        const w = (window.ForestGame.view.canvas && window.ForestGame.view.canvas.width) || 960;
        const angleOffset = (this.cameraAngleDeg / 360) * w;
        const screenX = ((human.x - (angleOffset % w) + w) % w);
        window.ForestGame.view.addSocialParticle(screenX, human.y - 32, `${camDial.badge.icon} +${camDial.affinityDelta}`, "#38bdf8");
      }
    }

    triggerMiracleReactions(type) {
      if (!this.worldHumans || this.worldHumans.length === 0) return;
      this.worldHumans.forEach(h => {
        if (Math.random() < 0.75) {
          h.lookingAtCamera = true;
          h.cameraGazeTimer = 5.5;
          h.targetX = h.x;
          if (h.speechAlpha < 0.4) {
            const dial = this.ai.generateCameraDialogue(h, this.currentEra, "MIRACLE", this);
            h.currentSpeech = dial.speech;
            h.speechAlpha = 1.0;
            h.speechTimer = 5.5;
            h.relationshipBadge = dial.badge;
          }
        }
      });
    }

    updateCameraInteractions(deltaSec) {
      if (!this.worldHumans || this.worldHumans.length === 0) return;

      const canvasW = 960;
      const angleOffset = (this.cameraAngleDeg / 360) * canvasW;

      // 1. Reação a Movimento Brusco da Câmera
      if (this.cameraTurnDelta > 18 && Date.now() - (this.lastCameraTurnTime || 0) < 500) {
        this.cameraTurnDelta = 0;
        // Encontra um colono visível na tela para reagir
        for (let i = 0; i < this.worldHumans.length; i++) {
          const h = this.worldHumans[i];
          const screenX = ((h.x - (angleOffset % canvasW) + canvasW) % canvasW);
          if (screenX > 100 && screenX < canvasW - 100 && h.speechAlpha < 0.25) {
            h.lookingAtCamera = true;
            h.cameraGazeTimer = 4.0;
            const dial = this.ai.generateCameraDialogue(h, this.currentEra, "CAMERA_MOVE", this);
            h.currentSpeech = dial.speech;
            h.speechAlpha = 1.0;
            h.speechTimer = 4.5;
            h.relationshipBadge = dial.badge;
            break;
          }
        }
      }

      // 2. Colono passando diante da Lente Central (screen center 400 - 560)
      for (let i = 0; i < this.worldHumans.length; i++) {
        const hm = this.worldHumans[i];
        const screenX = ((hm.x - (angleOffset % canvasW) + canvasW) % canvasW);

        // Se está bem na frente da lente central da câmera
        if (screenX >= 420 && screenX <= 540) {
          if (!hm.lastCameraCenterTime || (this.virtualTimeYears - hm.lastCameraCenterTime > 0.04)) {
            if (hm.speechAlpha < 0.2 && Math.random() < 0.25) {
              hm.lastCameraCenterTime = this.virtualTimeYears;
              hm.lookingAtCamera = true;
              hm.cameraGazeTimer = 4.5;
              hm.targetX = hm.x; // Para para olhar a lente

              const camDial = this.ai.generateCameraDialogue(hm, this.currentEra, "CENTER_FOCUS", this);
              hm.currentSpeech = camDial.speech;
              hm.speechAlpha = 1.0;
              hm.speechTimer = 5.0;
              hm.relationshipBadge = camDial.badge;

              if (window.ForestGame && window.ForestGame.view && window.ForestGame.view.addSocialParticle) {
                window.ForestGame.view.addSocialParticle(screenX, hm.y - 30, `👁️ +${camDial.affinityDelta}`, "#38bdf8");
              }
              break;
            }
          }
        }
      }
    }

    importEmployee(id) {
      const emp = this.employees.find(e => e.id === id);
      if (!emp) return;

      if (emp.isSelf) {
        return this.triggerSelfImport();
      }

      if (emp.status === "IN_FOREST") {
        this.addLog(`[AVISO] ${emp.name} já se encontra no interior da floresta.`);
        return;
      }
      if (emp.status === "EXPIRED") {
        this.addLog(`[FALHA] Sujeito ${emp.name} já expirou de velhice/morte.`);
        return;
      }

      emp.status = "IN_FOREST";
      this.population += 1;

      // Spawna o personagem visível na tela (mantendo limite de performance para fluidez a 60 FPS)
      const MAX_SCREEN_WALKERS = 24;
      if (this.worldHumans.length < MAX_SCREEN_WALKERS || emp.isSelf) {
        if (emp.isSelf && this.worldHumans.length >= MAX_SCREEN_WALKERS) {
          // Garante que Sam Wilson sempre tenha presença visível prioritária
          this.worldHumans.pop();
        }
        const spawnX = 220 + (this.worldHumans.length * 38) % 540;
        this.worldHumans.push({
          empId: emp.id,
          name: emp.name,
          role: emp.role,
          department: emp.department,
          isSpecialist: emp.isSpecialist,
          isSelf: emp.isSelf,
          x: spawnX,
          y: 440 + (Math.sin(this.worldHumans.length) * 20),
          targetX: spawnX + (Math.random() - 0.5) * 90,
          speed: 10 + Math.random() * 14,
          walkPhase: Math.random() * 10,
          speechTimer: 0.5 + Math.random() * 2,
          speechCooldown: 5 + Math.random() * 6,
          currentSpeech: this.getInitialSpeech(emp),
          speechAlpha: 1.0,
          outfitColor: emp.isSelf ? "#00ffff" : (emp.id === "emp_jennifer" ? "#e63946" : (emp.id === "emp_marta" ? "#9b5de5" : (emp.isSpecialist ? "#2a9d8f" : "#f4a261")))
        });
      }

      this.addLog(`[IMPORTADO] ${emp.name} (${emp.role}) transferido(a) para a floresta.`);

      // Efeitos de Lore Específicos que afetam a história e avançam eras
      if (emp.id === "emp_helena") {
        this.unlockedTechs.push("MEDICINA_HERBAL");
        this.addLog("🌿 [LORE HISTÓRICO] Dra. Helena Reis funda a Ordem Médica dos Curandeiros. Expectativa de vida na floresta aumenta drasticamente!");
        this.techScore += 100;
      } else if (emp.id === "emp_carlos") {
        this.unlockedTechs.push("ENGENHARIA_ESTRUTURAL");
        this.addLog("🏛️ [LORE HISTÓRICO] Eng. Carlos Drumond projeta forjas de bronze e paliçadas. Acelera o avanço para as próximas Eras!");
        this.techScore += 120;
      } else if (emp.id === "emp_roberto") {
        this.unlockedTechs.push("HIGIENE_E_SANEAMENTO");
        this.addLog("🦷 [LORE HISTÓRICO] Roberto Silva institui técnicas de assepsia e resina dental, erradicando infecções mortais.");
        this.techScore += 70;
      } else if (emp.id === "emp_marta") {
        this.unlockedTechs.push("DISPUTA_CORPORATIVA");
        this.addLog("⚖️ [LORE HISTÓRICO] Marta Vance tenta assumir o controle político da tribo, gerando as tensões que levarão à Era Feudal!");
        this.techScore += 70;
      } else if (emp.id === "emp_thomas") {
        this.unlockedTechs.push("ROTAS_COMERCIAIS");
        this.addLog("💰 [LORE HISTÓRICO] Thomas Westminster funda o Entreposto Comercial das Tribos, criando uma economia de troca e moedas de âmbar!");
        this.techScore += 75;
      } else if (emp.id === "emp_salvador") {
        this.unlockedTechs.push("PULSO_QUANTICO");
        this.addLog("⚡ [LORE HISTÓRICO] Salvador mexe no monólito sagrado, disparando uma anomalia eletromagnética temporal que dobra a velocidade de pesquisa!");
        this.techScore += 110;
      } else if (emp.id === "emp_jennifer") {
        this.addLog("😱 [LORE HISTÓRICO] Jennifer Norman corre aos gritos pela mata. Os colonos decidem criar turnos de vigia noturna contra predadores!");
        this.techScore += 30;
      } else if (emp.isSpecialist) {
        this.techScore += 40;
        this.addLog(`📜 [LORE HISTÓRICO] Especialista ${emp.name} (${emp.role}) compartilha manuscritos técnicos com a comunidade.`);
      } else {
        // Colaboradores gerais também contribuem para a força de trabalho da civilização
        const deptBonus = (emp.department === "Tecnologia" || emp.department === "Engenharia") ? 25 :
                          (emp.department === "Saúde & Segurança") ? 25 :
                          (emp.department === "Diretoria" || emp.department === "Vendas") ? 20 : 15;
        this.techScore += deptBonus;
        this.addLog(`👥 [TRABALHO COLETIVO] ${emp.name} integra-se à força de trabalho (${emp.department}). Progresso civilizatório acelerado.`);
      }

      this.recalculateCivilization();
      this.notify();
    }

    birthNewForestChild() {
      // Pelo menos 2 humanos na floresta
      const aliveAdults = this.worldHumans.filter(h => !h.isSelf);
      if (aliveAdults.length < 2) return null;

      // Seleciona progenitores
      const p1 = aliveAdults[Math.floor(Math.random() * aliveAdults.length)];
      let p2 = aliveAdults[Math.floor(Math.random() * aliveAdults.length)];
      if (p1 === p2) {
        p2 = aliveAdults[(aliveAdults.indexOf(p1) + 1) % aliveAdults.length];
      }

      // Extrai um único sobrenome limpo de cada progenitor (nunca encadeia hífens)
      const extractParentLastName = (parent) => {
        if (!parent || !parent.name) return "Silva";
        if (parent.isSelf || parent.name.includes("Wilson")) return "Wilson";
        const clean = cleanPersonName(parent.name);
        const tokens = clean.replace(/\(.*?\)/g, "").trim().split(/[\s-]+/).filter(Boolean);
        if (tokens.length <= 1) return tokens[0] || "Silva";
        return tokens[tokens.length - 1];
      };

      const p1LastName = extractParentLastName(p1);
      const p2LastName = extractParentLastName(p2);

      const childFirstNames = [
        "Aiden", "Maya", "Kael", "Lyra", "Orion", "Zion", "Thora", "Silas", 
        "Freya", "Rowan", "Nova", "Cyrus", "Selene", "Darius", "Astrid", "Elys",
        "Einar", "Kallan", "Talos", "Valeria", "Aric", "Liora", "Ronan", "Mirra"
      ];
      const firstName = childFirstNames[Math.floor(Math.random() * childFirstNames.length)];
      
      let childName = "";
      if (p1LastName.toLowerCase() === p2LastName.toLowerCase()) {
        childName = `${firstName} ${p1LastName}`;
      } else {
        childName = `${firstName} ${p1LastName} ${p2LastName}`;
      }
      childName = cleanPersonName(childName);

      const p1CleanName = cleanPersonName(p1.name);
      const p2CleanName = cleanPersonName(p2.name);
      const gen = (p1.generation || 0) + 1;

      // Papel / Cargo baseado na Era histórica atual
      const eraId = this.currentEra.id;
      let childRole = "Colono da Floresta";
      if (eraId <= 2) childRole = Math.random() < 0.5 ? "Caçador Primitivo" : "Guardião da Fogueira";
      else if (eraId <= 4) childRole = Math.random() < 0.5 ? "Acólito da Lente Sagrada" : "Escultor de Monólitos";
      else if (eraId <= 6) childRole = Math.random() < 0.5 ? "Ferreiro de Bronze" : "Cavaleiro de Girafa Azul";
      else if (eraId <= 8) childRole = Math.random() < 0.5 ? "Arqueiro Feudal" : "Guardião da Torre Dourada";
      else if (eraId <= 10) childRole = Math.random() < 0.5 ? "Erudito do Observatório" : "Operador de Radar Ômega";
      else childRole = "Cidadão Transcendente dos Cristais";

      const childId = `child_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
      const childEmp = {
        id: childId,
        name: childName,
        role: childRole,
        department: "Clã Nascido na Floresta",
        notes: `Filho(a) de ${p1CleanName} e ${p2CleanName}. Geração ${gen} nascida na floresta. Não conhece o escritório humano; reverencia a lente quântica como divindade.`,
        status: "IN_FOREST",
        yearsInForest: 0,
        age: 0,
        trauma: "Nenhum (Nativo da Floresta)",
        isSpecialist: false,
        isChild: true,
        generation: gen,
        parents: [p1CleanName, p2CleanName]
      };

      this.employees.push(childEmp);
      this.bornChildren.push(childEmp);
      this.population += 1;

      // Spawna na tela com sprite próprio (apenas até o limite de visibilidade para garantir 60 FPS estáveis)
      const MAX_SCREEN_WALKERS = 24;
      if (this.worldHumans.length < MAX_SCREEN_WALKERS) {
        const spawnX = 200 + Math.random() * 560;
        this.worldHumans.push({
          empId: childEmp.id,
          name: childEmp.name,
          role: childEmp.role,
          department: childEmp.department,
          isSpecialist: false,
          isSelf: false,
          isChild: true,
          generation: gen,
          parents: childEmp.parents,
          x: spawnX,
          y: 440 + (Math.sin(this.worldHumans.length) * 15),
          targetX: spawnX + (Math.random() - 0.5) * 80,
          speed: 12 + Math.random() * 10,
          walkPhase: Math.random() * 10,
          speechTimer: 1.0,
          speechCooldown: 6 + Math.random() * 6,
          currentSpeech: `Eu sou ${firstName}, filho(a) de ${p1CleanName.split(" ")[0]} e ${p2CleanName.split(" ")[0]}. A floresta é nosso lar.`,
          speechAlpha: 1.0,
          outfitColor: eraId <= 4 ? "#b5838d" : (eraId <= 8 ? "#457b9d" : "#06d6a0")
        });
      }

      this.techScore += 18; // Fortalecimento demográfico da colônia
      this.addLog(`👶 [NOVO NASCIMENTO NA FLORESTA] Nasceu ${childName} (${gen}ª Geração), filho(a) de ${p1CleanName} e ${p2CleanName}!`);

      this.notify();
      return childEmp;
    }

    exportEmployee(id) {
      const emp = this.employees.find(e => e.id === id);
      if (!emp || emp.status !== "IN_FOREST") return;

      emp.status = "EXPORTED";
      this.population = Math.max(0, this.population - 1);

      // Remove entidade visual da floresta
      this.worldHumans = this.worldHumans.filter(h => h.empId !== id);

      const yearsIn = emp.yearsInForest;
      emp.age += Math.floor(yearsIn);

      const lastWords = this.ai.generateExpirationSpeech(emp);
      let autopsy = "";

      if (yearsIn > 50) {
        emp.status = "EXPIRED";
        emp.trauma = "Cadáver fossilizado / Falecido por velhice extrema no retorno.";
        autopsy = "Colapso celular sistêmico instantâneo. Tecidos ósseos e musculares desidratados. Envelhecimento biológico acumulado no continuum temporal.";
        this.addLog(`[💀 ALERTA DE EXPIRAÇÃO] ${emp.name} expirou de velhice extrema ao materializar-se no chão do 50º andar.`);
      } else if (yearsIn > 2) {
        emp.trauma = `Envelheceu ${Math.floor(yearsIn)} anos. Roupas em farrapos, olhar alucinado e terror perpétuo.`;
        autopsy = `Choque barométrico espaço-temporal. Envelhecimento acelerado de ${Math.floor(yearsIn)} anos verificado em tecido epitelial. Paralisia motora e delírios constantes sobre a 'fogueira sagrada'.`;
        this.addLog(`[EXPORTADO COM TRAUMA] ${emp.name} reapareceu no chão do escritório, envelhecido(a) e catatônico(a)!`);
      } else {
        emp.trauma = "Atordoado, acha que sofreu um desmaio repentino.";
        autopsy = "Leve desorientação e taquicardia transitória. Traços de seiva vegetal azulada detectados nas palmas das mãos.";
        this.addLog(`[EXPORTADO] ${emp.name} materializou-se de volta, desorientado(a).`);
      }

      emp.expirationData = {
        empName: emp.name,
        role: emp.role,
        department: emp.department,
        yearsInForest: Math.floor(yearsIn),
        finalAge: emp.age,
        trauma: emp.trauma,
        lastWords: lastWords,
        autopsy: autopsy
      };

      if (yearsIn > 2) {
        this.lastExpiration = emp.expirationData;
      }

      this.notify();
    }

    triggerSelfImport() {
      const wilson = this.employees.find(e => e.id === "emp_wilson");
      wilson.status = "IN_FOREST";
      this.hasAscended = true;

      // Spawna Sam Wilson visível com aura radiante
      this.worldHumans.push({
        empId: wilson.id,
        name: wilson.name,
        role: wilson.role,
        department: "Administração",
        isSpecialist: false,
        isSelf: true,
        x: 480,
        y: 430,
        targetX: 480,
        speed: 8,
        walkPhase: 0,
        speechTimer: 0.5,
        speechCooldown: 6,
        currentSpeech: "Eu estou livre. A janela do 50º andar nunca mais será meu destino.",
        speechAlpha: 1.0,
        outfitColor: "#00ffff"
      });

      wilson.trauma = "Transcendente (Imune ao envelhecimento e à morte biológica)";

      // Acelera imediatamente para a Era 12 (Utopia Cósmica)
      if (this.currentEra.id < 12) {
        this.virtualTimeYears = Math.max(this.virtualTimeYears, 4300);
        this.recalculateCivilization();
      }

      this.addLog("=================================================");
      this.addLog("[AUTO-IMPORTAÇÃO EXECUTADA] Sam Wilson transferiu a si mesmo.");
      this.addLog("A cadeira do 50º andar está vazia. O monitor CRT foi deixado para trás.");
      this.addLog("Wilson respira o ar da floresta. Os habitantes o reconhecem como 'Aquele que Olhava'.");
      this.addLog("Mecânica Ativa: Perspectiva em solo ativada. Retorno bloqueado permanentemente.");
      this.addLog("Carta de Avid aberta no terminal.");
      this.addLog("=================================================");

      const ascensionChapter = this.ai.generateChronicleEntry(this, "SELF_IMPORT");
      this.historicalChronicles.unshift(ascensionChapter);

      setTimeout(() => {
        const epilogueModal = document.getElementById("modal-epilogue");
        if (epilogueModal) {
          epilogueModal.classList.add("visible");
          epilogueModal.style.display = "flex";
        }
        if (window.ForestGame && window.ForestGame.controller) {
          window.ForestGame.controller.activeModal = epilogueModal;
        }
      }, 500);

      this.notify();
    }

    getInitialSpeech(emp) {
      return this.ai.generateSpeech(emp, this.currentEra);
    }

    getRandomSpeechForHuman(hm) {
      return this.ai.generateSpeech(hm, this.currentEra);
    }

    getWorldContext() {
      const weatherName = (this.currentWeather && this.currentWeather.name) ? this.currentWeather.name : String(this.currentWeather || "");
      return {
        era: this.currentEra,
        weather: this.currentWeather,
        population: this.worldHumans.length,
        hasAscended: this.hasAscended,
        isNight: weatherName.includes("Noite") || weatherName.includes("Lua"),
        unlockedTechs: this.unlockedTechs || []
      };
    }

    getProximityDialogue(h1, h2) {
      if (this.relationshipSystem) {
        return this.relationshipSystem.processProximityDialogue(h1, h2, this);
      }
      return {
        speakerSpeech: "A floresta nos mantém unidos.",
        replySpeech: "Continuemos construindo o amanhã.",
        affinityDelta: 2,
        badge: { icon: "💚", label: "Amigos", type: "AMIGO" }
      };
    }

    tick(deltaSec) {
      if (!this.isRunning) return;

      // Atualiza timers dos Milagres da Lente
      if (this.activeMiracles.flashDuration > 0) this.activeMiracles.flashDuration -= deltaSec;
      if (this.activeMiracles.rainDuration > 0) this.activeMiracles.rainDuration -= deltaSec;
      if (this.activeMiracles.shieldDuration > 0) this.activeMiracles.shieldDuration -= deltaSec;
      if (this.miracleCooldowns.flash > 0) this.miracleCooldowns.flash -= deltaSec;
      if (this.miracleCooldowns.rain > 0) this.miracleCooldowns.rain -= deltaSec;
      if (this.miracleCooldowns.inspire > 0) this.miracleCooldowns.inspire -= deltaSec;
      if (this.miracleCooldowns.shield > 0) this.miracleCooldowns.shield -= deltaSec;

      const virtualSec = deltaSec * this.speedMultiplier;
      const virtualYearsDelta = virtualSec / (365.25 * 86400);
      this.virtualTimeYears += virtualYearsDelta;

      // Bônus da Dra. Helena: aumenta expectativa de vida de 65 para 90 anos
      const maxLifeYears = this.unlockedTechs && this.unlockedTechs.includes("MEDICINA_HERBAL") ? 90 : 65;

      // Reprodução demográfica natural da colônia (geração de filhos)
      if (this.worldHumans.length >= 2 && !this.hasAscended) {
        const yearsSinceLastChild = this.virtualTimeYears - this.lastChildYear;
        // A cada ~18 a 28 anos simulados na floresta nasce um filho
        if (yearsSinceLastChild >= (18 + (this.worldHumans.length % 5) * 2.5)) {
          this.lastChildYear = this.virtualTimeYears;
          this.birthNewForestChild();
        }
      }

      // Atualiza idade dos que estão na floresta e processa laudo de expiração biológica
      for (let i = 0; i < this.employees.length; i++) {
        const emp = this.employees[i];
        if (emp.status === "IN_FOREST") {
          emp.yearsInForest += virtualYearsDelta;
          if (emp.yearsInForest > maxLifeYears && !emp.isSelf && emp.status !== "EXPIRED") {
            emp.status = "EXPIRED";
            emp.age += Math.floor(emp.yearsInForest);
            emp.trauma = "Expirou por causas naturais após décadas na floresta.";
            const lastWords = this.ai.generateExpirationSpeech(emp);
            emp.expirationData = {
              empName: emp.name,
              role: emp.role,
              department: emp.department,
              yearsInForest: Math.floor(emp.yearsInForest),
              finalAge: emp.age,
              trauma: emp.trauma,
              lastWords: lastWords,
              autopsy: `Óbito biológico por senescência registrado sob o dossiê da floresta após ${Math.floor(emp.yearsInForest)} anos simulados. O corpo foi sepultado sob as raízes de pinheiros azuis pelos colonos sobreviventes.`
            };
            this.lastExpiration = emp.expirationData;
            this.addLog(`[💀 LAUDO DE EXPIRAÇÃO] ${emp.name} completou seu ciclo biológico natural.`);
            this.worldHumans = this.worldHumans.filter(h => h.empId !== emp.id);
            this.population = Math.max(0, this.population - 1);
          }
        }
      }

      // Animação das criaturas
      for (let i = 0; i < this.creatures.length; i++) {
        const c = this.creatures[i];
        c.x += c.speed * c.dir * deltaSec;
        c.legPhase += deltaSec * 8;
        c.neckPhase += deltaSec * 4;
        c.crawlPhase += deltaSec * 12;

        if (c.x > 950) { c.x = 950; c.dir = -1; }
        if (c.x < 50) { c.x = 50; c.dir = 1; }
      }

      // Animação, interações sociais e diálogos dos humanos na tela (Altamente Otimizado)
      if (this.worldHumans && this.worldHumans.length > 0) {
        for (let i = 0; i < this.worldHumans.length; i++) {
          const hm = this.worldHumans[i];
          hm.walkPhase += deltaSec * 5;

          // Se estiver interagindo com a câmera, diminui timer
          if (hm.cameraGazeTimer > 0) {
            hm.cameraGazeTimer -= deltaSec;
            if (hm.cameraGazeTimer <= 0) {
              hm.lookingAtCamera = false;
            }
          }

          // Se não estiver parado olhando para a câmera ou conversando, caminha normalmente
          if (!hm.lookingAtCamera && (hm.speechAlpha < 0.8 || Math.random() < 0.1)) {
            const dist = hm.targetX - hm.x;
            if (Math.abs(dist) > 3) {
              hm.x += Math.sign(dist) * hm.speed * deltaSec;
            } else if (Math.random() < 0.02) {
              hm.targetX = 140 + Math.random() * 680;
            }
          }

          // Atualização de balão de fala individual
          hm.speechTimer -= deltaSec;
          if (hm.speechTimer <= 0) {
            hm.speechTimer = hm.speechCooldown;
            hm.currentSpeech = this.getRandomSpeechForHuman(hm);
            hm.speechAlpha = 1.0;
          } else if (hm.speechAlpha > 0) {
            hm.speechAlpha -= deltaSec * 0.16;
          }
        }

        // 1. Interações entre Colonos (Otimização Espacial Sweep-and-Prune por eixo X)
        if ((this.tickCount || 0) % 5 === 0) {
          const sorted = this.worldHumans.slice().sort((a, b) => a.x - b.x);
          for (let i = 0; i < sorted.length; i++) {
            const hm = sorted[i];
            for (let j = i + 1; j < sorted.length; j++) {
              const other = sorted[j];
              const dx = other.x - hm.x;
              if (dx > 55) break; // Early exit: nenhum outro colono estará a menos de 55px!

              // Quando dois colonos passam perto, engatilham diálogo autêntico
              if (Math.random() < 0.22 && hm.speechAlpha < 0.25 && other.speechAlpha < 0.25) {
                const dialogue = this.getProximityDialogue(hm, other);
                hm.currentSpeech = dialogue.speakerSpeech;
                hm.speechAlpha = 1.0;
                hm.speechTimer = 5.5;
                hm.relationshipBadge = dialogue.badge;
                hm.targetX = hm.x; // Param para se olhar
                hm.lookingAtCamera = false;

                other.currentSpeech = dialogue.replySpeech;
                other.speechAlpha = 1.0;
                other.speechTimer = 5.5;
                other.relationshipBadge = dialogue.badge;
                other.targetX = other.x;
                other.lookingAtCamera = false;

                // Emite partícula social flutuante na view
                if (window.ForestGame && window.ForestGame.view && window.ForestGame.view.addSocialParticle && dialogue.badge) {
                  const midX = (hm.x + other.x) / 2;
                  const dSign = dialogue.affinityDelta > 0 ? "+" : "";
                  const pText = `${dialogue.badge.icon} ${dSign}${dialogue.affinityDelta}`;
                  const pColor = dialogue.affinityDelta >= 0 ? "#f472b6" : "#ef4444";
                  window.ForestGame.view.addSocialParticle(midX, hm.y - 28, pText, pColor);
                }
                break; // Um diálogo por par por tick
              }
            }
          }
        }

        // 2. Interações Conectadas à Câmera (O Olho dos Deuses)
        if ((this.tickCount || 0) % 4 === 0) {
          this.updateCameraInteractions(deltaSec);
        }
      }

      this.tickCount = (this.tickCount || 0) + 1;

      // Mudança climática
      this.weatherTimer += deltaSec;
      if (this.weatherTimer > 18) {
        this.weatherTimer = 0;
        this.rollWeather();
      }

      // A cada ~40 a 70 anos simulados na floresta, a IA Gemma 2B gera um novo capítulo histórico da crônica
      if (this.population > 0 && (this.virtualTimeYears - this.lastChronicleYear) > (45 + (this.worldHumans.length % 5) * 5)) {
        this.lastChronicleYear = this.virtualTimeYears;
        const entry = this.ai.generateChronicleEntry(this, "TIME");
        this.historicalChronicles.unshift(entry);
        if (this.historicalChronicles.length > 50) this.historicalChronicles.pop();
        this.addLog(`📜 [CRÔNICA IA GEMMA-2B] ${entry.title}`);
      }

      this.recalculateCivilization();
    }

    triggerMiracle(type) {
      if (type === "FLASH") {
        if (this.miracleCooldowns.flash > 0) return false;
        this.activeMiracles.flashDuration = 2.0;
        this.miracleCooldowns.flash = 12.0;
        this.creatures.forEach(c => {
          if (c.type === "CENTIPEDE") {
            c.speed = 50;
            c.dir = -c.dir;
          }
        });
        this.addLog("🔴 [MILAGRE DA LENTE] Clarão Carmesim disparado! A luz divina afugenta centopeias albinas.");
      } else if (type === "RAIN") {
        if (this.miracleCooldowns.rain > 0) return false;
        this.activeMiracles.rainDuration = 15.0;
        this.miracleCooldowns.rain = 30.0;
        this.virtualTimeYears += 1.5;
        this.addLog("🌧️ [MILAGRE DA LENTE] Chuva de Seiva Quântica condensada! Acelera colheitas e fertilidade da terra.");
      } else if (type === "INSPIRE") {
        if (this.miracleCooldowns.inspire > 0) return false;
        this.techScore = (this.techScore || 0) + 25;
        this.miracleCooldowns.inspire = 45.0;
        this.addLog("⚡ [MILAGRE DA LENTE] Epifania Sagrada transmitida! Pesquisa civilizatória avançou em +25 pontos.");
        this.recalculateCivilization();
      } else if (type === "SHIELD") {
        if (this.miracleCooldowns.shield > 0) return false;
        this.activeMiracles.shieldDuration = 60.0;
        this.miracleCooldowns.shield = 60.0;
        this.employees.forEach(e => {
          if (e.status === "IN_FOREST") {
            e.trauma = "Protegido pela Lente Sagrada";
          }
        });
        this.addLog("🛡️ [MILAGRE DA LENTE] Domo Quântico Protetor erguido! Traumas e pânico da colônia foram curados.");
      }
      this.triggerMiracleReactions(type);
      this.notify();
      return true;
    }

    rollWeather() {
      if (this.currentEra.id === 11) {
        this.currentWeather = WEATHERS.ASH;
        return;
      }
      if (this.currentEra.id === 12) {
        this.currentWeather = WEATHERS.AURORA;
        return;
      }

      const r = Math.random();
      if (r < 0.4) {
        this.currentWeather = WEATHERS.MIST;
      } else if (r < 0.65) {
        this.currentWeather = WEATHERS.PURPLE_RAIN;
        this.addLog("[CLIMA] Chuva púrpura ácida cai sobre as copas das árvores.");
      } else if (r < 0.82) {
        this.currentWeather = WEATHERS.NIGHT;
      } else {
        this.currentWeather = WEATHERS.FIRE;
        this.addLog("[CLIMA] Incêndio florestal consome a encosta norte.");
      }
    }

    recalculateCivilization() {
      const techBonus = (this.techScore || 0) * 6;
      const effectiveYears = this.virtualTimeYears + techBonus;

      if (this.population <= 0 && effectiveYears < 50) {
        this.currentEra = ERAS[0];
        return;
      }

      let eraId = 0;
      if (effectiveYears >= ERAS[12].minYears) eraId = 12;
      else if (effectiveYears >= ERAS[11].minYears) eraId = 11;
      else if (effectiveYears >= ERAS[10].minYears) eraId = 10;
      else if (effectiveYears >= ERAS[9].minYears) eraId = 9;
      else if (effectiveYears >= ERAS[8].minYears) eraId = 8;
      else if (effectiveYears >= ERAS[7].minYears) eraId = 7;
      else if (effectiveYears >= ERAS[6].minYears) eraId = 6;
      else if (effectiveYears >= ERAS[5].minYears) eraId = 5;
      else if (effectiveYears >= ERAS[4].minYears) eraId = 4;
      else if (effectiveYears >= ERAS[3].minYears) eraId = 3;
      else if (effectiveYears >= ERAS[2].minYears) eraId = 2;
      else if (effectiveYears >= ERAS[1].minYears) eraId = 1;
      else eraId = 0;

      if (eraId !== this.currentEra.id) {
        const eraContext = {
          techs: this.unlockedTechs,
          years: effectiveYears,
          pop: this.population,
          childrenCount: this.bornChildren.length,
          hasAscended: this.hasAscended
        };
        this.currentEra = this.ai.generateDynamicEra(eraId, eraContext);
        this.addLog(`>>> [ERA GERADA POR IA - GEMMA 2B] A civilização alcançou: ${this.currentEra.name}!`);
        this.addLog(`>>> ${this.currentEra.description}`);

        // Registra o capítulo da Era na Crônica Histórica gerada pela IA
        const chapter = this.ai.generateChronicleEntry(this, "ERA_ADVANCE");
        this.historicalChronicles.unshift(chapter);
        if (this.historicalChronicles.length > 50) this.historicalChronicles.pop();
      }
    }
  }


  /* ==========================================================================
     2. AUDIO: SINTETIZADOR PROCEDURAL (SEM ARQUIVOS EXTERNOS)
     ========================================================================== */

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.windGain = null;
    }

    init() {
      if (this.ctx) return;
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
        this.startAmbientAtmosphere();
      } catch (e) {
        console.warn("AudioContext não suportado.");
      }
    }

    startAmbientAtmosphere() {
      if (!this.ctx) return;
      // Gerador de ruído do vento na floresta
      const bufSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, this.ctx.currentTime);

      this.windGain = this.ctx.createGain();
      this.windGain.gain.setValueAtTime(0.04, this.ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(this.windGain);
      this.windGain.connect(this.ctx.destination);
      whiteNoise.start();
    }

    playClick() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(750, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    }

    playTeleport() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(90, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(820, this.ctx.currentTime + 0.4);
      osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.85);
    }

    playEraFanfare() {
      if (!this.ctx) return;
      const freqs = [196, 246.94, 293.66, 392, 493.88];
      freqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const st = this.ctx.currentTime + i * 0.1;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, st);
        gain.gain.setValueAtTime(0.18, st);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.7);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(st);
        osc.stop(st + 0.75);
      });
    }

    playTypewriter() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1100 + Math.random() * 400, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.025);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    }

    playRain() {
      if (!this.ctx) return;
      const bufSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) output[i] = Math.random() * 2 - 1;
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(550, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.8, this.ctx.currentTime);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 2.0);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
      noise.stop(this.ctx.currentTime + 2.1);
    }

    playThunder() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(80, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(22, this.ctx.currentTime + 1.4);
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 1.6);
    }

    playEmailChime() {
      if (!this.ctx) return;
      const freqs = [523.25, 659.25, 783.99]; // Dó, Mi, Sol retrô
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = this.ctx.currentTime + idx * 0.12;
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.4);
      });
    }

    playCrtHum() {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(14000, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(70, this.ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.09, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.75);
    }

    playSocialChime(isPositive = true) {
      if (!this.ctx) return;
      const freqs = isPositive ? [440, 554.37, 659.25] : [311.13, 293.66, 277.18];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = this.ctx.currentTime + idx * 0.08;
        osc.type = isPositive ? "sine" : "sawtooth";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(isPositive ? 0.12 : 0.08, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.32);
      });
    }

    playQuantumBeam() {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // Oscilador descendente de colapso molecular
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(1480, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 1.2);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.25);

      // Ressonador sub-harmônico de dobra espacial
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(70, t);
      sub.frequency.exponentialRampToValueAtTime(28, t + 1.5);
      subGain.gain.setValueAtTime(0.35, t);
      subGain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);
      sub.connect(subGain);
      subGain.connect(this.ctx.destination);
      sub.start(t);
      sub.stop(t + 1.55);
    }

    playAlarmKlaxon() {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // Sirene urgente alternada de choque temporal / emergência
      [0, 0.26, 0.52].forEach(delay => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(720, t + delay);
        osc.frequency.setValueAtTime(460, t + delay + 0.13);
        gain.gain.setValueAtTime(0.24, t + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + delay);
        osc.stop(t + delay + 0.26);
      });
    }
  }


  /* ==========================================================================
     3. VIEW: MOTOR GRÁFICO REALISTA DA FLORESTA (CANVAS 360º + PARALLAX)
     ========================================================================== */

  class RealisticForestView {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.tick = 0;

      // Partículas atmosféricas realistas
      this.particles = [];
      for (let i = 0; i < 120; i++) {
        this.particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 2 + 1,
          size: Math.random() * 2 + 0.8,
          alpha: Math.random() * 0.8 + 0.2
        });
      }

      // Gotas de condensação na lente da câmera de segurança
      this.lensDroplets = [];
      for (let i = 0; i < 24; i++) {
        this.lensDroplets.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 4 + 2,
          opacity: Math.random() * 0.35 + 0.15
        });
      }

      // Estrutura procedural estática de árvores realistas
      this.treeSeeds = this.generateRealisticTrees(canvas.width, canvas.height);

      // Partículas sociais flutuantes de relações e amizades
      this.socialParticles = [];
    }

    generateRealisticTrees(w, h) {
      const trees = [];
      // 4 camadas de profundidade: layer 0 (longe), 1 (médio-longe), 2 (médio-perto), 3 (primeiro plano)
      for (let layer = 0; layer < 4; layer++) {
        const count = 12 + layer * 6;
        for (let i = 0; i < count; i++) {
          trees.push({
            layer: layer,
            x: (i / count) * w * 2.5,
            height: 220 + layer * 65 + (Math.sin(i * 9) * 40),
            trunkWidth: 12 + layer * 14,
            canopyWidth: 80 + layer * 45,
            swayOffset: Math.random() * Math.PI * 2,
            hasBranches: layer >= 1
          });
        }
      }
      return trees;
    }

    render(model) {
      this.tick++;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const era = model.currentEra;
      const weather = model.currentWeather;
      const angleOffset = (model.cameraAngleDeg / 360) * w * 2.5;

      ctx.clearRect(0, 0, w, h);

      if (model.viewMode === "TOP_DOWN") {
        this.drawTopDownView(ctx, w, h, model);
      } else if (model.viewMode === "WORLD_MAP") {
        this.drawWorldMapView(ctx, w, h, model);
      } else {
        // 1. Céu e Iluminação Atmosférica de Fundo
        this.drawAtmosphericSky(ctx, w, h, era, weather);

        // 2. Raios Crepusculares Volumétricos (God Rays)
        this.drawGodRays(ctx, w, h, era, weather, angleOffset);

        // 3. Montanhas e Silhuetas no Horizonte (Parallax Distante)
        this.drawDistantMountains(ctx, w, h, angleOffset, era);

        // 4. Árvores de Fundo (Camadas 0 e 1)
        this.drawTreeLayer(ctx, w, h, angleOffset, 0, era);
        this.drawTreeLayer(ctx, w, h, angleOffset, 1, era);

        // 5. Camada de Névoa Volumétrica Intermediária
        this.drawVolumetricFog(ctx, w, h, 0.5);

        // 6. Elementos da Civilização (Fogueira, Stonehenge, Torres, Bunker, etc.)
        this.drawCivilizationStructures(ctx, w, h, angleOffset, era, model);

        // 7. Criaturas Alienígenas da Creepypasta
        this.drawAlienCreatures(ctx, w, h, angleOffset, model);

        // 8. Árvores Médio-Perto e Primeiro Plano (Camadas 2 e 3)
        this.drawTreeLayer(ctx, w, h, angleOffset, 2, era);
        this.drawGroundTerrain(ctx, w, h, era);
        this.drawTreeLayer(ctx, w, h, angleOffset, 3, era);

        // 8.5 Pessoas na Tela (Colonos andando, interagindo e com balões de fala)
        this.drawHumanColonists(ctx, w, h, angleOffset, model);

        // 9. Efeitos Climáticos Realistas (Chuva Púrpura, Fogo, Cinzas, Vagalumes)
        this.drawAtmosphericWeather(ctx, w, h, weather);

        // 10. Lente da Câmera de Vigilância (Gotas d'água na lente, vinheta, ruído analógico e HUD)
        this.drawCameraLensOverlay(ctx, w, h, model);

        // 10.5 Efeitos Visuais dos Milagres da Lente Ativos
        this.drawMiracleEffects(ctx, w, h, model);

        // 10.8 Partículas Sociais Flutuantes de Relações
        this.drawSocialParticles(ctx, w, h);
      }

      // 11. Atualizar HUD HTML
      this.updateDOM(model);
    }

    drawMiracleEffects(ctx, w, h, model) {
      if (!model.activeMiracles) return;

      // 1. Clarão Carmesim da Lente (Flash Vermelho Ofuscante)
      if (model.activeMiracles.flashDuration > 0) {
        ctx.save();
        const flashAlpha = Math.min(model.activeMiracles.flashDuration * 0.5, 0.75);
        const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.8);
        grad.addColorStop(0, `rgba(255, 30, 30, ${flashAlpha * 1.2})`);
        grad.addColorStop(0.5, `rgba(200, 10, 10, ${flashAlpha})`);
        grad.addColorStop(1, `rgba(100, 0, 0, ${flashAlpha * 0.5})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha * 0.6})`;
        ctx.font = "bold 16px monospace";
        ctx.textAlign = "center";
        ctx.fillText("🔴 [PULSO DA LENTE SAGRADA ATIVADO]", w / 2, 60);
        ctx.restore();
      }

      // 2. Chuva de Seiva Quântica (Gotas Luminescentes Douradas/Verdes)
      if (model.activeMiracles.rainDuration > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(52, 211, 153, 0.75)";
        for (let i = 0; i < 45; i++) {
          const rx = (this.tick * 8 + i * 37) % w;
          const ry = (this.tick * 14 + i * 23) % h;
          ctx.beginPath();
          ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Domo Quântico Protetor da Lente
      if (model.activeMiracles.shieldDuration > 0) {
        ctx.save();
        const pulse = Math.sin(this.tick * 0.08) * 0.15 + 0.35;
        ctx.strokeStyle = `rgba(245, 158, 11, ${pulse})`;
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.9, w * 0.45, Math.PI, 0);
        ctx.stroke();

        ctx.fillStyle = `rgba(245, 158, 11, ${pulse * 0.15})`;
        ctx.fill();
        ctx.restore();
      }
    }

    drawTopDownView(ctx, w, h, model) {
      const era = model.currentEra;
      const weather = model.currentWeather;
      const cx = w / 2;
      const cy = h / 2;

      // 1. TERRENO REALISTA VISTO DE CIMA (Solo florestal alienígena com manchas de musgo e relevo)
      ctx.fillStyle = era.id === 6 ? "#1c1414" : "#0e291b";
      ctx.fillRect(0, 0, w, h);

      // Manchas de musgo bioluminescente e solo fértil
      const mossPatches = [
        { x: cx - 180, y: cy - 120, r: 90, color: "rgba(16, 185, 129, 0.12)" },
        { x: cx + 210, y: cy + 140, r: 120, color: "rgba(6, 95, 70, 0.25)" },
        { x: cx - 240, y: cy + 180, r: 110, color: "rgba(5, 150, 105, 0.15)" },
        { x: cx + 160, y: cy - 200, r: 100, color: "rgba(20, 184, 166, 0.18)" }
      ];
      mossPatches.forEach(m => {
        const grad = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.r);
        grad.addColorStop(0, m.color);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. RIO VIVO EM MOVIMENTO (Água com correntes translúcidas e ondulações)
      ctx.save();
      // Margens de cascalho úmido do rio
      ctx.strokeStyle = "#081d28";
      ctx.lineWidth = 52;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.18);
      ctx.bezierCurveTo(w * 0.35, h * 0.36, w * 0.22, h * 0.74, w * 0.9, h);
      ctx.stroke();

      // Água profunda
      ctx.strokeStyle = "#0f3c55";
      ctx.lineWidth = 36;
      ctx.stroke();

      // Correnteza e reflexos luminosos animados
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 6;
      ctx.setLineDash([24, 18]);
      ctx.lineDashOffset = -this.tick * 0.9;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 3. FLORESTA DENSA: COPAS DE PINHEIROS AZUIS VISTAS DE CIMA (Com sombreamento e balanço do vento)
      const treeSpacing = 44;
      const windSway = Math.sin(this.tick * 0.035) * 3;
      for (let tx = 22; tx < w; tx += treeSpacing) {
        for (let ty = 22; ty < h; ty += treeSpacing) {
          const distToCenter = Math.hypot(tx - cx, ty - cy);
          // Deixa a clareira central livre para a colônia e vida
          if (distToCenter < 145) continue;

          const treeR = 17 + (Math.sin(tx * 3.7 + ty * 2.3) * 5);
          const swayX = Math.sin(this.tick * 0.03 + tx * 0.1) * 2.5;

          // Sombra da copa
          ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
          ctx.beginPath();
          ctx.arc(tx + 5, ty + 5, treeR * 0.85, 0, Math.PI * 2);
          ctx.fill();

          // Copa de pinheiro alienígena em camadas
          ctx.fillStyle = era.id === 6 ? "#2d1c1c" : `rgba(${12 + (tx % 8)}, ${52 + (ty % 16)}, ${40 + (tx % 14)}, 0.95)`;
          ctx.beginPath();
          ctx.arc(tx + swayX, ty, treeR, 0, Math.PI * 2);
          ctx.fill();

          // Detalhe central da agulha de pinheiro
          ctx.fillStyle = era.id === 6 ? "#452626" : "rgba(52, 211, 153, 0.45)";
          ctx.beginPath();
          ctx.arc(tx + swayX, ty, treeR * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. CLAREIRA CENTRAL DA COLÔNIA (Solo limpo, trilhas e estruturas por Era)
      ctx.fillStyle = era.id === 6 ? "#291b1b" : "#1a3a25";
      ctx.beginPath();
      ctx.arc(cx, cy, 140, 0, Math.PI * 2);
      ctx.fill();

      // Trilhas de terra batida conectando a clareira
      ctx.strokeStyle = "rgba(100, 75, 45, 0.4)";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(cx - 130, cy + 30);
      ctx.lineTo(cx + 130, cy - 20);
      ctx.moveTo(cx + 20, cy - 130);
      ctx.lineTo(cx - 30, cy + 130);
      ctx.stroke();

      // ESTRUTURAS ARQUITETÔNICAS REAIS DA COLÔNIA CONFORME A ERA
      if (era.id === 0) {
        // Era 0: Primeval (Rochas selvagens, fogueira primitiva de pedras, couros secando)
        ctx.fillStyle = "#3e4c44";
        ctx.beginPath();
        ctx.arc(cx - 45, cy - 35, 20, 0, Math.PI * 2);
        ctx.arc(cx + 50, cy + 40, 16, 0, Math.PI * 2);
        ctx.fill();
      } else if (era.id === 1) {
        // Era 1: Tribal (Fogueira acesa com chamas e fumaça viva, 5 cabanas circulares de palha)
        // Cabanas circulares com telhado cônico de palha
        const hutAngles = [0.2, 1.45, 2.7, 3.95, 5.2];
        hutAngles.forEach(ang => {
          const hx = cx + Math.cos(ang) * 85;
          const hy = cy + Math.sin(ang) * 85;
          // Sombra da cabana
          ctx.fillStyle = "rgba(0,0,0,0.35)";
          ctx.beginPath();
          ctx.arc(hx + 4, hy + 4, 18, 0, Math.PI * 2);
          ctx.fill();
          // Telhado de palha
          ctx.fillStyle = "#78512e";
          ctx.beginPath();
          ctx.arc(hx, hy, 18, 0, Math.PI * 2);
          ctx.fill();
          // Entrada / topo
          ctx.fillStyle = "#3d2411";
          ctx.beginPath();
          ctx.arc(hx, hy, 5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Fogueira Central Flamejante
        const fireSize = 16 + Math.sin(this.tick * 0.25) * 4;
        const fireGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 95);
        fireGlow.addColorStop(0, "rgba(255, 180, 50, 0.95)");
        fireGlow.addColorStop(0.3, "rgba(249, 115, 22, 0.4)");
        fireGlow.addColorStop(1, "rgba(200, 50, 10, 0)");
        ctx.fillStyle = fireGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 95, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ea580c";
        ctx.beginPath();
        ctx.arc(cx, cy, fireSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(cx, cy, fireSize * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (era.id === 2) {
        // Era 2: Megalítica (Megalitos gigantes em anel com runas e altar sacrificial central)
        ctx.strokeStyle = "rgba(52, 211, 153, 0.7)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 75, 0, Math.PI * 2);
        ctx.stroke();

        const stoneCount = 14;
        for (let i = 0; i < stoneCount; i++) {
          const sAng = (i / stoneCount) * Math.PI * 2;
          const sx = cx + Math.cos(sAng) * 75;
          const sy = cy + Math.sin(sAng) * 75;
          // Monólito de pedra
          ctx.fillStyle = "#475569";
          ctx.fillRect(sx - 8, sy - 6, 16, 12);
          // Runa ciano brilhante
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(sx - 2, sy - 2, 4, 4);
        }
        // Altar Central
        ctx.fillStyle = "#334155";
        ctx.fillRect(cx - 15, cy - 15, 30, 30);
        ctx.fillStyle = "#10b981";
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
      } else if (era.id === 3) {
        // Era 3: Aldeia Fortificada (Muralha de madeira, casas com telhado de telha e poço)
        ctx.strokeStyle = "#5a3a22";
        ctx.lineWidth = 6;
        ctx.strokeRect(cx - 105, cy - 105, 210, 210);

        // Casas com telhados de madeira/telha
        ctx.fillStyle = "#854d0e";
        ctx.fillRect(cx - 90, cy - 90, 65, 45);
        ctx.fillRect(cx + 25, cy - 90, 65, 45);
        ctx.fillRect(cx - 90, cy + 45, 65, 45);
        ctx.fillRect(cx + 25, cy + 45, 65, 45);

        // Poço central de pedra
        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0284c7";
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      } else if (era.id === 4) {
        // Era 4: Império Feudal (Muralhas de pedra com torreões dourados e grande cúpula)
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const oAng = (i / 8) * Math.PI * 2;
          const ox = cx + Math.cos(oAng) * 115;
          const oy = cy + Math.sin(oAng) * 115;
          if (i === 0) ctx.moveTo(ox, oy);
          else ctx.lineTo(ox, oy);
        }
        ctx.closePath();
        ctx.fill();

        // Cúpula Real Dourada
        const goldGlow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 40);
        goldGlow.addColorStop(0, "#fef08a");
        goldGlow.addColorStop(0.6, "#eab308");
        goldGlow.addColorStop(1, "#713f12");
        ctx.fillStyle = goldGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
      } else if (era.id === 5) {
        // Era 5: Complexo Industrial (Bunkers de concreto, heliponto militar com 'H' e tubulações)
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(cx - 110, cy - 110, 220, 220);

        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = "bold 32px monospace";
        ctx.fillStyle = "#facc15";
        ctx.textAlign = "center";
        ctx.fillText("H", cx, cy + 11);
      } else if (era.id === 6) {
        // Era 6: Cratera Pós-Nuclear (Cratera incandescente com fissuras de radiação verde)
        const craterGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 135);
        craterGrad.addColorStop(0, "#ef4444");
        craterGrad.addColorStop(0.4, "#7f1d1d");
        craterGrad.addColorStop(0.7, "#10b981");
        craterGrad.addColorStop(1, "#18181b");
        ctx.fillStyle = craterGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 135, 0, Math.PI * 2);
        ctx.fill();
      } else if (era.id === 7) {
        // Era 7: Utopia Cósmica (Anéis de energia concêntricos brancos e ciano levitando)
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, Math.PI * 2);
        ctx.arc(cx, cy, 105, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. FERAS VIVAS DA FLORESTA VISTAS DE CIMA (Não apenas blips, mas anatomia viva)
      // A) A Centopeia Albina Gigante: corpo ondulante segmentado com patas twitching
      const centiBaseX = cx - 160 + Math.sin(this.tick * 0.015) * 110;
      const centiBaseY = cy + 90 + Math.cos(this.tick * 0.02) * 70;
      const centiSegments = 12;
      for (let s = 0; s < centiSegments; s++) {
        const segDist = s * 9;
        const segWave = Math.sin(this.tick * 0.08 + s * 0.6) * 10;
        const segX = centiBaseX + segDist;
        const segY = centiBaseY + segWave;

        // Patas nas laterais de cada segmento
        const legTwitch = Math.sin(this.tick * 0.2 + s * 1.2) * 5;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(segX, segY);
        ctx.lineTo(segX - 7, segY - 8 + legTwitch);
        ctx.moveTo(segX, segY);
        ctx.lineTo(segX - 7, segY + 8 - legTwitch);
        ctx.stroke();

        // Carapaça quitinosa branca/albina do segmento
        ctx.fillStyle = s === 0 ? "#ffffff" : "#f1f5f9";
        ctx.beginPath();
        ctx.arc(segX, segY, s === 0 ? 6.5 : (6.5 - s * 0.25), 0, Math.PI * 2);
        ctx.fill();

        // Cabeça com antenas sensoriais vermelhas
        if (s === 0) {
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(segX, segY);
          ctx.lineTo(segX + 10, segY - 7);
          ctx.moveTo(segX, segY);
          ctx.lineTo(segX + 10, segY + 7);
          ctx.stroke();

          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(segX + 4, segY - 2, 1.8, 0, Math.PI * 2);
          ctx.arc(segX + 4, segY + 2, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // B) Girafas Azuis pastando nas margens
      model.creatures.forEach((c, idx) => {
        if (c.type === "GIRAFFE") {
          const gx = cx + 110 + Math.sin(this.tick * 0.01 + idx) * 35;
          const gy = cy - 70 + Math.cos(this.tick * 0.012 + idx) * 45;

          // Sombra
          ctx.fillStyle = "rgba(0,0,0,0.25)";
          ctx.beginPath();
          ctx.ellipse(gx + 3, gy + 3, 10, 6, 0, 0, Math.PI * 2);
          ctx.fill();

          // Corpo com manchas azuis
          ctx.fillStyle = "#0284c7";
          ctx.beginPath();
          ctx.ellipse(gx, gy, 9, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Pescoço longo e cabeça pastando
          const neckSwing = Math.sin(this.tick * 0.04 + idx) * 3;
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(gx + 6, gy);
          ctx.lineTo(gx + 16, gy + neckSwing);
          ctx.stroke();

          ctx.fillStyle = "#7dd3fc";
          ctx.beginPath();
          ctx.arc(gx + 17, gy + neckSwing, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 6. COLONOS HUMANOS VIVOS EM TEMPO REAL (Com corpo, cabeça, roupas, marcha e balões de diálogo)
      if (model.worldHumans && model.worldHumans.length > 0) {
        model.worldHumans.forEach(hm => {
          const uX = cx + (hm.x - 480) * 0.44;
          const uY = cy + (hm.yOffset || 0) * 0.48 + Math.sin((hm.walkPhase || 0) * 0.4) * 6;
          const isSelected = hm.isSelf;

          // Sombra sob os pés
          ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
          ctx.beginPath();
          ctx.ellipse(uX + 1, uY + 5, 6, 3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Pernas em caminhada
          const legSwing = Math.sin(hm.walkPhase || this.tick * 0.1) * 3.5;
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(uX - 2, uY + 2);
          ctx.lineTo(uX - 2, uY + 5 + legSwing);
          ctx.moveTo(uX + 2, uY + 2);
          ctx.lineTo(uX + 2, uY + 5 - legSwing);
          ctx.stroke();

          // Ombros / Tronco com cor do uniforme ou da era
          ctx.fillStyle = hm.outfitColor || "#38bdf8";
          ctx.beginPath();
          ctx.roundRect(uX - 4.5, uY - 3, 9, 6, 2);
          ctx.fill();

          // Cabeça humana com tom de pele
          ctx.fillStyle = isSelected ? "#38bdf8" : "#fcd34d";
          ctx.beginPath();
          ctx.arc(uX, uY - 5, hm.isChild ? 2.5 : 3.5, 0, Math.PI * 2);
          ctx.fill();

          // Cabelo / chapéu
          ctx.fillStyle = "#451a03";
          ctx.beginPath();
          ctx.arc(uX, uY - 6.5, 2.5, Math.PI, Math.PI * 2);
          ctx.fill();

          // Sam Wilson (O Observador Sagrado na Terra) possui aura divina ciano
          if (isSelected) {
            ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(uX, uY - 2, 11, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Balão de fala ativo quando o colono está conversando!
          if (hm.currentSpeech && hm.speechTimer > 0) {
            const speechText = hm.currentSpeech.length > 28 ? hm.currentSpeech.slice(0, 27) + "…" : hm.currentSpeech;
            ctx.font = "bold 9px 'Courier New', monospace";
            const textWidth = ctx.measureText(speechText).width;
            const bubbleW = textWidth + 12;
            const bubbleH = 16;
            const bubbleX = uX - bubbleW / 2;
            const bubbleY = uY - 24;

            ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(bubbleX, bubbleY, bubbleW, bubbleH, 4);
            ctx.fill();
            ctx.stroke();

            // Rabicho do balão apontando para o colono
            ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
            ctx.beginPath();
            ctx.moveTo(uX - 3, bubbleY + bubbleH);
            ctx.lineTo(uX, bubbleY + bubbleH + 4);
            ctx.lineTo(uX + 3, bubbleY + bubbleH);
            ctx.fill();

            ctx.fillStyle = "#f8fafc";
            ctx.textAlign = "center";
            ctx.fillText(speechText, uX, bubbleY + 11);
          } else {
            // Nome do colono logo acima da cabeça
            ctx.font = "8px monospace";
            ctx.fillStyle = isSelected ? "#38bdf8" : "#ffffff";
            ctx.textAlign = "center";
            ctx.fillText(hm.name.split(" ")[0], uX, uY - 10);
          }
        });
      }

      // 7. CONE REAL DO CAMPO DE VISÃO (FOV) DA CÂMERA DE SUPERFÍCIE 360º
      // Conecta o que o jogador vê na tela principal com a vista aérea de satélite!
      const camDeg = model.cameraAngleDeg || 0;
      const camRad = (camDeg - 90) * (Math.PI / 180);
      const fovSpan = (60 * Math.PI) / 180; // 60 graus de abertura ótica da lente
      const fovRadius = Math.hypot(w, h) * 0.72;

      ctx.save();
      // Facho de luz volumétrico do campo de visão da câmera
      const fovGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, fovRadius);
      fovGrad.addColorStop(0, "rgba(56, 189, 248, 0.42)");
      fovGrad.addColorStop(0.3, "rgba(56, 189, 248, 0.16)");
      fovGrad.addColorStop(0.7, "rgba(56, 189, 248, 0.05)");
      fovGrad.addColorStop(1, "rgba(56, 189, 248, 0.0)");

      ctx.fillStyle = fovGrad;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, fovRadius, camRad - fovSpan / 2, camRad + fovSpan / 2);
      ctx.closePath();
      ctx.fill();

      // Bordas laser tracejadas do campo de visão
      ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(camRad - fovSpan / 2) * fovRadius, cy + Math.sin(camRad - fovSpan / 2) * fovRadius);
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(camRad + fovSpan / 2) * fovRadius, cy + Math.sin(camRad + fovSpan / 2) * fovRadius);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arco frontal do cone de visão com indicação de foco
      ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, fovRadius * 0.5, camRad - fovSpan / 2, camRad + fovSpan / 2);
      ctx.stroke();

      // Rótulo ótico no cone
      const labelX = cx + Math.cos(camRad) * (fovRadius * 0.52);
      const labelY = cy + Math.sin(camRad) * (fovRadius * 0.52);
      ctx.font = "bold 9px monospace";
      ctx.fillStyle = "#38bdf8";
      ctx.textAlign = "center";
      ctx.fillText(`[CAM 360º FOV: ${Math.round(camDeg)}°]`, labelX, labelY);
      ctx.restore();

      // 8. O MASTRO CENTRAL DA LENTE SAGRADA (Onde a câmera de Sam Wilson está montada)
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Tubo ótico da câmera rotacionando em direção ao ângulo atual
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(camRad) * 16, cy + Math.sin(camRad) * 16);
      ctx.stroke();

      // LED indicador de gravação pulsante da Lente
      const ledGlow = Math.sin(this.tick * 0.12) > 0 ? "#ef4444" : "#7f1d1d";
      ctx.fillStyle = ledGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // 9. TELEMETRIA TÁTICA E SATELITAL RESTRITA
      this.drawTopDownTacticalHUD(ctx, w, h, model);
    }

    drawTopDownTacticalHUD(ctx, w, h, model) {
      ctx.save();
      const camDeg = Math.round(model.cameraAngleDeg || 0);

      // Caixa de telemetria no canto superior esquerdo
      ctx.fillStyle = "rgba(3, 7, 18, 0.82)";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(16, 14, 380, 68, 4);
      ctx.fill();
      ctx.stroke();

      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "#ef4444";
      ctx.textAlign = "left";
      ctx.fillText("🔴 TRANSMISSÃO AO VIVO // FEED SATELITAL DE SUPERFÍCIE", 26, 32);

      ctx.font = "10px monospace";
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(`LENTE SAGRADA 360º: FOV ${camDeg}° | ZOOM: ${(model.zoomLevel || 1).toFixed(1)}x`, 26, 48);

      ctx.fillStyle = "#94a3b8";
      ctx.fillText(`COLÔNIA: ${model.worldHumans.length} vivos | ERA: ${model.currentEra.name}`, 26, 64);

      // Rosa dos Ventos com agulha apontando a orientação da câmera no canto superior direito
      const compassX = w - 46;
      const compassY = 46;
      ctx.fillStyle = "rgba(3, 7, 18, 0.82)";
      ctx.strokeStyle = "#334155";
      ctx.beginPath();
      ctx.arc(compassX, compassY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = "bold 9px monospace";
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "center";
      ctx.fillText("N", compassX, compassY - 15);
      ctx.fillText("S", compassX, compassY + 22);
      ctx.fillText("W", compassX - 18, compassY + 3);
      ctx.fillText("E", compassX + 18, compassY + 3);

      // Agulha da bússola girando conforme a câmera
      const camRad = (model.cameraAngleDeg - 90) * (Math.PI / 180);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(compassX, compassY);
      ctx.lineTo(compassX + Math.cos(camRad) * 18, compassY + Math.sin(camRad) * 18);
      ctx.stroke();

      // Dica interativa na barra inferior
      ctx.fillStyle = "rgba(3, 7, 18, 0.82)";
      ctx.beginPath();
      ctx.roundRect(w / 2 - 220, h - 28, 440, 22, 3);
      ctx.fill();
      ctx.font = "10px monospace";
      ctx.fillStyle = "#facc15";
      ctx.textAlign = "center";
      ctx.fillText("💡 O Cone de Luz mostra a visão exata da Lente 360º. Gire para rastrear.", w / 2, h - 14);

      ctx.restore();
    }

    drawWorldMapView(ctx, w, h, model) {
      const era = model.currentEra;

      // Oceano com grade cartográfica holográfica
      ctx.fillStyle = "#06131c";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(0, 180, 255, 0.15)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 45) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      ctx.save();
      // Continente 1: Continente Primordial (Setor Ômega - onde fica a Floresta)
      ctx.fillStyle = era.id === 6 ? "#382525" : (era.id === 7 ? "#135445" : "#19422f");
      ctx.strokeStyle = "#2be395";
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.moveTo(w * 0.28, h * 0.22);
      ctx.bezierCurveTo(w * 0.45, h * 0.18, w * 0.55, h * 0.32, w * 0.52, h * 0.55);
      ctx.bezierCurveTo(w * 0.48, h * 0.72, w * 0.35, h * 0.78, w * 0.25, h * 0.65);
      ctx.bezierCurveTo(w * 0.18, h * 0.52, w * 0.20, h * 0.30, w * 0.28, h * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Continente 2: Terras Austrais Vulcânicas (Sul)
      ctx.fillStyle = era.id === 6 ? "#291818" : "#3d321d";
      ctx.strokeStyle = "#cca033";
      ctx.beginPath();
      ctx.moveTo(w * 0.60, h * 0.50);
      ctx.bezierCurveTo(w * 0.78, h * 0.45, w * 0.88, h * 0.62, w * 0.82, h * 0.82);
      ctx.bezierCurveTo(w * 0.72, h * 0.90, w * 0.58, h * 0.80, w * 0.60, h * 0.50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Continente 3: Cordilheira Boreal de Cristal (Norte)
      ctx.fillStyle = "#1e3845";
      ctx.strokeStyle = "#60c5db";
      ctx.beginPath();
      ctx.moveTo(w * 0.62, h * 0.15);
      ctx.bezierCurveTo(w * 0.75, h * 0.12, w * 0.82, h * 0.25, w * 0.72, h * 0.35);
      ctx.bezierCurveTo(w * 0.60, h * 0.30, w * 0.58, h * 0.20, w * 0.62, h * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arquipélago das Tempestades Púrpuras
      ctx.fillStyle = "#4a2468";
      ctx.beginPath();
      ctx.arc(w * 0.12, h * 0.45, 12, 0, Math.PI * 2);
      ctx.arc(w * 0.15, h * 0.55, 9, 0, Math.PI * 2);
      ctx.arc(w * 0.10, h * 0.62, 14, 0, Math.PI * 2);
      ctx.fill();

      // Ponto exato da Câmera "A Floresta"
      const camMapX = w * 0.38;
      const camMapY = h * 0.42;

      const pulseR = (this.tick * 1.5) % 40 + 8;
      ctx.strokeStyle = "#ffff00";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(camMapX, camMapY, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ffdd00";
      ctx.beginPath();
      ctx.arc(camMapX, camMapY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffff00";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "left";
      ctx.fillText("▲ LOCAL DA CÂMERA: A FLORESTA (SETOR ÔMEGA)", camMapX + 14, camMapY + 4);

      // Rotas de expansão da civilização dependendo da Era
      if (era.id >= 3 && era.id <= 5) {
        ctx.strokeStyle = "rgba(0, 255, 128, 0.75)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(camMapX, camMapY);
        ctx.lineTo(w * 0.32, h * 0.60);
        ctx.moveTo(camMapX, camMapY);
        ctx.lineTo(w * 0.48, h * 0.32);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (era.id === 6) {
        ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
        ctx.beginPath();
        ctx.arc(camMapX + 60, camMapY - 30, 35, 0, Math.PI * 2);
        ctx.arc(w * 0.70, h * 0.65, 45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff4444";
        ctx.font = "bold 10px monospace";
        ctx.fillText("⚠️ ZONA DE IMPACTO NUCLEAR", camMapX + 40, camMapY - 45);
      } else if (era.id === 7) {
        ctx.strokeStyle = "rgba(0, 255, 255, 0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(camMapX, camMapY, 80, 0, Math.PI * 2);
        ctx.arc(w * 0.70, h * 0.65, 60, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(camMapX, camMapY);
        ctx.lineTo(w * 0.85, 40);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = "10px monospace";
        ctx.fillText("▲ ELEVADOR ORBITAL & COLÔNIA LUNAR", w * 0.62, 35);
      }

      ctx.restore();

      this.drawWorldMapHUD(ctx, w, h, model);
    }

    drawWorldMapHUD(ctx, w, h, model) {
      ctx.save();
      ctx.font = "12px monospace";
      ctx.fillStyle = "#00e1ff";
      ctx.textAlign = "left";
      ctx.fillText("🌍 PLANISFÉRIO PLANETÁRIO // EXOPLANETA AVID-ALPHA", 24, 26);
      ctx.fillText("CARTOGRAFIA MILITAR // CONTINENTES DESCONHECIDOS", 24, 44);
      ctx.fillText("CONTINENTES: SETOR ÔMEGA (FLORESTA), TERRAS VULCÂNICAS, CRISTA BOREAL", 24, 62);

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("[1] CÂMERA 360º | [2] VISÃO DE CIMA | [3] MAPA-MÚNDI", w - 16, 26);
      ctx.fillText(`ERA ATIVA: ${model.currentEra.name} (Nível ${model.currentEra.id})`, w - 16, 44);

      ctx.restore();
    }

    drawAtmosphericSky(ctx, w, h, era, weather) {
      if (!this.skyGradients) this.skyGradients = new Map();
      const skyKey = `${era.id}_${weather.id}`;
      let grad = this.skyGradients.get(skyKey);

      if (!grad) {
        grad = ctx.createLinearGradient(0, 0, 0, h);
        if (era.id === 6) {
          // Holocausto Nuclear: Céu carmesim escuro com fuligem
          grad.addColorStop(0, "#190505");
          grad.addColorStop(0.5, "#421008");
          grad.addColorStop(1, "#1c0b05");
        } else if (era.id === 7) {
          // Utopia Cósmica: Aurora turquesa e céu azul-índigo
          grad.addColorStop(0, "#030c1c");
          grad.addColorStop(0.4, "#0b253b");
          grad.addColorStop(0.8, "#154d48");
          grad.addColorStop(1, "#173328");
        } else if (weather.id === "PURPLE_RAIN") {
          // Tempestade de Chuva Púrpura
          grad.addColorStop(0, "#170624");
          grad.addColorStop(0.5, "#331247");
          grad.addColorStop(1, "#14211b");
        } else if (weather.id === "NIGHT") {
          // Noite da Lua Alaranjada
          grad.addColorStop(0, "#0b0c14");
          grad.addColorStop(0.6, "#241710");
          grad.addColorStop(1, "#0d1a14");
        } else if (weather.id === "FIRE") {
          // Fogo Florestal: Fumaça densa e chamas
          grad.addColorStop(0, "#1c0a04");
          grad.addColorStop(0.5, "#4d1d09");
          grad.addColorStop(1, "#261307");
        } else {
          // Dia Realista: Floresta densa e sombria com névoa verde-escura
          grad.addColorStop(0, "#081611");
          grad.addColorStop(0.4, "#132b20");
          grad.addColorStop(0.8, "#1a3d2c");
          grad.addColorStop(1, "#1a3024");
        }
        this.skyGradients.set(skyKey, grad);
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Lua Alaranjada ou Celestial
      if (weather.id === "NIGHT" || era.id === 7) {
        const moonX = w * 0.72;
        const moonY = h * 0.22;
        const moonRadius = 42;

        if (!this.moonGradients) this.moonGradients = new Map();
        const moonKey = era.id === 7 ? "utopia" : "normal";
        let moonGlow = this.moonGradients.get(moonKey);
        if (!moonGlow) {
          moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 140);
          if (era.id === 7) {
            moonGlow.addColorStop(0, "rgba(180, 240, 255, 0.95)");
            moonGlow.addColorStop(0.4, "rgba(70, 180, 220, 0.4)");
            moonGlow.addColorStop(1, "rgba(20, 60, 100, 0)");
          } else {
            moonGlow.addColorStop(0, "rgba(255, 170, 60, 0.95)");
            moonGlow.addColorStop(0.4, "rgba(220, 90, 20, 0.45)");
            moonGlow.addColorStop(1, "rgba(100, 30, 10, 0)");
          }
          this.moonGradients.set(moonKey, moonGlow);
        }

        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 140, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = era.id === 7 ? "#dffffa" : "#ffa347";
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawGodRays(ctx, w, h, era, weather, angleOffset) {
      if (era.id === 6 || weather.id === "FIRE") return; // Fumaça densa bloqueia raios

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      const rayCount = 7;
      const sourceX = (w * 0.4 - (angleOffset * 0.2) % w + w) % w;

      for (let i = 0; i < rayCount; i++) {
        const rx = sourceX + (i - rayCount / 2) * 110;
        const rayAlpha = Math.sin(this.tick * 0.02 + i) * 0.04 + 0.08;

        const rayGrad = ctx.createLinearGradient(rx, 0, rx + 120, h * 0.85);
        if (weather.id === "PURPLE_RAIN") {
          rayGrad.addColorStop(0, `rgba(180, 100, 255, ${rayAlpha * 1.5})`);
          rayGrad.addColorStop(1, "rgba(120, 50, 200, 0)");
        } else {
          rayGrad.addColorStop(0, `rgba(200, 255, 210, ${rayAlpha})`);
          rayGrad.addColorStop(1, "rgba(140, 200, 160, 0)");
        }

        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rx - 25, 0);
        ctx.lineTo(rx + 25, 0);
        ctx.lineTo(rx + 160, h * 0.85);
        ctx.lineTo(rx + 80, h * 0.85);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    drawDistantMountains(ctx, w, h, angleOffset, era) {
      ctx.save();
      const offset = (angleOffset * 0.25) % w;

      ctx.fillStyle = era.id === 6 ? "rgba(35, 18, 18, 0.95)" : "rgba(12, 28, 20, 0.95)";

      for (let pass = -1; pass <= 2; pass++) {
        const bx = pass * w - offset;
        ctx.beginPath();
        ctx.moveTo(bx, h * 0.75);
        ctx.lineTo(bx + w * 0.2, h * 0.52);
        ctx.lineTo(bx + w * 0.42, h * 0.65);
        ctx.lineTo(bx + w * 0.72, h * 0.48);
        ctx.lineTo(bx + w, h * 0.75);
        ctx.lineTo(bx + w, h);
        ctx.lineTo(bx, h);
        ctx.fill();
      }
      ctx.restore();
    }

    drawVolumetricFog(ctx, w, h, intensity = 0.5) {
      ctx.save();
      if (!this.fogGradient) {
        this.fogGradient = ctx.createLinearGradient(0, h * 0.45, 0, h * 0.85);
        this.fogGradient.addColorStop(0, "rgba(20, 48, 36, 0)");
        this.fogGradient.addColorStop(0.5, "rgba(30, 68, 50, 0.14)");
        this.fogGradient.addColorStop(1, "rgba(15, 36, 26, 0)");
      }
      const fogWave = Math.sin(this.tick * 0.015) * 15;
      ctx.fillStyle = this.fogGradient;
      ctx.fillRect(0, h * 0.4 + fogWave, w, h * 0.45);
      ctx.restore();
    }

    drawTreeLayer(ctx, w, h, angleOffset, layerIndex, era) {
      ctx.save();

      // Cache estático de velocidades e paletas de cores para evitar alocações a cada frame
      if (!this._treeSpeeds) {
        this._treeSpeeds = [0.4, 0.65, 1.0, 1.45];
        this._treeColors = {
          0: { trunk: "#0c1d15", leaf: "#102a1e" },
          1: { trunk: "#122a1f", leaf: "#173a2a" },
          2: { trunk: "#18382a", leaf: "#214e38" },
          3: { trunk: "#08130d", leaf: "#0e2417" }
        };
        this._burnedColors = {
          0: { trunk: "#1a1212", leaf: "#241818" },
          1: { trunk: "#1a1212", leaf: "#241818" },
          2: { trunk: "#1a1212", leaf: "#241818" },
          3: { trunk: "#1a1212", leaf: "#241818" }
        };
      }

      const layerSpeed = this._treeSpeeds[layerIndex];
      const offset = (angleOffset * layerSpeed) % (w * 2.5);
      const colors = (era.id === 6) ? this._burnedColors : this._treeColors;

      // Pré-filtra camadas uma única vez para evitar 240 alocações de array por segundo
      if (!this.treesByLayer) {
        this.treesByLayer = [
          this.treeSeeds.filter(t => t.layer === 0),
          this.treeSeeds.filter(t => t.layer === 1),
          this.treeSeeds.filter(t => t.layer === 2),
          this.treeSeeds.filter(t => t.layer === 3)
        ];
      }
      const layerTrees = this.treesByLayer[layerIndex];

      for (let i = 0; i < layerTrees.length; i++) {
        const tree = layerTrees[i];
        let screenX = (tree.x - offset + w * 2.5) % (w * 2.5);
        if (screenX > w + 150) screenX -= w * 2.5;

        // Frustum culling: pula árvores fora da tela para acelerar renderização
        if (screenX < -150 || screenX > w + 150) continue;

        // Vento físico balançando os galhos
        const windSway = Math.sin(this.tick * 0.03 + tree.swayOffset) * (4 + layerIndex * 3);
        const groundY = h * 0.78;
        const treeTopY = groundY - tree.height;

        // Tronco realista com formato cônico e raízes
        ctx.fillStyle = colors[layerIndex].trunk;
        ctx.beginPath();
        ctx.moveTo(screenX - tree.trunkWidth * 0.6, groundY);
        // Raízes no solo
        ctx.quadraticCurveTo(screenX - tree.trunkWidth * 1.2, groundY + 15, screenX - tree.trunkWidth * 1.5, groundY + 25);
        ctx.lineTo(screenX + tree.trunkWidth * 1.5, groundY + 25);
        ctx.quadraticCurveTo(screenX + tree.trunkWidth * 1.2, groundY + 15, screenX + tree.trunkWidth * 0.6, groundY);
        // Tronco afunilando para o topo
        ctx.lineTo(screenX + windSway * 0.4 + tree.trunkWidth * 0.2, treeTopY);
        ctx.lineTo(screenX + windSway * 0.4 - tree.trunkWidth * 0.2, treeTopY);
        ctx.closePath();
        ctx.fill();

        // Copa de Pinheiro / Folhagem Orgânica Realista
        ctx.fillStyle = colors[layerIndex].leaf;
        const tiers = 4;
        for (let tier = 0; tier < tiers; tier++) {
          const tierY = groundY - tree.height * (0.35 + tier * 0.2);
          const tierWidth = tree.canopyWidth * (1.1 - tier * 0.22);
          const sway = windSway * (0.4 + tier * 0.2);

          ctx.beginPath();
          ctx.moveTo(screenX + sway - tierWidth * 0.5, tierY);
          ctx.quadraticCurveTo(screenX + sway, tierY - 35, screenX + sway, tierY - 45);
          ctx.quadraticCurveTo(screenX + sway, tierY - 35, screenX + sway + tierWidth * 0.5, tierY);
          ctx.quadraticCurveTo(screenX + sway, tierY + 12, screenX + sway - tierWidth * 0.5, tierY);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    drawGroundTerrain(ctx, w, h, era) {
      ctx.save();
      const groundY = h * 0.78;

      const grad = ctx.createLinearGradient(0, groundY, 0, h);
      if (era.id === 6) {
        grad.addColorStop(0, "#191212");
        grad.addColorStop(0.3, "#2b1c1c");
        grad.addColorStop(1, "#0d0a0a");
      } else {
        grad.addColorStop(0, "#12261b");
        grad.addColorStop(0.3, "#1a3828");
        grad.addColorStop(1, "#0a1710");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      // Solo acidentado com colinas
      for (let x = 0; x <= w; x += 40) {
        const ny = groundY + Math.sin(x * 0.015) * 8;
        ctx.lineTo(x, ny);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Samambaias e tufos de relva
      ctx.fillStyle = era.id === 6 ? "#1c1414" : "#1a3d2c";
      for (let fx = 20; fx < w; fx += 50) {
        const fy = groundY + Math.sin(fx * 0.015) * 8;
        ctx.beginPath();
        ctx.arc(fx, fy + 4, 14, Math.PI, 0);
        ctx.fill();
      }

      ctx.restore();
    }

    drawCivilizationStructures(ctx, w, h, angleOffset, era, model) {
      const cx = (w * 0.5 - (angleOffset % w) + w) % w;
      if (cx < -250 || cx > w + 250) return; // Frustum culling: não desenha estruturas fora do campo visual
      const groundY = h * 0.78;

      ctx.save();

      switch (era.id) {
        case 0:
          // Floresta Selvagem Primitiva: Cogumelos bioluminescentes gigantes e carcaça de predador
          this.drawPrimitiveWildernessDetails(ctx, cx, groundY);
          break;

        case 1:
          // Primeiros Refugiados: Cabanas improvisadas de galhos e tochas de sobrevivência
          this.drawRefugeeShelters(ctx, cx, groundY);
          break;

        case 2:
          // Culto da Fogueira Sagrada: Luz dinâmica e devotos orando
          this.drawRealisticCampfire(ctx, cx, groundY);
          this.drawCultWorshipers(ctx, cx, groundY + 10, 7);
          break;

        case 3:
          // Altar Sagrado da Lente Onisciente: Altar de oferendas virado para a câmera
          this.drawSacredLensAltar(ctx, cx, groundY);
          this.drawCultWorshipers(ctx, cx, groundY + 10, 8);
          break;

        case 4:
          // Stonehenge / Megálitos com Runas Brilhantes
          this.drawRealisticMegaliths(ctx, cx, groundY);
          this.drawRealisticCampfire(ctx, cx, groundY + 10, 0.7);
          break;

        case 5:
          // Aldeia da Idade do Bronze: Paliçadas de madeira, forjas e choupanas
          this.drawBronzeSettlement(ctx, cx, groundY);
          break;

        case 6:
          // Cavalaria das Girafas Azuis: Currais com girafas domadas e estandartes
          this.drawGiraffeStables(ctx, cx, groundY);
          this.drawBronzeSettlement(ctx, cx - 180, groundY);
          break;

        case 7:
          // Feudalismo & Guerra das Facções: Paliçadas em chamas, muralhas e bandeiras
          this.drawFeudalBattlements(ctx, cx, groundY);
          break;

        case 8:
          // O Império da Torre Dourada
          this.drawGoldenTowerRamparts(ctx, cx, groundY);
          break;

        case 9:
          // Renascença & Cidadela dos Eruditos: Observatório astronômico e biblioteca de pedra
          this.drawRenaissanceObservatory(ctx, cx, groundY);
          break;

        case 10:
          // Complexo Militar Moderno com Holofotes e Bunker Ômega
          this.drawMilitaryContainmentBunker(ctx, cx, groundY);
          break;

        case 11:
          // Cogumelo Atômico Piroclástico & Tempestade de Cinzas
          this.drawPyroclasticNuclearMushroom(ctx, cx, groundY - 80);
          break;

        case 12:
          // Utopia Futurista Transcendente
          this.drawFuturisticCyberUtopia(ctx, cx, groundY);
          break;
      }

      ctx.restore();
    }

    drawPrimitiveWildernessDetails(ctx, x, y) {
      // Cogumelos azuis alienígenas brilhantes no solo
      for (let i = -120; i <= 120; i += 60) {
        const mx = x + i;
        const my = y + 8;
        const mGlow = ctx.createRadialGradient(mx, my - 12, 2, mx, my - 12, 35);
        mGlow.addColorStop(0, "rgba(0, 255, 255, 0.6)");
        mGlow.addColorStop(1, "rgba(0, 200, 255, 0)");
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(mx, my - 12, 35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#00ffee";
        ctx.beginPath();
        ctx.arc(mx, my - 10, 10, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(mx - 2, my - 10, 4, 10);
      }

      // Costelas fósseis gigantes de criatura anômala morta
      ctx.strokeStyle = "rgba(180, 195, 185, 0.4)";
      ctx.lineWidth = 4;
      for (let r = -90; r <= 90; r += 30) {
        ctx.beginPath();
        ctx.arc(x + r, y + 15, 30, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
    }

    drawRefugeeShelters(ctx, x, y) {
      // Cabanas improvisadas de galhos cruzados
      const huts = [-80, 0, 80];
      huts.forEach(hx => {
        const pos = x + hx;
        ctx.fillStyle = "#2d1f14";
        ctx.beginPath();
        ctx.moveTo(pos - 25, y + 6);
        ctx.lineTo(pos, y - 35);
        ctx.lineTo(pos + 25, y + 6);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#4a3320";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Entrada escura da cabana
        ctx.fillStyle = "#120c08";
        ctx.beginPath();
        ctx.arc(pos, y + 6, 8, Math.PI, 0);
        ctx.fill();
      });

      // Fumaça tênue subindo da fogueira de sobrevivência
      this.drawRealisticCampfire(ctx, x + 40, y + 5, 0.45);
    }

    drawSacredLensAltar(ctx, x, y) {
      // Altar de pedra em degraus
      ctx.fillStyle = "#334139";
      ctx.fillRect(x - 55, y - 10, 110, 16);
      ctx.fillStyle = "#42544a";
      ctx.fillRect(x - 40, y - 24, 80, 14);

      // Tigela de oferenda com chamas sagradas voltadas para a lente
      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.arc(x, y - 24, 14, 0, Math.PI);
      ctx.fill();

      // Fogo ritual no altar
      this.drawRealisticCampfire(ctx, x, y - 24, 0.55);

      // Dois totens laterais com runas de seiva
      [-70, 70].forEach(tx => {
        ctx.fillStyle = "#27332c";
        ctx.fillRect(x + tx - 5, y - 65, 10, 70);
        ctx.fillStyle = "rgba(0, 255, 180, 0.85)";
        ctx.fillRect(x + tx - 2, y - 50, 4, 12);
        ctx.fillRect(x + tx - 2, y - 30, 4, 12);
      });
    }

    drawGiraffeStables(ctx, x, y) {
      // Cercado e estábulos de madeira
      ctx.strokeStyle = "#4a3320";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 120, y - 15);
      ctx.lineTo(x + 120, y - 15);
      ctx.moveTo(x - 120, y - 35);
      ctx.lineTo(x + 120, y - 35);
      ctx.stroke();

      for (let p = -120; p <= 120; p += 30) {
        ctx.fillStyle = "#332215";
        ctx.fillRect(x + p - 3, y - 50, 6, 55);
      }

      // Girafa azul domesticada com arreios de bronze
      this.drawRealisticGiraffe(ctx, x - 20, y - 20, 0.75, true);

      // Estandartes do clã da cavalaria
      ctx.fillStyle = "#0077b6";
      ctx.beginPath();
      ctx.moveTo(x + 60, y - 85);
      ctx.lineTo(x + 105, y - 70);
      ctx.lineTo(x + 60, y - 55);
      ctx.fill();
    }

    drawFeudalBattlements(ctx, x, y) {
      // Bastilha fortificada de pedra
      ctx.fillStyle = "#2b3630";
      ctx.fillRect(x - 130, y - 55, 260, 60);

      // Ameias
      for (let b = -130; b < 130; b += 22) {
        ctx.fillRect(x + b, y - 70, 14, 15);
      }

      // Estandarte Marta (Roxo) vs Estandarte Liberdade (Verde)
      ctx.fillStyle = "#7209b7";
      ctx.fillRect(x - 80, y - 100, 28, 20);
      ctx.fillStyle = "#2a9d8f";
      ctx.fillRect(x + 60, y - 100, 28, 20);

      // Cratera com labaredas de cerco
      this.drawRealisticCampfire(ctx, x, y + 2, 0.6);
    }

    drawRenaissanceObservatory(ctx, x, y) {
      // Prédio da Academia de Ciências
      ctx.fillStyle = "#dfd8c8";
      ctx.fillRect(x - 90, y - 75, 180, 80);

      // Cúpula do observatório
      ctx.fillStyle = "#6c757d";
      ctx.beginPath();
      ctx.arc(x, y - 75, 45, Math.PI, 0);
      ctx.fill();

      // Telescópio de latão apontado para a lua alaranjada
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x, y - 85);
      ctx.lineTo(x + 40, y - 130);
      ctx.stroke();

      // Colunas clássicas
      ctx.fillStyle = "#c5baa6";
      [-70, -35, 35, 70].forEach(colX => {
        ctx.fillRect(x + colX - 4, y - 75, 8, 80);
      });
    }

    drawHumanColonists(ctx, w, h, angleOffset, model) {
      if (!model.worldHumans || model.worldHumans.length === 0) return;

      const groundY = h * 0.79;

      ctx.save();

      for (let i = 0; i < model.worldHumans.length; i++) {
        const hm = model.worldHumans[i];

        // Mapeia coordenada 360º para a tela da câmera
        const screenX = ((hm.x - (angleOffset % w) + w) % w);

        // Se fora da tela visível, pula
        if (screenX < -50 || screenX > w + 50) continue;

        const hy = groundY + (hm.yOffset || 0);
        const walkPhase = hm.walkPhase || 0;

        // 1. Sombra dos pés no chão
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.ellipse(screenX, hy + 2, 9, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Sam Wilson: Efeitos Especiais de Transcendência / Ascensão Cósmica
        if (hm.isSelf) {
          const auraPulse = 0.7 + Math.sin(this.tick * 0.08) * 0.25;
          const aura = ctx.createRadialGradient(screenX, hy - 16, 2, screenX, hy - 16, 40);
          aura.addColorStop(0, `rgba(255, 255, 255, ${auraPulse})`);
          aura.addColorStop(0.35, `rgba(0, 255, 255, ${auraPulse * 0.65})`);
          aura.addColorStop(1, "rgba(0, 200, 255, 0)");
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(screenX, hy - 16, 40, 0, Math.PI * 2);
          ctx.fill();

          // Partículas estelares
          for (let p = 0; p < 4; p++) {
            const pAng = (this.tick * 0.05) + p * (Math.PI / 2);
            const px = screenX + Math.cos(pAng) * 20;
            const py = hy - 16 + Math.sin(pAng) * 12;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 3. Pernas com Animação de Caminhada
        const legSwing = Math.sin(walkPhase) * 6;
        ctx.strokeStyle = hm.isSelf ? "#00ffff" : "#1a1a1a";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(screenX - 2, hy - 12);
        ctx.lineTo(screenX - 3 - legSwing, hy);
        ctx.moveTo(screenX + 2, hy - 12);
        ctx.lineTo(screenX + 3 + legSwing, hy);
        ctx.stroke();

        // 4. Tronco e Roupa Diferenciada por Papel / Departamento
        const torsoY = hy - 23;
        let outfitColor = hm.outfitColor || "#3a86ff";
        if (hm.isSelf) outfitColor = "#ffffff";
        else if (hm.empId === "emp_helena") outfitColor = "#f8f9fa"; // Jaleco médico
        else if (hm.empId === "emp_carlos") outfitColor = "#e76f51"; // Colete de engenharia
        else if (hm.empId === "emp_jennifer") outfitColor = "#d90429"; // Blazer vermelho RH
        else if (hm.empId === "emp_thomas") outfitColor = "#1d3557"; // Terno comercial azul
        else if (hm.empId === "emp_marta") outfitColor = "#7209b7"; // Roxo executivo
        else if (hm.empId === "emp_roberto") outfitColor = "#2a9d8f"; // Macacão azul-petróleo

        ctx.fillStyle = outfitColor;
        ctx.fillRect(screenX - 5, torsoY, 10, 12);

        // Distintivo médico da Helena
        if (hm.empId === "emp_helena") {
          ctx.fillStyle = "#e63946";
          ctx.fillRect(screenX - 3, torsoY + 4, 6, 2);
          ctx.fillRect(screenX - 1, torsoY + 2, 2, 6);
        }

        // 5. Braços
        const armSwing = Math.cos(walkPhase) * 5;
        ctx.strokeStyle = outfitColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (hm.lookingAtCamera) {
          // Braço levantado saudando / orando para a Câmera
          ctx.moveTo(screenX - 4, torsoY + 2);
          ctx.lineTo(screenX - 6, torsoY + 10);
          ctx.moveTo(screenX + 4, torsoY + 2);
          ctx.lineTo(screenX + 9, torsoY - 8);
        } else {
          ctx.moveTo(screenX - 4, torsoY + 2);
          ctx.lineTo(screenX - 6 - armSwing, torsoY + 10);
          ctx.moveTo(screenX + 4, torsoY + 2);
          ctx.lineTo(screenX + 6 + armSwing, torsoY + 10);
        }
        ctx.stroke();

        // 6. Cabeça e Acessórios
        const headY = torsoY - 6;
        ctx.fillStyle = hm.isSelf ? "#e0fbfc" : "#ffdbac";
        ctx.beginPath();
        ctx.arc(screenX, headY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Olhar direto para a Câmera se estiver em interação com a Lente
        if (hm.lookingAtCamera) {
          ctx.fillStyle = hm.isSelf ? "#00ffff" : "#111827";
          ctx.fillRect(screenX - 2.5, headY - 1, 1.5, 1.5);
          ctx.fillRect(screenX + 1, headY - 1, 1.5, 1.5);
        }

        if (hm.isSelf) {
          ctx.strokeStyle = "#00ffff";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(screenX, headY - 6, 6, 2, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (hm.empId === "emp_carlos") {
          ctx.fillStyle = "#ffd166";
          ctx.beginPath();
          ctx.arc(screenX, headY - 2, 5.5, Math.PI, 0);
          ctx.fill();
        } else if (hm.empId === "emp_jennifer") {
          ctx.fillStyle = "#f4d06f";
          ctx.beginPath();
          ctx.arc(screenX, headY - 2, 5, Math.PI * 0.9, 0);
          ctx.fill();
        }

        // Retículo de Foco de Vigilância Quântica (se clicado pelo jogador)
        if (model.focusedHuman === hm) {
          ctx.save();
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 1.6;
          const bX = screenX - 16;
          const bY = hy - 36;
          const bW = 32;
          const bH = 42;
          const bL = 6;
          ctx.beginPath();
          ctx.moveTo(bX, bY + bL); ctx.lineTo(bX, bY); ctx.lineTo(bX + bL, bY);
          ctx.moveTo(bX + bW - bL, bY); ctx.lineTo(bX + bW, bY); ctx.lineTo(bX + bW, bY + bL);
          ctx.moveTo(bX, bY + bH - bL); ctx.lineTo(bX, bY + bH); ctx.lineTo(bX + bL, bY + bH);
          ctx.moveTo(bX + bW - bL, bY + bH); ctx.lineTo(bX + bW, bY + bH); ctx.lineTo(bX + bW, bY + bH - bL);
          ctx.stroke();

          ctx.font = "bold 8px monospace";
          ctx.fillStyle = "#38bdf8";
          ctx.textAlign = "center";
          ctx.fillText("📷 FOCO QUÂNTICO", screenX, bY - 4);
          ctx.restore();
        }

        // 7. Etiqueta com Nome e Departamento (ou Geração se for filho)
        ctx.font = "bold 9px monospace";
        const cleanColName = cleanPersonName(hm.name);
        const displayName = hm.isSelf ? "★ SAM WILSON ★" : (hm.isChild ? `👶 ${cleanColName.split(" ")[0]} (G${hm.generation || 1})` : `${cleanColName.split(" ")[0]} (${(hm.department || "").substring(0, 3)})`);
        const tagW = ctx.measureText(displayName).width;
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.fillRect(screenX - tagW / 2 - 3, headY - 17, tagW + 6, 11);
        ctx.strokeStyle = hm.isSelf ? "#00ffff" : (hm.isChild ? "#ffb703" : "#55ff55");
        ctx.lineWidth = 0.8;
        ctx.strokeRect(screenX - tagW / 2 - 3, headY - 17, tagW + 6, 11);

        ctx.fillStyle = hm.isSelf ? "#00ffff" : (hm.isChild ? "#ffdd55" : "#ffffff");
        ctx.textAlign = "center";
        ctx.fillText(displayName, screenX, headY - 8);

        // 8. Balão de Fala Dinâmico com Diálogo Lore & Relação
        if (hm.currentSpeech && hm.speechAlpha > 0.05) {
          this.drawSpeechBubble(ctx, screenX, headY - 22, hm.currentSpeech, hm.speechAlpha, hm.isSelf, hm.relationshipBadge);
        }
      }

      ctx.restore();
    }

    addSocialParticle(x, y, text, color = "#f472b6") {
      if (!this.socialParticles) this.socialParticles = [];
      this.socialParticles.push({
        x,
        y,
        text,
        color,
        alpha: 1.0,
        vy: 0.9
      });
      if (this.socialParticles.length > 30) this.socialParticles.shift();
    }

    drawSocialParticles(ctx, w, h) {
      if (!this.socialParticles || this.socialParticles.length === 0) return;
      ctx.save();
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      for (let i = this.socialParticles.length - 1; i >= 0; i--) {
        const sp = this.socialParticles[i];
        sp.y -= sp.vy;
        sp.alpha -= 0.016;
        if (sp.alpha <= 0) {
          this.socialParticles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, sp.alpha);
        ctx.fillStyle = sp.color || "#f472b6";
        ctx.fillText(sp.text, sp.x, sp.y);
      }
      ctx.restore();
    }

    drawSpeechBubble(ctx, x, y, text, alpha = 1, isSelf = false, badge = null) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, Math.max(0, alpha));
      ctx.font = "bold 10px monospace";

      // Quebra automática de texto
      const maxW = 190;
      const words = text.split(" ");
      const lines = [];
      let curLine = words[0] || "";

      for (let w = 1; w < words.length; w++) {
        const testLine = curLine + " " + words[w];
        if (ctx.measureText(testLine).width < maxW) {
          curLine = testLine;
        } else {
          lines.push(curLine);
          curLine = words[w];
        }
      }
      lines.push(curLine);

      let textW = 0;
      lines.forEach(l => {
        textW = Math.max(textW, ctx.measureText(l).width);
      });
      if (badge && badge.label) {
        textW = Math.max(textW, ctx.measureText(`${badge.icon || ""} [${badge.label}]`).width + 6);
      }

      const badgeHeaderH = (badge && badge.label) ? 13 : 0;
      const boxW = Math.max(70, textW + 16);
      const boxH = lines.length * 12 + 10 + badgeHeaderH;
      const boxX = Math.max(8, Math.min(this.canvas.width - boxW - 8, x - boxW / 2));
      const boxY = y - boxH;

      // Fundo retrô terminal
      ctx.fillStyle = isSelf ? "rgba(0, 30, 40, 0.94)" : "rgba(10, 22, 14, 0.94)";
      ctx.fillRect(boxX, boxY, boxW, boxH);

      // Borda luminosa de acordo com a relação
      const strokeColor = badge ? (badge.type === "ROMANCE" ? "#f472b6" : (badge.type === "RIVAL" ? "#ef4444" : (badge.type === "CAMERA" ? "#38bdf8" : "#10b981"))) : (isSelf ? "#00ffff" : "#00ff7f");
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      // Ponta do balão apontando para o personagem
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.moveTo(x - 4, boxY + boxH);
      ctx.lineTo(x + 4, boxY + boxH);
      ctx.lineTo(x, boxY + boxH + 5);
      ctx.fill();

      let textStartY = boxY + 11;
      // Header de status social / relação
      if (badge && badge.label) {
        ctx.textAlign = "left";
        ctx.fillStyle = badge.type === "ROMANCE" ? "#fbcfe8" : (badge.type === "RIVAL" ? "#fca5a5" : (badge.type === "CAMERA" ? "#7dd3fc" : "#6ee7b7"));
        ctx.font = "bold 9px monospace";
        ctx.fillText(`${badge.icon || ""} [${badge.label}]`, boxX + 7, textStartY);
        textStartY += 12;
      }

      // Linhas de texto
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "left";
      ctx.fillStyle = isSelf ? "#b0ffff" : "#ffffff";
      lines.forEach((l, idx) => {
        ctx.fillText(l, boxX + 7, textStartY + idx * 12);
      });

      ctx.restore();
    }

    drawRealisticCampfire(ctx, x, y, scale = 1) {
      // Iluminação pontual no solo ao redor da fogueira
      const glowGrad = ctx.createRadialGradient(x, y - 10, 10, x, y - 10, 180 * scale);
      glowGrad.addColorStop(0, "rgba(255, 160, 40, 0.65)");
      glowGrad.addColorStop(0.4, "rgba(230, 80, 20, 0.25)");
      glowGrad.addColorStop(1, "rgba(200, 50, 10, 0)");

      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(x, y - 10, 180 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Troncos de madeira cruzados
      ctx.strokeStyle = "#382214";
      ctx.lineWidth = 7 * scale;
      ctx.beginPath();
      ctx.moveTo(x - 30 * scale, y + 8 * scale);
      ctx.lineTo(x + 30 * scale, y - 2 * scale);
      ctx.moveTo(x + 28 * scale, y + 8 * scale);
      ctx.lineTo(x - 28 * scale, y - 2 * scale);
      ctx.stroke();

      // Chamas cintilantes
      const flameH = (45 + Math.sin(this.tick * 0.4) * 10) * scale;
      const flameGrad = ctx.createLinearGradient(x, y, x, y - flameH);
      flameGrad.addColorStop(0, "#ffffff");
      flameGrad.addColorStop(0.2, "#ffdd44");
      flameGrad.addColorStop(0.6, "#ff6600");
      flameGrad.addColorStop(1, "rgba(200, 20, 0, 0)");

      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(x - 16 * scale, y);
      ctx.quadraticCurveTo(x - 22 * scale, y - flameH * 0.5, x, y - flameH);
      ctx.quadraticCurveTo(x + 22 * scale, y - flameH * 0.5, x + 16 * scale, y);
      ctx.closePath();
      ctx.fill();
    }

    drawCultWorshipers(ctx, x, y, count) {
      ctx.fillStyle = "#0a1710";
      for (let i = 0; i < count; i++) {
        const px = x + (i - count / 2) * 32;
        const bow = Math.sin(this.tick * 0.08 + i) * 4;

        // Corpo prostrado adorando a câmera
        ctx.beginPath();
        ctx.ellipse(px, y + bow, 8, 16, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cabeça
        ctx.beginPath();
        ctx.arc(px + 6, y - 12 + bow, 6, 0, Math.PI * 2);
        ctx.fill();

        // Braços estendidos em oração para a lente
        ctx.strokeStyle = "#0a1710";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, y + bow);
        ctx.lineTo(px + 12, y - 18 + bow);
        ctx.stroke();
      }
    }

    drawRealisticMegaliths(ctx, x, y) {
      const stones = [-140, -85, -30, 30, 85, 140];
      for (let i = 0; i < stones.length; i++) {
        const sx = x + stones[i];
        const sh = 95 + (Math.abs(stones[i]) % 20);

        // Rocha de granito esculpida
        const stoneGrad = ctx.createLinearGradient(sx - 14, y - sh, sx + 14, y);
        stoneGrad.addColorStop(0, "#334239");
        stoneGrad.addColorStop(0.5, "#243029");
        stoneGrad.addColorStop(1, "#18211c");

        ctx.fillStyle = stoneGrad;
        ctx.fillRect(sx - 14, y - sh, 28, sh);

        // Runas místicas brilhantes esculpidas na pedra
        ctx.strokeStyle = "rgba(0, 255, 140, 0.75)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, y - sh + 20);
        ctx.lineTo(sx, y - sh + 55);
        ctx.moveTo(sx - 6, y - sh + 30);
        ctx.lineTo(sx + 6, y - sh + 45);
        ctx.stroke();
      }

      // Vigas superiores de pedra
      ctx.fillStyle = "#293830";
      ctx.fillRect(x - 145, y - 105, 120, 18);
      ctx.fillRect(x + 25, y - 105, 120, 18);
    }

    drawBronzeSettlement(ctx, x, y) {
      // Paliçadas de estacas pontiagudas de madeira
      ctx.fillStyle = "#3d2b1a";
      for (let px = x - 180; px <= x + 180; px += 16) {
        ctx.beginPath();
        ctx.moveTo(px - 6, y);
        ctx.lineTo(px - 6, y - 45);
        ctx.lineTo(px, y - 58);
        ctx.lineTo(px + 6, y - 45);
        ctx.lineTo(px + 6, y);
        ctx.closePath();
        ctx.fill();
      }

      // Choupanas com teto cônico de palha
      [-100, 100].forEach(hx => {
        const houseX = x + hx;
        ctx.fillStyle = "#2e1e12";
        ctx.fillRect(houseX - 30, y - 40, 60, 40);

        // Telhado de palha
        ctx.fillStyle = "#634d28";
        ctx.beginPath();
        ctx.moveTo(houseX - 40, y - 40);
        ctx.lineTo(houseX, y - 85);
        ctx.lineTo(houseX + 40, y - 40);
        ctx.closePath();
        ctx.fill();
      });

      // Girafa azul domesticada com armadura de bronze
      this.drawRealisticGiraffe(ctx, x, y - 15, 0.85, true);
    }

    drawGoldenTowerRamparts(ctx, x, y) {
      // Muralha de pedras talhadas
      ctx.fillStyle = "#263029";
      ctx.fillRect(x - 160, y - 65, 320, 65);

      // Ameias da muralha
      for (let bx = -160; bx < 160; bx += 24) {
        ctx.fillRect(x + bx, y - 80, 14, 15);
      }

      // A Imponente Torre Dourada do enredo
      const towerH = 175;
      const goldGrad = ctx.createLinearGradient(x - 28, y - towerH, x + 28, y);
      goldGrad.addColorStop(0, "#ffd966");
      goldGrad.addColorStop(0.3, "#cc9900");
      goldGrad.addColorStop(0.7, "#805500");
      goldGrad.addColorStop(1, "#332200");

      ctx.fillStyle = goldGrad;
      ctx.fillRect(x - 28, y - towerH, 56, towerH);

      // Cúpula abobadada com agulha dourada
      ctx.beginPath();
      ctx.arc(x, y - towerH, 28, Math.PI, 0);
      ctx.fill();

      // Mastro com o Estandarte Negro esvoaçando
      ctx.strokeStyle = "#111";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, y - towerH - 28);
      ctx.lineTo(x, y - towerH - 70);
      ctx.stroke();

      const wave = Math.sin(this.tick * 0.12) * 8;
      ctx.fillStyle = "#050505";
      ctx.beginPath();
      ctx.moveTo(x + 2, y - towerH - 68);
      ctx.lineTo(x + 45 + wave, y - towerH - 56);
      ctx.lineTo(x + 2, y - towerH - 44);
      ctx.closePath();
      ctx.fill();
    }

    drawMilitaryContainmentBunker(ctx, x, y) {
      // Estrutura de concreto reforçado
      ctx.fillStyle = "#404745";
      ctx.fillRect(x - 200, y - 85, 400, 85);

      // Vidros blindados da sala de observação
      for (let gx = -160; gx <= 160; gx += 45) {
        ctx.fillStyle = "#00ff99";
        ctx.fillRect(x + gx, y - 70, 28, 16);
      }

      // Holofote militar que varre a floresta
      const beamSweep = Math.sin(this.tick * 0.04) * 160;
      const hx = x + beamSweep;

      ctx.save();
      const beamGrad = ctx.createRadialGradient(hx, y - 90, 10, hx, y, 140);
      beamGrad.addColorStop(0, "rgba(255, 255, 220, 0.65)");
      beamGrad.addColorStop(0.5, "rgba(255, 255, 220, 0.2)");
      beamGrad.addColorStop(1, "rgba(255, 255, 220, 0)");

      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.arc(hx, y, 140, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawPyroclasticNuclearMushroom(ctx, x, y) {
      // Haste piroclástica ascendente
      const stemGrad = ctx.createLinearGradient(x - 45, y, x + 45, y - 200);
      stemGrad.addColorStop(0, "rgba(230, 90, 20, 0.95)");
      stemGrad.addColorStop(0.5, "rgba(80, 30, 15, 0.95)");
      stemGrad.addColorStop(1, "rgba(35, 18, 15, 0.98)");

      ctx.fillStyle = stemGrad;
      ctx.beginPath();
      ctx.moveTo(x - 48, y);
      ctx.quadraticCurveTo(x - 16, y - 100, x - 32, y - 180);
      ctx.lineTo(x + 32, y - 180);
      ctx.quadraticCurveTo(x + 16, y - 100, x + 48, y);
      ctx.closePath();
      ctx.fill();

      // Copa turbulenta do cogumelo atômico
      const puffCount = 9;
      for (let i = 0; i < puffCount; i++) {
        const angle = (i / puffCount) * Math.PI * 2;
        const px = x + Math.cos(angle) * 85;
        const py = y - 200 + Math.sin(angle) * 35;

        const puffGrad = ctx.createRadialGradient(px, py, 10, px, py, 55);
        puffGrad.addColorStop(0, "rgba(240, 100, 30, 0.85)");
        puffGrad.addColorStop(0.6, "rgba(60, 25, 20, 0.88)");
        puffGrad.addColorStop(1, "rgba(20, 10, 10, 0.95)");

        ctx.fillStyle = puffGrad;
        ctx.beginPath();
        ctx.arc(px, py, 55, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawFuturisticCyberUtopia(ctx, x, y) {
      // Torres esguias de cristal nanotecnológico
      const towers = [-140, -60, 50, 130];
      towers.forEach((txOffset, idx) => {
        const tx = x + txOffset;
        const th = 210 + idx * 30;

        const spireGrad = ctx.createLinearGradient(tx - 18, y - th, tx + 18, y);
        spireGrad.addColorStop(0, "rgba(140, 240, 255, 0.95)");
        spireGrad.addColorStop(0.4, "rgba(50, 160, 220, 0.85)");
        spireGrad.addColorStop(1, "rgba(15, 50, 90, 0.9)");

        ctx.fillStyle = spireGrad;
        ctx.fillRect(tx - 15, y - th, 30, th);

        // Anel holográfico flutuando em torno da torre
        ctx.strokeStyle = "rgba(0, 255, 255, 0.8)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(tx, y - th * 0.65, 28, 7, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Feixe de dados ascendente para o espaço
        ctx.strokeStyle = "rgba(180, 255, 255, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, y - th);
        ctx.lineTo(tx, 0);
        ctx.stroke();
      });

      // Nave voadora em trânsito
      const shipX = ((x + this.tick * 3) % (this.canvas.width + 120)) - 60;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(shipX, y - 220, 34, 5);
      ctx.fillStyle = "rgba(0, 255, 240, 0.7)";
      ctx.fillRect(shipX - 25, y - 219, 25, 3); // rastro de íons
    }

    drawAlienCreatures(ctx, w, h, angleOffset, model) {
      for (let i = 0; i < model.creatures.length; i++) {
        const c = model.creatures[i];
        const screenX = (c.x - (angleOffset % w) + w) % w;
        if (screenX < -120 || screenX > w + 120) continue; // Frustum culling

        if (c.type === "GIRAFFE") {
          this.drawRealisticGiraffe(ctx, screenX, c.y, 0.9, false, c.legPhase, c.neckPhase);
        } else if (c.type === "CENTIPEDE") {
          this.drawRealisticCentipede(ctx, screenX, c.y, c.crawlPhase);
        }
      }
    }

    drawRealisticGiraffe(ctx, x, y, scale = 1, isDomesticated = false, legP = 0, neckP = 0) {
      ctx.save();
      // Criatura descrita na creepypasta: girafa azul carnívora, sem cabeça normal, pescoço com várias bocas cheias de dentes
      ctx.fillStyle = "#1e4d77";
      ctx.strokeStyle = "#0d2b45";
      ctx.lineWidth = 2.5 * scale;

      // Movimento de caminhada das patas
      const leg1 = Math.sin(legP) * 10 * scale;
      const leg2 = -leg1;

      // Patas compridas e musculosas
      ctx.fillRect(x - 22 * scale, y + 10 * scale, 6 * scale, 45 * scale + leg1);
      ctx.fillRect(x - 8 * scale, y + 10 * scale, 6 * scale, 45 * scale + leg2);
      ctx.fillRect(x + 12 * scale, y + 10 * scale, 6 * scale, 45 * scale + leg2);
      ctx.fillRect(x + 26 * scale, y + 10 * scale, 6 * scale, 45 * scale + leg1);

      // Dorso alongado
      ctx.beginPath();
      ctx.ellipse(x, y + 12 * scale, 34 * scale, 18 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pescoço serpentino ondulando
      const neckWave = Math.sin(neckP) * 8 * scale;
      ctx.lineWidth = 11 * scale;
      ctx.strokeStyle = "#25639e";
      ctx.beginPath();
      ctx.moveTo(x - 18 * scale, y + 8 * scale);
      ctx.quadraticCurveTo(x - 38 * scale + neckWave, y - 40 * scale, x - 28 * scale + neckWave, y - 80 * scale);
      ctx.stroke();

      // Bocas com dentes afiados ao longo do pescoço
      ctx.fillStyle = "#ff3333";
      ctx.fillRect(x - 34 * scale + neckWave, y - 55 * scale, 6 * scale, 4 * scale);
      ctx.fillRect(x - 30 * scale + neckWave, y - 38 * scale, 6 * scale, 4 * scale);

      // Dentes pontiagudos brancos
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - 33 * scale + neckWave, y - 55 * scale, 2 * scale, 2 * scale);
      ctx.fillRect(x - 29 * scale + neckWave, y - 38 * scale, 2 * scale, 2 * scale);

      if (isDomesticated) {
        // Sela de montaria e arreios de bronze
        ctx.fillStyle = "#b87333";
        ctx.fillRect(x - 10 * scale, y + 2 * scale, 20 * scale, 8 * scale);
      }

      ctx.restore();
    }

    drawRealisticCentipede(ctx, x, y, crawlP) {
      ctx.save();
      // Centopeia gigante albina com olhos vermelhos (da história)
      const segCount = 12;
      for (let i = 0; i < segCount; i++) {
        const segX = x + i * 11;
        const segY = y + Math.sin(crawlP + i * 0.7) * 4;

        // Segmentos quitinosos brancos
        ctx.fillStyle = "#eef4f2";
        ctx.strokeStyle = "#b8c9c4";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(segX, segY, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Múltiplos olhos compostos vermelhos brilhantes
        ctx.fillStyle = "#ff0033";
        ctx.beginPath();
        ctx.arc(segX, segY - 3, 2, 0, Math.PI * 2);
        ctx.fill();

        // Pernas articuladas rastejando
        ctx.strokeStyle = "#a2b5b0";
        ctx.lineWidth = 1.8;
        const legWiggle = Math.sin(crawlP * 2 + i) * 6;
        ctx.beginPath();
        ctx.moveTo(segX, segY + 5);
        ctx.lineTo(segX - 4, segY + 14 + legWiggle);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawAtmosphericWeather(ctx, w, h, weather) {
      if (weather.id === "PURPLE_RAIN") {
        // Chuva ácida violeta - batch único em 1 chamada draw call
        ctx.strokeStyle = "rgba(195, 75, 255, 0.75)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + 18);
          p.y += p.vy * 5;
          p.x -= 1.5;
          if (p.y > h) p.y = 0;
          if (p.x < 0) p.x = w;
        }
        ctx.stroke();
      } else if (weather.id === "FIRE") {
        // Brasas ardentes de incêndio subindo
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          ctx.fillStyle = `rgba(255, ${Math.floor(p.size * 60)}, 0, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.3, 0, Math.PI * 2);
          ctx.fill();
          p.y -= p.vy * 2;
          p.x += Math.sin(this.tick * 0.08 + p.y) * 2;
          if (p.y < 0) p.y = h;
        }
      } else if (weather.id === "ASH") {
        // Cinzas radioativas caindo
        ctx.fillStyle = "rgba(220, 220, 220, 0.65)";
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          p.y += p.vy * 0.8;
          p.x += Math.sin(this.tick * 0.04 + p.y);
          if (p.y > h) p.y = 0;
        }
      } else {
        // Esporos bioluminescentes e vagalumes flutuando suavemente
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          const glow = Math.sin(this.tick * 0.04 + p.x) * 0.4 + 0.5;
          ctx.fillStyle = `rgba(130, 255, 185, ${glow * 0.8})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          p.x += p.vx * 0.35;
          p.y += p.vy * 0.2;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }
      }
    }

    drawCameraLensOverlay(ctx, w, h, model) {
      ctx.save();

      // Gotas d'água na lente da câmera de segurança
      ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      for (let i = 0; i < this.lensDroplets.length; i++) {
        const d = this.lensDroplets[i];
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Vinheta óptica suave em cache para performance
      if (!this.vignetteGradient) {
        this.vignetteGradient = ctx.createRadialGradient(w / 2, h / 2, h * 0.4, w / 2, h / 2, h * 0.88);
        this.vignetteGradient.addColorStop(0, "rgba(0,0,0,0)");
        this.vignetteGradient.addColorStop(1, "rgba(0, 12, 6, 0.82)");
      }
      ctx.fillStyle = this.vignetteGradient;
      ctx.fillRect(0, 0, w, h);

      // HUD da Câmera de Segurança Ômega
      ctx.font = "12px monospace";
      ctx.fillStyle = model.hasAscended ? "#00ffff" : "#ff3333";
      ctx.beginPath();
      ctx.arc(22, 22, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      if (model.hasAscended) {
        ctx.fillText("REC [PERSPECTIVA DE SOLO: SAM WILSON (TRANSCENDENTE)]", 34, 26);
      } else {
        ctx.fillText("REC [FEED QUÂNTICO ATIVO]", 34, 26);
      }

      // Retículo e Bússola 360º
      ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      ctx.fillRect(w / 2 - 90, 10, 180, 24);
      ctx.fillStyle = model.hasAscended ? "#00ffff" : "#00ff7f";
      ctx.textAlign = "center";
      ctx.fillText(`CAM 360º: ${Math.floor(model.cameraAngleDeg)}°`, w / 2, 26);

      // Código de contenção de Avid no canto inferior
      ctx.textAlign = "right";
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      if (model.hasAscended) {
        ctx.fillText("MODO HABITANTE: SAM WILSON VIVE NA FLORESTA", w - 16, h - 16);
      } else {
        ctx.fillText("CAM-01 [AVID_CONTAINMENT_CH04] 60FPS", w - 16, h - 16);
      }

      ctx.restore();
    }

    updateDOM(model) {
      // Throttle de atualização do DOM para 10 FPS (a cada 6 frames) - economiza 83% do uso de CPU e elimina microtravamentos
      if (this.tick % 6 !== 0) return;

      if (!this.domElements) {
        this.domElements = {
          era: document.getElementById("hud-era"),
          years: document.getElementById("hud-years"),
          pop: document.getElementById("hud-pop"),
          weather: document.getElementById("hud-weather"),
          banner: document.getElementById("hud-banner"),
          logBox: document.getElementById("terminal-logs")
        };
      }

      const el = this.domElements;
      const eraStr = `${model.currentEra.name} (Nível ${model.currentEra.id})`;
      if (el.era && el.era._cached !== eraStr) el.era.textContent = (el.era._cached = eraStr);

      const yearsStr = `${model.virtualTimeYears.toFixed(2)} anos`;
      if (el.years && el.years._cached !== yearsStr) el.years.textContent = (el.years._cached = yearsStr);

      const popStr = `${model.population} humanos`;
      if (el.pop && el.pop._cached !== popStr) el.pop.textContent = (el.pop._cached = popStr);

      if (el.weather && el.weather._cached !== model.currentWeather.name) {
        el.weather.textContent = (el.weather._cached = model.currentWeather.name);
      }
      if (el.banner && el.banner._cached !== model.currentEra.banner) {
        el.banner.textContent = (el.banner._cached = model.currentEra.banner);
      }

      if (el.logBox && model.logs && model.logs.length > 0 && this.lastLogCount !== model.logs.length) {
        this.lastLogCount = model.logs.length;
        el.logBox.innerHTML = model.logs
          .slice(0, 16)
          .map(l => `<div class="log-line"><span class="log-time">[${l.time}]</span> ${l.text}</div>`)
          .join("");
      }
    }
  }


  /* ==========================================================================
     MOTOR DE CUTSCENES DO PREQUEL (CREEPYPASTA: O 50º ANDAR & O ENVIO DE AVID)
     ========================================================================== */
  class PrequelCutsceneEngine {
    constructor(canvas, audio) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.audio = audio;
      this.currentScene = 0;
      this.isTyping = false;
      this.typeTimer = null;
      this.tick = 0;
      this.animId = null;
      this.currentFullText = "";

      // Partículas visuais de chuva e faíscas
      this.rainDrops = [];
      if (this.canvas) {
        for (let i = 0; i < 80; i++) {
          this.rainDrops.push({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            speed: 9 + Math.random() * 10,
            len: 12 + Math.random() * 16
          });
        }
      }

      this.scenes = [
        {
          id: 0,
          title: "O 50º Andar - Solidão & Desespero",
          badge: "03:42 AM - TORRE CORPORATIVA // ANDAR 50",
          speaker: "SAM WILSON [50º ANDAR]",
          text: "Três semanas se passaram desde o funeral da minha mãe. A chuva espanca o vidro panorâmico do 50º andar como se tentasse acordar quem já desistiu. Lá fora, os faróis dos carros na avenida Paulista parecem fagulhas insignificantes cinquenta andares abaixo. Minha mesa está afundada em planilhas de demissão exigidas pela diretoria. Estou completamente sozinho. Por um instante aterrador... o vidro da janela pareceu a única saída pacífica.",
          theme: "RAIN_OFFICE"
        },
        {
          id: 1,
          title: "O E-mail Misterioso de Avid",
          badge: "03:43 AM - TERMINAL INTERNO // PROTOCOLO AVID-CH04",
          speaker: "SISTEMA DE MENSAGENS // REMETENTE DESCONHECIDO",
          text: "Um sinal sonoro agudo e metálico ecoou no escritório deserto. Na tela escura do meu monitor CRT, uma notificação piscava em verde-fósforo. Remetente: avid@quantumpoint.internal. Avid era o engenheiro de sistemas que os seguranças arrastaram para fora na semana passada sob gritos de 'loucura'. O assunto da mensagem gelou minha espinha: 'Para quem já não tem mais esperança. Não pule da janela. Abra o executável anexo.'",
          theme: "CRT_EMAIL"
        },
        {
          id: 2,
          title: "A_FLORESTA.EXE (O Executável Proibido)",
          badge: "QUANTUM-DOS v1.0 // SENSOR DE TRANSMISSÃO CH-04",
          speaker: "SISTEMA OPERACIONAL QUÂNTICO",
          text: "O arquivo anexo se chamava A_FLORESTA.EXE. Ao dar duplo clique, o monitor estalou com alta voltagem e uma onda eletromagnética zumbiu em meus dentes. O DOS carregou instruções impossíveis: 'Vinculando canal de dobra temporal... Proporção: 1 minuto terrestre = 1 ano no exoplaneta...'. O computador estava conectando a uma câmera real fincada em um mundo a bilhões de anos-luz.",
          theme: "DOS_BOOT"
        },
        {
          id: 3,
          title: "A Primeira Visão do Ecossistema & A Lente Sagrada",
          badge: "FEED AO VIVO // SETOR SELVAGEM PRIMORDIAL",
          speaker: "SAM WILSON [O OBSERVADOR]",
          text: "A imagem se estabilizou e o choque me tirou o fôlego. Não era uma simulação ou renderização 3D. Era uma floresta colossal, alienígena e viva. Árvores azuis centenárias cobertas de seiva luminescente, névoa densa e os olhos pálidos de uma centopeia albina gigante nos arbustos. No topo da tela, uma luz vermelha piscava devagar: era a lente da câmera. Qualquer ser vivo naquela clareira olhava para aquela luz como se contemplasse a face de um Deus.",
          theme: "FOREST_LENS"
        },
        {
          id: 4,
          title: "O Catálogo do Escritório & A Decisão Final",
          badge: "BASE DE TRANSFERÊNCIA CORP // 250 NOMES CARREGADOS",
          speaker: "SAM WILSON [SOBERANO DA SIMULAÇÃO]",
          text: "No painel lateral, uma lista carregou os nomes de todos os 250 funcionários da empresa: Marta, Jennifer, Thomas... todos os que me humilhavam e me tornavam invisível. Ao lado de cada foto, um botão: 'TRANSFERIR PARA A FLORESTA'. Eu não era mais um funcionário quebrado à beira do abismo. Eu me tornei o observador, juiz e guardião de um universo inteiro. O prelúdio terminou. A simulação começou.",
          theme: "COLONY_DESTINY"
        }
      ];
    }

    startAnimation() {
      if (this.animId) cancelAnimationFrame(this.animId);
      const loop = () => {
        this.tick++;
        this.renderCanvas();
        this.animId = requestAnimationFrame(loop);
      };
      this.animId = requestAnimationFrame(loop);
    }

    stopAnimation() {
      if (this.animId) {
        cancelAnimationFrame(this.animId);
        this.animId = null;
      }
    }

    renderCanvas() {
      if (!this.ctx || !this.canvas) return;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const scene = this.scenes[this.currentScene];

      ctx.clearRect(0, 0, w, h);

      if (scene.theme === "RAIN_OFFICE") {
        this.drawSceneRainOffice(ctx, w, h);
      } else if (scene.theme === "CRT_EMAIL") {
        this.drawSceneCrtEmail(ctx, w, h);
      } else if (scene.theme === "DOS_BOOT") {
        this.drawSceneDosBoot(ctx, w, h);
      } else if (scene.theme === "FOREST_LENS") {
        this.drawSceneForestLens(ctx, w, h);
      } else if (scene.theme === "COLONY_DESTINY") {
        this.drawSceneColonyDestiny(ctx, w, h);
      }

      // Linhas de scanline sutis no canvas da cutscene
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      for (let y = 0; y < h; y += 4) {
        ctx.fillRect(0, y, w, 1);
      }
    }

    drawSceneRainOffice(ctx, w, h) {
      ctx.fillStyle = "#05070c";
      ctx.fillRect(0, 0, w, h);

      const winX = w * 0.38;
      const winW = w * 0.62;

      const isLightning = (this.tick % 240 < 6);
      ctx.fillStyle = isLightning ? "#2a344d" : "#080c18";
      ctx.fillRect(winX, 0, winW, h);

      ctx.fillStyle = isLightning ? "#1a2238" : "#04070f";
      const bCount = 14;
      for (let i = 0; i < bCount; i++) {
        const bx = winX + (i * winW) / bCount;
        const bw = winW / bCount - 2;
        const bh = 90 + Math.sin(i * 4) * 50 + (i % 3) * 35;
        ctx.fillRect(bx, h - bh, bw, bh);

        ctx.fillStyle = isLightning ? "#ffd700" : "rgba(255, 230, 150, 0.4)";
        for (let wy = h - bh + 10; wy < h - 15; wy += 14) {
          if ((i + wy) % 5 === 0) {
            ctx.fillRect(bx + 4, wy, 4, 6);
          }
        }
        ctx.fillStyle = isLightning ? "#1a2238" : "#04070f";
      }

      ctx.strokeStyle = "rgba(180, 210, 255, 0.6)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < this.rainDrops.length; i++) {
        const r = this.rainDrops[i];
        if (r.x > winX) {
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x - 2, r.y + r.len);
          ctx.stroke();
        }
        r.y += r.speed;
        if (r.y > h) {
          r.y = -r.len;
          r.x = winX + Math.random() * winW;
        }
      }

      ctx.fillStyle = "#1e2433";
      ctx.fillRect(winX, 0, 8, h);
      ctx.fillRect(winX + winW / 2, 0, 6, h);

      ctx.fillStyle = "#0c111c";
      ctx.fillRect(0, h * 0.62, winX + 40, h * 0.38);

      ctx.fillStyle = "#141a29";
      ctx.fillRect(40, h * 0.45, 90, 75);
      const crtGlow = Math.sin(this.tick * 0.1) * 0.08 + 0.55;
      ctx.fillStyle = `rgba(16, 185, 129, ${crtGlow})`;
      ctx.fillRect(46, h * 0.47, 78, 60);

      ctx.fillStyle = "#d1d5db";
      ctx.fillRect(145, h * 0.66, 40, 6);
      ctx.fillRect(142, h * 0.64, 42, 6);
      ctx.fillRect(144, h * 0.62, 38, 6);

      ctx.fillStyle = isLightning ? "#0d1424" : "#020408";
      const sx = winX + 60;
      const sy = h * 0.52;
      ctx.beginPath();
      ctx.arc(sx, sy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(sx - 12, sy + 14, 24, 70);
      ctx.fillRect(sx - 8, sy + 84, 8, 70);
      ctx.fillRect(sx + 2, sy + 84, 8, 70);
    }

    drawSceneCrtEmail(ctx, w, h) {
      ctx.fillStyle = "#004040";
      ctx.fillRect(0, 0, w, h);

      const jx = w * 0.15;
      const jy = h * 0.12;
      const jw = w * 0.7;
      const jh = h * 0.76;

      ctx.fillStyle = "#c0c0c0";
      ctx.fillRect(jx, jy, jw, jh);
      ctx.strokeStyle = "#fff";
      ctx.strokeRect(jx, jy, jw, jh);

      ctx.fillStyle = "#000080";
      ctx.fillRect(jx + 2, jy + 2, jw - 4, 22);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "left";
      ctx.fillText("✉️ QuantumMail 98 - Nova Mensagem Criptografada", jx + 8, jy + 17);

      ctx.fillStyle = "#000";
      ctx.font = "11px monospace";
      ctx.fillText("De: avid@quantumpoint.internal", jx + 12, jy + 45);
      ctx.fillText("Para: sam.wilson@quantumpoint.internal", jx + 12, jy + 62);
      ctx.fillStyle = "#8b0000";
      ctx.font = "bold 11px monospace";
      ctx.fillText("Assunto: NÃO PULE DA JANELA. VEJA O FEED ANEXO.", jx + 12, jy + 80);

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(jx + 10, jy + 95, jw - 20, jh - 165);
      ctx.strokeStyle = "#808080";
      ctx.strokeRect(jx + 10, jy + 95, jw - 20, jh - 165);

      ctx.fillStyle = "#111";
      ctx.font = "11px 'Courier New', monospace";
      ctx.fillText("Sam, eles me chamaram de louco e me expulsaram...", jx + 16, jy + 115);
      ctx.fillText("Mas eu descobri a verdade: o servidor do 50º andar abriu uma fenda.", jx + 16, jy + 132);
      ctx.fillText("O tempo lá corre a 525.600x. Um minuto aqui é um ano lá dentro.", jx + 16, jy + 149);
      ctx.fillText("Se você perdeu tudo... torne-se o Observador deles. Eles precisam de você.", jx + 16, jy + 166);
      ctx.fillText("— Avid", jx + 16, jy + 188);

      const attY = jy + jh - 58;
      const pulse = Math.sin(this.tick * 0.15) > 0;
      ctx.fillStyle = pulse ? "#fff0f0" : "#ffffff";
      ctx.fillRect(jx + 12, attY, 260, 44);
      ctx.strokeStyle = pulse ? "#ff0000" : "#000080";
      ctx.lineWidth = 2;
      ctx.strokeRect(jx + 12, attY, 260, 44);

      ctx.fillStyle = "#000080";
      ctx.font = "bold 12px monospace";
      ctx.fillText("💾 ANEXO: A_FLORESTA.EXE (640 KB)", jx + 22, attY + 18);
      ctx.fillStyle = "#666";
      ctx.font = "10px monospace";
      ctx.fillText("Feed Quântico Bidirecional // Sensor CH-04", jx + 22, attY + 34);
    }

    drawSceneDosBoot(ctx, w, h) {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#00ff7f";
      ctx.font = "12px 'Courier New', monospace";
      ctx.textAlign = "left";

      const lines = [
        "QUANTUM POINT OPERATING SYSTEM v1.0.4",
        "Copyright (C) 2026 Quantum Technologies Inc.",
        "640 KB MEMORIA CONVENCIONAL OK // NEURAL COPROCESSOR GEMMA 2B ATIVO",
        "",
        "C:\\> A_FLORESTA.EXE -TIME_WARP=525600 -APERTURE=CH04",
        "INICIALIZANDO SUBSISTEMA GRAFICO REALISTA...",
        "CONECTANDO TRANSMISSOR QUANTICO CH-04... [OK]",
        "SINCRONIZANDO SENSOR FOTOGRAMETRICO 360 GRAUS... [OK]",
        "AVISO: O LED VERMELHO DA CAMERA FOI ACIONADO NA CLAREIRA.",
        "HABITANTES LOCAIS RESPONDERAO AO SEU OLHAR DIRETAMENTE.",
        "",
        "ESTABELECENDO FEED DE VIDEO AO VIVO EM 3, 2, 1..."
      ];

      const maxLines = Math.min(lines.length, Math.floor(this.tick / 15) + 3);
      for (let i = 0; i < maxLines; i++) {
        ctx.fillText(lines[i], 24, 30 + i * 22);
      }

      if (Math.sin(this.tick * 0.2) > 0) {
        ctx.fillRect(24 + ctx.measureText(lines[Math.min(lines.length - 1, maxLines - 1)] || "").width + 4, 16 + (maxLines - 1) * 22, 9, 14);
      }
    }

    drawSceneForestLens(ctx, w, h) {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#080d1a");
      grad.addColorStop(0.6, "#0b201a");
      grad.addColorStop(1, "#030806");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#0e2a38";
      ctx.fillRect(40, 40, 50, h - 40);
      ctx.fillRect(w - 120, 20, 70, h - 20);
      ctx.fillRect(w * 0.45, 80, 40, h - 80);

      ctx.fillStyle = "rgba(0, 255, 180, 0.25)";
      ctx.beginPath();
      ctx.arc(65, 40, 90, 0, Math.PI * 2);
      ctx.arc(w - 85, 30, 110, 0, Math.PI * 2);
      ctx.fill();

      const eyeGlow = Math.sin(this.tick * 0.12) * 0.2 + 0.8;
      ctx.fillStyle = `rgba(255, 230, 80, ${eyeGlow})`;
      ctx.beginPath();
      ctx.arc(w * 0.72, h * 0.68, 4.5, 0, Math.PI * 2);
      ctx.arc(w * 0.75, h * 0.68, 4.5, 0, Math.PI * 2);
      ctx.arc(w * 0.78, h * 0.67, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(40, 80, 70, 0.3)";
      ctx.fillRect(0, h * 0.72, w, h * 0.28);

      const lx = w / 2;
      const ly = 95;
      const pulse = Math.sin(this.tick * 0.1) * 0.3 + 0.7;

      ctx.strokeStyle = `rgba(255, 30, 30, ${pulse})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(lx, ly, 38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(lx, ly, 18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ff0000";
      ctx.beginPath();
      ctx.arc(lx, ly, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx - 60, ly);
      ctx.lineTo(lx + 60, ly);
      ctx.moveTo(lx, ly - 60);
      ctx.lineTo(lx, ly + 60);
      ctx.stroke();

      ctx.fillStyle = "#ff4d4d";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.fillText("● [GRAVANDO] CANAL CH-04 // LENTE SAGRADA ATIVA", lx, ly + 65);
      ctx.fillText("TAXA TEMPORAL: 525.600x // BIOMA REATIVO", lx, ly + 80);
    }

    drawSceneColonyDestiny(ctx, w, h) {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#120826");
      grad.addColorStop(0.5, "#0b201a");
      grad.addColorStop(1, "#030806");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.4);
      ctx.quadraticCurveTo(w * 0.5, h * 0.1, w, h * 0.35);
      ctx.lineTo(w, 0);
      ctx.lineTo(0, 0);
      ctx.fill();

      const emps = [
        { name: "Marta Valente", role: "Diretora Executiva", col: "#9b5de5" },
        { name: "Jennifer Hills", role: "Recursos Humanos", col: "#e63946" },
        { name: "Thomas Cruz", role: "Vendas Corporativas", col: "#f4a261" },
        { name: "Carlos Drumond", role: "Eng. Estrutural", col: "#2a9d8f" }
      ];

      const cardW = 150;
      const cardH = 85;
      const startX = (w - (emps.length * (cardW + 12))) / 2;
      const cardY = h * 0.48;

      emps.forEach((emp, i) => {
        const cx = startX + i * (cardW + 12);
        ctx.fillStyle = "rgba(10, 15, 25, 0.85)";
        ctx.fillRect(cx, cardY, cardW, cardH);
        ctx.strokeStyle = emp.col;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx, cardY, cardW, cardH);

        ctx.fillStyle = emp.col;
        ctx.font = "bold 11px monospace";
        ctx.textAlign = "left";
        ctx.fillText(emp.name, cx + 8, cardY + 20);

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "9.5px monospace";
        ctx.fillText(emp.role, cx + 8, cardY + 36);

        ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
        ctx.fillRect(cx + 8, cardY + 50, cardW - 16, 24);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1;
        ctx.strokeRect(cx + 8, cardY + 50, cardW - 16, 24);

        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText("⚡ TRANSFERIR", cx + cardW / 2, cardY + 65);
      });

      const pulse = Math.sin(this.tick * 0.1) * 0.2 + 0.8;
      ctx.strokeStyle = `rgba(0, 255, 200, ${pulse * 0.6})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w / 2, 40);
      ctx.lineTo(w / 2, cardY - 20);
      ctx.stroke();

      ctx.fillStyle = "#00ffcc";
      ctx.font = "bold 13px monospace";
      ctx.textAlign = "center";
      ctx.fillText("🌟 O DESTINO DE 250 VIDAS ESTÁ EM SUAS MÃOS", w / 2, cardY - 26);
    }

    typewriteText(fullText) {
      this.currentFullText = fullText;
      if (this.typeTimer) clearInterval(this.typeTimer);

      const textBox = document.getElementById("cutscene-text");
      if (!textBox) return;

      this.isTyping = true;
      let cur = 0;
      textBox.textContent = "";

      this.typeTimer = setInterval(() => {
        if (cur < fullText.length) {
          textBox.textContent += fullText[cur];
          cur++;
          if (cur % 3 === 0 && this.audio) {
            this.audio.playTypewriter();
          }
        } else {
          this.finishTyping();
        }
      }, 22);
    }

    finishTyping() {
      if (this.typeTimer) {
        clearInterval(this.typeTimer);
        this.typeTimer = null;
      }
      this.isTyping = false;
      const textBox = document.getElementById("cutscene-text");
      if (textBox && this.currentFullText) {
        textBox.textContent = this.currentFullText;
      }
    }

    playScene(idx) {
      if (idx < 0 || idx >= this.scenes.length) return;
      this.currentScene = idx;
      const sc = this.scenes[idx];

      document.querySelectorAll(".cutscene-scene-dot").forEach((d, i) => {
        if (i === idx) d.classList.add("active");
        else d.classList.remove("active");
      });

      const badgeEl = document.getElementById("cutscene-badge");
      if (badgeEl) badgeEl.textContent = sc.badge;

      const spkEl = document.getElementById("cutscene-speaker");
      if (spkEl) spkEl.textContent = sc.speaker;

      if (this.audio) {
        if (idx === 0) {
          this.audio.playRain();
          setTimeout(() => this.audio.playThunder(), 700);
        } else if (idx === 1) {
          this.audio.playEmailChime();
        } else if (idx === 2) {
          this.audio.playCrtHum();
        } else if (idx === 3) {
          this.audio.playTeleport();
        } else if (idx === 4) {
          this.audio.playEraFanfare();
        }
      }

      this.typewriteText(sc.text);
    }

    nextScene() {
      if (this.isTyping) {
        this.finishTyping();
        return;
      }
      if (this.currentScene < this.scenes.length - 1) {
        this.playScene(this.currentScene + 1);
      } else {
        this.closeModal();
      }
    }

    prevScene() {
      if (this.isTyping) {
        this.finishTyping();
      }
      if (this.currentScene > 0) {
        this.playScene(this.currentScene - 1);
      }
    }

    replayScene() {
      this.playScene(this.currentScene);
    }

    openModal() {
      const modal = document.getElementById("modal-cutscene");
      if (modal) {
        modal.classList.add("visible");
        modal.style.display = "flex";
      }
      this.startAnimation();
      this.playScene(0);
    }

    closeModal() {
      this.finishTyping();
      this.stopAnimation();
      const modal = document.getElementById("modal-cutscene");
      if (modal) {
        modal.classList.remove("visible");
        modal.style.display = "none";
      }
      try {
        localStorage.setItem("florest_prequel_seen", "true");
      } catch (e) {}
    }
  }


  /* ==========================================================================
     MOTOR DE CUTSCENES DE IMPORTAÇÃO E EXPORTAÇÃO QUÂNTICA
     ========================================================================== */
  class TransferCutsceneEngine {
    constructor(canvas, audio) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.audio = audio;
      this.mode = "IMPORT"; // "IMPORT" ou "EXPORT"
      this.emp = null;
      this.onComplete = null;
      this.tick = 0;
      this.animId = null;
      this.isTyping = false;
      this.typeTimer = null;
      this.fullText = "";
      this.particles = [];
      this.phase = 0;
      this.phaseTick = 0;

      // Eventos interativos nos botões e caixa de diálogo
      const btnReplay = document.getElementById("btn-transfer-replay");
      if (btnReplay) {
        btnReplay.addEventListener("click", () => this.replay());
      }
      const box = document.getElementById("transfer-narration-box");
      if (box) {
        box.addEventListener("click", () => {
          if (this.isTyping) {
            this.finishTyping();
          } else {
            this.advancePhase();
          }
        });
      }
    }

    initParticles() {
      this.particles = [];
      if (!this.canvas) return;
      const count = this.mode === "IMPORT" ? 70 : 85;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          vx: (Math.random() - 0.5) * 3,
          vy: this.mode === "IMPORT" ? -(1.5 + Math.random() * 3.5) : (Math.random() - 0.5) * 4,
          r: 1 + Math.random() * 2.8,
          alpha: 0.2 + Math.random() * 0.8,
          color: this.mode === "IMPORT" ? (Math.random() > 0.5 ? "#38bdf8" : "#c084fc") : "#ef4444"
        });
      }
    }

    play(emp, mode, onComplete) {
      this.emp = emp;
      this.mode = mode;
      this.onComplete = onComplete;
      this.tick = 0;
      this.phase = 0;
      this.phaseTick = 0;
      this.initParticles();

      // Atualiza telemetria no modal
      const modal = document.getElementById("modal-transfer-cutscene");
      const titleText = document.getElementById("transfer-title-text");
      const badge = document.getElementById("transfer-badge");
      const timer = document.getElementById("transfer-timer");
      const nameEl = document.getElementById("transfer-emp-name");
      const deptEl = document.getElementById("transfer-emp-dept");
      const statusEl = document.getElementById("transfer-emp-status");

      if (nameEl) nameEl.textContent = emp.name || "COLONO";
      if (deptEl) deptEl.textContent = emp.department || "SETOR GERAL";
      if (statusEl) {
        statusEl.textContent = mode === "IMPORT" ? "DEMATERIALIZANDO..." : "CHOQUE TEMPORAL 525.600x";
        statusEl.style.color = mode === "IMPORT" ? "#38bdf8" : "#ef4444";
      }

      if (mode === "IMPORT") {
        if (titleText) titleText.textContent = "⚡ PROTOCOLO QUÂNTICO DE IMPORTAÇÃO // CONEXÃO COM A LENTE SAGRADA";
        if (badge) badge.textContent = "STATUS: DESCONSTRUÇÃO MOLECULAR ➔ ENVIO AO EXOPLANETA";
        if (timer) timer.textContent = "DIFERENCIAL: 1 MIN TERRA = 1 ANO FLORESTA";
        if (this.audio) this.audio.playQuantumBeam();
      } else {
        if (titleText) titleText.textContent = "⚠️ RECALL FORÇADO DE COLONO // CHOQUE BAROMÉTRICO TEMPORAL";
        if (badge) badge.textContent = "ALERTA: DESCOMPRESSÃO CRÍTICA // ENVELHECIMENTO SÚBITO";
        if (timer) timer.textContent = "COLAPSO TEMPORAL: 80 ANOS EM 0.4s TERRESTRES";
        if (this.audio) this.audio.playAlarmKlaxon();
      }

      if (modal) {
        modal.classList.add("visible");
        modal.style.display = "flex";
      }

      this.setupPhaseText();
      this.startAnimation();
    }

    setupPhaseText() {
      const badge = document.getElementById("transfer-badge");
      if (this.mode === "IMPORT") {
        if (this.phase === 0) {
          if (badge) badge.textContent = "FASE 1/3: DESCONSTRUÇÃO NO 50º ANDAR (SÃO PAULO - 03:44 AM)";
          this.fullText = `O terminal de ${this.emp.name} vibra com uma violenta descarga de alta frequência. Uma rede de luz quântica azul-cobalto brota do carpete cinza do escritório corporativo, envolvendo o corpo do funcionário. A matéria viva se desfaz em uma névoa molecular que sobe pelo teto. Na cadeira vazia, restam apenas o crachá da Quantum Point e uma xícara de café fumegante.`;
        } else if (this.phase === 1) {
          if (badge) badge.textContent = "FASE 2/3: O FEIXE CELESTE DA LENTE SAGRADA (ATMOSFERA ALIENÍGENA)";
          this.fullText = `A três bilhões de anos-luz da Terra, no céu púrpura da floresta alienígena, a Lente Sagrada — a câmera 360º de Sam Wilson — incendeia o zênite. Um feixe ofuscante de plasma celeste rasga as nuvens espessas de esporos e atinge a clareira com um trovão eletromagnético, dobrando o espaço-tempo.`;
        } else {
          if (badge) badge.textContent = "FASE 3/3: MATERIALIZAÇÃO NA CLAREIRA PRIMORDIAL (BEM-VINDO AO LAR)";
          this.fullText = `O clarão se dissipa no musgo azul. ${this.emp.name} cai de joelhos entre as raízes monumentais dos pinheiros, ainda trajando seu terno corporativo amassado e respirando o ar puro e vivo da floresta. Colonos ancestrais surgem das sombras com tochas, olhando para o novo irmão como uma bênção viva descida da Lente Divina.`;
        }
      } else {
        // EXPORT
        if (this.phase === 0) {
          if (badge) badge.textContent = "FASE 1/3: ACIONAMENTO DO VÓRTICE DE RECALL (ALERTA GRAVITACIONAL)";
          this.fullText = `[ALERTA DE SEGURANÇA MÁXIMO] A Lente Sagrada emite uma sirene vermelha estridente sobre a aldeia. Um funil gravitacional reverso trava sobre ${this.emp.name}. O solo treme, as tochas se apagam e o colono é violentamente puxado contra a gravidade em direção ao olho rubro da câmera nos céus!`;
        } else if (this.phase === 1) {
          if (badge) badge.textContent = "FASE 2/3: CISALHAMENTO TEMPORAL DE 525.600x (COLAPSO CELULAR)";
          this.fullText = `Ao cruzar o limiar de dobra, o colono é arremessado através do diferencial de 525.600x de tempo. Em menos de um piscar de olhos, o corpo sofre o peso esmagador de oitenta anos biológicos instantâneos: os cabelos embranquecem como neve, os ossos ressecam e as células colapsam sob o impacto da gravidade terrestre.`;
        } else {
          if (badge) badge.textContent = "FASE 3/3: LAUDO MÉDICO QUANTUM POINT CORP (ÓBITO CONFIRMADO)";
          this.fullText = `[SALA DE DESCOMPRESSÃO - 50º ANDAR] O monitor registra linha reta no eletrocardiograma. Laudo médico pericial: Óbito imediato por colapso barométrico temporal. Causa mortis: 82 anos de senescência celular em 0.4s terrestres. Últimas palavras registradas na gravação: "A floresta... ela vive... eu vi o Observador no céu..."`;
        }
      }

      this.typeText(this.fullText);
    }

    typeText(text) {
      this.isTyping = true;
      if (this.typeTimer) clearInterval(this.typeTimer);

      const targetEl = document.getElementById("transfer-log-text");
      if (!targetEl) return;
      targetEl.textContent = "";

      let charIdx = 0;
      this.typeTimer = setInterval(() => {
        if (charIdx < text.length) {
          targetEl.textContent += text[charIdx];
          charIdx++;
          if (charIdx % 3 === 0 && this.audio) {
            this.audio.playTypewriter();
          }
        } else {
          this.finishTyping();
        }
      }, 16);
    }

    finishTyping() {
      this.isTyping = false;
      if (this.typeTimer) clearInterval(this.typeTimer);
      const targetEl = document.getElementById("transfer-log-text");
      if (targetEl) targetEl.textContent = this.fullText;
    }

    advancePhase() {
      if (this.phase < 2) {
        this.phase++;
        this.phaseTick = 0;
        this.setupPhaseText();
        if (this.mode === "IMPORT" && this.audio) this.audio.playQuantumBeam();
        if (this.mode === "EXPORT" && this.audio) this.audio.playAlarmKlaxon();
      } else {
        this.close();
      }
    }

    replay() {
      if (this.emp) {
        this.play(this.emp, this.mode, this.onComplete);
      }
    }

    close() {
      this.finishTyping();
      this.stopAnimation();
      const modal = document.getElementById("modal-transfer-cutscene");
      if (modal) {
        modal.classList.remove("visible");
        modal.style.display = "none";
      }
      if (this.onComplete) {
        const cb = this.onComplete;
        this.onComplete = null;
        cb();
      }
    }

    startAnimation() {
      if (this.animId) cancelAnimationFrame(this.animId);
      const loop = () => {
        this.tick++;
        this.phaseTick++;
        this.render();
        this.animId = requestAnimationFrame(loop);
      };
      this.animId = requestAnimationFrame(loop);
    }

    stopAnimation() {
      if (this.animId) {
        cancelAnimationFrame(this.animId);
        this.animId = null;
      }
    }

    render() {
      if (!this.ctx || !this.canvas) return;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;

      ctx.clearRect(0, 0, w, h);

      if (this.mode === "IMPORT") {
        this.renderImportScene(ctx, w, h);
      } else {
        this.renderExportScene(ctx, w, h);
      }
    }

    renderImportScene(ctx, w, h) {
      if (this.phase === 0) {
        // FASE 0: Escritório Corporativo Desmaterializando
        // Sala de escritório escura com luz de monitor CRT
        ctx.fillStyle = "#0a0c10";
        ctx.fillRect(0, 0, w, h);

        // Parede e janela com chuva ao fundo
        ctx.fillStyle = "#111827";
        ctx.fillRect(0, 0, w, h * 0.7);

        // Janela com arranha-céus distantes e chuva
        ctx.fillStyle = "#030712";
        ctx.fillRect(w * 0.08, h * 0.1, w * 0.35, h * 0.55);
        ctx.strokeStyle = "#1f2937";
        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.08, h * 0.1, w * 0.35, h * 0.55);

        // Luzes fracas da cidade lá fora
        for (let b = 0; b < 6; b++) {
          ctx.fillStyle = b % 2 === 0 ? "#1e293b" : "#0f172a";
          ctx.fillRect(w * 0.1 + b * 40, h * 0.3 + (b % 3) * 20, 32, h * 0.35);
        }

        // Mesa de escritório
        ctx.fillStyle = "#334155";
        ctx.fillRect(w * 0.45, h * 0.58, w * 0.45, h * 0.35);
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(w * 0.43, h * 0.55, w * 0.49, 14);

        // Monitor CRT ligado com tela verde-fósforo piscante
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(w * 0.52, h * 0.32, 110, 85);
        ctx.fillStyle = "#022c22";
        ctx.fillRect(w * 0.55, h * 0.35, 96, 68);
        ctx.fillStyle = "#10b981";
        ctx.font = "bold 9px monospace";
        ctx.fillText("QUANTUM POINT", w * 0.57, h * 0.42);
        ctx.fillText("STATUS: A_FLORESTA", w * 0.57, h * 0.48);

        // Xícara de café fumegante na mesa
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(w * 0.78, h * 0.5, 14, 16);
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.beginPath();
        const steamY = h * 0.46 - (this.tick % 30);
        ctx.moveTo(w * 0.79, h * 0.49);
        ctx.quadraticCurveTo(w * 0.81, h * 0.45, w * 0.79, steamY);
        ctx.stroke();

        // Crachá corporativo abandonado na mesa
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(w * 0.83, h * 0.53, 20, 12);

        // O Funcionário desintegrando-se em névoa molecular quântica
        const charX = w * 0.36;
        const charY = h * 0.52;
        const dissolve = Math.min(1, this.phaseTick / 140);

        ctx.save();
        ctx.globalAlpha = Math.max(0.1, 1 - dissolve * 0.85);

        // Corpo do funcionário de terno
        ctx.fillStyle = "#1e293b"; // terno
        ctx.fillRect(charX - 16, charY - 20, 32, 50);
        ctx.fillStyle = "#f8fafc"; // camisa branca
        ctx.fillRect(charX - 5, charY - 20, 10, 24);
        ctx.fillStyle = "#dc2626"; // gravata
        ctx.fillRect(charX - 2, charY - 18, 4, 20);

        // Cabeça
        ctx.fillStyle = "#fcd34d";
        ctx.beginPath();
        ctx.arc(charX, charY - 32, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Partículas quânticas subindo do solo
        this.particles.forEach(p => {
          p.y += p.vy;
          if (p.y < 0) {
            p.y = h * 0.8;
            p.x = charX + (Math.random() - 0.5) * 60;
          }
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.shadowBlur = 0;
      } else if (this.phase === 1) {
        // FASE 1: Céu Alienígena e a Grande Lente Sagrada disparando o Feixe Celeste
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, "#2e1065");
        skyGrad.addColorStop(0.5, "#4c1d95");
        skyGrad.addColorStop(1, "#0f172a");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // Nuvens densas de esporos violáceos
        for (let c = 0; c < 5; c++) {
          ctx.fillStyle = "rgba(107, 33, 168, 0.35)";
          const cloudX = (c * 170 + this.tick * 0.4) % (w + 200) - 100;
          ctx.beginPath();
          ctx.arc(cloudX, 80 + (c % 2) * 40, 85, 0, Math.PI * 2);
          ctx.arc(cloudX + 70, 70, 95, 0, Math.PI * 2);
          ctx.fill();
        }

        // A Lente Sagrada no zênite celestial (Câmera 360º vista do espaço)
        const lensX = w / 2;
        const lensY = 40;
        ctx.fillStyle = "#090d16";
        ctx.beginPath();
        ctx.arc(lensX, lensY, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Anel energético de dobra
        const ringPulse = 48 + Math.sin(this.tick * 0.2) * 6;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
        ctx.beginPath();
        ctx.arc(lensX, lensY, ringPulse, 0, Math.PI * 2);
        ctx.stroke();

        // O Feixe Celeste Colossal descendo da Lente até o solo
        const beamGrad = ctx.createLinearGradient(lensX, lensY, lensX, h);
        beamGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        beamGrad.addColorStop(0.2, "rgba(56, 189, 248, 0.85)");
        beamGrad.addColorStop(0.7, "rgba(168, 85, 247, 0.6)");
        beamGrad.addColorStop(1, "rgba(56, 189, 248, 0.95)");

        ctx.fillStyle = beamGrad;
        const beamWidth = 42 + Math.sin(this.tick * 0.3) * 8;
        ctx.beginPath();
        ctx.moveTo(lensX - 18, lensY + 40);
        ctx.lineTo(lensX + 18, lensY + 40);
        ctx.lineTo(lensX + beamWidth * 2.2, h);
        ctx.lineTo(lensX - beamWidth * 2.2, h);
        ctx.closePath();
        ctx.fill();

        // Raio central ofuscante
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(lensX - 6, lensY + 40, 12, h);

        // Copas dos pinheiros azuis silhuetadas abaixo
        ctx.fillStyle = "#091717";
        for (let t = 0; t < w; t += 40) {
          ctx.beginPath();
          ctx.moveTo(t, h);
          ctx.lineTo(t + 20, h - 70 - (t % 30));
          ctx.lineTo(t + 40, h);
          ctx.fill();
        }
      } else {
        // FASE 2: Materialização na Clareira Primordial da Floresta
        // Chão florestal alienígena com musgo e névoa
        const forestGrad = ctx.createLinearGradient(0, 0, 0, h);
        forestGrad.addColorStop(0, "#091e1e");
        forestGrad.addColorStop(0.6, "#0d2818");
        forestGrad.addColorStop(1, "#06130b");
        ctx.fillStyle = forestGrad;
        ctx.fillRect(0, 0, w, h);

        // Pinheiros gigantes nas laterais
        ctx.fillStyle = "#041b1d";
        ctx.fillRect(w * 0.08, 0, 48, h);
        ctx.fillRect(w * 0.84, 0, 52, h);

        // Galhos de pinheiros em camadas
        ctx.fillStyle = "#0c3b38";
        for (let b = 0; b < 5; b++) {
          ctx.beginPath();
          ctx.moveTo(w * 0.12, 60 + b * 50);
          ctx.lineTo(w * 0.28, 80 + b * 50);
          ctx.lineTo(w * 0.12, 100 + b * 50);
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(w * 0.86, 60 + b * 50);
          ctx.lineTo(w * 0.70, 80 + b * 50);
          ctx.lineTo(w * 0.86, 100 + b * 50);
          ctx.fill();
        }

        // Cratera do feixe quântico no centro
        const craterX = w / 2;
        const craterY = h * 0.75;
        const craterGlow = ctx.createRadialGradient(craterX, craterY, 10, craterX, craterY, 140);
        craterGlow.addColorStop(0, "rgba(56, 189, 248, 0.7)");
        craterGlow.addColorStop(0.5, "rgba(16, 185, 129, 0.25)");
        craterGlow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = craterGlow;
        ctx.beginPath();
        ctx.arc(craterX, craterY, 140, 0, Math.PI * 2);
        ctx.fill();

        // O Funcionário recém-chegado de joelhos no solo alienígena
        ctx.save();
        ctx.fillStyle = "#1e293b"; // terno amassado
        ctx.beginPath();
        ctx.roundRect(craterX - 18, craterY - 32, 36, 36, 4);
        ctx.fill();

        // Gravata vermelha
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(craterX - 3, craterY - 28, 6, 18);

        // Cabeça abaixada/chocada
        ctx.fillStyle = "#fcd34d";
        ctx.beginPath();
        ctx.arc(craterX, craterY - 42, 14, 0, Math.PI * 2);
        ctx.fill();

        // Braços apoiados no musgo
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(craterX - 16, craterY - 20);
        ctx.lineTo(craterX - 28, craterY + 4);
        ctx.moveTo(craterX + 16, craterY - 20);
        ctx.lineTo(craterX + 28, craterY + 4);
        ctx.stroke();
        ctx.restore();

        // Colonos ancestrais silhuetados com tochas se aproximando das sombras
        const colonistOffsets = [-160, -110, 110, 160];
        colonistOffsets.forEach((off, i) => {
          const colX = craterX + off;
          const colY = craterY - 10 + (i % 2) * 15;

          // Corpo com peles/túnica
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(colX - 10, colY - 40, 20, 45);
          ctx.beginPath();
          ctx.arc(colX, colY - 48, 8, 0, Math.PI * 2);
          ctx.fill();

          // Tocha acesa
          const torchX = colX + (off > 0 ? -14 : 14);
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(torchX, colY);
          ctx.lineTo(torchX, colY - 55);
          ctx.stroke();

          // Chama da tocha com brilho
          const flameSize = 7 + Math.sin(this.tick * 0.3 + i) * 3;
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.arc(torchX, colY - 58, flameSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(torchX, colY - 58, flameSize * 0.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    renderExportScene(ctx, w, h) {
      if (this.phase === 0) {
        // FASE 0: Alarme de Emergência e Vórtice Gravitacional Reverso
        // Fundo vermelho carmesim piscante
        const alertFlash = (Math.sin(this.tick * 0.25) + 1) * 0.5;
        ctx.fillStyle = `rgba(${30 + alertFlash * 50}, 10, 15, 1)`;
        ctx.fillRect(0, 0, w, h);

        // Faixas de emergência pretas e amarelas no topo e rodapé
        const stripeW = 32;
        ctx.fillStyle = "#eab308";
        ctx.fillRect(0, 0, w, 24);
        ctx.fillRect(0, h - 24, w, 24);
        ctx.fillStyle = "#000000";
        for (let s = -stripeW; s < w + stripeW; s += stripeW * 2) {
          ctx.beginPath();
          ctx.moveTo(s + (this.tick % stripeW), 0);
          ctx.lineTo(s + stripeW + (this.tick % stripeW), 0);
          ctx.lineTo(s + (this.tick % stripeW), 24);
          ctx.lineTo(s - stripeW + (this.tick % stripeW), 24);
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(s - (this.tick % stripeW), h - 24);
          ctx.lineTo(s + stripeW - (this.tick % stripeW), h - 24);
          ctx.lineTo(s - (this.tick % stripeW), h);
          ctx.lineTo(s - stripeW - (this.tick % stripeW), h);
          ctx.fill();
        }

        // Vórtice gravitacional carmesim sugando para cima
        const cx = w / 2;
        const cy = h * 0.45;
        for (let r = 120; r > 10; r -= 18) {
          ctx.strokeStyle = r % 36 === 0 ? "#ef4444" : "rgba(239, 68, 68, 0.4)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(cx, cy, r, r * 0.35, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Colono sendo erguido contra a gravidade
        const liftY = h * 0.65 - (this.phaseTick * 0.6);
        ctx.save();
        ctx.fillStyle = "#f87171";
        ctx.fillRect(cx - 14, liftY - 24, 28, 48);
        ctx.fillStyle = "#fee2e2";
        ctx.beginPath();
        ctx.arc(cx, liftY - 34, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Rótulos de aviso central
        ctx.font = "bold 22px monospace";
        ctx.fillStyle = alertFlash > 0.5 ? "#ef4444" : "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText("⚠️ ALERTA: RECALL DE COLONO ATIVADO ⚠️", cx, 64);
        ctx.font = "14px monospace";
        ctx.fillText("DISRUPÇÃO TEMPORAL MÁXIMA: 525.600x", cx, 88);
      } else if (this.phase === 1) {
        // FASE 1: O Cisalhamento Temporal & Envelhecimento Acelerado Instantâneo
        ctx.fillStyle = "#020617";
        ctx.fillRect(0, 0, w, h);

        // Linhas de distorção do espaço-tempo (Warp Speed)
        const cx = w / 2;
        const cy = h / 2;
        for (let l = 0; l < 40; l++) {
          const ang = (l / 40) * Math.PI * 2 + this.tick * 0.04;
          const dist1 = 30 + (this.tick * 6 + l * 20) % (w * 0.7);
          const dist2 = dist1 + 50;
          ctx.strokeStyle = l % 2 === 0 ? "rgba(239, 68, 68, 0.8)" : "rgba(255, 255, 255, 0.8)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * dist1, cy + Math.sin(ang) * dist1);
          ctx.lineTo(cx + Math.cos(ang) * dist2, cy + Math.sin(ang) * dist2);
          ctx.stroke();
        }

        // Silhueta do colono envelhecendo instantaneamente (cabelo branco, postura encurvada)
        const ageProgress = Math.min(1, this.phaseTick / 100);
        ctx.save();
        // Corpo encurvando-se
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.ellipse(cx, cy + 10, 20 + ageProgress * 6, 32 - ageProgress * 8, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Cabeça
        ctx.fillStyle = ageProgress > 0.6 ? "#e2e8f0" : "#fcd34d";
        ctx.beginPath();
        ctx.arc(cx + 6, cy - 28, 14, 0, Math.PI * 2);
        ctx.fill();

        // Cabelos embranquecendo e caindo
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx + 4, cy - 35, 12, Math.PI, Math.PI * 2);
        ctx.fill();

        // Partículas de desintegração celular
        this.particles.forEach(p => {
          ctx.fillStyle = p.color;
          ctx.fillRect(cx + p.vx * 35, cy + p.vy * 30, p.r, p.r);
        });

        ctx.restore();

        // Contador de Anos Biológicos Correndo Alucinadamente
        const yearsPassed = Math.min(84, Math.floor((this.phaseTick / 120) * 84));
        ctx.font = "bold 26px monospace";
        ctx.fillStyle = "#ef4444";
        ctx.textAlign = "center";
        ctx.fillText(`+${yearsPassed} ANOS BIOLÓGICOS / 0.3s`, cx, h - 50);
      } else {
        // FASE 2: Monitor Médico de Óbito da Quantum Point Corp
        ctx.fillStyle = "#030712";
        ctx.fillRect(0, 0, w, h);

        // Grade médica fosforescente verde
        ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 30) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += 30) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Traçado de Eletrocardiograma (ECG): Batimento que termina em linha reta contínua (FLATLINE)
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.45);
        ctx.lineTo(w * 0.22, h * 0.45);
        // Pequeno complexo QRS inicial morrendo
        ctx.lineTo(w * 0.24, h * 0.40);
        ctx.lineTo(w * 0.26, h * 0.54);
        ctx.lineTo(w * 0.28, h * 0.32);
        ctx.lineTo(w * 0.30, h * 0.48);
        ctx.lineTo(w * 0.32, h * 0.45);
        // Flatline
        ctx.lineTo(w * 0.92, h * 0.45);
        ctx.stroke();

        // Carimbo Vermelho de "ÓBITO CONFIRMADO"
        ctx.save();
        ctx.translate(w * 0.72, h * 0.28);
        ctx.rotate(-0.15);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 4;
        ctx.strokeRect(-110, -28, 220, 56);
        ctx.font = "bold 22px monospace";
        ctx.fillStyle = "#ef4444";
        ctx.textAlign = "center";
        ctx.fillText("ÓBITO CONFIRMADO", 0, 2);
        ctx.font = "bold 10px monospace";
        ctx.fillText("BAROTRAUMA TEMPORAL", 0, 18);
        ctx.restore();

        // Telemetria Médica
        ctx.font = "12px monospace";
        ctx.fillStyle = "#38bdf8";
        ctx.textAlign = "left";
        ctx.fillText("QUANTUM POINT CORP // DEPARTAMENTO DE BIOMEDICINA FORENSE", 34, 38);
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(`PACIENTE: ${this.emp.name.toUpperCase()} | SETOR: ${this.emp.department.toUpperCase()}`, 34, 62);
        ctx.fillText("BPM: 000 [FLATLINE] | PRESSÃO: 00/00 mmHg | OXIGENAÇÃO: 0%", 34, 84);

        ctx.fillStyle = "#fca5a5";
        ctx.fillText("DIAGNÓSTICO: SENESCÊNCIA CELULAR SÚBITA INDUZIDA POR TRANSLOCAÇÃO EXTREMA.", 34, h * 0.62);
        ctx.fillText("STATUS DA MATÉRIA: CADÁVER BIOLOGICAMENTE ENVELHECIDO EM 82 ANOS.", 34, h * 0.68);
        ctx.fillText("GRAVAÇÃO DA CAIXA-PRETA: '...ele me chamou pelo nome através da janela...'", 34, h * 0.74);
      }
    }
  }


  /* ==========================================================================
     4. CONTROLLER: VINCULAÇÃO DE ENTRADAS, BOTÕES E FLUXO DO JOGO
     ========================================================================== */

  class ForestController {
    constructor(model, view, audio) {
      this.model = model;
      this.view = view;
      this.audio = audio;
      this.lastTime = performance.now();
      this.isDragging = false;
      this.dragStartX = 0;
      this.activeModal = null;
      this.searchTerm = "";
      this.activeFilter = "ALL";

      // Motor de Cutscenes do Prequel
      const cutCanvas = document.getElementById("cutscene-canvas");
      this.prequel = new PrequelCutsceneEngine(cutCanvas, this.audio);

      // Motor de Cutscenes de Importação e Exportação Quântica
      const transferCanvas = document.getElementById("transfer-canvas");
      this.transferCutscene = new TransferCutsceneEngine(transferCanvas, this.audio);
      window.closeTransferCutscene = () => {
        if (this.transferCutscene) this.transferCutscene.close();
      };

      this.bindInputs();
      this.renderDirectory();

      // Inicialização da cutscene prequel no primeiro acesso
      setTimeout(() => {
        try {
          if (!localStorage.getItem("florest_prequel_seen")) {
            this.prequel.openModal();
          }
        } catch (e) {}
      }, 500);
    }

    bindInputs() {
      // Ativa áudio no primeiro clique ou touch
      const unlockAudio = () => {
        this.audio.init();
        window.removeEventListener("touchstart", unlockAudio);
        window.removeEventListener("pointerdown", unlockAudio);
      };
      window.addEventListener("touchstart", unlockAudio, { passive: true });
      window.addEventListener("pointerdown", unlockAudio, { passive: true });
      window.addEventListener("click", unlockAudio, { once: true });

      // Botão de Tela Cheia (Fullscreen com fallback iOS Safari)
      const toggleFullscreen = () => {
        this.audio.playClick();
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          const root = document.documentElement;
          if (root.requestFullscreen) {
            root.requestFullscreen().catch(() => {});
          } else if (root.webkitRequestFullscreen) {
            root.webkitRequestFullscreen();
          } else {
            const monitor = document.querySelector(".crt-monitor");
            if (monitor) monitor.classList.toggle("ios-fullscreen");
          }
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          }
          const monitor = document.querySelector(".crt-monitor");
          if (monitor) monitor.classList.remove("ios-fullscreen");
        }
      };

      const btnFs = document.getElementById("btn-fullscreen");
      if (btnFs) btnFs.addEventListener("click", toggleFullscreen);

      const menuFs = document.getElementById("menu-fullscreen");
      if (menuFs) menuFs.addEventListener("click", toggleFullscreen);

      // Redimensionamento dinâmico em tela cheia com alta definição
      const resizeCanvas = () => {
        const wrapper = canvas.parentElement;
        if (wrapper && wrapper.clientWidth > 0 && wrapper.clientHeight > 0) {
          canvas.width = wrapper.clientWidth;
          canvas.height = wrapper.clientHeight;
        }
      };
      window.addEventListener("resize", resizeCanvas);
      setTimeout(resizeCanvas, 50);

      // Alternador de Modos de Visão (Câmera 360, Visão Aérea, Mapa-Múndi)
      const viewBtns = document.querySelectorAll(".view-btn");
      viewBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          this.audio.playClick();
          const mode = btn.dataset.view;
          this.model.setViewMode(mode);
          viewBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });

      // Busca de Funcionários em tempo real
      const searchInput = document.getElementById("employee-search");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          this.searchTerm = e.target.value.toLowerCase().trim();
          this.renderDirectory();
        });
      }

      // Filtros de Status (Todos, No Escritório, Na Floresta, etc.)
      const filterBtns = document.querySelectorAll(".filter-btn");
      filterBtns.forEach(fBtn => {
        fBtn.addEventListener("click", () => {
          this.audio.playClick();
          this.activeFilter = fBtn.dataset.filter;
          filterBtns.forEach(b => b.classList.remove("active"));
          fBtn.classList.add("active");
          this.renderDirectory();
        });
      });

      // Botões de velocidade do tempo
      const speedBtns = document.querySelectorAll(".speed-btn");
      speedBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          this.audio.playClick();
          const spd = parseFloat(btn.dataset.speed);
          this.model.setSpeed(spd);

          speedBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });

      // Rotação da câmera pelos botões ◄ e ►
      const btnLeft = document.getElementById("btn-pan-left");
      if (btnLeft) {
        btnLeft.addEventListener("click", () => {
          this.audio.playClick();
          this.model.rotateCamera(-25);
        });
      }

      const btnRight = document.getElementById("btn-pan-right");
      if (btnRight) {
        btnRight.addEventListener("click", () => {
          this.audio.playClick();
          this.model.rotateCamera(25);
        });
      }

      // Rotação por arraste de mouse no canvas e foco de vigilância com clique
      const canvas = this.view.canvas;
      this.dragTotalDelta = 0;
      canvas.addEventListener("mousedown", (e) => {
        this.isDragging = true;
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        this.dragTotalDelta = 0;
      });

      window.addEventListener("mousemove", (e) => {
        if (!this.isDragging) return;
        const delta = e.clientX - this.dragStartX;
        this.dragTotalDelta += Math.abs(delta);
        this.dragStartX = e.clientX;
        this.model.rotateCamera(delta * 0.35);
      });

      window.addEventListener("mouseup", (e) => {
        if (this.isDragging && this.dragTotalDelta < 6) {
          this.handleCanvasClick(e);
        }
        this.isDragging = false;
      });

      // Rotação por arraste touch em dispositivos móveis e tablets
      this.touchTotalDelta = 0;
      canvas.addEventListener("touchstart", (e) => {
        this.audio.init();
        if (e.touches && e.touches.length === 1) {
          this.isDragging = true;
          this.dragStartX = e.touches[0].clientX;
          this.touchStartX = e.touches[0].clientX;
          this.touchStartY = e.touches[0].clientY;
          this.touchTotalDelta = 0;
        }
      }, { passive: true });

      window.addEventListener("touchmove", (e) => {
        if (!this.isDragging || !e.touches || e.touches.length !== 1) return;
        const clientX = e.touches[0].clientX;
        const delta = clientX - this.dragStartX;
        this.dragStartX = clientX;
        this.touchTotalDelta += Math.abs(delta);
        this.model.rotateCamera(delta * 0.4);
      }, { passive: true });

      window.addEventListener("touchend", () => {
        if (this.isDragging && this.touchTotalDelta < 8) {
          this.handleCanvasClick({ clientX: this.touchStartX, clientY: this.touchStartY });
        }
        this.isDragging = false;
      }, { passive: true });

      // Suporte ao Drawer / Painel Lateral em dispositivos móveis
      const btnToggleMobile = document.getElementById("btn-toggle-mobile-side");
      const sidePanel = document.getElementById("main-side-panel");
      if (btnToggleMobile && sidePanel) {
        btnToggleMobile.addEventListener("click", () => {
          this.audio.playClick();
          sidePanel.classList.toggle("mobile-open");
        });
      }

      const btnCloseMobile = document.getElementById("btn-close-mobile-side");
      if (btnCloseMobile && sidePanel) {
        btnCloseMobile.addEventListener("click", () => {
          this.audio.playClick();
          sidePanel.classList.remove("mobile-open");
        });
      }

      // Botão Prequel Cutscene
      const btnPrequel = document.getElementById("btn-prequel");
      if (btnPrequel && this.prequel) {
        btnPrequel.addEventListener("click", () => {
          this.audio.playClick();
          this.prequel.openModal();
        });
      }

      const btnCutNext = document.getElementById("btn-cutscene-next");
      if (btnCutNext && this.prequel) btnCutNext.addEventListener("click", () => this.prequel.nextScene());

      const btnCutPrev = document.getElementById("btn-cutscene-prev");
      if (btnCutPrev && this.prequel) btnCutPrev.addEventListener("click", () => this.prequel.prevScene());

      const btnCutReplay = document.getElementById("btn-cutscene-replay");
      if (btnCutReplay && this.prequel) btnCutReplay.addEventListener("click", () => this.prequel.replayScene());

      const btnCutSkip = document.getElementById("btn-cutscene-skip");
      if (btnCutSkip && this.prequel) btnCutSkip.addEventListener("click", () => this.prequel.closeModal());

      const narrationBox = document.getElementById("cutscene-narration-box");
      if (narrationBox && this.prequel) narrationBox.addEventListener("click", () => this.prequel.finishTyping());

      document.querySelectorAll(".cutscene-scene-dot").forEach(dot => {
        dot.addEventListener("click", () => {
          if (this.prequel) {
            const sIdx = parseInt(dot.dataset.scene, 10);
            this.prequel.playScene(sIdx);
          }
        });
      });

      // Botão Relações & Amizades
      const btnRelationships = document.getElementById("btn-relationships");
      if (btnRelationships) {
        btnRelationships.addEventListener("click", () => {
          this.audio.playClick();
          this.renderRelationshipsModal();
          this.showModal("modal-relationships");
        });
      }

      // Filtros de Relações
      document.querySelectorAll(".rel-filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          this.audio.playClick();
          document.querySelectorAll(".rel-filter-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          this.renderRelationshipsModal(btn.dataset.relfilter);
        });
      });

      // Simulador Manual de Diálogos por IA Gemma 2B
      const btnSimAI = document.getElementById("btn-generate-ai-dialogue");
      if (btnSimAI) {
        btnSimAI.addEventListener("click", () => {
          const sel1 = document.getElementById("sim-human-1");
          const sel2 = document.getElementById("sim-human-2");
          const out = document.getElementById("sim-dialogue-output");
          if (!sel1 || !sel2 || !out) return;

          const h1 = this.model.worldHumans.find(h => (h.empId || h.name) === sel1.value);
          const h2 = this.model.worldHumans.find(h => (h.empId || h.name) === sel2.value);
          if (!h1 || !h2 || h1 === h2) {
            out.innerHTML = `<span style="color: #fca5a5;">Selecione dois colonos vivos diferentes para gerar uma conversa autêntica.</span>`;
            return;
          }

          const dialogue = this.model.relationshipSystem.processProximityDialogue(h1, h2, this.model);
          this.audio.playSocialChime(dialogue.affinityDelta >= 0);

          const sign = dialogue.affinityDelta >= 0 ? "+" : "";
          const color = dialogue.affinityDelta >= 0 ? "#34d399" : "#ef4444";

          out.innerHTML = `
            <div style="margin-bottom: 4px;">
              <span style="color: #ffd700; font-weight: bold;">[Gemma 2B IA]</span> 
              ${dialogue.badge.icon} <strong>${h1.name.split(" ")[0]} ⇄ ${h2.name.split(" ")[0]}</strong> 
              <span style="color: ${color}; font-weight: bold;">(${sign}${dialogue.affinityDelta} Afinidade // ${dialogue.badge.label})</span>
            </div>
            <div style="margin-top: 6px; padding-left: 8px; border-left: 2px solid #831843;">
              <p style="margin: 2px 0;"><strong>${h1.name.split(" ")[0]}:</strong> "${dialogue.speakerSpeech}"</p>
              <p style="margin: 2px 0;"><strong>${h2.name.split(" ")[0]}:</strong> "${dialogue.replySpeech}"</p>
            </div>
          `;

          if (this.view && this.view.addSocialParticle) {
            this.view.addSocialParticle((h1.x + h2.x) / 2, h1.y - 30, `${dialogue.badge.icon} ${sign}${dialogue.affinityDelta}`, color);
          }

          const activeFilter = document.querySelector(".rel-filter-btn.active")?.dataset.relfilter || "ALL";
          this.renderRelationshipsModal(activeFilter);
        });
      }

      // Teclado (Setas, Espaço, e Teclas 1, 2, 3 para Visão)
      window.addEventListener("keydown", (e) => {
        if (e.key === "1") {
          this.model.setViewMode("GROUND_360");
          this.syncViewButtons("GROUND_360");
        } else if (e.key === "2") {
          this.model.setViewMode("TOP_DOWN");
          this.syncViewButtons("TOP_DOWN");
        } else if (e.key === "3") {
          this.model.setViewMode("WORLD_MAP");
          this.syncViewButtons("WORLD_MAP");
        } else if (e.key === "ArrowLeft") {
          this.model.rotateCamera(-12);
        } else if (e.key === "ArrowRight") {
          this.model.rotateCamera(12);
        } else if (e.key === " ") {
          this.model.isRunning = !this.model.isRunning;
          this.audio.playClick();
        }
      });

      // Botão Pausar / Retomar
      const btnPause = document.getElementById("btn-toggle-pause");
      if (btnPause) {
        btnPause.addEventListener("click", () => {
          this.audio.playClick();
          this.model.isRunning = !this.model.isRunning;
          btnPause.textContent = this.model.isRunning ? "Pausar Tempo" : "Retomar";
        });
      }

      // Botão Sobre
      const btnAbout = document.getElementById("btn-about");
      if (btnAbout) {
        btnAbout.addEventListener("click", () => {
          this.audio.playClick();
          this.showModal("modal-about");
        });
      }

      // Botão Crônica da IA (História)
      const btnChronicle = document.getElementById("btn-chronicle");
      if (btnChronicle) {
        btnChronicle.addEventListener("click", () => {
          this.audio.playClick();
          this.renderChronicleModal();
          this.showModal("modal-chronicle");
        });
      }

      // Botão Gerar Novo Capítulo com IA na Modal de Crônica
      const btnGenChapter = document.getElementById("btn-ai-generate-chapter");
      if (btnGenChapter) {
        btnGenChapter.addEventListener("click", () => {
          this.audio.playClick();
          const chapter = this.model.ai.generateChronicleEntry(this.model, "MANUAL");
          this.model.historicalChronicles.unshift(chapter);
          this.model.addLog(`🧠 [Gemma 2B IA] Crônica histórica sintetizada: "${chapter.title}"`);
          this.renderChronicleModal();
        });
      }

      // Botão Bestiário Alienígena
      const btnBestiary = document.getElementById("btn-bestiary");
      if (btnBestiary) {
        btnBestiary.addEventListener("click", () => {
          this.audio.playClick();
          this.renderBestiaryModal();
          this.showModal("modal-bestiary");
        });
      }

      // Botão E-mails Secretos de Avid
      const btnAvid = document.getElementById("btn-avid");
      if (btnAvid) {
        btnAvid.addEventListener("click", () => {
          this.audio.playClick();
          this.renderAvidInboxModal();
          this.showModal("modal-avid-inbox");
        });
      }

      // Botão Árvore Genealógica (Linhagem)
      const btnLineage = document.getElementById("btn-lineage");
      if (btnLineage) {
        btnLineage.addEventListener("click", () => {
          this.audio.playClick();
          this.renderLineageModal();
          this.showModal("modal-lineage");
        });
      }

      // Botão Milagres da Lente
      const btnMiracles = document.getElementById("btn-miracles");
      if (btnMiracles) {
        btnMiracles.addEventListener("click", () => {
          this.audio.playClick();
          this.showModal("modal-miracles");
        });
      }

      // Ações dos Milagres da Lente
      const btnMFlash = document.getElementById("btn-miracle-flash");
      if (btnMFlash) {
        btnMFlash.addEventListener("click", () => {
          this.audio.playTeleport();
          this.model.triggerMiracle("FLASH");
        });
      }

      const btnMRain = document.getElementById("btn-miracle-rain");
      if (btnMRain) {
        btnMRain.addEventListener("click", () => {
          this.audio.playClick();
          this.model.triggerMiracle("RAIN");
        });
      }

      const btnMInspire = document.getElementById("btn-miracle-inspire");
      if (btnMInspire) {
        btnMInspire.addEventListener("click", () => {
          this.audio.playEraFanfare();
          this.model.triggerMiracle("INSPIRE");
        });
      }

      const btnMShield = document.getElementById("btn-miracle-shield");
      if (btnMShield) {
        btnMShield.addEventListener("click", () => {
          this.audio.playTeleport();
          this.model.triggerMiracle("SHIELD");
        });
      }

      // Botão Auto-Importar Sam Wilson
      const btnSelf = document.getElementById("btn-self-import");
      if (btnSelf) {
        btnSelf.addEventListener("click", () => {
          this.showModal("modal-self-confirm");
        });
      }

      const btnConfirmSelf = document.getElementById("btn-confirm-ascend");
      if (btnConfirmSelf) {
        btnConfirmSelf.addEventListener("click", () => {
          this.audio.playTeleport();
          this.model.triggerSelfImport();
          this.hideModal();
        });
      }

      // Fechar modais ao clicar em qualquer botão com classe .btn-close-modal
      document.querySelectorAll(".btn-close-modal").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.audio.playClick();
          this.hideModal();
        });
      });

      // Fechar modais ao clicar fora (no fundo escuro do overlay)
      document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
          if (e.target === overlay) {
            this.hideModal();
          }
        });
      });

      // Fechar modais ao pressionar tecla ESC
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.hideModal();
        }
      });

      // Delegação de cliques robusta para Importar e Exportar Funcionários
      const listContainer = document.getElementById("employee-list");
      if (listContainer) {
        listContainer.addEventListener("click", (e) => {
          const impBtn = e.target.closest(".btn-import");
          if (impBtn) {
            const id = impBtn.dataset.id;
            if (id === "emp_wilson") {
              this.showModal("modal-self-confirm");
              return;
            }
            const emp = this.model.employees.find(x => x.id === id);
            if (emp && this.transferCutscene) {
              this.transferCutscene.play(emp, "IMPORT", () => {
                this.model.importEmployee(id);
                this.renderDirectory();
              });
            } else {
              this.audio.playTeleport();
              this.model.importEmployee(id);
              this.renderDirectory();
            }
            return;
          }

          const expBtn = e.target.closest(".btn-export");
          if (expBtn) {
            const id = expBtn.dataset.id;
            const emp = this.model.employees.find(x => x.id === id);
            if (emp && this.transferCutscene) {
              this.transferCutscene.play(emp, "EXPORT", () => {
                this.model.exportEmployee(id);
                this.renderDirectory();
              });
            } else {
              this.audio.playTeleport();
              this.model.exportEmployee(id);
              this.renderDirectory();
            }
            return;
          }

          const expLogBtn = e.target.closest(".btn-view-expiration");
          if (expLogBtn) {
            const id = expLogBtn.dataset.id;
            this.showExpirationModal(id);
            return;
          }
        });
      }

      // Mudança de era com fanfarra sonoro e notificação de expirações da história
      let lastEra = this.model.currentEra.id;
      let lastShownExp = null;
      this.model.subscribe((m) => {
        if (m.currentEra.id !== lastEra) {
          lastEra = m.currentEra.id;
          this.audio.playEraFanfare();
        }
        if (m.lastExpiration && m.lastExpiration !== lastShownExp) {
          lastShownExp = m.lastExpiration;
          const emp = m.employees.find(e => e.name === m.lastExpiration.empName);
          if (emp && emp.status === "EXPORTED") {
            this.showExpirationModal(emp.id);
          }
        }
        if (this.activeModal && this.activeModal.id === "modal-directory") {
          this.renderDirectory();
        }
      });
    }

    syncViewButtons(mode) {
      document.querySelectorAll(".view-btn").forEach(btn => {
        if (btn.dataset.view === mode) btn.classList.add("active");
        else btn.classList.remove("active");
      });
    }

    showExpirationModal(id) {
      const emp = this.model.employees.find(e => e.id === id);
      if (!emp) return;

      const data = emp.expirationData || {
        empName: emp.name,
        role: emp.role,
        department: emp.department,
        yearsInForest: Math.floor(emp.yearsInForest || 0),
        finalAge: emp.age,
        trauma: emp.trauma,
        lastWords: this.model.ai.generateExpirationSpeech(emp),
        autopsy: "Óbito e choque temporal analisados pelo terminal do 50º andar."
      };

      const body = document.getElementById("expiration-body");
      if (!body) return;

      body.innerHTML = `
        <div class="expiration-card">
          <div style="color: #ff4d4d; font-weight: bold; font-size: 13px; margin-bottom: 8px;">
            ⚠️ [REGISTRO DE INCIDENTE TEMPORAL - 50º ANDAR]
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px;">
            <div><strong>Colaborador:</strong> ${data.empName}</div>
            <div><strong>Cargo / Função:</strong> ${data.role}</div>
            <div><strong>Departamento:</strong> ${data.department}</div>
            <div><strong>Idade Final:</strong> ${data.finalAge} anos</div>
            <div><strong>Tempo na Floresta:</strong> ${data.yearsInForest} anos simulados</div>
            <div><strong>Status Clínico:</strong> ${data.trauma}</div>
          </div>

          <div style="margin-top: 10px; font-weight: bold; color: #ff9999;">
            🎙️ ÚLTIMAS PALAVRAS / DEPOIMENTO RELATADO NO MOMENTO DO RETORNO:
          </div>
          <div class="expiration-speech">
            "${data.lastWords}"
          </div>

          <div class="expiration-autopsy">
            <strong>📋 Laudo Pericial & Observações Registradas por Sam Wilson:</strong><br>
            ${data.autopsy}
          </div>
        </div>
      `;

      this.showModal("modal-expiration");
      this.audio.playClick();
    }

    renderChronicleModal() {
      const container = document.getElementById("chronicle-content");
      if (!container) return;

      if (!this.model.historicalChronicles || this.model.historicalChronicles.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: #888; padding: 20px;">Nenhum registro histórico sintetizado ainda. A IA Gemma 2B gera crônicas conforme o tempo e as eras avançam.</div>`;
        return;
      }

      let html = "";
      this.model.historicalChronicles.forEach((entry, idx) => {
        const eraLabel = entry.eraName || "Era Primordial";
        const yr = Math.floor(entry.year !== undefined ? entry.year : 0);
        const pop = entry.population !== undefined ? entry.population : 0;
        const triggerBadge = entry.trigger ? `<span style="font-size: 9px; color: #6ee7b7; background: #064e3b; padding: 1px 5px; border-radius: 2px; margin-left: 6px;">[${entry.trigger}]</span>` : "";

        html += `
          <div style="background: rgba(5, 38, 19, 0.7); border: 1px solid #10b981; border-left: 4px solid #34d399; padding: 12px; margin-bottom: 12px; border-radius: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; border-bottom: 1px dashed rgba(52, 211, 153, 0.3); padding-bottom: 4px;">
              <span style="font-weight: bold; color: #a7f3d0; font-size: 13px;">📜 ${entry.title} ${triggerBadge}</span>
              <span style="font-size: 10px; color: #6ee7b7; background: rgba(6, 78, 59, 0.8); padding: 2px 7px; border-radius: 3px;">${eraLabel} | Ano ${yr}</span>
            </div>
            <div style="font-size: 10px; color: #94a3b8; margin-bottom: 8px;">
              População: <strong>${pop} habitantes</strong> | Clima: <strong>${entry.weather || "Estável"}</strong> | Motor: <strong>Gemma 2 2B</strong>
            </div>
            <div style="font-size: 12px; line-height: 1.6; color: #f0fdf4; font-style: italic; background: rgba(0, 0, 0, 0.4); padding: 9px; border-radius: 3px; border-left: 2px solid #10b981;">
              "${entry.narrative}"
            </div>
          </div>
        `;
      });
      container.innerHTML = html;
    }

    renderBestiaryModal() {
      const container = document.getElementById("bestiary-list");
      if (!container) return;
      let html = "";
      this.model.bestiary.forEach(b => {
        const isSymb = b.dangerClass === "symbiotic";
        const tagClass = isSymb ? "creature-danger symb" : "creature-danger";
        html += `
          <div class="bestiary-card ${b.dangerClass}">
            <div class="creature-header">
              <span class="creature-name">${b.name}</span>
              <span class="${tagClass}">${b.danger}</span>
            </div>
            <div style="font-size: 9.5px; color: #6ee7b7; font-family: monospace;">${b.scientific}</div>
            <div class="creature-lore">"${b.lore}"</div>
            <div class="creature-stats">
              <div><strong>Alimentação:</strong> ${b.diet}</div>
              <div><strong>Habitat:</strong> ${b.habitat}</div>
              <div><strong>Domesticação:</strong> ${b.domesticated}</div>
              <div><strong>População Estimada:</strong> ${b.population}</div>
            </div>
          </div>
        `;
      });
      container.innerHTML = html;
    }

    renderAvidInboxModal() {
      const listContainer = document.getElementById("email-inbox-items");
      const readerContainer = document.getElementById("email-reader-content");
      if (!listContainer || !readerContainer) return;

      listContainer.innerHTML = "";
      this.model.avidEmails.forEach((mail, idx) => {
        const item = document.createElement("div");
        item.className = `email-inbox-item ${idx === 0 ? "active" : ""}`;
        item.innerHTML = `
          <div class="email-item-from">👤 ${mail.from.split("@")[0]}</div>
          <div class="email-item-subject">✉️ ${mail.subject}</div>
          <div class="email-item-date">${mail.date}</div>
        `;
        item.addEventListener("click", () => {
          this.audio.playClick();
          document.querySelectorAll(".email-inbox-item").forEach(el => el.classList.remove("active"));
          item.classList.add("active");
          mail.read = true;
          this.displayEmailContent(mail, readerContainer);
        });
        listContainer.appendChild(item);
      });

      if (this.model.avidEmails.length > 0) {
        this.displayEmailContent(this.model.avidEmails[0], readerContainer);
      }
    }

    displayEmailContent(mail, container) {
      container.innerHTML = `
        <div class="email-view-header">
          <div><strong>De:</strong> ${mail.from}</div>
          <div><strong>Para:</strong> sam.wilson@quantumpoint.internal</div>
          <div><strong>Data:</strong> ${mail.date}</div>
          <div><strong>Assunto:</strong> <span style="color: #000080; font-weight: bold;">${mail.subject}</span></div>
        </div>
        <div class="email-view-body">${mail.body}</div>
      `;
    }

    renderLineageModal() {
      const container = document.getElementById("lineage-tree-content");
      if (!container) return;
      if (!this.activeModal || this.activeModal.id !== "modal-lineage") return;

      this.model.sanitizeColonistNames();

      const emps = this.model.employees;
      const founders = emps.filter(e => !e.isChild && (e.status === "IN_FOREST" || e.status === "EXPORTED" || e.status === "EXPIRED"));
      const gen1 = emps.filter(e => e.isChild && e.generation === 1);
      const gen2 = emps.filter(e => e.isChild && e.generation === 2);
      const gen3 = emps.filter(e => e.isChild && e.generation >= 3);

      const renderCard = (e) => {
        const statusMap = {
          IN_FOREST: `<span style="color: #34d399;">Vivo na Floresta (${Math.floor(e.yearsInForest || 0)}a)</span>`,
          EXPORTED: `<span style="color: #60a5fa;">Exportado (${e.age}a)</span>`,
          EXPIRED: `<span style="color: #f87171;">Expirado / Morto</span>`
        };
        const st = statusMap[e.status] || e.status;
        const cleanName = cleanPersonName(e.name);
        const cleanParents = e.parents ? e.parents.map(cleanPersonName).join(" & ") : "";
        const parentsInfo = cleanParents ? `<div class="lineage-member-parents">Pais: ${cleanParents}</div>` : "";
        const traitTag = e.isChild ? `<span class="lineage-trait">🧬 Adaptação Florestal G${e.generation}</span>` : `<span class="lineage-trait">🏢 Humano Terrestre Original</span>`;

        return `
          <div class="lineage-member-card">
            <div class="lineage-member-name">${cleanName} (${e.age} anos)</div>
            ${parentsInfo}
            <div style="font-size: 9px; margin-top: 2px;">Status: ${st}</div>
            ${traitTag}
          </div>
        `;
      };

      let html = "";
      html += `
        <div class="lineage-gen-block">
          <div class="lineage-gen-title">🏛️ Patriarcas e Matriarcas Fundadores (Importados do 50º Andar: ${founders.length})</div>
          <div class="lineage-members-grid">
            ${founders.length > 0 ? founders.map(renderCard).join("") : `<div style="font-size: 10px; color: #777;">Nenhum colono importado ainda.</div>`}
          </div>
        </div>

        <div class="lineage-gen-block">
          <div class="lineage-gen-title">👶 1ª Geração de Nativos da Floresta (${gen1.length} Descendentes)</div>
          <div class="lineage-members-grid">
            ${gen1.length > 0 ? gen1.map(renderCard).join("") : `<div style="font-size: 10px; color: #777;">Aguardando nascimento da 1ª geração na floresta.</div>`}
          </div>
        </div>

        <div class="lineage-gen-block">
          <div class="lineage-gen-title">🌿 2ª Geração (Netos dos Primeiros Colonos: ${gen2.length})</div>
          <div class="lineage-members-grid">
            ${gen2.length > 0 ? gen2.map(renderCard).join("") : `<div style="font-size: 10px; color: #777;">Nenhum membro da 2ª geração registrado.</div>`}
          </div>
        </div>

        <div class="lineage-gen-block">
          <div class="lineage-gen-title">✨ 3ª Geração e Posteriores (Linhagem Cósmica: ${gen3.length})</div>
          <div class="lineage-members-grid">
            ${gen3.length > 0 ? gen3.map(renderCard).join("") : `<div style="font-size: 10px; color: #777;">Nenhum membro registrado.</div>`}
          </div>
        </div>
      `;

      container.innerHTML = html;
    }

    renderRelationshipsModal(filter = "ALL") {
      if (!this.model.relationshipSystem) return;
      if (!this.activeModal || this.activeModal.id !== "modal-relationships") return;
      this.model.sanitizeColonistNames();
      const summary = this.model.relationshipSystem.getSummary(this.model.worldHumans);

      // Atualiza barra e percentual de harmonia
      const bar = document.getElementById("harmony-bar");
      if (bar) bar.style.width = `${summary.harmonyScore}%`;

      const pct = document.getElementById("harmony-percentage");
      if (pct) pct.textContent = `${summary.harmonyScore}% Harmonia`;

      const statRom = document.getElementById("stat-romances");
      if (statRom) statRom.textContent = summary.romances;

      const statBest = document.getElementById("stat-best-friends");
      if (statBest) statBest.textContent = summary.bestFriends;

      const statMen = document.getElementById("stat-mentors");
      if (statMen) statMen.textContent = summary.mentors;

      const statRiv = document.getElementById("stat-rivals");
      if (statRiv) statRiv.textContent = summary.rivals;

      // Popula dropdowns do simulador de diálogos com colonos vivos
      const sel1 = document.getElementById("sim-human-1");
      const sel2 = document.getElementById("sim-human-2");
      if (sel1 && sel2) {
        const val1 = sel1.value;
        const val2 = sel2.value;
        sel1.innerHTML = "";
        sel2.innerHTML = "";
        if (this.model.worldHumans.length === 0) {
          sel1.innerHTML = `<option value="">Nenhum colono na floresta</option>`;
          sel2.innerHTML = `<option value="">Nenhum colono na floresta</option>`;
        } else {
          this.model.worldHumans.forEach(h => {
            const cleanName = cleanPersonName(h.name);
            const opt1 = document.createElement("option");
            opt1.value = h.empId || h.name;
            opt1.textContent = `${cleanName} (${h.role})`;
            sel1.appendChild(opt1);

            const opt2 = document.createElement("option");
            opt2.value = h.empId || h.name;
            opt2.textContent = `${cleanName} (${h.role})`;
            sel2.appendChild(opt2);
          });
          if (val1) sel1.value = val1;
          if (val2) sel2.value = val2;
          else if (this.model.worldHumans.length > 1) sel2.selectedIndex = 1;
        }
      }

      // Renderiza lista filtrada de relações
      const container = document.getElementById("relationships-cards-container");
      if (!container) return;

      let allRels = this.model.relationshipSystem.getAllRelationships();
      if (filter === "ROMANCE") allRels = allRels.filter(r => r.type === "ROMANCE");
      else if (filter === "AMIGO") allRels = allRels.filter(r => r.type === "AMIGO" || r.type === "MELHOR_AMIGO");
      else if (filter === "MESTRE_APRENDIZ") allRels = allRels.filter(r => r.type === "MESTRE_APRENDIZ");
      else if (filter === "FAMILIA") allRels = allRels.filter(r => r.type === "FAMILIA");
      else if (filter === "RIVAL") allRels = allRels.filter(r => r.type === "RIVAL" || r.type === "DESCONFIADO");

      // Atualiza contadores dos filtros
      const cAll = document.getElementById("rel-count-all");
      if (cAll) cAll.textContent = summary.total;
      const cRom = document.getElementById("rel-count-romance");
      if (cRom) cRom.textContent = summary.romances;
      const cAmg = document.getElementById("rel-count-amigo");
      if (cAmg) cAmg.textContent = summary.friends + summary.bestFriends;
      const cMes = document.getElementById("rel-count-mestre");
      if (cMes) cMes.textContent = summary.mentors;
      const cFam = document.getElementById("rel-count-familia");
      if (cFam) cFam.textContent = summary.family;
      const cRiv = document.getElementById("rel-count-rival");
      if (cRiv) cRiv.textContent = summary.rivals;

      if (allRels.length === 0) {
        container.innerHTML = `<div style="padding: 16px; text-align: center; color: #94a3b8; font-size: 11px; grid-column: 1 / -1;">Nenhuma relação registrada para este filtro ainda. Conforme os colonos convivem na floresta, a IA gera amizades, amores e rivalidades automaticamente.</div>`;
        return;
      }

      let html = "";
      allRels.forEach(r => {
        const tagMap = {
          ROMANCE: `<span class="rel-type-tag tag-romance">❤️ Romance (${r.affinity})</span>`,
          MELHOR_AMIGO: `<span class="rel-type-tag tag-melhor-amigo">💚 Melhores Amigos (${r.affinity})</span>`,
          AMIGO: `<span class="rel-type-tag tag-amigo">🤝 Amizade (${r.affinity})</span>`,
          MESTRE_APRENDIZ: `<span class="rel-type-tag tag-mestre">🎓 Mentor & Aprendiz (${r.affinity})</span>`,
          FAMILIA: `<span class="rel-type-tag tag-familia">👨‍👩‍👦 Família (${r.affinity})</span>`,
          RIVAL: `<span class="rel-type-tag tag-rival">⚔️ Rivalidade (${r.affinity})</span>`,
          DESCONFIADO: `<span class="rel-type-tag tag-desconfiado">⚠️ Desconfiança (${r.affinity})</span>`,
          CONHECIDO: `<span class="rel-type-tag" style="background:#334155; color:#cbd5e1;">Companheiros (${r.affinity})</span>`,
          DEVOTO_SAGRADO: `<span class="rel-type-tag" style="background:#581c87; color:#ffd700;">✨ Devoção ao Observador</span>`
        };
        const tag = tagMap[r.type] || r.type;

        const normalizedAffinity = Math.max(0, Math.min(100, (r.affinity + 100) / 2));
        const barColor = r.affinity >= 50 ? "#10b981" : (r.affinity >= 0 ? "#38bdf8" : "#ef4444");

        const h1Clean = cleanPersonName(r.h1Name);
        const h2Clean = cleanPersonName(r.h2Name);
        const dialogueSnippet = r.lastDialogue ? `
          <div class="rel-dialogue-snippet">
            <strong>${h1Clean.split(" ")[0]}:</strong> "${r.lastDialogue.speakerSpeech}"<br>
            <strong>${h2Clean.split(" ")[0]}:</strong> "${r.lastDialogue.replySpeech}"
          </div>
        ` : `<div style="font-size: 9.5px; color: #64748b; font-style: italic;">Aguardando primeiro diálogo de proximidade...</div>`;

        html += `
          <div class="relationship-card">
            <div class="rel-card-header">
              <span class="rel-names">${h1Clean.split(" ")[0]} ⇄ ${h2Clean.split(" ")[0]}</span>
              ${tag}
            </div>
            <div class="rel-affinity-row">
              <span style="color: #94a3b8;">Afinidade:</span>
              <div class="rel-affinity-bar-track">
                <div class="rel-affinity-bar-fill" style="width: ${normalizedAffinity}%; background: ${barColor};"></div>
              </div>
              <span style="font-weight: bold; color: ${barColor}; font-family: monospace;">${r.affinity > 0 ? "+" : ""}${r.affinity}</span>
            </div>
            ${dialogueSnippet}
          </div>
        `;
      });

      container.innerHTML = html;
    }

    renderDirectory() {
      const container = document.getElementById("employee-list");
      if (!container) return;

      this.model.sanitizeColonistNames();

      // Atualiza contadores dos filtros
      const emps = this.model.employees;
      const countAll = emps.length;
      const countOffice = emps.filter(e => e.status === "OFFICE").length;
      const countForest = emps.filter(e => e.status === "IN_FOREST").length;
      const countChildren = emps.filter(e => e.isChild).length;
      const countExported = emps.filter(e => e.status === "EXPORTED").length;
      const countExpired = emps.filter(e => e.status === "EXPIRED").length;

      const elAll = document.getElementById("count-all");
      if (elAll) elAll.textContent = countAll;
      const elOffice = document.getElementById("count-office");
      if (elOffice) elOffice.textContent = countOffice;
      const elForest = document.getElementById("count-forest");
      if (elForest) elForest.textContent = countForest;
      const elChildren = document.getElementById("count-children");
      if (elChildren) elChildren.textContent = countChildren;
      const elExported = document.getElementById("count-exported");
      if (elExported) elExported.textContent = countExported;
      const elExpired = document.getElementById("count-expired");
      if (elExpired) elExpired.textContent = countExpired;

      // Se o modal do diretório não estiver aberto, não gera os 250 cards no DOM (economiza 95% do tempo de CPU)
      if (!this.activeModal || this.activeModal.id !== "modal-directory") {
        return;
      }

      // Filtragem por status e busca de texto
      let filtered = emps;
      if (this.activeFilter === "CHILDREN") {
        filtered = filtered.filter(e => e.isChild);
      } else if (this.activeFilter !== "ALL") {
        filtered = filtered.filter(e => e.status === this.activeFilter);
      }

      if (this.searchTerm) {
        const term = this.searchTerm;
        filtered = filtered.filter(e => 
          e.name.toLowerCase().includes(term) ||
          e.role.toLowerCase().includes(term) ||
          (e.department && e.department.toLowerCase().includes(term))
        );
      }

      container.innerHTML = "";

      if (filtered.length === 0) {
        container.innerHTML = `<div style="padding: 12px; text-align: center; color: #777; font-size: 11px;">Nenhum funcionário ou descendente encontrado para o filtro atual.</div>`;
        return;
      }

      // Renderiza os cards filtrados
      filtered.forEach(emp => {
        const card = document.createElement("div");
        card.className = `employee-card status-${emp.status.toLowerCase()}`;

        let statusBadge = "";
        let actionButtons = "";

        if (emp.status === "OFFICE") {
          statusBadge = `<span class="badge badge-office">No Escritório</span>`;
          actionButtons = `<button class="retro-btn btn-import" data-id="${emp.id}">IMPORTAR</button>`;
        } else if (emp.status === "IN_FOREST") {
          statusBadge = `<span class="badge badge-forest">Na Floresta (${Math.floor(emp.yearsInForest)}a)</span>`;
          if (!emp.isSelf) {
            actionButtons = `<button class="retro-btn btn-export" data-id="${emp.id}">EXPORTAR</button>`;
          } else {
            statusBadge = `<span class="badge badge-ascended">TRANSCENDEU</span>`;
          }
        } else if (emp.status === "EXPORTED") {
          statusBadge = `<span class="badge badge-returned">Retornou (${emp.age}a)</span>`;
          actionButtons = `<button class="btn-view-expiration" data-id="${emp.id}">💀 Laudo de Expiração</button>`;
        } else if (emp.status === "EXPIRED") {
          statusBadge = `<span class="badge badge-expired">EXPIRADO / MORTO</span>`;
          actionButtons = `<button class="btn-view-expiration" data-id="${emp.id}">💀 Laudo de Expiração</button>`;
        }

        const deptTag = emp.department ? `<span style="font-size: 9px; color: #000080; background: #e0e8f5; padding: 1px 4px; border-radius: 2px;">${emp.department}</span>` : "";
        const childBadge = emp.isChild ? `<span class="badge-child">👶 Geração ${emp.generation || 1}</span>` : "";
        const cleanName = cleanPersonName(emp.name);

        card.innerHTML = `
          <div class="emp-header">
            <span class="emp-name">${cleanName} ${childBadge} <span style="font-size: 10px; font-weight: normal; color: #666;">(${emp.age}a)</span></span>
            ${statusBadge}
          </div>
          <div class="emp-role">${emp.role} ${deptTag}</div>
          <div class="emp-notes">${emp.notes}</div>
          ${emp.trauma !== "Nenhum" ? `<div class="emp-trauma">Efeito: ${emp.trauma}</div>` : ""}
          <div class="emp-actions">${actionButtons}</div>
        `;

        container.appendChild(card);
      });
    }

    showModal(id) {
      this.hideModal();
      const el = document.getElementById(id);
      if (el) {
        el.classList.add("visible");
        el.style.display = "flex";
        this.activeModal = el;

        if (id === "modal-directory") this.renderDirectory();
        else if (id === "modal-lineage") this.renderLineageModal();
        else if (id === "modal-relationships") this.renderRelationshipsModal();
      }
    }

    hideModal() {
      document.querySelectorAll(".modal-overlay").forEach(el => {
        el.classList.remove("visible");
        el.style.display = "none";
      });
      this.activeModal = null;
    }

    handleCanvasClick(e) {
      if (!this.view || !this.view.canvas || !this.model) return;
      const canvas = this.view.canvas;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const clickX = (e.clientX - rect.left) * scaleX;
      const clickY = (e.clientY - rect.top) * scaleY;

      const groundY = canvas.height * 0.79;
      const angleOffset = (this.model.cameraAngleDeg / 360) * canvas.width;
      const w = canvas.width;

      let hitHuman = null;
      for (let i = 0; i < (this.model.worldHumans || []).length; i++) {
        const hm = this.model.worldHumans[i];
        const screenX = ((hm.x - (angleOffset % w) + w) % w);
        const hy = groundY + (hm.yOffset || 0);

        if (Math.abs(screenX - clickX) < 28 && clickY >= hy - 45 && clickY <= hy + 15) {
          hitHuman = hm;
          break;
        }
      }

      if (hitHuman) {
        this.audio.playSocialChime(true);
        this.model.triggerCameraFocus(hitHuman, "PLAYER_CLICK");
      }
    }

    start() {
      this.lastTime = performance.now();
      const loop = (now) => {
        if (!now) now = performance.now();
        const delta = Math.min(Math.max((now - this.lastTime) / 1000.0, 0.001), 0.05);
        this.lastTime = now;

        this.model.tick(delta);
        this.view.render(this.model);

        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }


  /* ==========================================================================
     5. INICIALIZAÇÃO UNIVERSAL (COMPATÍVEL COM file:// E GDEVELOP)
     ========================================================================== */

  function initApp() {
    const canvas = document.getElementById("viewport-canvas");
    if (!canvas) {
      console.warn("Canvas #viewport-canvas ainda não pronto.");
      return;
    }

    canvas.width = 960;
    canvas.height = 540;

    const model = new ForestModel();
    const view = new RealisticForestView(canvas);
    const audio = new SoundEngine();
    const controller = new ForestController(model, view, audio);

    controller.start();

    // Expõe globalmente para integração com GDevelop 5 e interface
    window.ForestGame = { model, view, audio, controller };
    window.closeAllModals = function() {
      controller.hideModal();
    };
    console.log("A FLORESTA.EXE inicializado com sucesso em alta definição realista.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }

})();
