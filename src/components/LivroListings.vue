<script setup lang="ts">
import { ref } from "vue";
import { Estante, type Livro } from "@/services/EstanteClass";
import LivroListing from "./LivroListing.vue";
import { seedEstante } from "@/services/seed";

const props = defineProps({
  limit: Number,
});

const estanteService = new Estante();
const livros = ref(estanteService.mostrarTodos());

const handleRemover = (nome: string) => {
  if (estanteService.removerLivro(nome)) {
    livros.value = [...estanteService.mostrarTodos()];
  }
};

const handleCriarLivro = (livro: Livro) => {
  estanteService.adicionarLivro(livro);
};
seedEstante(estanteService);

</script>

<template>
  <section class="bg-blue-50 px-10 py-10 min-h-screen">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-700 mb-6 text-center">
        Sua Estante Digital
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <LivroListing
          v-for="livro in livros.slice(0, limit || livros.length)"
          :key="livro.nome"
          :livro="livro"
          @remover="handleRemover"
          @adicionar="handleCriarLivro"
        />
      </div>

      <div v-if="livros.length === 0" class="text-center text-gray-500 py-10">
        Nenhum livro encontrado na sua estante.
      </div>
    </div>
  </section>
</template>
