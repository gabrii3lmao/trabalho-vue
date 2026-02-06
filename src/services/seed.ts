import { Estante, type Livro } from "./EstanteClass";

export function seedEstante(fn: Estante) {

  const livroCrimeCastigo: Livro = {
    nome: "Crime e Castigo",
    autor: "Fiódor Dostoiévski",
    dataLancamento: 1866,
    categoria: "Romance",
    descricao: `Crime e Castigo (1866), de Fiódor Dostoiévski,
narra a história de Rodion Raskólnikov, um ex-estudante vivendo na miséria em São Petersburgo, que assassina uma velha agiota para testar uma teoria de superioridade moral `,
  };

  const livroDomQuixote: Livro = {
    nome: "Dom Quixote",
    autor: "Miguel de Cervantes",
    dataLancamento: 1605,
    categoria: "Romance",
    descricao: `Dom Quixote (1605), de Miguel de Cervantes,
acompanha a jornada de Alonso Quijano, um fidalgo que enlouquece após ler romances de cavalaria e decide tornar-se um cavaleiro andante, confundindo moinhos de vento com gigantes e realidade com fantasia`,
  };

  const livroCemAnosSolidao: Livro = {
    nome: "Cem Anos de Solidão",
    autor: "Gabriel García Márquez",
    dataLancamento: 1967,
    categoria: "Realismo Mágico",
    descricao: `Cem Anos de Solidão (1967), de Gabriel García Márquez,
narra a história da família Buendía ao longo de várias gerações na cidade fictícia de Macondo, misturando eventos cotidianos com elementos fantásticos e simbólicos`,
  };

  fn.adicionarLivro(livroCemAnosSolidao);
  fn.adicionarLivro(livroDomQuixote);
  fn.adicionarLivro(livroCrimeCastigo);
}
