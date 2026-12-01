# Boberopia Gallery

`custom:boberopia-gallery`

A grid of snapshot images (`image.*` entities), each in a small brick frame with its label and
how long ago it was taken (`5m ago`, `3h ago`, `2d ago`). The grid wraps to fit the card, so a
phone shows one or two frames per row and a wide card shows more. Pictures load lazily. Tapping
a frame opens that image's more-info dialog. The ages stay current on the shared clock.

## Options

| Option     | Type   | Default     | Description                                                             |
| ---------- | ------ | ----------- | ----------------------------------------------------------------------- |
| `title`    | string | `Snapshots` | The title, shown as written; an empty title shows the default.          |
| `images`   | list   | required    | The images: each takes `entity` (an `image.*`) and an optional `label`. |
| `min`      | string | `120px`     | The smallest width of a frame, as CSS; the grid fits as many as it can. |
| `creature` | string |             | Optional. A creature id to live on the card instead of Hootle.          |

The images are edited in YAML (use the code editor). A frame without a label shows its entity
id. A frame with no picture (the entity has none, it failed to load, or the entity is missing)
reads `No data`; a picture that failed to load comes back when its address changes.

## Example

```yaml
type: custom:boberopia-gallery
title: Last moments
images:
  - entity: image.example_last_visit
    label: visit
  - entity: image.example_last_meal
    label: meal
  - entity: image.example_bowl
```

## What the creatures do

- **Hootle lives on the card.** It is happy while any frame shows a picture and asleep when
  none does. It stays parked on the right and does not walk.
- **Speaks only when images are offline.** With one image missing or unavailable it worries
  and says `<label>: I can't see anything`; with several it counts them
  (`2 images: I can't see anything`). With every image offline it goes grey.
- **Can be swapped.** `creature` picks another creature by id.

With reduced motion turned on in the system, the creature stays still and the frames do not
ease when pressed.
