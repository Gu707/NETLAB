import type { Lesson, Module, Track, Unit } from "../types";

const lesson = (id: string, title: string): Lesson => ({
  id,
  title,
  estimatedTime: 5,
  xpReward: 50,
});
const unit = (id: string, title: string, titles: string[]): Unit => ({
  id: `unit-${id}`,
  title,
  lessons: titles.map((t, i) => lesson(`lesson-${id}-0${i + 1}`, t)),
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
    description: "Do zero aos protocolos. 1 de 10 módulos disponível.",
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
      soon(2, "Protocolos e camadas", "Serviços, OSI, TCP/IP e padrões."),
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
