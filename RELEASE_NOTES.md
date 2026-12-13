# Winter Duo v0.12.0 — Shared Work & Personal Pay

Experimental two-player online co-op for My Winter Car on Windows. One player hosts the campaign and the guest joins with a temporary copy. No VPN or port forwarding required.

## New in this release

- Press F3 to compare Futufon shifts and packages, taxi fares, sewage calls, kilju sales and wood orders.
- Use Left and Right to select a job and Enter to claim or release it.
- Matching factory paychecks are split by validated package counts. A 3-to-1 split of 1,000 mk gives the host 750 mk and the guest 250 mk.

## Also included

- Host and Guest launcher, automatic campaign transfer and guest save recovery
- Remote player movement, in-game chat and supported vehicle and Rivett updates
- Selected shop, repair, banking, inspection and police status updates
- Traffic and NPC movement, towing, tractor equipment and log splitter visuals
- Cached seat and driver checks, bounded network updates and optional local timing reports

## Getting started

Download WinterDuo-0.12.zip from the release assets. Extract it and read README.md. Both players need matching game builds and BepInEx 5 x64. The host must deploy the included repository relay.cjs with /sync12 support. Older relays need updating.

Back up both saves and use a test campaign. Only the host saves. Job claims coordinate players but do not enforce exclusive access. Some native actions and payments remain local. Unmatched deposits can leave duplicate pay. Automated relay and wage tests passed. Live two-player gameplay and bank adjustments remain unverified.
