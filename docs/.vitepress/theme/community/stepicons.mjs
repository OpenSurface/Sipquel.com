// The panel's step glyphs (SIPQUEL Line, 256 x 256), copied from the firmware's
// design/assets/Icons at 0.0.478. The authored brew plan draws one of these in
// a step's marker instead of its number when the step adds no water
// (src/ui/ui_chart.cpp).
export const STEP_ICONS = {
  "swirl": [
    {
      d: "M169.4,54.2A82.8,82.8,0,1,1,86.6,54.2",
      fill: false
    },
    {
      d: "M41.3,46.3L86.6,54.2L70.8,97.5",
      fill: false
    },
    {
      d: "M128.0,89.2a36.8,36.8,0,1,0,0.01,0Z",
      fill: false
    }
  ],
  "stir": [
    {
      d: "M36,104V148A72,72,0,0,0,180,148V104",
      fill: false
    },
    {
      d: "M180,116H192A28,28,0,0,1,192,172H176",
      fill: false
    },
    {
      d: "M96,184L170,32",
      fill: false
    }
  ],
  "steep": [
    {
      d: "M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM72,40H184V75.64L178.23,80H77.33L72,76Zm56,78L98.67,96h58.4Zm56,98H72V180l48-36v24a8,8,0,0,0,16,0V144.08l48,36.28Z",
      fill: true
    }
  ],
  "press": [
    {
      d: "M84,36H172",
      fill: false
    },
    {
      d: "M128,36V128",
      fill: false
    },
    {
      d: "M64,128H192V148H64Z",
      fill: false
    },
    {
      d: "M100,176L128,204L156,176",
      fill: false
    },
    {
      d: "M48,228H208",
      fill: false
    }
  ],
  "lift": [
    {
      d: "M56,128H200",
      fill: false
    },
    {
      d: "M68,128L104,180H152L188,128",
      fill: false
    },
    {
      d: "M128,104V28",
      fill: false
    },
    {
      d: "M96,60L128,28L160,60",
      fill: false
    },
    {
      d: "M60,220H196",
      fill: false
    }
  ],
  "server": [
    {
      d: "M72,64H184V180A40,40,0,0,1,144,220H112A40,40,0,0,1,72,180Z",
      fill: false
    },
    {
      d: "M72,64L52,48",
      fill: false
    },
    {
      d: "M72,148H184",
      fill: false
    },
    {
      d: "M184,92H196A16,16,0,0,1,212,108V148A16,16,0,0,1,196,164H184",
      fill: false
    }
  ]
}

const KIND_ICON = { swirl: 'swirl', stir: 'stir', skim: 'stir', wait: 'steep', steep: 'steep', settle: 'steep', cool: 'steep',
  press: 'press', plunger_in: 'press', cap: 'press', remove: 'lift', flip: 'server' }
/** The glyph's paths for a step kind, or null when the panel numbers the step. */
export const stepIcon = (k) => (KIND_ICON[k] ? STEP_ICONS[KIND_ICON[k]] : null)
