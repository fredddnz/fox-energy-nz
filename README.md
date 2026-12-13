# FOX Energy NZ

**What stays on during a power cut?** Switch the same street between grid power and battery backup, then explore the questions a household or business would need to answer.

**[Try the backup demo](https://fredddnz.github.io/fox-energy-nz/#backup)** · [Home enquiry](https://fredddnz.github.io/fox-energy-nz/) · [Business enquiry](https://fredddnz.github.io/fox-energy-nz/business/)

**My role** · [Fucheng Zheng](https://github.com/fredddnz) · Interactive website prototype  
I designed two enquiry paths and used AI-assisted development to build the shared interaction. A household can choose what it wants to keep running. A business can describe its site, peak demand priorities and metering information.

| Grid on | Power cut |
| --- | --- |
| [![Illustration of the street with grid power](assets/neighbourhood-grid.webp)](https://fredddnz.github.io/fox-energy-nz/) | [![Illustration of the street during an outage](assets/neighbourhood-blackout.webp)](https://fredddnz.github.io/fox-energy-nz/#backup) |

## Try the prototype

1. Select **Grid on** and **Power cut**. Watch the street, battery status and power flow change together. The illustration shows selected circuits on backup.
2. Choose **Use sample details**, then **Preview enquiry**. Compare that summary with **Preview site enquiry** on the business page.

The [shared JavaScript](assets/site.js) updates both sets of controls, respects reduced motion and keeps the enquiry in the current tab. The prototype sends no leads and produces no quote or site-specific sizing.

## Run locally

Serve the repository root with a static web server. For example, with Python installed, run the following command and open [the local site](http://localhost:8000/).

```sh
python -m http.server 8000
```

The two pages are `index.html` and `business/index.html`. Shared styles, JavaScript, fonts, and images are in `assets/`.

## Credits

- The neighbourhood scenes were generated for this prototype.
- Product images are from Fox ESS datasheets. [Power Cube PQ1](https://au.fox-ess.com/Public/Uploads/uploadfile/files/20261014/ENPowerCubePQ1EQ5500datasheetAU20261013.pdf) and [Power Beast](https://au.fox-ess.com/Public/Uploads/uploadfile/files/20260923/ENAUPowerBeastH3PlusCQ7DatasheetV1.220260914.pdf).
- The font licences are included in the repository. [Barlow Condensed](assets/barlow-OFL.txt) and [DM Sans](assets/dm-sans-OFL.txt).
