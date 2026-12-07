# boberopia-clock

Wall-tablet clock: the time with Tockle's head beside it, the date, a free-form templated body and an optional full-screen night overlay.

![A boberopia-clock: Tockle's head beside the time in big digits, the date in blue and a demo instance line below](../images/clock.png)

Advanced card: see [data formats](../data-formats.md#boberopia-clock).

The body takes the [markup vocabulary](../../README.md#markup-vocabulary) in Boberopia colours,
as plain text or a live template: the weather, a line about indoors. While `night_entity` is
`on`, a dark full-screen overlay shows only the time.

## Options

| Option         | Type   | Default      | Description                                                                                                                                            |
| -------------- | ------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entity`       | entity | —            | Optional. Tockle follows its state (grey when it is unavailable or missing); the target of `tap_action` and `hold_action`.                             |
| `body`         | string | —            | Text or a Home Assistant template shown under the date, through the markup whitelist (see the [markup vocabulary](../../README.md#markup-vocabulary)). |
| `night_entity` | entity | —            | `input_boolean` or `binary_sensor`. While it is `on`, a full-screen overlay shows the time.                                                            |
| `time_format`  | string | `HH:mm`      | Tokens `HH H` (24 h), `hh h` (12 h), `mm`, `A` (AM/PM); `[text]` is literal.                                                                           |
| `date_format`  | string | `ddd D MMMM` | Tokens `dddd ddd` (weekday), `D DD`, `MMMM MMM MM M` (month), `YYYY`; names are English.                                                               |
| `tap_action`   | action | none         | Optional action on the clock.                                                                                                                          |
| `hold_action`  | action | none         | Optional action on a press held for 500 ms.                                                                                                            |
| `creature`     | string | `tockle`     | Optional. A creature id whose head shows beside the time.                                                                                              |

`time_format` and `date_format` must be text. Other letters in a format are tokens too; wrap fixed text in `[...]`.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-clock
time_format: HH:mm
date_format: ddd D MMMM
body: "{{ states('sensor.example_outdoor_temp') }} °C outside"
```

```yaml
type: custom:boberopia-clock
night_entity: input_boolean.example_night
body: |
  <div><span class="d">Out </span><span class="g">{{ state_attr('weather.example', 'temperature') }}°</span></div>
  <div><span class="d">In </span><span class="c">{{ states('sensor.example_temperature') }}°</span></div>
tap_action:
  action: navigate
  navigation_path: /lovelace/home
```

## Tap and hold

`tap_action` and `hold_action` apply to the clock itself and are off by default. While the night overlay is up, a tap or Enter/Space on it hides it for 60 seconds and does not reach the card below. The overlay returns when `night_entity` turns `on` again.

## Editor fields

`body`, `night_entity`, `time_format`, `date_format`. `entity`, `tap_action`, `hold_action` and `creature` are edited in YAML.

## Creature

**Tockle, #013**, sits beside the time as a head.

- **Happy**, or follows `entity` when set: asleep when it is off, grey when it is unavailable
  or missing.
- **Never moves on its own.** The clock updates every 10 seconds and only the time and date
  text change. It pops once when its mood changes; with reduced motion turned on, it does not.
- **Can be swapped.** `creature` shows another creature's head by id.
