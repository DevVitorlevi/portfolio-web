import type { Project } from "@/types";
import Peixe from "@/assets/peixe.png";
import Doc from "@/assets/doc-analyzer.png";
import Pet from "@/assets/pet.png";

const icon = (name: string) => ({
  icon: `https://skills.syvixor.com/api/icons?i=${name}`,
});

export const projects: Project[] = [
  {
    id: 1,
    title: "FindAFriend",
    description:
      "FindAFriend conecta ORGs de proteção animal a adotantes: ORGs cadastram pets disponíveis, adotantes buscam por cidade e filtram por idade/porte, e o contato final para adoção é feito diretamente via WhatsApp com a ORG, sem intermediação da plataforma.",
    stack: [
      icon("ts"),
      icon("nextjs"),
      icon("tailwind"),
      icon("shadcnui"),
      icon("node"),
      icon("fastify"),
      icon("prisma"),
      icon("postgresql"),
      icon("vitest"),
      icon("swagger"),
    ],
    demoUrl: "https://find-a-friend-five.vercel.app",
    githubUrl: "https://github.com/DevVitorlevi/FindAFriend/",
    image: Pet,
  },
  {
    id: 2,
    title: "PeixeControl",
    description:
      "PeixeControl é um sistema de gestão de estoque e vendas voltado para peixarias, com controle de produtos, vendas via carrinho, movimentações de estoque e relatórios diário/mensal exportáveis em PDF.",
    stack: [
      icon("js"),
      icon("react"),
      icon("styledcomponents"),
      icon("node"),
      icon("express"),
      icon("mongodb"),
      icon("swagger"),
    ],
    demoUrl: "https://peixe-control.vercel.app",
    githubUrl: "https://github.com/DevVitorlevi/PeixeControl",
    image: Peixe,
  },
  {
    id: 3,
    title: "Doc Analyzer",
    description:
      "Plataforma para análise inteligente de documentos, permitindo login com Google, envio e gerenciamento de arquivos (PDF, DOCX e TXT), extração de conteúdo e análises personalizadas com IA, com armazenamento seguro e processamento em segundo plano.",
    stack: [
      icon("react"),
      icon("ts"),
      icon("tailwind"),
      icon("node"),
      icon("fastify"),
      icon("prisma"),
      icon("postgresql"),
      icon("docker"),
      icon("vitest"),
    ],
    demoUrl: "https://doc-analyzer-delta.vercel.app",
    githubUrl: "https://github.com/DevVitorlevi/doc-analyzer",
    image: Doc,
  },
];
