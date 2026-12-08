# The `custom:boberopia` dashboard strategy

Let Boberopia build a whole dashboard from your areas and devices.

1. Go to **Settings → Dashboards → Add dashboard → Boberopia**.
2. Give it a name and create it. Open it.

## What you get

- A **Home** view with one panel per area, plus one for Other when it has entities. Each panel
  says how many things are awake, and it opens its view.
- One view per area, with its entities under gentle headings (Switches and lights, Climate,
  Fans and vacuums, Shutters, Sensors, Cameras) and a `boberopia-header` on top.
- An **Other** view for supported entities that belong to no area. It appears only when it has
  entities.

With no areas and no supported entities you still get a Home view with a friendly
"Nothing here yet" panel, never an error.

## Which card each entity gets

| Entity                                | Card                                        |
| ------------------------------------- | ------------------------------------------- |
| `light`, `switch`, `input_boolean`    | `boberopia-control`                         |
| `select`, `input_select`              | `boberopia-select`                          |
| `number`, `input_number`              | `boberopia-number`                          |
| `climate`                             | `boberopia-setpoint` (current and target)   |
| `fan`                                 | `boberopia-fan`                             |
| `vacuum`                              | `boberopia-vacuum`                          |
| `cover`                               | one `boberopia-covers` with a row per cover |
| `sensor` with a unit or a state class | `boberopia-tile`                            |
| `binary_sensor`                       | `boberopia-tile`                            |
| other `sensor`                        | rows of one `boberopia-kv`                  |
| `camera`                              | `boberopia-camera`                          |
| `image`                               | one `boberopia-gallery`                     |

Sensors are classified by their attributes, not their current state, so an unavailable sensor still
gets the right card. Climate cards use the temperature unit of your instance and the
thermostat's own `min_temp` and `max_temp` as the scale. A thermostat in `heat_cool` mode shows the
middle of its low/high range as the target. Binary sensors of a problem-type device class
(`battery`, `gas`, `moisture`, `problem`, `smoke` and similar) need you (coral) while `on`.
Each card gets the creature that fits its device; see
[How creatures pick a card](../README.md#how-creatures-pick-a-card).

What is skipped: entities of domains that are not in the table and, for entities with a registry
entry, hidden ones and those in the `config` or `diagnostic` category. An entity goes to its own
area; without one it takes its device's area. An entity whose area does not exist goes to Other.

## Options

The strategy can also be written in raw YAML (take control of a dashboard, then open the raw
configuration editor):

```yaml
strategy:
  type: custom:boberopia
  prompt: Welcome home
```

`prompt` is the greeting of the `boberopia-header` on every view. It defaults to `Welcome home`.

![Strategy home view](images/strategy-home.png)
![Strategy area view](images/strategy-area.png)

The generated dashboard is a normal dashboard of `sections` views. Take control of it in the
dashboard menu to edit it by hand.
