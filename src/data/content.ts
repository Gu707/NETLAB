// Texto e atividades originais. Base: Tanenbaum, Feamster e Wetherall, Redes de Computadores, 6ª ed.
import type { Activity, LessonContent } from "../types";

type Base = { id: string; question: string; explanation: string; hint: string };
const base = (
  id: string,
  question: string,
  hint: string,
  explanation: string,
): Base => ({ id, question, hint, explanation });
// a primeira opção é a correta (a tela embaralha)
const c = (b: Base, options: string[]): Activity => ({
  ...b,
  kind: "choice",
  label: "Múltipla escolha",
  options,
  answer: options[0],
});
const tf = (b: Base, answer: boolean): Activity => ({
  ...b,
  kind: "choice",
  label: "Verdadeiro ou falso",
  options: ["Verdadeiro", "Falso"],
  answer: answer ? "Verdadeiro" : "Falso",
});
const m = (b: Base, pairs: [string, string][]): Activity => ({
  ...b,
  kind: "match",
  pairs,
});
const o = (b: Base, items: string[]): Activity => ({
  ...b,
  kind: "order",
  items,
});

export const content: Record<string, LessonContent> = {
  "lesson-01-01-01": {
    objective: "explicar o que é uma rede de computadores.",
    source: "cap. 1, seção 1.1",
    text: "Uma rede de computadores é um conjunto de dispositivos autônomos interconectados. Autônomos: cada um funciona por conta própria. Interconectados: conseguem trocar informações, por cabo de cobre, fibra óptica ou ondas de rádio.",
    example:
      "Seu celular envia uma foto a um notebook pelo Wi-Fi. São dois aparelhos independentes trocando informação.",
    summary:
      "Rede = dispositivos autônomos que trocam informações por algum meio.",
    activities: [
      c(
        base(
          "q-01",
          "O que torna dois computadores interconectados?",
          "Pense no que um consegue fazer com o outro.",
          "Estar interconectado é poder trocar informações.",
        ),
        [
          "Poderem trocar informações",
          "Serem da mesma marca",
          "Estarem na mesma sala",
        ],
      ),
      tf(
        base(
          "q-02",
          "Só existe rede quando há cabos.",
          "Lembre como o celular se conecta.",
          "Ondas de rádio, como no Wi-Fi, também interconectam.",
        ),
        false,
      ),
      c(
        base(
          "q-03",
          "Qual situação mostra uma rede?",
          "Procure troca de informação entre aparelhos.",
          "O notebook e a impressora trocam dados.",
        ),
        [
          "Um notebook envia um arquivo a uma impressora",
          "Um computador desconectado abre uma foto",
          "Dois monitores desligados lado a lado",
        ],
      ),
    ],
  },
  "lesson-01-01-02": {
    objective: "diferenciar os modelos cliente-servidor e peer-to-peer.",
    source: "cap. 1, seção 1.1.1",
    text: "No modelo cliente-servidor, um programa cliente pede algo e um programa servidor atende. Um servidor pode atender muitos clientes. No peer-to-peer (P2P), os participantes falam entre si, sem divisão fixa entre clientes e servidores.",
    example:
      "Abrir um site é cliente-servidor: o navegador pede a página. Uma turma trocando arquivos direto entre os próprios computadores é P2P.",
    summary:
      "Cliente pede, servidor responde. No P2P, todos podem pedir e oferecer.",
    activities: [
      o(
        base(
          "q-04",
          "Ordene o que acontece ao abrir uma página.",
          "Nada é respondido antes de ser pedido.",
          "Pedido, processamento, resposta e exibição.",
        ),
        [
          "O cliente envia a solicitação",
          "O servidor processa o pedido",
          "O servidor envia a resposta",
          "O navegador mostra a página",
        ],
      ),
      m(
        base(
          "q-05",
          "Associe cada papel à função.",
          "Quem pede não é quem atende.",
          "Cada papel tem uma função.",
        ),
        [
          ["Cliente", "Solicita"],
          ["Servidor", "Atende pedidos"],
          ["Par (peer)", "Solicita e oferece"],
        ],
      ),
      tf(
        base(
          "q-06",
          "Um servidor atende apenas um cliente por vez.",
          "Pense em um site popular.",
          "Um servidor pode lidar com muitos clientes simultaneamente.",
        ),
        false,
      ),
    ],
  },
  "lesson-01-01-03": {
    objective:
      "citar usos das redes no dia a dia e reconhecer a Internet das Coisas (IoT).",
    source: "cap. 1, seções 1.1.2 a 1.1.5",
    text: "Redes servem para acessar informação, conversar, comprar e se divertir. Na Internet das Coisas (IoT), objetos comuns com sensores também se conectam e enviam dados.",
    example:
      "Um medidor de energia inteligente informa o consumo pela rede, sem visita para leitura.",
    summary:
      "Informação, comunicação, comércio, entretenimento e IoT dependem de redes.",
    activities: [
      m(
        base(
          "q-07",
          "Associe o exemplo ao uso.",
          "Qual é o objetivo de cada ação?",
          "Cada ação tem um uso principal.",
        ),
        [
          ["Videochamada", "Comunicação"],
          ["Loja on-line", "Comércio eletrônico"],
          ["Filme por streaming", "Entretenimento"],
        ],
      ),
      c(
        base(
          "q-08",
          "Qual é um exemplo de IoT?",
          "Procure um objeto que mede e envia dados.",
          "O sensor é um objeto conectado que envia informações.",
        ),
        [
          "Sensor de fumaça que avisa pela rede",
          "Livro de papel",
          "Lanterna a pilha",
        ],
      ),
      tf(
        base(
          "q-09",
          "Compras on-line entre empresa e consumidor são chamadas B2C.",
          "B e C são Business e Consumer.",
          "B2C: business-to-consumer.",
        ),
        true,
      ),
    ],
  },
  "lesson-01-02-01": {
    objective:
      "distinguir PAN de LAN e o papel do ponto de acesso e do switch.",
    source: "cap. 1, seções 1.3.1 a 1.3.3",
    text: "A PAN (rede pessoal) alcança o entorno de uma pessoa. A LAN (rede local) cobre um prédio ou pouco além: casa, escritório, fábrica. Na LAN sem fio, os aparelhos costumam falar com um ponto de acesso. Na Ethernet comutada, cada um se liga por cabo a um switch.",
    example:
      "Fone Bluetooth com celular forma uma PAN. Os computadores do laboratório ligados a um switch formam uma LAN.",
    summary:
      "PAN: perto da pessoa. LAN: um local. Ponto de acesso (sem fio) e switch (cabo) ligam os aparelhos.",
    activities: [
      c(
        base(
          "q-10",
          "Um relógio sincronizado com o celular por Bluetooth forma qual rede?",
          "Considere o alcance.",
          "É o alcance de uma pessoa: PAN.",
        ),
        ["PAN", "LAN", "WAN"],
      ),
      m(
        base(
          "q-11",
          "Associe o equipamento ou tecnologia.",
          "Um é com cabo, outro sem.",
          "Cada um tem seu papel.",
        ),
        [
          ["Switch", "Liga aparelhos por cabo"],
          ["Ponto de acesso", "Liga aparelhos sem fio"],
          ["Bluetooth", "Curtíssima distância"],
        ],
      ),
      tf(
        base(
          "q-12",
          "Uma VLAN separa logicamente aparelhos que podem estar na mesma LAN física.",
          "O V é de virtual.",
          "A VLAN divide uma LAN física em redes lógicas.",
        ),
        true,
      ),
    ],
  },
  "lesson-01-02-02": {
    objective: "comparar MAN, WAN e VPN.",
    source: "cap. 1, seções 1.3.4 e 1.3.5",
    text: "A MAN cobre uma cidade, como a rede de TV a cabo. A WAN cobre grandes áreas: países ou continentes. Nela, roteadores e linhas de transmissão levam dados entre locais distantes. Uma VPN usa a Internet para criar enlaces virtuais entre esses locais.",
    example:
      "Uma loja com filiais em Recife e São Paulo pode uni-las por VPN, sem alugar uma linha exclusiva.",
    summary:
      "MAN: cidade. WAN: longa distância. VPN: enlace virtual sobre a Internet, com desempenho que pode variar.",
    activities: [
      o(
        base(
          "q-13",
          "Ordene do menor para o maior alcance.",
          "Comece pela rede pessoal.",
          "PAN, LAN, MAN e WAN.",
        ),
        ["PAN", "LAN", "MAN", "WAN"],
      ),
      c(
        base(
          "q-14",
          "Qual equipamento escolhe por onde os dados seguem em uma WAN?",
          "O nome lembra rota.",
          "O roteador escolhe a saída.",
        ),
        ["Roteador", "Teclado", "Fone"],
      ),
      c(
        base(
          "q-15",
          "Qual é uma desvantagem da VPN frente a uma linha dedicada?",
          "Quem controla o caminho na Internet?",
          "A empresa não controla a infraestrutura por baixo.",
        ),
        [
          "O desempenho pode variar",
          "Não liga locais distantes",
          "Exige um cabo exclusivo",
        ],
      ),
    ],
  },
  "lesson-01-02-03": {
    objective:
      "explicar o que é uma rede interligada e resumir a origem da Internet.",
    source: "cap. 1, seções 1.3.6 e 1.4.1",
    text: "Redes diferentes conectadas formam uma internet (rede interligada). A Internet, com I maiúsculo, é a maior delas e não tem um único dono. Ela começou com a ARPANET (1969), ganhou os protocolos TCP/IP, cresceu com a NSFNET e passou à operação comercial. O roteador é o gateway que liga redes na camada de rede.",
    example:
      "Da LAN da sua casa, os dados passam pela rede do provedor e por outras redes até chegar ao site.",
    summary:
      "A Internet é uma rede de redes, ligadas por roteadores e protocolos comuns.",
    activities: [
      o(
        base(
          "q-16",
          "Ordene a história da Internet.",
          "A ARPANET veio primeiro.",
          "ARPANET, TCP/IP, NSFNET e comercialização.",
        ),
        ["ARPANET", "Criação do TCP/IP", "NSFNET", "Operação comercial"],
      ),
      tf(
        base(
          "q-17",
          "A Internet é controlada por uma única organização.",
          "Ela é uma rede de redes.",
          "São muitas redes operadas de forma independente.",
        ),
        false,
      ),
      c(
        base(
          "q-18",
          "O que é uma rede interligada?",
          "Pense em mais de uma rede.",
          "É um conjunto de redes interconectadas.",
        ),
        [
          "Redes distintas conectadas entre si",
          "Um computador com duas telas",
          "Um único cabo",
        ],
      ),
    ],
  },
  "challenge-01": {
    objective: "aplicar o módulo em um cenário.",
    source: "cap. 1, seções 1.1 a 1.4",
    text: "Cenário: uma clínica tem recepção e consultórios no mesmo prédio e uma filial em outra cidade.",
    example:
      "Sua tarefa: escolher o tipo de rede e o modelo de cada situação e revisar os conceitos do módulo.",
    summary:
      "Você classificou redes por alcance e função. No módulo 2: protocolos e camadas.",
    activities: [
      m(
        base(
          "c-01",
          "Associe cada situação da clínica.",
          "Compare as distâncias.",
          "Alcance e solução dependem da distância.",
        ),
        [
          ["Computadores do prédio", "LAN"],
          ["Fone sem fio da recepção", "PAN"],
          ["União com a filial pela Internet", "VPN"],
        ],
      ),
      c(
        base(
          "c-02",
          "A agenda fica em um computador que responde aos pedidos das salas. Qual é o modelo?",
          "Há um que atende e outros que pedem.",
          "É cliente-servidor.",
        ),
        ["Cliente-servidor", "Peer-to-peer", "Rede pessoal"],
      ),
      c(
        base(
          "c-03",
          "A filial não abre a agenda, mas o prédio principal abre. Onde investigar primeiro?",
          "O que só a filial usa?",
          "A rede local principal funciona; verifique a ligação entre os locais.",
        ),
        [
          "Na ligação entre a filial e o prédio",
          "No Bluetooth da recepção",
          "No teclado do servidor",
        ],
      ),
      tf(
        base(
          "c-04",
          "A rede da clínica com a filial envolve mais de uma rede.",
          "Conte os locais.",
          "LANs ligadas pela Internet formam redes interligadas.",
        ),
        true,
      ),
    ],
  },
  "lesson-02-01-01": {
    objective:
      "citar os principais objetivos de projeto de um protocolo de rede.",
    source: "cap. 1, seção 1.5.1",
    text: "Redes são feitas de peças que falham. Confiabilidade é funcionar bem mesmo assim: informações redundantes permitem detectar ou até corrigir erros, e o roteamento busca outro caminho quando um enlace cai.\n\nOs recursos são limitados e compartilhados. Controle de fluxo impede que um transmissor rápido afogue um receptor lento. Congestionamento é a sobrecarga da própria rede. Um projeto que continua bom quando a rede cresce é escalável.\n\nA rede também precisa evoluir sem ser refeita e se proteger: confidencialidade contra bisbilhotagem, autenticação contra impostores e integridade contra alterações.",
    example:
      "Confiabilidade: um cabo entre duas cidades rompe e os pacotes passam a seguir por outra rota.\n\nControle de fluxo: um servidor reduz o envio porque o celular do outro lado não está dando conta.",
    summary:
      "Confiabilidade, alocação de recursos, capacidade de evolução e segurança.",
    activities: [
      m(
        base(
          "q2-01",
          "Associe o mecanismo ao problema.",
          "Quem está sobrecarregado: o receptor ou a rede?",
          "Cada mecanismo resolve um problema distinto.",
        ),
        [
          ["Controle de fluxo", "Receptor lento"],
          ["Roteamento", "Enlace com defeito no caminho"],
          ["Detecção de erros", "Bits alterados por ruído"],
        ],
      ),
      c(
        base(
          "q2-02",
          "O que significa um projeto ser escalável?",
          "Pense em crescimento.",
          "Escalável é o que continua funcionando bem quando a rede cresce.",
        ),
        [
          "Funciona bem quando a rede cresce",
          "Nunca perde um único bit",
          "Usa apenas um tipo de cabo",
        ],
      ),
      c(
        base(
          "q2-03",
          "Alguém finge ser o seu banco. Qual propriedade defende contra isso?",
          "A questão é quem está do outro lado.",
          "Autenticação verifica a identidade.",
        ),
        ["Autenticação", "Confidencialidade", "Controle de fluxo"],
      ),
      tf(
        base(
          "q2-04",
          "Congestionamento e controle de fluxo são o mesmo problema.",
          "Um envolve a rede toda.",
          "Congestionamento sobrecarrega a rede; controle de fluxo protege o receptor.",
        ),
        false,
      ),
    ],
  },
  "lesson-02-01-02": {
    objective: "diferenciar camada, protocolo e interface.",
    source: "cap. 1, seção 1.5.2",
    text: "Para reduzir a complexidade, a rede é dividida em camadas. Cada uma oferece serviços à camada de cima e esconde como faz isso.\n\nUm protocolo é o conjunto de regras da conversa entre a camada n de uma máquina e a camada n de outra. Essas duas partes são chamadas de pares. Já a interface fica entre camadas vizinhas da mesma máquina.\n\nA conversa entre pares é virtual: os dados descem pelas camadas, atravessam o meio físico e sobem no destino. O conjunto de camadas e protocolos é a arquitetura de rede.",
    example:
      "Duas diretoras de países diferentes combinam um contrato. Cada uma fala com seu tradutor, e os tradutores falam entre si num idioma comum.\n\nSe os tradutores trocarem o idioma comum, as diretoras não precisam mudar nada.",
    summary:
      "Protocolo liga pares; interface liga camadas vizinhas; camadas escondem detalhes.",
    activities: [
      m(
        base(
          "q2-05",
          "Associe o termo à definição.",
          "Horizontal ou vertical?",
          "Protocolo é horizontal; interface é vertical.",
        ),
        [
          ["Protocolo", "Regras entre pares"],
          ["Interface", "Fronteira entre camadas vizinhas"],
          ["Arquitetura", "Conjunto de camadas e protocolos"],
        ],
      ),
      tf(
        base(
          "q2-06",
          "Os dados passam direto da camada 4 de uma máquina para a camada 4 da outra.",
          "Pense no meio físico.",
          "Eles descem, cruzam o meio físico e sobem.",
        ),
        false,
      ),
      c(
        base(
          "q2-07",
          "Qual é uma vantagem de interfaces claras?",
          "Pense em substituir uma peça.",
          "Uma camada pode ser trocada mantendo o mesmo serviço.",
        ),
        [
          "Trocar uma camada sem refazer as outras",
          "Dispensar o meio físico",
          "Eliminar todos os erros",
        ],
      ),
      c(
        base(
          "q2-08",
          "O que são pares (peers)?",
          "Estão no mesmo nível.",
          "São as entidades da mesma camada em máquinas diferentes.",
        ),
        [
          "Entidades da mesma camada em máquinas diferentes",
          "Duas camadas vizinhas de uma máquina",
          "Dois cabos do mesmo enlace",
        ],
      ),
    ],
  },
  "lesson-02-01-03": {
    objective: "descrever o encapsulamento de uma mensagem.",
    source: "cap. 1, seção 1.5.2",
    text: "Ao descer pelas camadas, a mensagem ganha informações de controle. Em geral é um cabeçalho, que pode trazer endereços, números de sequência ou tamanho.\n\nA camada 3 costuma ter um tamanho máximo. Mensagens grandes são divididas em pacotes, cada um com seu cabeçalho. A camada 2 acrescenta cabeçalho e também um final.\n\nNo destino acontece o inverso: cada camada lê e retira a sua parte. A camada n não recebe os cabeçalhos das camadas abaixo dela.",
    example:
      "É como pôr uma carta num envelope, o envelope numa caixa e a caixa num malote, cada um com sua etiqueta.\n\nUm relatório grande é dividido em partes numeradas, para o destino remontar na ordem certa.",
    summary:
      "Na descida acrescentam-se cabeçalhos; na subida eles são retirados.",
    activities: [
      o(
        base(
          "q2-09",
          "Ordene o caminho de uma mensagem.",
          "Primeiro desce, depois sobe.",
          "A transmissão física fica no meio.",
        ),
        [
          "A aplicação cria a mensagem",
          "As camadas acrescentam cabeçalhos",
          "Os bits cruzam o meio físico",
          "O destino retira os cabeçalhos",
        ],
      ),
      c(
        base(
          "q2-10",
          "Para que serve um número de sequência?",
          "Pense em várias partes.",
          "Ele permite recolocar as partes em ordem.",
        ),
        [
          "Manter a ordem das partes",
          "Aumentar a potência do sinal",
          "Identificar o fabricante do cabo",
        ],
      ),
      tf(
        base(
          "q2-11",
          "A camada 2 pode acrescentar um cabeçalho e um final.",
          "Um quadro tem duas pontas.",
          "Ela coloca informação no início e no fim.",
        ),
        true,
      ),
      tf(
        base(
          "q2-12",
          "A aplicação de destino recebe todos os cabeçalhos das camadas inferiores.",
          "Quem lê cada cabeçalho?",
          "Cada camada retira o seu antes de entregar acima.",
        ),
        false,
      ),
    ],
  },
  "lesson-02-01-04": {
    objective:
      "comparar serviços com e sem conexão e separar serviço de protocolo.",
    source: "cap. 1, seções 1.5.3 a 1.5.5",
    text: "O serviço orientado a conexões lembra o telefone: estabelece, usa e libera. O não orientado a conexões lembra o correio: cada mensagem leva o endereço completo e segue por conta própria.\n\nUm serviço confiável não perde dados, em geral graças a confirmações. Isso custa tempo. Arquivos pedem confiabilidade; voz ao vivo prefere um pequeno ruído a um atraso. Serviço sem conexão e sem confirmação é chamado de datagrama.\n\nServiço é o que uma camada oferece à de cima, por operações como CONNECT, SEND e RECEIVE. Protocolo são as regras entre pares para realizar esse serviço.",
    example:
      "Baixar um instalador: todos os bytes precisam chegar, na ordem.\n\nChamada de voz: repetir um trecho atrasado atrapalharia mais que perdê-lo.",
    summary:
      "Conexão e confiabilidade dependem da necessidade. Serviço diz o quê; protocolo, como conversar.",
    activities: [
      m(
        base(
          "q2-13",
          "Associe a analogia ou ideia.",
          "Telefone precisa de ligação.",
          "Telefone, correio e regras entre pares.",
        ),
        [
          ["Telefone", "Orientado a conexões"],
          ["Correio", "Sem conexão"],
          ["Protocolo", "Regras entre pares"],
        ],
      ),
      c(
        base(
          "q2-14",
          "Qual aplicação mais precisa de entrega confiável?",
          "Qual não tolera um byte errado?",
          "Um arquivo incompleto não serve.",
        ),
        ["Transferência de arquivo", "Voz ao vivo", "Videoconferência ao vivo"],
      ),
      o(
        base(
          "q2-15",
          "Ordene o uso de um serviço com conexão.",
          "Como numa ligação.",
          "Estabelecer, usar e liberar.",
        ),
        ["CONNECT", "SEND", "DISCONNECT"],
      ),
      tf(
        base(
          "q2-16",
          "Dá para trocar o protocolo sem mudar o serviço visível ao usuário.",
          "Eles são independentes.",
          "Serviço e protocolo são independentes.",
        ),
        true,
      ),
    ],
  },
  "lesson-02-02-01": {
    objective:
      "listar as sete camadas OSI e explicar por que seus protocolos não se impuseram.",
    source: "cap. 1, seções 1.6.1 e 1.6.3",
    text: "O modelo OSI, da ISO, tem sete camadas. De baixo para cima: física, enlace, rede, transporte, sessão, apresentação e aplicação.\n\nSua grande contribuição é separar com clareza serviço, interface e protocolo. Por isso ainda é muito útil para estudar redes.\n\nOs protocolos OSI, porém, chegaram quando o TCP/IP já era usado, eram complexos e tiveram implementações iniciais ruins. Sessão e apresentação são quase vazias.",
    example:
      "Ao dizer que há um problema na camada física, um técnico pensa em cabo, sinal ou conector.\n\nJá um endereço de rede incorreto é assunto da camada de rede.",
    summary:
      "OSI: sete camadas, ótimo como modelo; seus protocolos quase não são usados.",
    activities: [
      o(
        base(
          "q2-17",
          "Ordene as camadas OSI de baixo para cima.",
          "Comece pelos sinais.",
          "Física, enlace, rede, transporte, sessão, apresentação, aplicação.",
        ),
        [
          "Física",
          "Enlace",
          "Rede",
          "Transporte",
          "Sessão",
          "Apresentação",
          "Aplicação",
        ],
      ),
      c(
        base(
          "q2-18",
          "Qual é a principal contribuição do OSI?",
          "São três conceitos.",
          "Distinguir serviço, interface e protocolo.",
        ),
        [
          "Separar serviço, interface e protocolo",
          "Criar o protocolo IP",
          "Inventar a fibra óptica",
        ],
      ),
      c(
        base(
          "q2-19",
          "Qual foi um motivo do fracasso dos protocolos OSI?",
          "Pense no momento.",
          "O TCP/IP já estava amplamente em uso.",
        ),
        [
          "O TCP/IP já era muito usado",
          "Tinham camadas de menos",
          "Eram simples demais",
        ],
      ),
      tf(
        base(
          "q2-20",
          "Sessão e apresentação são as camadas mais movimentadas do OSI.",
          "Lembre a crítica.",
          "Elas estão praticamente vazias.",
        ),
        false,
      ),
    ],
  },
  "lesson-02-02-02": {
    objective: "comparar o TCP/IP com o modelo de cinco camadas do livro.",
    source: "cap. 1, seções 1.6.2, 1.6.4 e 1.6.5",
    text: "O modelo TCP/IP tem enlace, internet, transporte e aplicação. A camada internet usa o IP para levar pacotes entre redes, sem conexão.\n\nNo transporte, o TCP é orientado a conexões e confiável; o UDP é sem conexão e não confiável. Na aplicação estão protocolos como HTTP, SMTP e DNS.\n\nSeu ponto forte são os protocolos; como modelo, não separa bem as camadas física e de enlace. O livro usa um híbrido de cinco: física, enlace, rede, transporte e aplicação.",
    example:
      "Ao abrir um site, o HTTP pede a página, o TCP a entrega sem falhas e o IP leva os pacotes.\n\nNo Wi-Fi de casa, o padrão 802.11 trabalha na camada de enlace e na física.",
    summary:
      "Estudaremos cinco camadas: física, enlace, rede, transporte e aplicação.",
    activities: [
      m(
        base(
          "q2-21",
          "Associe o protocolo à camada.",
          "O IP atravessa redes.",
          "HTTP é aplicação, TCP transporte e IP rede.",
        ),
        [
          ["HTTP", "Aplicação"],
          ["TCP", "Transporte"],
          ["IP", "Rede"],
        ],
      ),
      o(
        base(
          "q2-22",
          "Ordene o modelo de cinco camadas, de baixo para cima.",
          "Os sinais ficam na base.",
          "É o modelo usado no livro.",
        ),
        ["Física", "Enlace", "Rede", "Transporte", "Aplicação"],
      ),
      c(
        base(
          "q2-23",
          "Qual protocolo é sem conexão e não garante entrega?",
          "É de transporte.",
          "O UDP.",
        ),
        ["UDP", "TCP", "SMTP"],
      ),
      tf(
        base(
          "q2-24",
          "O TCP/IP original separa claramente as camadas física e de enlace.",
          "Essa é uma das críticas.",
          "Ele não faz essa distinção.",
        ),
        false,
      ),
    ],
  },
  "lesson-02-02-03": {
    objective:
      "diferenciar padrão de fato e de direito e reconhecer quem padroniza o quê.",
    source: "cap. 1, seção 1.7",
    text: "Padrões permitem que produtos de fabricantes diferentes conversem. Eles definem o necessário para a interoperabilidade, não todos os detalhes de implementação.\n\nUm padrão de fato se consagra pelo uso. Um padrão de direito é adotado por um órgão formal. O HTTP começou como o primeiro e depois foi padronizado.\n\nA ITU cuida de telecomunicações; a ISO, de padrões internacionais em muitas áreas; o IEEE 802, de redes como Ethernet (802.3) e Wi-Fi (802.11); a IETF publica os padrões da Internet em documentos chamados RFCs; o W3C, os da Web.",
    example:
      "Um notebook de uma marca entra no roteador de outra porque ambos seguem o 802.11.\n\nQuem quer saber como um protocolo da Internet funciona pode consultar a sua RFC.",
    summary:
      "Padrões garantem interoperabilidade: IEEE para LANs, IETF para a Internet, W3C para a Web.",
    activities: [
      m(
        base(
          "q2-25",
          "Associe a organização à área.",
          "O 802 é de um instituto de engenharia.",
          "Cada órgão tem seu foco.",
        ),
        [
          ["IEEE 802", "Ethernet e Wi-Fi"],
          ["IETF", "Protocolos da Internet"],
          ["W3C", "Padrões da Web"],
        ],
      ),
      c(
        base(
          "q2-26",
          "O que é um padrão de fato?",
          "Nasce do uso.",
          "Consagrou-se sem plano formal.",
        ),
        [
          "Um padrão consagrado pelo uso",
          "Um padrão criado por tratado",
          "Um padrão secreto de uma empresa",
        ],
      ),
      tf(
        base(
          "q2-27",
          "RFCs são documentos ligados aos padrões da Internet.",
          "Request For Comments.",
          "A IETF publica em RFCs.",
        ),
        true,
      ),
      c(
        base(
          "q2-28",
          "Qual número corresponde ao Wi-Fi?",
          "O 802.3 é Ethernet.",
          "802.11.",
        ),
        ["802.11", "802.3", "802.15"],
      ),
    ],
  },
  "challenge-02": {
    objective: "aplicar camadas e protocolos a um caso, revisando o módulo 1.",
    source: "cap. 1, seções 1.5 a 1.7",
    text: "Cenário: numa escola, um aluno no Wi-Fi abre o portal, baixa uma apostila e depois faz uma chamada de voz.",
    example:
      "Sua tarefa: identificar camadas, serviços e o tipo de rede envolvidos.",
    summary:
      "Você ligou camadas, protocolos e serviços a um caso. No módulo 3: como os bits viajam.",
    activities: [
      m(
        base(
          "c2-01",
          "Associe a necessidade à solução.",
          "Confiável ou imediato?",
          "Arquivo pede TCP; voz costuma tolerar perdas.",
        ),
        [
          ["Baixar a apostila", "TCP"],
          ["Voz ao vivo", "UDP"],
          ["Acesso sem fio", "802.11"],
        ],
      ),
      c(
        base(
          "c2-02",
          "O Wi-Fi conecta, mas o sinal é muito fraco. Qual camada investigar primeiro?",
          "Sinal é meio de transmissão.",
          "Sinal é assunto da camada física.",
        ),
        ["Física", "Transporte", "Aplicação"],
      ),
      c(
        base(
          "c2-03",
          "A escola é um único prédio. Como se classifica sua rede?",
          "Revise o módulo 1.",
          "Um prédio corresponde a uma LAN.",
        ),
        ["LAN", "PAN", "WAN"],
      ),
      o(
        base(
          "c2-04",
          "Ordene o encapsulamento no envio.",
          "Desça pelas camadas.",
          "Aplicação, transporte, rede, enlace.",
        ),
        [
          "Mensagem da aplicação",
          "Cabeçalho de transporte",
          "Cabeçalho de rede",
          "Cabeçalho e final de enlace",
        ],
      ),
    ],
  },
};
