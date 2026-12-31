import type { Module, Track } from "../types";

// Conteúdo de demonstração. O definitivo entra depois, sem mudar a interface.
const mod = (
  id: string,
  title: string,
  description: string,
  lessons: string[],
): Module => ({
  id,
  title,
  description,
  units: [
    {
      id: `${id}-u1`,
      title: "Unidade 1",
      lessons: lessons.map((t, i) => ({
        id: `${id}-a${i + 1}`,
        title: t,
        estimatedTime: 5,
        xpReward: 50,
      })),
    },
  ],
});

export const tracks: Track[] = [
  {
    id: "fundamentos",
    title: "Fundamentos de Redes",
    description:
      "Sua primeira jornada em redes de computadores. (Demonstração)",
    modules: [
      mod("intro", "Introdução às Redes", "Conceitos e tipos de redes.", [
        "O que é uma rede?",
        "LAN, MAN e WAN",
      ]),
      mod("modelos", "Modelos OSI e TCP/IP", "Camadas e protocolos.", [
        "O modelo OSI",
        "O modelo TCP/IP",
      ]),
      mod("meios", "Meios de Transmissão", "Cabos, fibra e sem fio.", [
        "Cabos e fibra óptica",
      ]),
      mod("dispositivos", "Dispositivos de Rede", "Switches e roteadores.", [
        "Switch e roteador",
      ]),
      mod("final", "Desafio Final", "Aplique o que aprendeu.", [
        "Desafio da trilha",
      ]),
    ],
  },
];
