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
};
