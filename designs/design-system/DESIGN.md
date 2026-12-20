<!-- gitfri-design-system: gitfri keeps this file in step with the project's styles. Edit the rules in gitfri (Theme → Design system), or delete this line to make the file yours. -->
# Gentle Meadow

The design system for this project. Use it for every screen, page and component: the styles below by name, the components where they fit, and the rules. Don't invent new colours, sizes, fonts or shadows; if something is missing, say so instead.

## Colours

| Style | Value | In code |
| --- | --- | --- |
| `background` | #f8f8f8 | `background` |
| `foreground` | #000000db | `foreground` |

## Fonts

| Style | Value |
| --- | --- |
| `sans` | Inter Variable |

## Using it

- The same styles as W3C design tokens: `design-system/tokens.json`.
- In gitfri designs, link a style instead of copying its value: `fill: "$colors.primary"`, `gap: "$spacing.md"`, `textStyle: "body"`.
- In code, use the project's theme names (the In code column) rather than raw values.
- Agents working through the gitfri MCP get all of this with `get_design_system`.
