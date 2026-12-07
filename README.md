# Boberopia Cards

Home Assistant cards where every device is a little creature living on its card, built in cozy
pastel bricks on top of the public `bober-core` library. This project is a work in progress.

## Cards

| Card                                                                 | Creature              | What it shows                                                                 |
| -------------------------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------- |
| [`boberopia-covers`](docs/cards/boberopia-covers.md)                 | #004 Rollipede        | Shutters as little windows with Open / Stop / Close and a position bar        |
| [`boberopia-camera`](docs/cards/boberopia-camera.md)                 | #005 Hootle           | A live camera in a brick frame, with an optional pan/tilt pad                 |
| [`boberopia-fan`](docs/cards/boberopia-fan.md)                       | #003 Breezle          | A fan with a turning pinwheel, speed bricks and presets                       |
| [`boberopia-panel`](docs/cards/boberopia-panel.md)                   | the device's creature | A free-form text panel with live markup and templates                         |
| [`boberopia-gauges`](docs/cards/boberopia-gauges.md)                 | #009 Peeplet          | Gauges as energy bars with warn and bad thresholds, and a footer of values    |
| [`boberopia-setpoint`](docs/cards/boberopia-setpoint.md)             | #007 Thermole         | A value against its target on a scale with a tolerance band                   |
| [`boberopia-switchboard`](docs/cards/boberopia-switchboard.md)       | #008 Plugsy           | Rows of toggle bricks, each with its device's creature head                   |
| [`boberopia-vacuum`](docs/cards/boberopia-vacuum.md)                 | #006 Scuttlebot       | A robot vacuum on a floor tile, a battery bar and command bricks              |
| [`boberopia-tile`](docs/cards/boberopia-tile.md)                     | the device's head     | A compact status tile: a creature head, the value and a level bar on the edge |
| [`boberopia-action`](docs/cards/boberopia-action.md)                 | the device's head     | A small command brick that squashes when pressed                              |
| [`boberopia-button`](docs/cards/boberopia-button.md)                 | the device's head     | A touch brick, butter while its entity is on                                  |
| [`boberopia-restart-button`](docs/cards/boberopia-restart-button.md) | #014 Rebootle         | A container restart brick with its live state, cpu, memory and uptime         |
| [`boberopia-control`](docs/cards/boberopia-control.md)               | the device's head     | A compact control brick with the name and the state in a pill                 |
| [`boberopia-number`](docs/cards/boberopia-number.md)                 | the device's head     | A stepper: − and + bricks around the value                                    |
| [`boberopia-select`](docs/cards/boberopia-select.md)                 | the device's head     | A wrapping row of option bricks, the current one butter                       |
| [`boberopia-kv`](docs/cards/boberopia-kv.md)                         | the first row's head  | Labels and values in rows; a tap opens a row's entity                         |
| [`boberopia-header`](docs/cards/boberopia-header.md)                 | none, a leaf          | A section title on a brick ledge with the verdict and the time                |
| [`boberopia-clock`](docs/cards/boberopia-clock.md)                   | #013 Tockle           | A wall clock with the date, a templated body and a night screen               |
| [`boberopia-countdown`](docs/cards/boberopia-countdown.md)           | #013 Tockle           | A timer whose energy bar drains, with the status and detail rows              |
| [`boberopia-matrix`](docs/cards/boberopia-matrix.md)                 | each row's head       | A table of numbers as small bricks, one row per metric                        |
| [`boberopia-uplink`](docs/cards/boberopia-uplink.md)                 | #012 Wiffle           | Routes between two nodes on a wire that breaks when a link drops              |
| [`boberopia-wg-peers`](docs/cards/boberopia-wg-peers.md)             | #012 Wiffle heads     | WireGuard peers in rows: link, endpoint, handshake and traffic                |
| [`boberopia-docker-table`](docs/cards/boberopia-docker-table.md)     | #011 Rackoon          | Containers in rows with a head each, faults first, then by CPU                |
| [`boberopia-gallery`](docs/cards/boberopia-gallery.md)               | #005 Hootle           | Snapshot images in brick frames with their age; a tap opens one               |
| [`boberopia-event-log`](docs/cards/boberopia-event-log.md)           | #015 Quillow          | State changes in rows with a status bullet and day labels                     |

### `boberopia-covers`

Options: `title` (the subtitle, `Shutters` by default), `source` (plain text or a template),
`layout` (`medium`, the default, or `big`) and `rows`. Each row takes `entity`, and optionally
`label`, `auto_entity` and `lock_entity`. See [the card doc](docs/cards/boberopia-covers.md)
for the details and an example.

### `boberopia-camera`

Options: `entity` (a camera), `label` (the short label on the screen), `aspect` (`16x9` by
default) and `ptz` (the `left`, `right`, `up` and `down` button entities of the pan/tilt pad).
See [the card doc](docs/cards/boberopia-camera.md) for the details and an example.

### `boberopia-panel`

Options: `title`, `source` and `body` (plain text, markup or templates), `icon`, `icon_color` and `icon_anim`, `entity` (picks the
creature that lives on the card; none without it), `size` (`s`, `m` or `l`), `tap_action`,
`hold_action` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-panel.md) for the details and an example.

### `boberopia-gauges`

Options: `title`, `source`, `items` (each with `entity`, and optionally `label`, `max`, `unit`,
`warn`, `bad` and `invert`), `footer` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-gauges.md) for the details and an example.

### `boberopia-setpoint`

Options: `entity`, `target_entity` or a fixed `target`, `title`, `source`, `attribute`,
`target_attribute`, `min`, `max`, `unit`, `tolerance`, `decimals`, `direction` and an optional
`creature` override. The card is read-only. See [the card doc](docs/cards/boberopia-setpoint.md)
for the details and an example.

### `boberopia-fan`

Options: `entity`, `title`, `source`, `presets`, `speeds` and an optional `creature` override.
See [the card doc](docs/cards/boberopia-fan.md) for the details and an example.

### `boberopia-switchboard`

Options: `title`, `source`, `rows` (each with `label`, an optional `entity` and `buttons`, each
with `label`, `entity` and an optional `hold_entity`), `min` and an optional `creature`
override. See [the card doc](docs/cards/boberopia-switchboard.md) for the details and an
example.

### `boberopia-vacuum`

Options: `entity`, `title`, `source`, `battery_entity`, `charging_entity`, `locate` and an
optional `creature` override. See [the card doc](docs/cards/boberopia-vacuum.md) for the
details and an example.

### `boberopia-tile`

Options: `entity`, `label`, `value`, `sub`, `unit`, `decimals`, `level`, `warn`, `bad`,
`invert`, `good_states`, `bad_states`, `icon`, `icon_color`, `icon_anim`, `tap_action`,
`hold_action` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-tile.md) for the details and an example.

### `boberopia-action`

Options: `name`, `icon`, `icon_color`, `entity`, `tap_action` (required), `hold_action` and an
optional `creature` override. See [the card doc](docs/cards/boberopia-action.md) for the
details and an example.

### `boberopia-button`

Options: `name`, `icon`, `icon_color`, `entity`, `size`, `tap_action`, `hold_action` and an
optional `creature` override. See [the card doc](docs/cards/boberopia-button.md) for the
details and an example.

### `boberopia-restart-button`

Options: `name`, `icon`, `container_name`, `containers_entity`, `stats_entity`, `icon_color`,
`border_color`, `tap_action`, `hold_action` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-restart-button.md) for the details and an example.

### `boberopia-control`

Options: `entity` (required), `name`, `icon`, `tap_action`, `hold_action` and an optional
`creature` override. See [the card doc](docs/cards/boberopia-control.md) for the details and an
example.

### `boberopia-number`

Options: `entity`, `name`, `step` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-number.md) for the details and an example.

### `boberopia-select`

Options: `entity`, `name`, `options`, `min` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-select.md) for the details and an example.

### `boberopia-kv`

Options: `title`, `source`, `rows` and an optional `creature` override for the first row's head.
See [the card doc](docs/cards/boberopia-kv.md) for the details and an example.

### `boberopia-header`

Options: `prompt`, `command`, `tagline`, `meta`, `health_entity`, `checks`, `limits`,
`problems_entity`, `uptime_entity`, `entity` and `sweep`. No creature: one static leaf. See
[the card doc](docs/cards/boberopia-header.md) for the details and an example.

### `boberopia-clock`

Options: `entity`, `body`, `night_entity`, `time_format`, `date_format`, `tap_action`,
`hold_action` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-clock.md) for the details and an example.

### `boberopia-countdown`

Options: `title`, `source`, `remaining_entity`, `total_entity`, `status_entity`, `idle`, `rows`
and an optional `creature` override. See [the card doc](docs/cards/boberopia-countdown.md) for
the details and an example.

### `boberopia-matrix`

Options: `title`, `source`, `columns`, `rows` and an optional `creature` override for the row
heads. See [the card doc](docs/cards/boberopia-matrix.md) for the details and an example.

### `boberopia-uplink`

Options: `title`, `note`, `routes` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-uplink.md) for the details and an example.

### `boberopia-wg-peers`

Options: `entity`, `title` and an optional `creature` override for the row heads. See
[the card doc](docs/cards/boberopia-wg-peers.md) for the details and an example.

### `boberopia-docker-table`

Options: `title`, `containers_entity`, `stats_entity` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-docker-table.md) for the details and an example.

### `boberopia-gallery`

Options: `title`, `images` (each with `entity` and an optional `label`), `min` and an optional
`creature` override. See [the card doc](docs/cards/boberopia-gallery.md) for the details and an
example.

### `boberopia-event-log`

Options: `entity`, `title`, `rows`, `quiet` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-event-log.md) for the details and an example.

## Creatures

Every device gets the creature that fits it, matched by what it is. The roster:

| No.  | Creature   | Blurb                                         |
| ---- | ---------- | --------------------------------------------- |
| #000 | Blockle    | Holds the house together, one brick at a time |
| #001 | Fryble     | Wakes up at the smell of fries                |
| #002 | Dampling   | Drinks the damp out of the air                |
| #003 | Breezle    | Keeps the air fresh and the leaves happy      |
| #004 | Rollipede  | Curls up when the sun gets too bright         |
| #005 | Hootle     | Keeps watch at night, one eye always open     |
| #006 | Scuttlebot | Collects every crumb it can find              |
| #007 | Thermole   | Keeps every room just the right warm          |
| #008 | Plugsy     | Flips things on with a happy little fizz      |
| #009 | Peeplet    | Peeks at every number in the garden           |
| #010 | Glowmoth   | Glows softly wherever a lamp is on            |
| #011 | Rackoon    | Keeps every little box humming in its rack    |
| #012 | Wiffle     | Listens for every little signal in the air    |
| #013 | Tockle     | Counts every minute and rings right on time   |
| #014 | Rebootle   | Happy to go round and try it all again        |
| #015 | Quillow    | Writes down every little thing that happens   |
| #016 | Treekachu  | Collects stray sparks to light its star       |

## Strategy

Pick **Boberopia** when you add a dashboard (Settings, Dashboards, Add dashboard) and get a Home
view, one view per area and an Other view, all built from your devices with these cards. See
[the strategy doc](docs/strategy.md) for what it generates and its one option, `prompt`.

## Font

The cards bundle Fredoka, copyright 2016 The Fredoka Project Authors, under the
[SIL Open Font License 1.1](https://openfontlicense.org).
