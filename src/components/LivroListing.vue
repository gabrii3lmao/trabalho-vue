<script setup lang="ts">
import type { Livro } from "@/services/EstanteClass";
import { ref } from "vue";

const props = defineProps<{
  livro: Livro;
}>();



</script>

<template>
  <div
    class="group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
  >
    <div class="p-5">
      <div class="flex justify-between items-center mb-3">
        <span
          class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-green-50 text-green-600 rounded"
        >
          {{ livro.categoria }}
        </span>
        <span class="text-xx font-semibold text-gray-500">
          Ano de Lançamento: {{ livro.dataLancamento }}
        </span>
      </div>

      <div class="mb-4">
        <h3
          class="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors"
        >
          {{ livro.nome }}
        </h3>
        <p class="text-sm text-green-600 font-medium">por {{ livro.autor }}</p>
      </div>

      <div class="mb-6">
        <p class="text-gray-700 text-sm leading-relaxed line-clamp-4 italic">
          "{{ livro.descricao }}"
        </p>
      </div>

      <div class="border-t border-gray-50 pt-4 flex justify-end gap-3">
        <button
          @click="$emit('editar', livro.nome)"
          class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          title="Editar livro"
        >
          <i class="pi pi-pencil text-lg text-blue-600"></i>
        </button>

        <button
          @click="$emit('remover', livro.nome)"
          class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Excluir livro"
        >
          <i class="pi pi-trash text-red-600"></i>
        </button>
      </div>
    </div>
  </div>
</template>
