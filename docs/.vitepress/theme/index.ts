import { h } from 'vue'
// Without the default Inter face: the site is set in Hanken Grotesk only.
import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import '@fontsource/hanken-grotesk/300.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import '@fontsource/hanken-grotesk/700.css'
import './custom.css'
import Home from './Home.vue'
import DeviceArt from './DeviceArt.vue'
import BetaButton from './BetaButton.vue'
import ScaleList from './ScaleList.vue'
import Installer from './Installer.vue'
import Panel from './Panel.vue'
import SupportLine from './SupportLine.vue'

export default {
  extends: DefaultTheme,
  // Guide and install pages end with a quiet Ko-fi line.
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-after': () => h(SupportLine) }),
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('DeviceArt', DeviceArt)
    app.component('BetaButton', BetaButton)
    app.component('ScaleList', ScaleList)
    app.component('Installer', Installer)
    app.component('Panel', Panel)
  },
} satisfies Theme
