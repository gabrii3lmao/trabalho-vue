<script setup lang="ts">
import type { Livro } from "@/services/EstanteClass";

defineProps<{
  livro: Livro;
}>();

defineEmits<{
  (e: "editar", livro: Livro): void;
  (e: "remover", nome: string): void;
}>();
</script>

<template>
  <div class="bg-white rounded-xl shadow-md relative">
    <div class="p-4">
      <div class="mb-6">
        <div class="text-gray-600 my-2">
          {{ livro.categoria }}
        </div>
        <h3 class="text-xl font-bold text-gray-800">
          {{ livro.nome }}
        </h3>
        <p class="text-sm text-green-600 font-medium">por {{ livro.autor }}</p>
      </div>

      <div class="mb-6">
        <p class="text-gray-700 text-sm leading-relaxed line-clamp-5 italic">
          "{{ livro.descricao }}"
        </p>
      </div>
      <h3 class="text-gray-700 mb-2">
        Ano de lançamento: {{ livro.dataLancamento }}
      </h3>

      <div class="flex justify-end gap-3">
        <button
          @click="$emit('editar', livro)"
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
