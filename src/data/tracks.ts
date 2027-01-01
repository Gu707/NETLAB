import type { Lesson, Module, Track, Unit } from "../types";

const lesson = (id: string, title: string, estimatedTime: number): Lesson => ({
  id,
  title,
  estimatedTime,
  xpReward: 50,
});
const unit = (
  id: string,
  title: string,
  titles: string[],
  minutes = 5,
): Unit => ({
  id: `unit-${id}`,
  title,
  lessons: titles.map((t, i) => lesson(`lesson-${id}-0${i + 1}`, t, minutes)),
});
const soon = (n: number, title: string, description: string): Module => ({
  id: `module-${String(n).padStart(2, "0")}`,
  title,
  description,
  units: [],
});

export const tracks: Track[] = [
  {
    id: "track-fundamentals",
    title: "Fundamentos de Redes",
    description: "Do zero aos protocolos. 2 de 10 módulos disponíveis.",
    modules: [
      {
        id: "module-01",
        title: "O que é uma rede",
        description: "Usos, tipos e alcance das redes.",
        units: [
          unit("01-01", "Usos das redes", [
            "Dispositivos que conversam",
            "Cliente-servidor e peer-to-peer",
            "Para que usamos redes",
          ]),
          unit("01-02", "Tipos e alcance", [
            "PAN e LAN",
            "MAN, WAN e VPN",
            "Redes de redes e a Internet",
          ]),
          {
            id: "unit-01-03",
            title: "Revisão e desafio",
            lessons: [
              {
                id: "challenge-01",
                title: "Desafio do módulo",
                estimatedTime: 8,
                xpReward: 150,
              },
            ],
          },
        ],
      },
      {
        id: "module-02",
        title: "Protocolos e camadas",
        description: "Serviços, OSI, TCP/IP e padrões.",
        units: [
          unit(
            "02-01",
            "Protocolos e camadas",
            [
              "Objetivos de um protocolo",
              "Camadas, protocolos e interfaces",
              "Encapsulamento",
              "Serviços e confiabilidade",
            ],
            10,
          ),
          unit(
            "02-02",
            "Modelos e padrões",
            ["O modelo OSI", "TCP/IP e cinco camadas", "Quem cria os padrões"],
            10,
          ),
          {
            id: "unit-02-03",
            title: "Revisão e desafio",
            lessons: [
              {
                id: "challenge-02",
                title: "Desafio do módulo",
                estimatedTime: 10,
                xpReward: 150,
              },
            ],
          },
        ],
      },
      soon(3, "Como os bits viajam", "Cabos, fibra, sem fio e acesso."),
      soon(4, "Enlace", "Quadros e detecção de erros."),
      soon(5, "Redes locais", "Ethernet, Wi-Fi, switches e VLAN."),
      soon(6, "Endereçamento IP", "Binário, IPv4, CIDR, NAT e IPv6."),
      soon(7, "Caminhos na rede", "ARP, DHCP, ICMP e roteamento."),
      soon(8, "Transporte", "Portas, UDP e TCP."),
      soon(9, "Aplicações", "DNS, Web e e-mail."),
      soon(10, "Segurança básica", "Ataques, firewalls e comunicação segura."),
    ],
  },
];
