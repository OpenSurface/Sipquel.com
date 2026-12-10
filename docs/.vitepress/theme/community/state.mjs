// What the recipe browser shows, for the parts of /recipes/ outside it: the
// sharing notes' example file follows the method being browsed. Null until
// the browser has mounted, so the server's HTML and the first paint agree.
import { ref } from 'vue'

export const browsing = ref(null)
