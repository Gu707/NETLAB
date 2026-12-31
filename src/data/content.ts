// Conteúdo próprio de demonstração.
import type { Activity, LessonContent } from "../types";

type Label = "Múltipla escolha" | "Verdadeiro ou falso" | "Identificação";
const c = (
  id: string,
  label: Label,
  question: string,
  options: string[],
  answer: string,
  explanation: string,
): Activity => ({
  id,
  kind: "choice",
  label,
  question,
  options,
  answer,
  explanation,
});
const tf = (
  id: string,
  question: string,
  answer: "Verdadeiro" | "Falso",
  explanation: string,
) =>
  c(
    id,
    "Verdadeiro ou falso",
    question,
    ["Verdadeiro", "Falso"],
    answer,
    explanation,
  );
const m = (
  id: string,
  question: string,
  pairs: [string, string][],
  explanation: string,
): Activity => ({ id, kind: "match", question, pairs, explanation });
const o = (
  id: string,
  question: string,
  items: string[],
  explanation: string,
): Activity => ({ id, kind: "order", question, items, explanation });

export const content: Record<string, LessonContent> = {
  "intro-a1": {
    text: "Uma rede é um conjunto de dispositivos conectados que trocam dados e compartilham recursos.",
    example:
      "Em casa, celular e notebook usam o mesmo Wi-Fi para acessar a internet e uma impressora.",
    activities: [
      c(
        "q1",
        "Múltipla escolha",
        "Qual é o principal objetivo de uma rede?",
        [
          "Economizar bateria",
          "Trocar dados e compartilhar recursos",
          "Aumentar o tamanho da tela",
        ],
        "Trocar dados e compartilhar recursos",
        "Redes existem para comunicar e compartilhar.",
      ),
      tf(
        "q2",
        "Dois computadores ligados por um cabo já podem formar uma rede.",
        "Verdadeiro",
        "Bastam dois dispositivos capazes de trocar dados.",
      ),
    ],
  },
  "intro-a2": {
    text: "Redes são classificadas pelo alcance: LAN (local), MAN (metropolitana) e WAN (longa distância).",
    example:
      "O laboratório da escola usa uma LAN. A internet é o maior exemplo de WAN.",
    activities: [
      m(
        "q3",
        "Associe cada sigla ao alcance.",
        [
          ["LAN", "Uma casa ou escola"],
          ["MAN", "Uma cidade"],
          ["WAN", "Países e continentes"],
        ],
        "O alcance cresce de LAN para MAN e WAN.",
      ),
    ],
  },
  "modelos-a1": {
    text: "O modelo OSI divide a comunicação em sete camadas, cada uma com uma função.",
    example:
      "A camada Física transmite os bits; a de Aplicação está mais perto do usuário.",
    activities: [
      o(
        "q4",
        "Ordene da camada 1 para a 4.",
        ["Física", "Enlace de Dados", "Rede", "Transporte"],
        "Comece pelo meio físico e suba em direção à aplicação.",
      ),
    ],
  },
  "modelos-a2": {
    text: "O modelo TCP/IP, base da internet, costuma ser descrito em quatro camadas: Acesso à Rede, Internet, Transporte e Aplicação.",
    example: "O IP atua na camada de Internet; o TCP, na de Transporte.",
    activities: [
      c(
        "q5",
        "Identificação",
        "Em qual camada atua o protocolo IP?",
        ["Aplicação", "Transporte", "Internet"],
        "Internet",
        "O IP cuida do endereçamento e do encaminhamento entre redes.",
      ),
    ],
  },
  "meios-a1": {
    text: "Cabos de par trançado usam sinais elétricos. A fibra óptica usa luz e alcança distâncias maiores.",
    example: "Cabos submarinos entre continentes são de fibra óptica.",
    activities: [
      tf(
        "q6",
        "A fibra óptica transmite dados por sinais elétricos.",
        "Falso",
        "A fibra usa pulsos de luz.",
      ),
    ],
  },
  "dispositivos-a1": {
    text: "O switch liga dispositivos dentro de uma rede. O roteador encaminha dados entre redes diferentes.",
    example: "O roteador de casa liga sua LAN à rede do provedor.",
    activities: [
      c(
        "q7",
        "Identificação",
        "Qual equipamento conecta duas redes diferentes?",
        ["Roteador", "Switch", "Cabo"],
        "Roteador",
        "Encaminhar entre redes é função do roteador.",
      ),
    ],
  },
  "final-a1": {
    text: "Hora de juntar alcance, camadas e dispositivos.",
    example:
      "Ao abrir um site, seus dados saem da LAN pelo roteador e cruzam uma WAN.",
    activities: [
      m(
        "q8",
        "Associe o item à função.",
        [
          ["Switch", "Liga dispositivos na LAN"],
          ["Roteador", "Liga redes"],
          ["Fibra", "Transmite luz"],
        ],
        "Reveja as aulas de meios e dispositivos.",
      ),
      o(
        "q9",
        "Ordene do menor para o maior alcance.",
        ["LAN", "MAN", "WAN"],
        "Local, metropolitana e longa distância.",
      ),
    ],
  },
};
