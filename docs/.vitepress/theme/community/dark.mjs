// The recipe pages are night pages, like /studio and the landing's hero: the
// navigation bar goes dark with them (custom.css html.sq-nav-dark). The
// config's head script sets it before the first paint on a direct load;
// this keeps it right when the router moves between pages.
import { onBeforeUnmount, onMounted } from 'vue'

export function useNightPage() {
  onMounted(() => document.documentElement.classList.add('sq-nav-dark'))
  onBeforeUnmount(() => document.documentElement.classList.remove('sq-nav-dark'))
}
