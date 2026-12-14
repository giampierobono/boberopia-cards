# Boberopia Cards

Native Lit cards for Home Assistant in cozy pastel bricks, where every device is a little
creature living on its card. 26 cards, 17 original creatures that wake, work, worry and sleep
with your devices, a dashboard strategy that builds a whole dashboard for you, and a matching
[theme](https://github.com/giampierobono/boberopia-theme).

[![HACS: custom repository](https://img.shields.io/badge/HACS-custom%20repository-41BDF5)](#hacs-custom-repository)
[![Release](https://img.shields.io/github/v/release/giampierobono/boberopia-cards?color=7FC77F)](https://github.com/giampierobono/boberopia-cards/releases/latest)
[![CI](https://github.com/giampierobono/boberopia-cards/actions/workflows/ci.yml/badge.svg)](https://github.com/giampierobono/boberopia-cards/actions/workflows/ci.yml)
[![Home Assistant 2025.5+](https://img.shields.io/badge/Home%20Assistant-2025.5%2B-18BCF2)](https://www.home-assistant.io/)
[![License: MIT](https://img.shields.io/badge/license-MIT-7FC77F)](LICENSE)

![A Boberopia area view: Breezle on the fan, Rollipede on the shutters, a creature head on every switch](docs/images/header-anim.gif)

## Features

- 26 cards for tiles, buttons, gauges, tables, logs, cameras, climate, covers and network
  status.
- 17 original creatures. Each device gets the one that fits it, by what the device is: a
  shutter gets Rollipede, a fan Breezle, a lamp Glowmoth. Big cards have a whole creature
  peeking over the top edge; small cards and table rows carry its head.
- Creatures show how the device is doing: happy, busy, asleep, worried or offline. On the fan,
  vacuum, setpoint, covers and appliance panel cards a busy one walks along its card; a worried
  one says why in a speech bubble.
- A dashboard strategy: pick **Boberopia** when you add a dashboard and get a home view, one
  view per area and a view for everything else, already full of creatures.
- Native Home Assistant: no extra dependencies, a visual editor for every card, `fill` and
  tap/hold actions everywhere they make sense. The Fredoka font ships inside the bundle.
- Live Home Assistant templates in the text options of the cards that say so.
- Gentle on the browser: creatures move by transform and opacity only, small heads never move
  on their own, and `prefers-reduced-motion` stops all animation.

![A tour of the gallery dashboard: the camera snapshots, the clock, the container table with Rackoon, the WireGuard peers and Quillow's event log](docs/images/cards-tour.gif)

## Installation

### HACS (custom repository)

1. In HACS open the three-dot menu, then **Custom repositories**.
2. Add `https://github.com/giampierobono/boberopia-cards` with the category **Dashboard**.
3. Find **Boberopia Cards** in HACS, download it and reload the browser.

HACS adds the resource automatically; this is a global setting of Home Assistant, not per
dashboard. If your dashboards are in YAML mode, add the resource yourself in
`configuration.yaml`:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/boberopia-cards/boberopia-cards.js
      type: module
```

Once the package is accepted into the HACS default store, it will be listed there and the
custom repository step goes away.

### Manual

1. Download `boberopia-cards.js` from the latest
   [release](https://github.com/giampierobono/boberopia-cards/releases).
2. Copy it to `config/www/boberopia-cards.js`.
3. Add it in **Settings → Dashboards → Resources** as `/local/boberopia-cards.js`, type
   **JavaScript module**, then reload the browser. In YAML mode add the same entry under
   `lovelace: resources:` with `url: /local/boberopia-cards.js` and `type: module`.

Requires Home Assistant 2025.5 or later.

## Creatures

![All 17 creatures at once: the six whose cards walk them set off along their cards, the others doze, wake up and doze off again in place](docs/images/creatures.gif)

The roster: 17 creatures, #000 Blockle to #016 Treekachu. Each has a dex number, a name, a type
tag and a one-line blurb, shown on the card it lives on; hover a head to read them. Every
animation below is the real creature from the cards, captured from the same renderer, doing what
it does on its home card. The six whose home card walks them (Fryble, Dampling, Breezle,
Rollipede, Scuttlebot and Thermole) idle, set off on their busy walk with their working move, and
idle again. Every other creature stays where it is: it dozes, wakes up with its reaction and its
happy idle, and dozes off again. The caption under each animation says which. A still sheet of
the whole roster is in [creatures.png](docs/images/creatures.png).

| Creature                                                                                                                                                        | Dex  | Name       | Tag   | Blurb                                         | Lives on                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---------- | ----- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/images/creatures/blockle.gif" width="150" alt="Blockle, animated"><br><sub>Stays on its card; wakes when its device turns on.</sub>              | #000 | Blockle    | STONE | Holds the house together, one brick at a time | Anything no other creature claims: the fallback, and the head of many a plain row.                                      |
| <img src="docs/images/creatures/fryble.gif" width="150" alt="Fryble, animated"><br><sub>Walks while the appliance cooks.</sub>                                  | #001 | Fryble     | HEAT  | Wakes up at the smell of fries                | Air fryers, ovens and other cooking appliances, usually on a panel. Says when a cycle is done.                          |
| <img src="docs/images/creatures/dampling.gif" width="150" alt="Dampling, animated"><br><sub>Walks while the appliance runs.</sub>                               | #002 | Dampling   | WATER | Drinks the damp out of the air                | Humidifiers, dehumidifiers, humidity and moisture sensors. Says when its tank is full.                                  |
| <img src="docs/images/creatures/breezle.gif" width="150" alt="Breezle, animated"><br><sub>Walks while the fan runs.</sub>                                       | #003 | Breezle    | LEAF  | Keeps the air fresh and the leaves happy      | `boberopia-fan`; fans, air purifiers and air-quality sensors. Asks for a new filter.                                    |
| <img src="docs/images/creatures/rollipede.gif" width="150" alt="Rollipede, animated"><br><sub>Walks while the shutters move; strolls while they are open.</sub> | #004 | Rollipede  | STONE | Curls up when the sun gets too bright         | `boberopia-covers`, and every cover wherever it is shown. Unrolls as the shutters close.                                |
| <img src="docs/images/creatures/hootle.gif" width="150" alt="Hootle, animated"><br><sub>Stays on its card; wakes when the camera gives a picture.</sub>         | #005 | Hootle     | SPARK | Keeps watch at night, one eye always open     | `boberopia-camera` and `boberopia-gallery`; cameras and image entities.                                                 |
| <img src="docs/images/creatures/scuttlebot.gif" width="150" alt="Scuttlebot, animated"><br><sub>Walks while the vacuum cleans or heads home.</sub>              | #006 | Scuttlebot | STONE | Collects every crumb it can find              | `boberopia-vacuum`; robot vacuums and lawn mowers. Asks for help when stuck.                                            |
| <img src="docs/images/creatures/thermole.gif" width="150" alt="Thermole, animated"><br><sub>Walks while the thermostat heats or cools.</sub>                    | #007 | Thermole   | HEAT  | Keeps every room just the right warm          | `boberopia-setpoint`; thermostats, water heaters and temperature sensors.                                               |
| <img src="docs/images/creatures/plugsy.gif" width="150" alt="Plugsy, animated"><br><sub>Stays on its card; wakes when a switch turns on.</sub>                  | #008 | Plugsy     | SPARK | Flips things on with a happy little fizz      | `boberopia-switchboard`; switches, input booleans, outlets, power and energy sensors.                                   |
| <img src="docs/images/creatures/peeplet.gif" width="150" alt="Peeplet, animated"><br><sub>Stays on its card; its belly needle follows the value.</sub>          | #009 | Peeplet    | LEAF  | Peeks at every number in the garden           | `boberopia-gauges`; numbers and counters, and any plain sensor nothing else claims. Its belly needle follows the value. |
| <img src="docs/images/creatures/glowmoth.gif" width="150" alt="Glowmoth, animated"><br><sub>Stays on its card; wakes and glows when the light turns on.</sub>   | #010 | Glowmoth   | SPARK | Glows softly wherever a lamp is on            | Lights: on controls, buttons, tiles and switchboard bricks. Its lamp tummy glows while the light is on.                 |
| <img src="docs/images/creatures/rackoon.gif" width="150" alt="Rackoon, animated"><br><sub>Stays on its card; happy while the containers run.</sub>              | #011 | Rackoon    | STONE | Keeps every little box humming in its rack    | `boberopia-docker-table`; servers, NAS boxes, containers, CPU and disk sensors.                                         |
| <img src="docs/images/creatures/wiffle.gif" width="150" alt="Wiffle, animated"><br><sub>Stays on its card; worried when a link drops.</sub>                     | #012 | Wiffle     | WATER | Listens for every little signal in the air    | `boberopia-uplink` and `boberopia-wg-peers`; connectivity sensors, routers and VPNs. Says when a link drops.            |
| <img src="docs/images/creatures/tockle.gif" width="150" alt="Tockle, animated"><br><sub>Stays on its card; wakes when the timer starts.</sub>                   | #013 | Tockle     | STONE | Counts every minute and rings right on time   | `boberopia-clock` and `boberopia-countdown`; timers and stopwatches.                                                    |
| <img src="docs/images/creatures/rebootle.gif" width="150" alt="Rebootle, animated"><br><sub>Stays on its card; happy while the container runs.</sub>            | #014 | Rebootle   | LEAF  | Happy to go round and try it all again        | `boberopia-restart-button`; scripts, automations, and buttons nothing else claims.                                      |
| <img src="docs/images/creatures/quillow.gif" width="150" alt="Quillow, animated"><br><sub>Stays on its card; wakes when the log has events.</sub>               | #015 | Quillow    | LEAF  | Writes down every little thing that happens   | `boberopia-event-log`; to-do lists, text helpers, logs and notes.                                                       |
| <img src="docs/images/creatures/treekachu.gif" width="150" alt="Treekachu, animated"><br><sub>Stays on its card; wakes when the Christmas lights turn on.</sub> | #016 | Treekachu  | SPARK | Collects stray sparks to light its star       | Christmas plugs and lights: a switch or light whose id or icon says `xmas` or `christmas`.                              |

Type tags are colour pills: HEAT orange, WATER blue, LEAF green, SPARK yellow, STONE brown.

## How creatures pick a card

Every card asks the roster "who fits this device?" and each creature answers with a score. The
highest score moves in; on a tie the lower dex number wins; when nobody fits, Blockle does. From
the strongest claim to the weakest:

1. **The card is its home.** A creature owns its card types: Breezle the fan card, Hootle the
   camera and gallery, Thermole the setpoint, Tockle the clock and countdown, and so on. Every
   cover belongs to Rollipede, on any card.
2. **A festive device.** A switch or light whose entity id or icon says `xmas` or `christmas`
   belongs to Treekachu, ahead of the plain switch and light creatures.
3. **What the device is.** Its domain (`light`, `fan`, `climate`, `vacuum`, `camera`, ...) or
   its device class (`temperature`, `humidity`, `connectivity`, `outlet`, ...).
4. **Its icon.** A keyword that is a whole part of the icon name: `fan` matches
   `mdi:ceiling-fan` and `mdi:fan-off`, but not `mdi:fanfare`.
5. **A word in its id.** A whole word of the entity's object id: `tank` matches
   `sensor.example_tank_level` but not `sensor.example_tankless`. An explicit icon always beats a
   word that only happens to be in the id.
6. **The catch-all.** Peeplet takes plain `sensor` and `binary_sensor` entities, and Rebootle
   plain `button` and `input_button` entities, when nothing above claims them.

So `sensor.example_fryer_status` gets Fryble (the word `fryer`), `sensor.example_cpu_temperature`
gets Thermole (its `temperature` device class), and `switch.example_xmas_tree` gets Treekachu.

**On small cards** (action, button, control, tile) an explicit `icon` decides: the creature
that fits it is drawn, and an icon that fits no creature is shown in a round brick badge
instead.

**The `creature:` override.** Every card except the camera, the covers and the header accepts
`creature: <id>`, which puts that creature on the card whatever the matcher says. The ids are
the lowercase names in the table above (`blockle`, `fryble`, ..., `treekachu`). An unknown id is
ignored and the card picks as usual. The camera and covers always keep Hootle and Rollipede, and
no creature lives on a header.

**The group rule on switchboards.** Every brick of a `boberopia-switchboard` carries the head of
its own device's creature (Plugsy when nothing fits better). When every brick shares one
creature, that creature lives on the whole card: a board of lamps gets Glowmoth, a row of
Christmas plugs gets Treekachu. A mixed board keeps Plugsy. A missing or unavailable button
still counts, by its entity id.

## Moods

A creature has five moods, set by its device on every update.

| Mood    | When                                                                                                                                                                                                                                               | What it does                                                                                                                                                      |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Happy   | The device is up and fine: `on`, `open`, `playing`, `cleaning`, `heat`, `cool`, `auto`, a value within its thresholds, a finished cooking cycle. On the fan, vacuum and panel cards `on` and `cleaning` mean at work, so they count as busy there. | Smiles and plays its little idle gesture in place, blinking now and then.                                                                                         |
| Busy    | The device is at work: a shutter moving, a fan running, a vacuum cleaning or heading home, a thermostat heating or cooling, an appliance cooking, drying or running, a timer running.                                                              | Shows its working move (Breezle's breeze, Fryble's steam, Rebootle's spinning arrow); on a card that walks its resident (below) it also walks along the top edge. |
| Asleep  | The device is off, closed, docked or idle.                                                                                                                                                                                                         | Closes its eyes, breathes softly and lets out a few `z`s, parked.                                                                                                 |
| Worried | Something needs you: a `bad` threshold crossed, a container at fault, a full tank, a worn filter, a stuck robot, a dropped link, the last 10% of a timer.                                                                                          | Raises its brows and, for its own events, says why in a speech bubble that screen readers announce. It stays put so the bubble does not have to follow it.        |
| Offline | The entity is missing, `unavailable` or `unknown`.                                                                                                                                                                                                 | Turns grey. Missing or unavailable, it says `<name>: I can't reach this device`; merely unknown, it stays quiet.                                                  |

- **Who walks.** Only these residents ever leave their spot on the right of the top edge:
  - Breezle on `boberopia-fan`, Scuttlebot on `boberopia-vacuum` and Thermole on
    `boberopia-setpoint`, while busy;
  - Rollipede on `boberopia-covers`, briskly while a shutter moves and in a slow stroll while
    happy;
  - the creature on a `boberopia-panel` whose entity is at work (`on`, `cooking`,
    `preheating`, `heating`, `baking`, `frying`, `running`, `working`, `busy`, `drying`,
    `dehumidifying`, `humidifying`, `purifying` or `cleaning`), such as Fryble or Dampling.
    Tockle on a panel with a timer running is busy too, but stays put.

  Every other creature stays where it is: heads on small cards and table rows, and the creatures
  on the switchboard, gauges, event log, camera, gallery, container table and uplink cards.
  Lights, plugs and sensors don't become busy on a dashboard: a light or plug is happy while on
  and asleep while off, and a sensor never works. Only a `boberopia-panel` whose entity is one of
  them counts its `on` as at work.

- **Weather panels stay awake.** On a `boberopia-panel` with a `weather.*` entity, the creature
  never sleeps or walks: it is happy in calm weather, worried in a storm (`lightning`,
  `lightning-rainy`, `hail`, `exceptional`) and offline when the entity is unavailable.
- **Heads pop, they do not walk.** On small cards and table rows a head hops once when its mood
  changes, and never moves otherwise.
- **Reduced motion.** With `prefers-reduced-motion: reduce` in the system, every creature stays
  still in its mood pose.

## Strategy

The quick start: let the strategy build a dashboard from your areas and devices.

1. Go to **Settings → Dashboards → Add dashboard → Boberopia**.
2. Give it a name and create it. Open it.

It generates:

- a **Home** view with one panel per area, plus one for Other when it has entities; each area
  panel says how many things are awake (lights, switches and fans that are on), and every panel
  opens its view;
- one view per area, with the area's entities grouped under gentle headings (Switches and
  lights, Climate, Fans and vacuums, Shutters, Sensors, Cameras) and a `boberopia-header` on top
  (the area's name, under the greeting);
- an **Other** view for supported entities that belong to no area. It appears only when it has
  entities.

On an instance with no areas and no supported entities you still get a Home view, with a
friendly `Nothing here yet` panel, never an error.

What is skipped: entities of domains the strategy does not map (see the table below), and, for
entities that have a registry entry, hidden entities and entities in the `config` or
`diagnostic` category. That last rule applies only to entities with a registry entry; an entity
without one (for example a YAML-defined helper) is kept.

An entity goes to its own area. Without one it takes its device's area. An entity whose own
`area_id` names an area that does not exist goes to Other, without looking at its device.

| Entity                                | Card                                          | Creature                                    |
| ------------------------------------- | --------------------------------------------- | ------------------------------------------- |
| `light`, `switch`, `input_boolean`    | `boberopia-control`                           | Glowmoth, Plugsy or Treekachu, as a head    |
| `select`, `input_select`              | `boberopia-select`                            | the one that fits, as a head                |
| `number`, `input_number`              | `boberopia-number`                            | Peeplet, as a head                          |
| `climate`                             | `boberopia-setpoint` (current against target) | Thermole                                    |
| `fan`                                 | `boberopia-fan`                               | Breezle                                     |
| `vacuum`                              | `boberopia-vacuum`                            | Scuttlebot                                  |
| `cover`                               | one `boberopia-covers` with a row per cover   | Rollipede                                   |
| `sensor` with a unit or a state class | `boberopia-tile`                              | the one that fits (Thermole, Dampling, ...) |
| `binary_sensor`                       | `boberopia-tile`                              | the one that fits (Wiffle, Peeplet, ...)    |
| other `sensor`                        | rows of one `boberopia-kv`                    | the first row's, as a head                  |
| `camera`                              | `boberopia-camera`                            | Hootle                                      |
| `image`                               | one `boberopia-gallery`                       | Hootle                                      |

Sensors are classified by their attributes, not their current state, so an unavailable sensor
still gets the right card. Climate cards use the temperature unit of your instance and the
thermostat's own `min_temp`/`max_temp` as the scale. A thermostat in `heat_cool` mode shows the
middle of its low/high range as the target. Binary sensors of a problem-type device class
(`battery`, `gas`, `moisture`, `problem`, `smoke` and similar) need you (coral) while `on`.

### Options

The strategy can also be written in raw YAML (take control of a dashboard, then use the raw
configuration editor):

```yaml
strategy:
  type: custom:boberopia
  prompt: Welcome home
```

`prompt` is the greeting of the `boberopia-header` shown on every view; it defaults to
`Welcome home`. More detail is in [docs/strategy.md](docs/strategy.md).

![The strategy's home view: the header Everything at a glance and one summary card per area, with how many creatures are awake](docs/images/strategy-home.png)
![The strategy's living room view: the header, a switchboard of lights with Glowmoth heads, and Breezle on the fan card](docs/images/strategy-area.png)
![The strategy's kitchen view: Thermole on the thermostat's setpoint card and Scuttlebot asleep on its dock](docs/images/strategy-area-2.png)

On a phone the same views stack in one column:

<img src="docs/images/strategy-mobile.png" width="240" alt="The strategy's home view on a phone, the area cards stacked"> <img src="docs/images/strategy-area-mobile.png" width="240" alt="The living room view on a phone: the switchboard bricks in two columns and Breezle on the fan card">

The generated dashboard is a normal dashboard of `sections` views. Take control of it in the
dashboard menu to edit it by hand.

## Theme

The cards look best with the matching Boberopia theme, which brings the mint page with its
white studs, the cream cards and the rest of the frontend along:
[giampierobono/boberopia-theme](https://github.com/giampierobono/boberopia-theme).
The cards also work without it, using their built-in colour fallbacks, which are the same
values hex for hex.

## Customising colours

The cards read their colours from CSS variables named `--boberopia-*`. Each one has a built-in
default, so the cards also work without any theme. The Boberopia theme sets them with the same
values; any other Home Assistant theme can set them too. In a theme file, drop the leading `--`
(`boberopia-alert: "#d9534f"` sets `--boberopia-alert`).

| Variable                | Default   | What it affects                                                                |
| ----------------------- | --------- | ------------------------------------------------------------------------------ |
| `--boberopia-card`      | `#FFF8EC` | The card surface.                                                              |
| `--boberopia-outline`   | `#5A4636` | The card outline and its solid brick shadow, and the creatures' outline.       |
| `--boberopia-ink`       | `#4A3828` | Main text.                                                                     |
| `--boberopia-muted`     | `#8A7462` | Labels, secondary text, the `d` markup class.                                  |
| `--boberopia-page`      | `#C6E8C4` | The mint page behind the cards; the theme paints it, the cards only name it.   |
| `--boberopia-mint`      | `#BDE7C8` | Button fill, the tolerance band, the vacuum dock.                              |
| `--boberopia-peach`     | `#FFCBA8` | Button fill, and rows at fault.                                                |
| `--boberopia-butter`    | `#FFE08A` | Bricks and pills of things that are on.                                        |
| `--boberopia-beige`     | `#E6D8C3` | Bricks of things that are off or unavailable, empty bars.                      |
| `--boberopia-cream`     | `#FFF8EC` | Button fill.                                                                   |
| `--boberopia-fine`      | `#7FC77F` | Energy bars when all is fine.                                                  |
| `--boberopia-watch`     | `#F2C94C` | Energy bars when something deserves an eye.                                    |
| `--boberopia-alert`     | `#E8655A` | Energy bars, text and outlines when something needs you; the `r` markup class. |
| `--boberopia-sky`       | `#A9DCF5` | Garden decoration: sky.                                                        |
| `--boberopia-sky-light` | `#E4F6FD` | Garden decoration: pale sky.                                                   |
| `--boberopia-sky-dark`  | `#2F7FB5` | Blue text and icons that read on cream; the `c` markup class.                  |
| `--boberopia-wood`      | `#C8956A` | Garden decoration: window wood.                                                |
| `--boberopia-leaf`      | `#C8E6A0` | Garden decoration: leaves.                                                     |
| `--boberopia-leaf-dark` | `#B5DC8A` | Garden decoration: darker leaves.                                              |
| `--boberopia-leaf-ink`  | `#3F8A3D` | Green text and icons that read on cream; the `g` markup class.                 |
| `--boberopia-heat-ink`  | `#C25E22` | Warm text and icons that read on cream; the `a` markup class.                  |
| `--boberopia-cheek`     | `#FF9FA8` | The creatures' blush.                                                          |
| `--boberopia-petal`     | `#FFB7C5` | Garden decoration: petals.                                                     |

A few more variables are set by the cards themselves from their options, so change them in the
card, not in a theme: `--boberopia-min` (the `min` of `boberopia-gallery`), `--boberopia-sw-min`
(the `min` of `boberopia-switchboard`), `--boberopia-seg-min` (the `min` of `boberopia-select`)
and `--boberopia-cols` (the column count of `boberopia-matrix`). The creatures' body colours are
mostly fixed in their art; only their blush and a few garden touches follow the variables. The
font is Fredoka, bundled with the cards, then `Nunito`, `Segoe UI Rounded` and the system font.

A theme can be chosen for your profile (Profile > Theme), for everyone with the
`frontend.set_theme` action, or per view with `theme:` in the view's configuration. A strategy dashboard has no `theme:` option of its
own: take control of it in the dashboard menu, then add `theme:` to each view.

A blossom variant of the theme. Save it as `themes/boberopia-blossom.yaml` in your configuration
folder (`frontend: themes: !include_dir_merge_named themes`), reload themes, and pick it:

```yaml
Boberopia Blossom:
  boberopia-page: '#F6D9E1'
  boberopia-card: '#FFF6F4'
  boberopia-butter: '#FFD3DD'
  boberopia-mint: '#E9D8F2'
  boberopia-fine: '#9AC98A'
  boberopia-leaf-ink: '#4F8A3F'
```

To start from the complete Boberopia theme, copy its file and change these values.

## Card catalogue

Every card has its own page with all options, YAML examples, editor fields and the creature that
lives on it.

| Card                                                                 | Preview                                                                               | What it does                                                              | Creature                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------- |
| [`boberopia-action`](docs/cards/boberopia-action.md)                 | <img src="docs/images/action.png" width="240" alt="boberopia-action">                 | Small command brick that squashes when pressed.                           | the device's, as a head   |
| [`boberopia-button`](docs/cards/boberopia-button.md)                 | <img src="docs/images/button.png" width="240" alt="boberopia-button">                 | Large or small touch brick, butter while on.                              | the device's, as a head   |
| [`boberopia-camera`](docs/cards/boberopia-camera.md)                 | <img src="docs/images/camera.png" width="240" alt="boberopia-camera">                 | Live camera in a brick frame with an optional pan/tilt pad.               | #005 Hootle               |
| [`boberopia-clock`](docs/cards/boberopia-clock.md)                   | <img src="docs/images/clock.png" width="240" alt="boberopia-clock">                   | Wall clock with date, a templated body and a full-screen night overlay.   | #013 Tockle, as a head    |
| [`boberopia-control`](docs/cards/boberopia-control.md)               | <img src="docs/images/control.png" width="240" alt="boberopia-control">               | Compact control brick with the name and the state in a pill.              | the device's, as a head   |
| [`boberopia-countdown`](docs/cards/boberopia-countdown.md)           | <img src="docs/images/countdown.png" width="240" alt="boberopia-countdown">           | Timer whose energy bar drains, with the device status and detail rows.    | #013 Tockle, as a head    |
| [`boberopia-covers`](docs/cards/boberopia-covers.md)                 | <img src="docs/images/covers.png" width="240" alt="boberopia-covers">                 | Covers as little windows with Open / Stop / Close, Auto and lock toggles. | #004 Rollipede            |
| [`boberopia-docker-table`](docs/cards/boberopia-docker-table.md)     | <img src="docs/images/docker-table.png" width="240" alt="boberopia-docker-table">     | Docker process table: faults first, then by CPU.                          | #011 Rackoon              |
| [`boberopia-event-log`](docs/cards/boberopia-event-log.md)           | <img src="docs/images/event-log.png" width="240" alt="boberopia-event-log">           | Log of state changes with day labels and quiet entities.                  | #015 Quillow              |
| [`boberopia-fan`](docs/cards/boberopia-fan.md)                       | <img src="docs/images/fan.png" width="240" alt="boberopia-fan">                       | Fan panel with a turning pinwheel, speed bricks and presets.              | #003 Breezle              |
| [`boberopia-gallery`](docs/cards/boberopia-gallery.md)               | <img src="docs/images/gallery.png" width="240" alt="boberopia-gallery">               | Grid of snapshot images in brick frames with their age; tap to open.      | #005 Hootle               |
| [`boberopia-gauges`](docs/cards/boberopia-gauges.md)                 | <img src="docs/images/gauges.png" width="240" alt="boberopia-gauges">                 | Gauges as energy bars with thresholds and a footer of values.             | #009 Peeplet              |
| [`boberopia-header`](docs/cards/boberopia-header.md)                 | <img src="docs/images/header.png" width="240" alt="boberopia-header">                 | Section title on a brick ledge with a global verdict and the time.        | none, a leaf              |
| [`boberopia-kv`](docs/cards/boberopia-kv.md)                         | <img src="docs/images/kv.png" width="240" alt="boberopia-kv">                         | Key/value list; tap a row to open its entity.                             | the first row's head      |
| [`boberopia-lan-devices`](docs/cards/boberopia-lan-devices.md)       | <img src="docs/images/lan-devices.png" width="240" alt="boberopia-lan-devices">       | Devices on the network: address, name, maker and last answer.             |
| [`boberopia-matrix`](docs/cards/boberopia-matrix.md)                 | <img src="docs/images/matrix.png" width="240" alt="boberopia-matrix">                 | Number table: one row per metric, one brick per period.                   | each row's head           |
| [`boberopia-number`](docs/cards/boberopia-number.md)                 | <img src="docs/images/number.png" width="240" alt="boberopia-number">                 | Stepper for number and input_number entities.                             | the device's, as a head   |
| [`boberopia-panel`](docs/cards/boberopia-panel.md)                   | <img src="docs/images/panel.png" width="240" alt="boberopia-panel">                   | Free-form panel: title row, source, templated body and icon.              | the device's              |
| [`boberopia-restart-button`](docs/cards/boberopia-restart-button.md) | <img src="docs/images/restart-button.png" width="240" alt="boberopia-restart-button"> | Container restart brick with live state, cpu, memory and uptime.          | #014 Rebootle, as a head  |
| [`boberopia-select`](docs/cards/boberopia-select.md)                 | <img src="docs/images/select.png" width="240" alt="boberopia-select">                 | Segmented selector for select and input_select entities.                  | the device's, as a head   |
| [`boberopia-setpoint`](docs/cards/boberopia-setpoint.md)             | <img src="docs/images/setpoint.png" width="240" alt="boberopia-setpoint">             | A value against its target on a scale with a tolerance band.              | #007 Thermole             |
| [`boberopia-switchboard`](docs/cards/boberopia-switchboard.md)       | <img src="docs/images/switchboard.png" width="240" alt="boberopia-switchboard">       | Rows of toggle bricks; tap toggles, hold opens the entity.                | #008 Plugsy, or the group |
| [`boberopia-tile`](docs/cards/boberopia-tile.md)                     | <img src="docs/images/tile.png" width="240" alt="boberopia-tile">                     | Status tile with a level bar, a value and a creature head.                | the device's, as a head   |
| [`boberopia-uplink`](docs/cards/boberopia-uplink.md)                 | <img src="docs/images/uplink.png" width="240" alt="boberopia-uplink">                 | Routes between two nodes on a wire that breaks when a link drops.         | #012 Wiffle               |
| [`boberopia-vacuum`](docs/cards/boberopia-vacuum.md)                 | <img src="docs/images/vacuum.png" width="240" alt="boberopia-vacuum">                 | Robot vacuum on a floor tile with a battery bar and command bricks.       | #006 Scuttlebot           |
| [`boberopia-wg-peers`](docs/cards/boberopia-wg-peers.md)             | <img src="docs/images/wg-peers.png" width="240" alt="boberopia-wg-peers">             | WireGuard peer table: link, endpoint, handshake and traffic.              | #012 Wiffle, as heads     |

## Common options

Every card is added with `type: custom:<card type>`; each has a visual editor, and YAML for the
options the editor does not show.

- `tap_action` and `hold_action`: the standard Home Assistant
  [actions](https://www.home-assistant.io/dashboards/actions/) (`toggle`, `more-info`,
  `navigate`, `perform-action`, `url`, `none`). A hold is a press of 500 ms or more; with no
  `hold_action`, every press is a tap. Each card page says which actions the card has and what
  the default is. Cards without actions do not accept them.
- `fill`: `true` or `false`. In a `sections` view a card stretches to the height of its grid
  cell by default (where that suits the card). `fill: false` keeps it at its content height,
  `fill: true` stretches a card that does not by default. YAML only.
- `creature`: a creature id (`blockle` to `treekachu`) that lives on the card, or whose head the
  card shows, in place of the one picked for it. Every card takes it except `boberopia-camera`,
  `boberopia-covers` and `boberopia-header`; see
  [How creatures pick a card](#how-creatures-pick-a-card). YAML only.
- Templates: where a card page says an option is a template, it accepts a Home Assistant
  [template](https://www.home-assistant.io/docs/configuration/templating/) such as
  `"{{ states('sensor.example_temp') }}"`, rendered live and re-rendered when its entities change.
  Text options of `boberopia-panel` and `boberopia-clock` go through the
  [markup vocabulary](#markup-vocabulary) below.

## Numbers and dates

Numbers, dates and times follow the Home Assistant user profile (your profile page: language,
**number format**, **date format** and **time format**).

**Numbers.** Only real numbers are localized (`1.234,5` or `1,234.5`, or no grouping):

- an entity state that Home Assistant itself treats as numeric: a `sensor` with a unit of
  measurement or a state class, or a `number`, `input_number` or `counter`;
- any value a card option formats with `decimals` or `scale`;
- an attribute value whose type is a number (never a numeric-looking string);
- computed values: cpu, memory, bytes, rates and the energy bars.

Text states stay as they are, even when they look numeric: an `input_text`, or a sensor without
a unit (`2026`, `8080`, `2025.11`, `1.10`). In `boberopia-kv`, `format: raw` opts a row out.
Digits that a number cannot hold exactly (more than 15 integer digits) are never changed.
Compact byte and memory values with a unit suffix (`1023B`, `12345M`) have no grouping, only the
decimal separator.

**Dates and times.** Every date and time follows the profile (`30/11/2026 14:05` or
`11/30/2026, 2:05 PM`; a 24-hour hour is padded, `09:05`): the `date` rows of `boberopia-kv`,
the header time, the camera clock pill and the times and day labels of `boberopia-event-log`.
Not affected: relative times (`5m ago`) and the `boberopia-clock` card, which has its own
`time_format` and `date_format`.

**Not localized** (plain digits): the counts in the title rows (events, containers, peers,
links down), handshake ages (`5m`), countdown `h:mm`, and the fan speed steps. Select option
labels are text and stay as they are.

**Words.** Boberopia speaks in sentence case: states read `Not home` and `Running` rather than
`NOT_HOME` and `RUNNING`, and labels and titles you type are shown as you typed them.

## Markup vocabulary

`source` and `body` of `boberopia-panel`, and `body` of `boberopia-clock`, accept plain text or
a Home Assistant template, rendered live; the result goes through a whitelist, so only these
survive:

- tags `span`, `b`, `i`, `div`, `br`, `small`;
- the `class` attribute, limited to `g c a r d w` (colours), `alarm blink` (effects), `ell`
  (ellipsis) and `t-xs t-s t-m t-l t-xl t-row t-line t-gap t-track` (size and layout).

Everything else (`script`, `style`, `href`, `on*`) shows as text or is dropped. The colour
classes take these Boberopia hues:

| Class | Colour                      |
| ----- | --------------------------- |
| `g`   | leaf ink `#3F8A3D`          |
| `c`   | deep sky `#2F7FB5`          |
| `a`   | heat ink `#C25E22`          |
| `r`   | alert coral `#E8655A`, bold |
| `d`   | muted `#8A7462`             |
| `w`   | ink `#4A3828`, bold         |

`alarm` and `blink` fade gently instead of flashing.

```yaml
type: custom:boberopia-panel
title: Status
size: l
source: "{{ states('sensor.example_dock_status') }}"
body: >-
  <div class="t-row"><span class="t-xl g">{{ states('sensor.example_temp') }}</span>
  <span class="d">temperature</span></div>
tap_action:
  action: navigate
  navigation_path: /lovelace/home
```

## Advanced cards

`boberopia-docker-table`, `boberopia-wg-peers`, `boberopia-lan-devices`, `boberopia-event-log`,
`boberopia-restart-button`, `boberopia-panel` and `boberopia-clock` read lists from entity
attributes or render templates. The attribute shapes, options and examples are in
[docs/data-formats.md](docs/data-formats.md).
[examples/event-log-package.yaml](examples/event-log-package.yaml) is a template sensor that
feeds the event log.

## Performance notes

- Creatures move by `transform` and `opacity` only, so the browser can animate them without
  layout work; a test guards this for every card.
- Small heads (action, button, control, tile, rows) never move on their own: they hop once when
  their mood changes. Only the creature on a big card has an idle gesture, and only a busy one
  walks.
- Cards that show relative times share one clock instead of a timer each; a re-render at the
  same speed never restarts the fan's pinwheel.
- The Fredoka font is bundled and registered once per page; no request leaves your instance.
- `prefers-reduced-motion: reduce` stops every animation: walking, idle gestures, head hops,
  the pinwheel, the vacuum's laps, the uplink packets and the markup `alarm` and `blink`.

## Coming from Bober Terminal

Boberopia Cards is the cozy sibling of
[Bober Terminal](https://github.com/giampierobono/bober-terminal-cards). Every Boberopia card is
the twin of a terminal card and takes the same options, so a terminal config works after
renaming `custom:bober-terminal-` to `custom:boberopia-` (and `custom:bober-terminal` to
`custom:boberopia` for the strategy). The two sets can be installed side by side: their card
types, variables and resources never collide.

Wherever a card takes a colour (`icon_color`, `border_color` and the uplink wire `color`), the
terminal's neon hexes and its `--bober-*` variables are read again in the Boberopia palette, and
the markup colour classes follow the same map. Any other colour passes through unchanged.

| Terminal colour | Terminal hex | Markup class | Boberopia colour            |
| --------------- | ------------ | ------------ | --------------------------- |
| green           | `#00ff9c`    | `g`          | leaf ink `#3F8A3D`          |
| cyan            | `#00e5ff`    | `c`          | deep sky `#2F7FB5`          |
| amber           | `#ffb000`    | `a`          | heat ink `#C25E22`          |
| red             | `#ff3b5c`    | `r`          | alert coral `#E8655A`, bold |
| dim             | `#4f7a66`    | `d`          | muted `#8A7462`             |
| bright          | `#e6fff3`    | `w`          | ink `#4A3828`, bold         |
| text            | `#a8ffd2`    | —            | ink `#4A3828`               |

So `icon_color: '#ffb000'` and `icon_color: var(--bober-amber)` both give a warm orange on
cream, and `<span class="r">` is bold coral. The terminal's levels map the same way: OK is fine
green, warn is watch yellow, bad is alert coral, and off is an empty beige bar. The markup
vocabulary is the same, without the neon glow.

The advanced cards read the same attribute shapes as their terminal twins
([docs/data-formats.md](docs/data-formats.md)), so one sensor feeds both sets.

## Development

The logic of the cards (config, models, actions, editor) comes from
[bober-core](https://github.com/giampierobono/bober-core), shared with [Bober Terminal](https://github.com/giampierobono/bober-terminal-cards); this repo holds the look.

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, code style, tests, the live dev loop, the
census and the demo instance. The short version:

```sh
npm install
npm run check        # lint, typecheck, tests, build
npm run demo:up      # throwaway Home Assistant demo instance on 127.0.0.1:8125
npm run screenshots  # regenerate docs/images from the demo instance
npm run demo:down
```

## License

[MIT](LICENSE)

The cards bundle Fredoka, copyright 2016 The Fredoka Project Authors, under the
[SIL Open Font License 1.1](https://openfontlicense.org).
