export interface Livro {
  nome: string;
  descricao: string
  autor: string;
  dataLancamento: number;
  categoria: string;
}

export class Estante {
  livros: Livro[] = [];

  adicionarLivro(livro: Livro): boolean {
    const existe = this.livros.find((elemento) => elemento.nome === livro.nome);
    if (existe) {
      return false;
    }
    this.livros.push(livro);
    return true;
  }

  removerLivro(nome: string): boolean {
    const indexLivro = this.livros.findIndex((livro) => livro.nome === nome);

    if (indexLivro === -1) {
      return false;
    }
    this.livros.splice(indexLivro, 1);
    return true;
  }

  mostrarUm(nome: string): Livro | undefined {
    return this.livros.find((livro) => livro.nome === nome);
  }

  mostrarTodos() {
    return this.livros;
  }

  editarLivro(nome: string, novoLivro: Livro): boolean {
    let index = this.livros.findIndex((livro) => livro.nome === nome);

    if (index === -1) {
      return false;
    }

    this.livros[index] = novoLivro;
    return true;
  }
}
