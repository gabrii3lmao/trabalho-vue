// "NPM TEST" PARA RODAR OS TESTES

import { describe, it, expect } from "vitest";
import { Estante } from "./EstanteClass";
import type { Livro } from "./EstanteClass";

const livro1984: Livro = {
  nome: "1984",
  autor: "George Orwell",
  dataLancamento: 1949,
  categoria: "Ficção",
  descricao: `1984
, romance distópico de George Orwell, descreve um futuro totalitário onde o Estado, liderado pelo Grande Irmão, vigia e controla todos os aspectos da vida, mente e linguagem`,
};

const livroCrimeCastigo: Livro = {
  nome: "Crime e Castigo",
  autor: "Fiódor Dostoiévski",
  dataLancamento: 1866,
  categoria: "Romance",
  descricao: `"Crime e Castigo" (1866), de Fiódor Dostoiévski,
narra a história de Rodion Raskólnikov, um ex-estudante vivendo na miséria em São Petersburgo, que assassina uma velha agiota para testar uma teoria de superioridade moral `,
};

describe("Classe Estante", () => {
  it("Adicionar um livro", () => {
    const estante = new Estante();
    estante.adicionarLivro(livro1984);

    expect(estante.mostrarTodos().length).toBe(1);
  });

  it("Não permitir livros duplicados", () => {
    const estante = new Estante();

    estante.adicionarLivro(livro1984);
    estante.adicionarLivro(livro1984);

    expect(estante.mostrarTodos().length).toBe(1);
  });

  it("Remover um item pelo nome", () => {
    const estante = new Estante();

    estante.adicionarLivro(livro1984);
    estante.adicionarLivro(livroCrimeCastigo);

    estante.removerLivro("1984");

    expect(estante.mostrarTodos().length).toBe(1);
  });

  it("Mostrar um livro específico", () => {
    const estante = new Estante();

    estante.adicionarLivro(livro1984);
    estante.adicionarLivro(livroCrimeCastigo);

    expect(estante.mostrarUm("Crime e Castigo")).toStrictEqual({
      nome: "Crime e Castigo",
      autor: "Fiódor Dostoiévski",
      dataLancamento: 1866,
      categoria: "Romance",
      descricao: `"Crime e Castigo" (1866), de Fiódor Dostoiévski,
narra a história de Rodion Raskólnikov, um ex-estudante vivendo na miséria em São Petersburgo, que assassina uma velha agiota para testar uma teoria de superioridade moral `,
    }); // toBe não aceita objeto
  });

  it("mostrar todos os livros", () => {
    const estante = new Estante();

    estante.adicionarLivro(livro1984);
    estante.adicionarLivro(livroCrimeCastigo);

    expect(estante.mostrarTodos().length).toBe(2);
  });

  it("Editar um livro específico", () => {
    const estante = new Estante();

    estante.adicionarLivro(livro1984);

    const livro1984Novo: Livro = {
      nome: "Mil novecentos e oitenta e quatro",
      dataLancamento: 1949,
      autor: "George Orwell",
      categoria: "Ficção",
      descricao: `1984
, romance distópico de George Orwell, descreve um futuro totalitário onde o Estado, liderado pelo Grande Irmão, vigia e controla todos os aspectos da vida, mente e linguagem`,
    };

    estante.editarLivro("1984", livro1984Novo);

    expect(estante.mostrarUm(livro1984Novo.nome)).toStrictEqual(livro1984Novo);
  });
});
