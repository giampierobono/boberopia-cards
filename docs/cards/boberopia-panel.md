# boberopia-panel

Free-form panel: a bold title row with a `source` on the right, a body of text or markup, an optional icon facing the body, and the device's creature on top.

![A boberopia-panel: the title Status, the value 15.6 in big leaf-green digits and the word temperature beside it](../images/panel.png)

The `source` and `body` render markup, so a template result such as
`<span class="a">DRYING 12 MIN</span>` keeps its colours and sizes. When the panel has an
`entity`, the creature that fits the device lives on the card, for example Fryble on an air
fryer, Dampling on a dehumidifier or Breezle on an air purifier. A panel with no entity stays a
quiet text card with no creature.

## Options

| Option        | Type                                 | Default | Description                                                                                                                                              |
| ------------- | ------------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | string, template                     | —       | Title line. It never renders markup.                                                                                                                     |
| `source`      | string, template                     | —       | Text at the right of the title, through the markup whitelist.                                                                                            |
| `body`        | string, template                     | —       | Body text, through the markup whitelist.                                                                                                                 |
| `icon`        | icon, template                       | —       | Optional icon, for example `mdi:weather-sunny`, on the right, facing the body (the title row when there is no body). Nothing is drawn while it is empty. |
| `icon_color`  | string, template                     | ink     | Icon colour, any CSS colour; the `--boberopia-*` variables fit the palette. Terminal colours are mapped, as on the small cards.                          |
| `icon_anim`   | `spin`, `float` or `pulse`, template | none    | Icon animation; any other value means no animation. Reduced motion stops it.                                                                             |
| `entity`      | entity                               | —       | Optional. The device the panel is about: it picks the resident creature and is the default target of the actions.                                        |
| `size`        | `s`, `m` or `l`                      | `m`     | Base font size: `s` 12px, `m` 14px, `l` 18px (for wall tablets).                                                                                         |
| `tap_action`  | action                               | none    | Optional action on a tap.                                                                                                                                |
| `hold_action` | action                               | none    | Optional action on a press held for 500 ms.                                                                                                              |
| `creature`    | string                               | —       | Optional. A creature id (such as `fryble`) to live on the card in place of the one picked for it.                                                        |

At least one of `title`, `source` and `body` is required; otherwise the card throws. `title`, `source`, `body`, `icon`, `icon_color` and `icon_anim` accept a Home Assistant template, rendered live. The result of `source` and `body` goes through a whitelist of tags and classes: see the [markup vocabulary](../../README.md#markup-vocabulary). The attribute shapes and more examples are in [data-formats.md](../data-formats.md#boberopia-panel).

The icon is the panel's own picture, separate from the creature: a weather panel can show `mdi:weather-rainy` while its resident stays on top. On a narrow card the source drops under the title.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

### Markup

The colour classes take the Boberopia hues: `g` leaf ink, `c` deep sky, `a` heat ink, `r` alert
coral (bold), `d` muted and `w` ink (bold); the full list is in the
[markup vocabulary](../../README.md#markup-vocabulary). `alarm` and `blink` fade gently, and stay
solid with reduced motion.

## Examples

```yaml
type: custom:boberopia-panel
title: Status
body: Everything is fine.
```

```yaml
type: custom:boberopia-panel
entity: sensor.example_fryer_status
title: Air fryer
size: l
source: '<span class="a">COOKING</span>'
body: |
  <div class="t-row t-l"><span class="a">{{ states('sensor.example_fryer_left') }} min</span></div>
  <div class="d t-s t-gap">shake halfway</div>
tap_action:
  action: more-info
```

A panel with an icon, all three icon options templated:

```yaml
type: custom:boberopia-panel
entity: sensor.example_dryer
title: Dryer
icon: "{{ 'mdi:tumble-dryer' if is_state('sensor.example_dryer', 'running') else 'mdi:power-sleep' }}"
icon_color: "{{ 'var(--boberopia-leaf-ink)' if is_state('sensor.example_dryer', 'running') else 'var(--boberopia-muted)' }}"
icon_anim: "{{ 'pulse' if is_state('sensor.example_dryer', 'running') else '' }}"
body: >-
  <span class="t-xl g">{{ states('sensor.example_dryer') }}</span>
```

A weather panel, whose resident stays awake:

```yaml
type: custom:boberopia-panel
entity: weather.example_home
title: Outside
icon: "{{ 'mdi:weather-lightning' if is_state('weather.example_home', 'lightning') else 'mdi:weather-partly-cloudy' }}"
icon_anim: float
body: "{{ state_attr('weather.example_home', 'temperature') }}°"
```

## Tap and hold

There is no default action. Set `tap_action` and `hold_action` for any action; the card shows a pointer cursor only when one is set. A hold is a press of 500 ms or more.

## Editor fields

`title`, `source`, `body`, `icon`, `icon_color`, `icon_anim`, `entity`, `size`, `tap_action`, `hold_action`. `creature` is edited in YAML.

## Creature

The creature that fits the `entity` lives on the card; with no `entity` there is none.

- **Fits the device.** It is picked from the entity's domain, device class and icon, and
  from the words of its id (`cook`, `fryer`, `dehumidifier`, `tank`, `purifier`, `fan`,
  `air`, ...): Fryble for cooking icons, Dampling for humidifiers and dehumidifiers, Breezle
  for fans, purifiers and air quality, Blockle when nothing fits. An explicit icon beats a
  word in the id. `creature` picks one by hand. See
  [How creatures pick a card](../../README.md#how-creatures-pick-a-card).
- **Walks only while the appliance works.** While the entity is cooking, drying, running,
  `on` and the like, the creature is busy and walks along the card's top edge. In any other
  state it stays parked on the right.
- **Speaks up on its own events.** Fryble says when a cycle is finished, Dampling when its
  tank is full and Breezle when the filter needs changing, in a speech bubble that screen
  readers announce. A finished cycle makes it happy; a full tank or a worn filter worries
  it.
- **Stays awake for the weather.** On a `weather.*` entity the resident never sleeps or walks:
  it is happy in calm weather, worried in a storm (`lightning`, `lightning-rainy`, `hail`,
  `exceptional`), and offline when the entity is unavailable.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.

With reduced motion turned on in the system, the creature stays parked and still, and the icon
does not animate.
