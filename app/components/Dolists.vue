<script setup>
const {
  input,
  items,
  filter,
  Recuperer,
  Supprimer,
  checkedCount,
  filteredItems,
  ClearCompleted,
  toggleAll,
} = useTodo();
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div class="w-full max-w-xl">
      <h1 class="text-center text-4xl font-bold text-blue-600 mb-8">TODOS</h1>

      <input
        v-model="input"
        @keyup.enter="Recuperer"
        type="text"
        placeholder="What needs to be done?"
        class="w-full border px-4 py-3 rounded-lg shadow-sm"
      />

      <div class="bg-white mt-4 rounded-lg shadow">
        <div class="flex justify-between items-center px-4 py-3 border-b">
          <div class="flex items-center gap-2">
            <input
              type="checkbox"
              class="h-4 w-4"
              :checked="checkedCount === items.length && items.length > 0"
              @change="toggleAll"
            />
            <span class="text-gray-500 text-sm">
              {{ checkedCount }} items left
            </span>
          </div>

          <div class="flex gap-4 text-sm">
            <button
              @click="filter = 'all'"
              :class="
                filter === 'all'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-500 hover:text-blue-600'
              "
            >
              All
            </button>

            <button
              @click="filter = 'active'"
              :class="
                filter === 'active'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-500 hover:text-blue-600'
              "
            >
              Active
            </button>

            <button
              @click="filter = 'completed'"
              :class="
                filter === 'completed'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-500 hover:text-blue-600'
              "
            >
              Completed
            </button>
          </div>
        </div>

        <ul>
          <li
            v-for="(task, index) in filteredItems"
            :key="index"
            class="flex justify-between items-center px-4 py-3 border-b"
          >
            <label class="flex items-center gap-3">
              <input type="checkbox" v-model="task.checked" class="h-4 w-4" />

              <span class="text-gray-700">
                {{ task.text }}
              </span>
            </label>

            <button
              @click="Supprimer(items.indexOf(task))"
              class="text-gray-400 hover:text-red-600 text-xl"
            >
              &times;
            </button>
          </li>
        </ul>
      </div>

      <button
        @click="ClearCompleted"
        class="w-full bg-blue-600 text-white py-3 mt-4 rounded-lg hover:bg-blue-700 font-medium"
      >
        Clear completed
      </button>
    </div>
  </div>
</template>
<style scoped>
* {
  border-radius: 0px;
}
</style>
