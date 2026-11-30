// Edite este arquivo para atualizar as informações. Use aspas em todos os textos.
// Fotos: coloque os arquivos em uma pasta fotos/ ao lado de index.html.
window.INSTITUTO = {
  pix: "69808774000140", // Chave Pix CNPJ informada pela equipe.
  whatsapp: "5511986515881", // WhatsApp da pré-inscrição de famílias (com 55 e DDD, só números).

  // PÁGINA PARA FAMÍLIAS (familias.html)
  // Deixe "" para manter o texto padrão da página. Preencha só com dados confirmados.
  familias: {
    publico: "",       // Ex.: "Crianças e adolescentes com autismo (TEA) e outras deficiências."
    idades: "",        // Ex.: "De 2 a 12 anos."
    vagas: "",         // Ex.: "No momento há fila de espera. Faça a pré-inscrição para entrar na lista."
    profissionais: "", // Ex.: "Psicologia, terapia ocupacional e fonoaudiologia."
    horarios: "",      // Ex.: "Segunda a sexta, das 8h às 17h."
    documentos: ""     // Ex.: "Certidão de nascimento, cartão do SUS, comprovante de endereço e laudo, se tiver."
  },
  // Depoimentos de famílias. Só publique com autorização por escrito.
  // A seção aparece sozinha na página Para famílias quando houver pelo menos um.
  depoimentos: [
    // {texto: "O que a família contou, com as palavras dela.", autor: "Ana, mãe do Pedro"}
  ],

  beneficiario: "",
  endereco: "Rua Heitor Vila Lobos, 568 - Jardim Santo Onofre - Taboão da Serra", // Endereço informado pela equipe.
  // Para cadastrar, copie o exemplo, retire // e substitua os textos.
  // Equipe: use \n\n para separar parágrafos dentro da descrição.
  direcao: [
    {nome: "Vanessa Souza", descricao: "Formação: Pedagoga, Psicopedagoga e Neuropsicopedagoga. Atualmente, atua como Psicomotricista.\n\nComo contribui para o Instituto: Fundadora do Instituto G&M Mente em Movimento, idealizadora dos projetos e responsável pela construção de uma proposta de atendimento humanizado, inclusivo e interdisciplinar. Atua na psicomotricidade, trabalhando o desenvolvimento global, a consciência corporal, o equilíbrio, a coordenação motora, a autonomia, a interação e as habilidades cognitivas. Sua missão é promover oportunidades, respeitando a singularidade de cada pessoa e reconhecendo suas potencialidades.", foto: "imagens/vanessa.jpg", alt: "Vanessa no espaço externo do Instituto"},
    // {nome: "Nome completo", descricao: "Cargo na direção", foto: "fotos/direcao.jpg", alt: "Retrato de Nome"}
  ],
  funcionarios: [
    {nome: "Regina", descricao: "Especialização: Psicóloga.\n\nComo contribui para o Instituto: Atua no acolhimento e acompanhamento psicológico, contribuindo para o desenvolvimento emocional, comportamental e social dos atendidos e para o fortalecimento das famílias.", foto: "imagens/regina.jpg", alt: "Regina no espaço do Instituto"},
    {nome: "Priscila", descricao: "Especialização: Psicóloga.\n\nComo contribui para o Instituto: Contribui com o cuidado psicológico, promovendo acolhimento, escuta qualificada e estratégias que favorecem o bem-estar emocional e o desenvolvimento de cada pessoa.", foto: "imagens/priscila.jpg", alt: "Priscila no espaço do Instituto"},
    {nome: "Tatiana", descricao: "Especialização: Pedagoga.\n\nComo contribui para o Instituto: Desenvolve atividades pedagógicas e estratégias de aprendizagem adaptadas, respeitando o ritmo, as habilidades e as necessidades individuais de cada criança."}, // Sem foto por enquanto: para incluir, acrescente foto: "imagens/tatiana.jpg", alt: "..."
    {nome: "Jane", descricao: "Especialização: Neuropsicopedagoga.\n\nComo contribui para o Instituto: Atua no acompanhamento das dificuldades de aprendizagem e no desenvolvimento das habilidades cognitivas, utilizando estratégias individualizadas que respeitam as potencialidades de cada atendido."}, // Sem foto por enquanto.
    // {nome: "Nome completo", descricao: "Função e área de atuação", foto: "fotos/equipe.jpg"}
  ],
  voluntarios: [
    {nome: "Bruna", descricao: "Atuação: Voluntária.\n\nComo contribui para o Instituto: Colabora nas atividades e oficinas inclusivas, auxiliando nas experiências de aprendizagem, interação, participação e desenvolvimento da autonomia dos atendidos.", foto: "imagens/bruna.jpg", alt: "Bruna no espaço externo do Instituto"},
    // {nome: "Nome completo", descricao: "Como colabora", foto: "fotos/voluntario.jpg"}
  ],
  publicos: [
    // {nome: "Nome da prefeitura ou órgão", descricao: "Descrição da parceria confirmada", foto: "fotos/logo-orgao.png"}
  ],
  privados: [
    // {nome: "Nome da empresa ou rede", descricao: "Descrição do apoio", foto: "fotos/logo-empresa.png"}
  ],
  apoiadores: [],
  // Projetos e oficinas (página Atividades). Use \n\n para separar parágrafos.
  projetos: [
    {nome: "1. Cozinha Terapêutica 🍪", descricao: "Tem como objetivo desenvolver a autonomia e a independência por meio de atividades culinárias. Os participantes trabalham coordenação motora, planejamento, atenção, organização, sequência de tarefas, matemática funcional, socialização e habilidades para a vida diária. Também estimulamos a participação na produção de alimentos e a possibilidade de geração de renda.", foto: "imagens/projeto-cozinha.jpg", alt: "Adolescente de touca e avental preparando uma receita na cozinha do Instituto"},
    {nome: "2. Horta Terapêutica 🌱", descricao: "Promove o contato com a natureza por meio do plantio, cultivo e cuidado com as plantas. Trabalha responsabilidade, paciência, coordenação motora, percepção sensorial, planejamento, concentração e trabalho em equipe. Ensina sobre alimentação saudável, sustentabilidade e o cuidado com a vida.", foto: "imagens/projeto-horta.jpg", alt: "Dois adolescentes plantando mudas em um pneu pintado"},
    {nome: "3. Arteterapia 🎨", descricao: "Utiliza a arte como ferramenta de expressão, comunicação e desenvolvimento. Por meio de pinturas, desenhos, artesanato e outras produções, estimulamos criatividade, coordenação motora fina, percepção visual, concentração, autoestima, expressão de sentimentos e valorização das potencialidades individuais."},
    {nome: "4. Projeto Autonomia e Preparação para o Mercado de Trabalho", descricao: "Tem como objetivo preparar nossos adolescentes neurodivergentes para a vida adulta e para futuras oportunidades profissionais. Trabalhamos habilidades sociais, comunicação, responsabilidade, pontualidade, organização, cumprimento de tarefas, trabalho em equipe e resolução de problemas.\n\nO projeto também busca desenvolver competências práticas e profissionais, respeitando o ritmo, as habilidades e as particularidades de cada adolescente, para ampliar suas possibilidades de inclusão no mercado de trabalho.", foto: "imagens/projeto-autonomia.jpg", alt: "Adolescente com cesta de compras escolhendo produtos no supermercado"},
  ],
  // Vídeos dos projetos: arquivo .mp4 na pasta videos/ e uma imagem de capa (poster) em imagens/.
  videos: [
    {nome: "Horta Terapêutica 🌱", descricao: "Adolescentes regando as mudas da horta.", video: "videos/horta-regando.mp4", poster: "imagens/video-horta-regando.jpg", alt: "Vídeo: dois adolescentes regam mudas plantadas em um pneu pintado"},
    {nome: "Horta Terapêutica 🌱", descricao: "Plantio de mudas nas jardineiras do Instituto.", video: "videos/horta-plantio.mp4", poster: "imagens/video-horta-plantio.jpg", alt: "Vídeo: profissional e adolescente plantam mudas em jardineiras sobre uma mesa"},
    // {nome: "Título", descricao: "O que acontece no vídeo", video: "videos/arquivo.mp4", poster: "imagens/capa.jpg", alt: "Descrição acessível"}
  ],
  // Fotos dos projetos, separadas por grupo. Para incluir, copie uma linha e troque o arquivo.
  galeria_horta: [
    {foto: "imagens/fotos-horta-01.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-02.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-03.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-04.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-05.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-06.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-07.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-08.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-09.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-10.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-11.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-12.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-13.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-14.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-15.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-16.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
    {foto: "imagens/fotos-horta-17.jpg", alt: "Atividade da Horta Terapêutica no Instituto"},
  ],
  galeria_cozinha: [
    {foto: "imagens/fotos-cozinha-01.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-02.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-03.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-04.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-05.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-06.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-07.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-08.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-09.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-10.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-11.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-12.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-13.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-14.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-15.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-16.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-17.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-18.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-19.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-20.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-21.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-22.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-23.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
    {foto: "imagens/fotos-cozinha-24.jpg", alt: "Atividade da Cozinha Terapêutica: compras no mercado e preparo de receitas"},
  ],
  galeria_convivencia: [
    {foto: "imagens/fotos-convivencia-01.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-02.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-03.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-04.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-05.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-06.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
    {foto: "imagens/fotos-convivencia-07.jpg", alt: "Momento de convivência e brincadeira no Instituto"},
  ],
  atividades: [
    {nome: "Dia das Crianças", descricao: "Um encontro colorido para celebrar a infância e a convivência.", foto: "imagens/dia-criancas.jpg", alt: "Decoração do Dia das Crianças no Instituto"},
    {nome: "Palestras para pais e responsáveis", descricao: "Espaços de conversa e troca de experiências com as famílias.", foto: "imagens/palestra.jpg", alt: "Encontro com participante falando ao microfone"},
    {nome: "Encontros e homenagens", descricao: "Registros de convivência e reconhecimento entre as pessoas do Instituto.", foto: "imagens/encontro.jpg", alt: "Participantes recebendo flores em um encontro"},
    {nome: "Brincadeiras no pátio", descricao: "Momentos de brincar e conviver no espaço do Instituto.", foto: "imagens/atividade-patio.jpg", alt: "Criança sentada no tapete do pátio brincando com brinquedos coloridos"},
    {nome: "Atividade em grupo", descricao: "Crianças e profissional juntos em uma atividade com blocos e brinquedos.", foto: "imagens/atividade-grupo.jpg", alt: "Crianças e uma profissional sentadas no chão montando blocos"},
    // {nome: "Nome da atividade — data", descricao: "O que foi realizado e para quem", foto: "fotos/atividade.jpg", alt: "Descrição acessível da foto"}
  ],
  espacos: [
    {"nome": "Quadra coberta", "descricao": "Um ambiente amplo para atividades e brincadeiras.", "foto": "imagens/espaco-quadra.jpg", "alt": "Quadra coberta do Instituto, com desenhos coloridos no piso"},
    {"nome": "Pátio de convivência", "descricao": "Um espaço de encontros, movimento e convivência.", "foto": "imagens/espaco-patio.jpg", "alt": "Vista do pátio azul do Instituto durante uma atividade coletiva"},
    {"nome": "Parquinho", "descricao": "Cores e brinquedos para explorar o brincar.", "foto": "imagens/espaco-parquinho.jpg", "alt": "Parquinho com escorregadores e estrutura para brincar"},
    {"nome": "Circuito de atividades", "descricao": "Percursos com diferentes materiais para atividades de movimento.", "foto": "imagens/espaco-circuito.jpg", "alt": "Circuito montado com cones, barras, pneu e peças de equilíbrio"},

    // {nome: "Nome do ambiente", descricao: "Como o espaço é utilizado", foto: "fotos/espaco.jpg", alt: "Descrição acessível do ambiente"}
  ]
};
