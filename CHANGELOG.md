# Changelog

## Unreleased

- slug() collapses runs of separators and trims dashes (#2).
- slug() keeps accented letters as their plain letter (#3).
- slug() takes an optional maxLength and cuts at a word boundary (#5).
- slug() spells ß, æ, ø, ł and đ (and their capitals) as plain Latin letters (#7).
- isSlug() and unslug() added beside slug() for recognising and turning back slugs into text.
