# Boberopia Camera

`custom:boberopia-camera`

One camera in a brick frame, with Hootle perched on the frame's top edge keeping watch. The
picture is Home Assistant's own live stream; tapping it opens the camera's more-info dialog.
Small pills on the screen show whether the camera is live, the label and the clock (with
seconds, in the time format of your profile). The camera name and its state sit under the
frame, then the optional pan/tilt pad.

## Options

| Option   | Type   | Default  | Description                                                                                |
| -------- | ------ | -------- | ------------------------------------------------------------------------------------------ |
| `entity` | string | required | The `camera.*` entity.                                                                     |
| `label`  | string | `Cam`    | The short label in the status pill, after `Live`, `Off` or `Offline`.                      |
| `aspect` | string | `16x9`   | The stream's aspect ratio, such as `16x9`, `4x3` or `56%`.                                 |
| `ptz`    | map    |          | The pan/tilt pad: `left`, `right`, `up` and `down`, each a `button.*` or `input_button.*`. |

The PTZ buttons are edited in YAML (use the code editor). A direction that is not set leaves
an empty cell; a button whose entity is missing or unavailable is disabled. Pressing one calls
`button.press` or `input_button.press`.

On a small screen, such as two cameras side by side on a phone, the label pill drops the label
first and then the status word, keeping the red dot and the clock.

## Example

```yaml
type: custom:boberopia-camera
entity: camera.example
label: Garden
aspect: 16x9
ptz:
  left: button.example_pan_left
  right: button.example_pan_right
  up: button.example_tilt_up
  down: button.example_tilt_down
```

## What Hootle does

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
