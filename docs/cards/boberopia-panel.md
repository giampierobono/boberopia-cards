# Boberopia Panel

`custom:boberopia-panel`

A free-form text panel: a bold title with its source on the right, and a body below. The
`source` and `body` render markup, so a template result such as
`<span class="a">DRYING 12 MIN</span>` keeps its colours and sizes. When the panel has an
`entity`, the creature that fits the device lives on the card, for example Fryble on an air
fryer, Dampling on a dehumidifier or Breezle on an air purifier. A panel with no entity
stays a quiet text card with no creature.

## Options

| Option        | Type   | Default | Description                                                                                                                      |
| ------------- | ------ | ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | string |         | The title, as text or a template. It never renders markup.                                                                       |
| `source`      | string |         | A short line on the right of the title, as text, markup or a template.                                                           |
| `body`        | string |         | The panel body, as text, markup or a template.                                                                                   |
| `icon`        | string |         | Optional. An icon (such as `mdi:weather-sunny`), as text or a template. It shows on the right of the panel; empty shows nothing. |
| `icon_color`  | string |         | Optional. The icon colour, as text or a template.                                                                                |
| `icon_anim`   | string |         | Optional. `spin`, `float` or `pulse`, as text or a template. Anything else, or reduced motion, keeps the icon still.             |
| `entity`      | string |         | The device the panel is about. It picks the resident creature and is the target of `more-info`.                                  |
| `size`        | string | `m`     | The font scale: `s` (12px), `m` (14px) or `l` (18px, for wall tablets).                                                          |
| `tap_action`  | map    |         | The action on tap.                                                                                                               |
| `hold_action` | map    |         | The action on hold.                                                                                                              |
| `creature`    | string |         | Optional. A creature id (such as `fryble`) to live on the card in place of the one picked for it.                                |

Set at least one of `title`, `source` and `body`.

### Markup

`source` and `body` accept the tags `span b i div br small` with the classes `g c a r d w
alarm blink ell t-xs t-s t-m t-l t-xl t-row t-line t-gap t-track`. Anything else shows as
plain text. The colour classes take the Boberopia hues: `g` leaf green, `c` sky blue, `a`
warm orange, `r` coral (bold), `d` muted and `w` ink. Text written for the terminal set
keeps its meaning. `alarm` and `blink` fade gently, and stay solid with reduced motion.

On a `weather.*` entity the resident is always awake: happy in calm weather, worried in a storm (`lightning`, `lightning-rainy`, `hail`, `exceptional`), and offline when the entity is unavailable.

On a narrow card the source drops under the title.

## Example

```yaml
type: custom:boberopia-panel
entity: sensor.example_fryer_status
title: Air fryer
source: '<span class="a">COOKING</span>'
body: |
  <div class="t-row t-l"><span class="a">{{ states('sensor.example_fryer_left') }} min</span></div>
  <div class="d t-s t-gap">shake halfway</div>
tap_action:
  action: more-info
```

## What the creature does

- **Fits the device.** It is picked from the entity's domain, device class and icon, and
  from the words of its id (`cook`, `fryer`, `dehumidifier`, `tank`, `purifier`, `fan`,
  `air`, ...): Fryble for cooking icons, Dampling for humidifiers and dehumidifiers, Breezle
  for fans, purifiers and air quality, Blockle when nothing fits. An explicit icon beats a
  word in the id. `creature` picks one by hand.
- **Walks only while the appliance works.** While the entity is cooking, drying, running,
  `on` and the like, the creature is busy and walks along the card's top edge. In any other
  state it stays parked on the right.
- **Speaks up on its own events.** Fryble says when a cycle is finished, Dampling when its
  tank is full and Breezle when the filter needs changing, in a speech bubble that screen
  readers announce. A finished cycle makes it happy; a full tank or a worn filter worries
  it.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.

With reduced motion turned on in the system, the creature stays parked and still.
