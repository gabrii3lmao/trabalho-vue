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
  <!-- Overlay -->
  <div
    class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <!-- Modal -->
    <div class="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-green-700">Adicionar Livro</h2>

        <button
          class="text-gray-400 hover:text-gray-600"
          @click="emit('close')"
        >
          ✕
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700"> Nome </label>
          <input
            v-model="nome"
            type="text"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-green-600 focus:ring-green-600"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"> Autor </label>
          <input
            v-model="autor"
            type="text"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-green-600 focus:ring-green-600"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">
            Ano de lançamento
          </label>
          <input
            v-model.number="dataLancamento"
            type="number"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-green-600 focus:ring-green-600"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">
            Categoria
          </label>
          <select
            v-model="categoria"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-green-600 focus:ring-green-600"
          >
            <option value="" disabled>Selecione uma categoria</option>
            <option v-for="cat in categorias" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">
            Descrição
          </label>
          <textarea
            v-model="descricao"
            rows="4"
            class="mt-1 w-full rounded-md border-gray-300 focus:border-green-600 focus:ring-green-600"
          />
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <button
            type="button"
            class="px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100"
            @click="emit('close')"
          >
            Cancelar
          </button>

          <button
            type="submit"
            class="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-800"
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
