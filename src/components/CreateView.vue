<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (e: "close"): void;
  (
    e: "submit",
    livro: {
      nome: string;
      autor: string;
      dataLancamento: number;
      categoria: string;
      descricao: string;
    },
  ): void;
}>();

const nome = ref("");
const autor = ref("");
const dataLancamento = ref<number | null>(null);
const categoria = ref("");
const descricao = ref("");

const categorias = [
  "Romance",
  "Ficção",
  "Ficção Científica",
  "Realismo Mágico",
  "Clássico",
  "Fantasia",
];

const handleSubmit = () => {
  if (
    !nome.value ||
    !autor.value ||
    !dataLancamento.value ||
    !categoria.value
  ) {
    return;
  }

  emit("submit", {
    nome: nome.value,
    autor: autor.value,
    dataLancamento: dataLancamento.value,
    categoria: categoria.value,
    descricao: descricao.value,
  });

  emit("close");
};
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
  >
    <div class="w-full max-w-lg rounded-xl bg-white shadow-2xl">
      <div class="flex items-center justify-between border-b px-6 py-4">
        <h2 class="text-lg font-bold text-green-700">Adicionar Livro</h2>
        <button
          class="text-gray-400 hover:text-gray-600 transition"
          @click="emit('close')"
        >
          ✕
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4 px-6 py-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1"
            >Nome</label
          >
          <input
            v-model="nome"
            type="text"
            class="w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1"
            >Autor</label
          >
          <input
            v-model="autor"
            type="text"
            class="w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1"
            >Ano de lançamento</label
          >
          <input
            v-model.number="dataLancamento"
            type="number"
            class="w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1"
            >Categoria</label
          >
          <select
            v-model="categoria"
            class="w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none bg-white"
          >
            <option value="" disabled>Selecione uma categoria</option>
            <option v-for="cat in categorias" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1"
            >Descrição</label
          >
          <textarea
            v-model="descricao"
            rows="4"
            class="w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none resize-none"
          />
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition"
            @click="emit('close')"
          >
            Cancelar
          </button>
          <button
            type="submit"
            class="bg-green-700 text-white px-6 py-2 text-sm font-bold rounded-md hover:bg-green-800 transition shadow-md"
          >
            Salvar Livro
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
