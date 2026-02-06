<script setup lang="ts">
import { ref } from "vue";
import { Estante, type Livro } from "@/services/EstanteClass";
import LivroListing from "./LivroListing.vue";
import CreateView from "./CreateView.vue";
import { seedEstante } from "@/services/seed";

const props = defineProps({
  limit: Number,
});

const estanteService = new Estante();
seedEstante(estanteService);

const livros = ref(estanteService.mostrarTodos());
const showModal = ref(false); // 2. Controle de visibilidade

const handleRemover = (nome: string) => {
  if (estanteService.removerLivro(nome)) {
    livros.value = [...estanteService.mostrarTodos()];
  }
};

const handleCriarLivro = (novoLivro: Livro) => {
  estanteService.adicionarLivro(novoLivro);
  livros.value = [...estanteService.mostrarTodos()];
};
</script>

<template>
  <section class="bg-blue-50 px-10 py-10 min-h-screen">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-700 mb-6 text-center">
        Sua Estante Digital
      </h2>

      <div class="flex justify-center mb-8">
        <button
          @click="showModal = true"
          class="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition shadow-md"
        >
          + Adicionar Novo Livro
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <LivroListing
          v-for="livro in livros.slice(0, limit || livros.length)"
          :key="livro.nome"
          :livro="livro"
          @remover="handleRemover"
        />
      </div>

      <CreateView
        v-if="showModal"
        @close="showModal = false"
        @submit="handleCriarLivro"
      />

      <div v-if="livros.length === 0" class="text-center text-gray-500 py-10">
        Nenhum livro encontrado na sua estante.
      </div>
    </div>
  </section>
</template>
