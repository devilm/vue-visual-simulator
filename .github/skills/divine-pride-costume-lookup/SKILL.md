---
name: divine-pride-costume-lookup
description: Look up Ragnarok Online costume items on Divine Pride and fill their item ID, equipment location, and viewID in src/db/items.json.
---

# Divine Pride Costume Lookup

When the user provides one or more costume names, look up each item on [Divine Pride](https://www.divine-pride.net/) and update or add its entry in `src/db/items.json`, as requested.

## Lookup procedure

1. Before searching, set the Divine Pride server to `thRO`, its Server Language to `Thai`, and the UI Language to `Thai`. Search using the costume name provided by the user and confirm the result is the same item; do not rely on a similar name alone.
2. From the item page, record its item ID.
3. Read the item's `Location` and map each costume equipment location to the existing JSON boolean field:
   - Top Headgear (Costume) → `"top": true`
   - Middle Headgear (Costume) → `"mid": true`
   - Lower Headgear (Costume) → `"bot": true`
   - Garment (Costume) → `"garment": true`
   An item may have more than one applicable location; preserve all applicable flags.
4. In the page's `Preview` section, use the number shown as `Accessory sprite/class ID` for `viewID`. If that label is not present and the page instead shows `Equipment effect: N`, use `N` as `viewID`. Do not confuse either value with the item's item ID.
5. Find the matching object in `src/db/items.json`. If it exists, update its `id`, applicable location flags, and `viewID`, preserving its name and all unrelated properties and formatting. If it does not exist and the user asked to add it, append a new object using the same JSON field conventions. Do not change other entries.
6. For each item with a verified nonzero `viewID` and a headgear location (`top`, `mid`, or `bot`), add its sprite mapping to `src/db/headgearSprites.json`, keyed by the string form of `viewID`. Use the existing four-element array format: `[male, female, male doram, female doram]`; use `null` for variants that are not available. For a garment item, add its mapping to `src/db/garmentSprites.json`, keyed by `viewID`, using the existing robe-folder string format. Preserve existing mappings and do not add duplicate keys. Use the actual asset stem/folder from a verified source and existing project conventions; do not guess missing asset names.

## Accuracy and reporting

- Use the values shown on Divine Pride; never infer an ID, location, or `viewID`.
- If no exact match is found, add the requested item to `src/db/items.json` with `id: 0` and `viewID: 0`, omit unverified location flags, and report that Divine Pride had no exact match. Do not add a sprite mapping for an item without a verified nonzero `viewID` and location. Do not treat a similar item as an exact match.
- If an exact match exists but a required value or asset mapping cannot be verified, stop and ask the user how to proceed rather than guessing.
- After making changes, report each costume's item ID, location flag(s), `viewID`, and Divine Pride page link. Clearly identify any item that could not be completed.
