import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { registerWeekly } from './weekly-limit.js'

// Colors only: no backdrop image, scene or glass effect. Day and night halves: the app picks one
// by its light/dark mode. Applied at session.start.
const { theme, problems } = makeColors({
  label: 'Dunes lite',
  roles: { accent: '#c95a3f', danger: '#a8322b', success: '#5e7a3a', warning: '#a8741a', pro: '#7a5578' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ede3cf',
        'surface-1': '#ede3cf',
        'surface-2': '#f8f1e4',
        'text-primary': '#2b241c',
        'text-secondary': '#5a4c3b',
        'text-muted': '#6b5d4a',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#231d18',
        'surface-1': '#231d18',
        'surface-2': '#29221c',
        'surface-3': '#2f2720',
        'text-primary': '#f2e8d8',
        'text-secondary': '#d0c3af',
        'text-muted': '#ad9f8b',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = (on, options) => {
  registerWeekly(on, options)

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'dunes', description: 'Dunes lite theme: /dunes to turn it on, /dunes off to turn it off' })

    // The last /dunes choice is kept across sessions (on this machine); on until turned off.
    if ((await $.store.get('on')) !== false) {
      const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

      if (unpainted !== undefined) {
        $.ui.toast(unpainted)
      }

      // Not drawn yet is normal here (no app attached so far); the look stands for when one attaches.
      await $.theme.set(LOOK)
    }

    return next(e)
  })

  on('command.run', { command: 'dunes' }, async ($, e) => {
    if (e.args.trim() === 'off') {
      await $.store.set('on', false)
      await $.theme.clear()

      return { text: 'Dunes lite off. /dunes turns it back on.' }
    }

    await $.store.set('on', true)
    const set = await $.theme.set(LOOK)

    return { text: set.isDrawn ? 'Dunes lite on.' : `Dunes lite set, not drawn: ${set.reason}` }
  })
}
