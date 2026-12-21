import { ref, onMounted, watch, inject } from "vue";
import { DatabaseService, Producto } from "@/services/DatabaseService";

export function useSearch() {
  const db = new DatabaseService(inject('$sqlite'));
  const search_text = ref("");
  const search_results = ref([] as Producto[]);

  const search_query = async () => {
    console.log("Ejecutando búsqueda con:", search_text.value);
    if (search_text.value.trim() === "") {
      search_results.value = [];
      console.log("Búsqueda vacía, limpiando resultados.");
      return;
    }
    search_results.value = await db.obtener_productos_por_texto(search_text.value);
    console.log("Resultados obtenidos:", search_results.value);
  };  

  // Run search when component mounts
  onMounted(search_query);

  // Watch search_text and re-run search whenever it changes
  watch(search_text, search_query);

  return { search_text, search_results };
}

