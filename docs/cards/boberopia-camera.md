# boberopia-camera

Live camera in a brick frame, with status pills (Live, Off or Offline, the label and the clock), the name and state below, and an optional pan/tilt pad. The clock pill shows seconds in your Home Assistant profile's time format (24 or 12 hour); see [Numbers and dates](../../README.md#numbers-and-dates).

![A boberopia-camera: Hootle peeking over a live demo camera picture, with a Live CAM pill and the time](../images/camera.png)

The picture is Home Assistant's own live stream. Hootle perches on the frame's top edge and
keeps watch.

## Options

| Option   | Type   | Default | Description                                                                                                     |
| -------- | ------ | ------- | --------------------------------------------------------------------------------------------------------------- |
| `entity` | entity | —       | Required. A `camera` entity.                                                                                    |
| `label`  | string | `Cam`   | The short label in the status pill, after `Live`, `Off` or `Offline`.                                           |
| `aspect` | string | `16x9`  | Aspect ratio of the stream, e.g. `16x9`, `4x3` or `56%`.                                                        |
| `ptz`    | map    | none    | Pan/tilt pad. Keys `left`, `right`, `up`, `down`, each a `button.*` or `input_button.*` entity that is pressed. |

`ptz` must be a map; a direction that is not set leaves an empty cell in the pad. A button is disabled while its entity is missing or unavailable.

On a small screen, such as two cameras side by side on a phone, the label pill drops the label first and then the status word, keeping the red dot and the clock.

The card takes no `creature` option: Hootle is the camera's own creature.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-camera
entity: camera.example_porch
label: Porch
```

```yaml
type: custom:boberopia-camera
entity: camera.example_garden
label: Garden
aspect: 4x3
ptz:
  left: button.example_ptz_left
  right: button.example_ptz_right
  up: button.example_ptz_up
  down: button.example_ptz_down
```

## Tap and hold

The card has no `tap_action` or `hold_action`. A tap on the stream opens the camera's more-info dialog. The pad buttons call `button.press` or `input_button.press` on their entity. A camera that is `unavailable`, `unknown` or `off` shows no picture. A camera that is `idle` (the usual state of many integrations while the picture works) counts as live.

## Editor fields

`entity`, `label`, `aspect`. `ptz` is edited in YAML.

## Creature

**Hootle, #005**, lives on the card.

- **Perches on the frame.** Hootle sits on the frame's top edge, on the right, and never
  walks, so it never covers the picture.
- **Shows how the camera is doing.** It is happy while the camera gives a picture (streaming,
  or idle with an image), asleep when the camera is off, and grey when it is unavailable,
  missing or unknown.
- **Talks when something is wrong.** When the camera is unavailable or missing, it says so in
  a speech bubble, for example `Garage: I can't see anything`. Screen readers announce the
  bubble.
- **Dims the screen.** With no picture, the screen shows a quiet night panel: `Hootle is
napping` when the camera is off, `No picture` otherwise, with the camera's state below. The
  stream is closed until the camera comes back.

With reduced motion turned on in the system, Hootle and the red dot stay still.
