<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <nav class="bg-green-700 border-b border-green-500">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between">
        <div
          class="flex flex-1 items-center justify-center md:items-stretch md:justify-start"
        >
          <RouterLink
            class="flex flex-shrink-0 items-center mr-4"
            to="/"
          >
            <span class="hidden md:block text-white text-2xl font-bold ml-2"
              >Biblioteca Em Vue</span
            >
          </RouterLink>
          <div class="md:ml-auto">
            <div class="flex space-x-2">
              <RouterLink
                to="/"
                class="text-white bg-green-900 hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
                >Home</RouterLink
              >
              <RouterLink
                to="/livros/add"
                class="text-white hover:bg-green-900 hover:text-white rounded-md px-3 py-2"
                >Adicionar Livro</RouterLink
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
