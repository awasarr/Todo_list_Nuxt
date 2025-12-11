import { ref, computed, watch } from "vue";
import { useStorage } from "@vueuse/core";

export function useTodo() {
  const input = ref("");

  // Stockage automatique et persistant
  const items = useStorage("todos", []);

  const filter = ref("all");

  const Recuperer = () => {
    if (input.value.trim() !== "") {
      items.value.push({
        text: input.value,
        checked: false,
      });
      input.value = "";
    }
  };

  const Supprimer = (index) => {
    items.value.splice(index, 1);
  };

  const checkedCount = computed(
    () => items.value.filter((i) => i.checked).length
  );

  const filteredItems = computed(() => {
    if (filter.value === "active") return items.value.filter((i) => !i.checked);
    if (filter.value === "completed") return items.value.filter((i) => i.checked);
    return items.value;
  });

  const ClearCompleted = () => {
    items.value = items.value.filter((i) => !i.checked);
  };

  const toggleAll = (event) => {
    const value = event.target.checked;
    items.value.forEach((i) => (i.checked = value));
  };

  return {
    input,
    items,
    filter,
    Recuperer,
    Supprimer,
    checkedCount,
    filteredItems,
    ClearCompleted,
    toggleAll,
  };
}
