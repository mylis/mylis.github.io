# mylis.net

[mylis.net](https://mylis.net/) is a directory of four projects for game nights, karaoke and Pokémon collecting. You can also visit the homepage at [mylis.github.io](https://mylis.github.io/).

## Explore the projects

| Project | What you can do |
| --- | --- |
| [Couch Party](https://tv.mylis.net/) | Start a party game on a TV or computer and use phones as controllers. |
| [Mic Drop](https://karaoke.mylis.net/) | Queue karaoke songs from a phone and follow the lyrics on the big screen. |
| [PokeMMO Box](https://box.mylis.net/) | Import Pokémon, add tags and organize your collection. |
| [PokeMMO Screenshot Exporter](https://mylis.github.io/pokemmo_ocr/) | Extract Pokémon stats and inventory data from screenshots or videos. Developers can also use the [OCR API docs](https://api.mylis.net/docs). |

Each project runs independently. This repository contains the homepage that links to them.

## Run locally

Open [index.html](index.html) in a browser. The homepage uses plain HTML, CSS and JavaScript with local SVG illustrations and fonts. There are no dependencies to install or build steps to run.

For an HTTP preview, run the following command from the repository root with Python 3 installed, then visit [localhost:8085](http://127.0.0.1:8085/).

```sh
python -m http.server 8085 --bind 127.0.0.1
```

## Edit the homepage

- [index.html](index.html) contains the project cards, destinations and About dialog. The Screenshot Exporter card has separate links for the app and API documentation.
- [style.css](style.css) controls the card colors, responsive layout and light and dark themes.
- [site.js](site.js) handles the About dialog and saves the selected theme and layout in browser storage when available.
- [art/](art/) contains the illustrations. [mark.svg](art/mark.svg) is shared by the header, About dialog and browser tab.

After editing, check the grid and list views on a phone and a desktop. Switch themes, reload to check saved preferences, and use the keyboard to open and close the About dialog. Verify both links on the Screenshot Exporter card.

## Fonts

The bundled Nunito fonts are licensed under the [SIL Open Font License 1.1](fonts/OFL.txt).
