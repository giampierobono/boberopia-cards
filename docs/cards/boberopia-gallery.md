# boberopia-gallery

Grid of `image` snapshots, each in a small brick frame with a label and its age.

![A boberopia-gallery: Hootle on top and three snapshot tiles, each with its name and age](../images/gallery.png)

The age reads `5m ago`, `3h ago` or `2d ago` and stays current on the shared clock. The grid
fills each row with as many frames as fit at the `min` width and wraps the rest, so a phone shows
one or two frames per row, a wide card shows more, and a lone frame keeps its size. Pictures load
lazily.

## Options

| Option     | Type   | Default     | Description                                                                        |
| ---------- | ------ | ----------- | ---------------------------------------------------------------------------------- |
| `title`    | string | `Snapshots` | Title line, shown as written; an empty title shows the default.                    |
| `images`   | list   | —           | Required list of images; see below.                                                |
| `min`      | string | `120px`     | Minimum width of a frame, any CSS length; the grid fits as many columns as it can. |
| `creature` | string | —           | Optional. A creature id to live on the card instead of Hootle.                     |

Each item of `images`:

| Option   | Type   | Default   | Description                                        |
| -------- | ------ | --------- | -------------------------------------------------- |
| `entity` | entity | —         | Required. An `image` entity; its picture is shown. |
| `label`  | string | entity id | Caption.                                           |

The age comes from the entity's state. A frame with no picture (the entity has none, it failed to load, or the entity is missing) reads `No data`; a picture that failed to load comes back when its address changes.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-gallery
images:
  - entity: image.example_porch_last
    label: Porch
```

```yaml
type: custom:boberopia-gallery
title: Last moments
min: 160px
images:
  - entity: image.example_last_visit
    label: visit
  - entity: image.example_last_meal
    label: meal
  - entity: image.example_bowl
```

## Tap and hold

The card has no `tap_action` or `hold_action`. A tap on a frame opens that entity's more-info dialog.

## Editor fields

`title`, `min`. `images` and `creature` are edited in YAML.

## Creature

**Hootle, #005**, lives on the card, as it does on the camera.

- **Watches the frames.** Hootle is happy while any frame shows a picture and asleep when none
  does. It stays parked on the right and does not walk.
- **Speaks only when images are offline.** With one image missing or unavailable it worries
  and says `<label>: I can't see anything`; with several it names the card
  (`<title>: I can't see anything`). With every image offline it goes grey.
- **Can be swapped.** `creature` picks another creature by id.

With reduced motion turned on in the system, the creature stays still and the frames do not
ease when pressed.
