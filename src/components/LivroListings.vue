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

const livros = ref<Livro[]>(estanteService.mostrarTodos());

const showModal = ref(false);
const modo = ref<"create" | "edit">("create");
const livroSelecionado = ref<Livro | null>(null);

// --- REMOVER ---
const handleRemover = (nome: string) => {
  estanteService.removerLivro(nome);
  livros.value = [...estanteService.mostrarTodos()];
};

// --- CRIAR ---
const handleCriarLivro = (novoLivro: Livro) => {
  estanteService.adicionarLivro(novoLivro);
  livros.value = [...estanteService.mostrarTodos()];
};

// --- EDITAR ---
const handleEditarLivro = (livro: Livro) => {
  livroSelecionado.value = livro;
  modo.value = "edit";
  showModal.value = true;
};

const handleAtualizarLivro = (payload: {
  nomeOriginal: string;
  livroAtualizado: Livro;
}) => {
  estanteService.editarLivro(payload.nomeOriginal, payload.livroAtualizado);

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
          @click="
            modo = 'create';
            livroSelecionado = null;
            showModal = true;
          "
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
          @editar="handleEditarLivro"
        />
      </div>

      <CreateView
        v-if="showModal"
        :modo="modo"
        :livro="livroSelecionado ?? undefined"
        @close="showModal = false"
        @create="handleCriarLivro"
        @edit="handleAtualizarLivro"
      />

      <div v-if="livros.length === 0" class="text-center text-gray-500 py-10">
        Nenhum livro encontrado na sua estante.
      </div>
    </div>
  </section>
</template>
