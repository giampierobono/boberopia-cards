# Boberopia Clock

`custom:boberopia-clock`

A wall clock: the time with Tockle's head beside it, the date, and a free-form `body` below (the
weather, indoor lines). The body takes the markup vocabulary (`g`, `c`, `a`, `r`, `d`, `w`, the
`t-` sizes) in Boberopia colours, as plain text or a live template. While `night_entity` is `on`,
a dark full-screen night overlay shows only the time; a tap (or Enter or Space) hides it for a
minute.

## Options

| Option         | Type   | Default      | Description                                                                                              |
| -------------- | ------ | ------------ | -------------------------------------------------------------------------------------------------------- |
| `entity`       | entity |              | Optional. Tockle follows its state (grey when it is unavailable or missing); without it Tockle is happy. |
| `body`         | string |              | Markup or a template shown under the date.                                                               |
| `night_entity` | entity |              | An `input_boolean` or `binary_sensor`: the night overlay shows while it is `on`.                         |
| `time_format`  | string | `HH:mm`      | Tokens: `HH H` (24 h), `hh h` (12 h), `mm`, `A` (AM/PM), `[text]` literal.                               |
| `date_format`  | string | `ddd D MMMM` | Tokens: `dddd ddd` (weekday), `D DD`, `MMMM MMM MM M` (month), `YYYY`, `[text]` literal.                 |
| `tap_action`   | action |              | What a tap on the card does.                                                                             |
| `hold_action`  | action |              | What a hold on the card does.                                                                            |
| `creature`     | string | `tockle`     | Optional. A creature id whose head shows beside the time.                                                |

## Example

```yaml
type: custom:boberopia-clock
night_entity: input_boolean.example_night
body: |
  <div><span class="d">Out </span><span class="g">{{ state_attr('weather.example', 'temperature') }}°</span></div>
  <div><span class="d">In </span><span class="c">{{ states('sensor.example_temperature') }}°</span></div>
```

## What the head does

- **Tockle, #013**, sits beside the time.
- **Happy**, or follows `entity` when set: grey when it is unavailable or missing.
- **Never moves on its own.** The clock updates every 10 seconds and only the time and date text
  change. It pops once when its mood changes; with reduced motion turned on, it does not.
