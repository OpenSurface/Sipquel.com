import { h } from 'vue'
// Without the default Inter face: the site is set in Hanken Grotesk only.
import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import '@fontsource/hanken-grotesk/300.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import './custom.css'
import Home from './Home.vue'
import DeviceArt from './DeviceArt.vue'
import BetaButton from './BetaButton.vue'
import ScaleList from './ScaleList.vue'
import Installer from './Installer.vue'
import Panel from './Panel.vue'
import SetupSteps from './SetupSteps.vue'
import SupportLine from './SupportLine.vue'
import SiteFooter from './SiteFooter.vue'
import Release from './Release.vue'

export default {
  extends: DefaultTheme,
  // Guide and install pages end with a quiet Ko-fi line; every page, the
  // landing included, ends with the one site footer.
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-after': () => h(SupportLine), 'layout-bottom': () => h(SiteFooter) }),
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('DeviceArt', DeviceArt)
    app.component('BetaButton', BetaButton)
    app.component('ScaleList', ScaleList)
    app.component('Installer', Installer)
    app.component('Panel', Panel)
    app.component('SetupSteps', SetupSteps)
    app.component('Release', Release)
  },
} satisfies Theme
