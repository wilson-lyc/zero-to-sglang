import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import HackathonCountdown from './components/HackathonCountdown.vue'
import HackathonDocHeader from './components/HackathonDocHeader.vue'
import HackathonLanding from './components/HackathonLanding.vue'
import HackathonLangToggle from './components/HackathonLangToggle.vue'
import HackathonOrgs from './components/HackathonOrgs.vue'
import { useHackathonAppearance } from './useHackathonAppearance.js'
import ImageLightbox from './ImageLightbox.vue'
import './custom.css'
import './style.css'

export default {
  extends: DefaultTheme,
  // One language control for the whole site, placed at the right of the nav bar.
  // The built-in locale dropdown is hidden in custom.css to avoid two controls.
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-after': () => h('span', { class: 'site-title-tip' }, '非官方，为站主自身学习镜像加速而搭建'),
      'layout-bottom': () => h(ImageLightbox),
      'nav-bar-content-after': () => h(HackathonLangToggle),
    }),
  setup() {
    useHackathonAppearance()
  },
  enhanceApp({ app }) {
    app.component('HackathonCountdown', HackathonCountdown)
    app.component('HackathonDocHeader', HackathonDocHeader)
    app.component('HackathonLanding', HackathonLanding)
    app.component('HackathonOrgs', HackathonOrgs)
  },
} satisfies Theme
