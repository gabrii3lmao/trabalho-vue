<script setup lang="ts">
import logo from "@/assets/logo.png";
</script>

<template>
  <nav class="bg-green-700 border-b border-green-500">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between">
        <div
          class="flex flex-1 items-center justify-center md:items-stretch md:justify-start"
        >
          <img class="h-10 w-auto" :src="logo" alt="Vue Jobs" />
          <span class="hidden md:block text-white text-2xl font-bold ml-2"
            >Biblioteca Em Vue</span
          >
          <div class="md:ml-auto">
            <div class="flex space-x-2">
              <a
                target="_blank"
                href="https://github.com/gabrii3lmao/trabalho-vue"
                class="text-white bg-green-900 hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
                >Github do projeto</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
