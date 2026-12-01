# Boberopia Cards

Home Assistant cards where every device is a little creature living on its card, built in cozy
pastel bricks on top of the public `bober-core` library. This project is a work in progress.

## Cards

| Card                                                 | Creature              | What it shows                                                          |
| ---------------------------------------------------- | --------------------- | ---------------------------------------------------------------------- |
| [`boberopia-covers`](docs/cards/boberopia-covers.md) | #004 Rollipede        | Shutters as little windows with Open / Stop / Close and a position bar |
| [`boberopia-camera`](docs/cards/boberopia-camera.md) | #005 Hootle           | A live camera in a brick frame, with an optional pan/tilt pad          |
| [`boberopia-panel`](docs/cards/boberopia-panel.md)   | the device's creature | A free-form text panel with live markup and templates                  |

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

Options: `title`, `source` and `body` (plain text, markup or templates), `entity` (picks the
creature that lives on the card; none without it), `size` (`s`, `m` or `l`), `tap_action`,
`hold_action` and an optional `creature` override. See
[the card doc](docs/cards/boberopia-panel.md) for the details and an example.

## Font

The cards bundle Fredoka, copyright 2016 The Fredoka Project Authors, under the
[SIL Open Font License 1.1](https://openfontlicense.org).
