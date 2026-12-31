# Braven Pulse 1.3.7 — historical release notes (latest release: v1.9.1; see [RELEASE-1.9.1.md](./RELEASE-1.9.1.md) and the latest app [`Braven_Pulse_v1.9.1.html`](../Braven_Pulse_v1.9.1.html))

This independent demo uses synthetic records only. The HTML includes Inter with its license and the supplied Braven logo. It no longer loads remote fonts or a CSS framework.

## Changes

- Larger field labels, headings, tables and buttons across all four screens.
- Four labeled navigation buttons in a two-column grid on narrow screens.
- Numbered intake guidance, a shorter save action and a jump to the selected Fellow’s details.
- Visible keyboard focus, a keyboard-accessible CSV picker and Escape to dismiss the reset dialog.

## Checks

The Node test suite passed 20 core tests and 29 static checks. The inline script also generated all four views with a simulated document. These checks do not establish browser layout quality, accessibility conformance or staff usability.

## Browser review checklist

1. Open the saved HTML with the network disconnected. Check that the logo, text and eight seed records load.
2. Test all four destinations at 320, 768 and 1360 pixels and with text enlarged to 200%. Check for clipped labels or horizontal scrolling.
3. Load a sample note, inspect missing fields, save the reviewed profile and verify the selected queue record. Repeat to check duplicate handling.
4. Edit a draft, approve it and record an outcome. Confirm that no message leaves the browser.
5. Compare aggregate and staff exports. Inspect small-group suppression and verify any rules changes using synthetic examples.
6. Navigate by keyboard. Open Reset demo, cancel with Escape and confirm that focus returns to the trigger.
