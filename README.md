# FOX Energy NZ

A static website prototype for home battery backup and commercial energy storage enquiries in New Zealand. [Open the website](https://fredddnz.github.io/fox-energy-nz/).

Switch between **Grid on** and **Power cut** to see the same street in both scenarios. The home and commercial enquiry forms provide sample details and show a preview in the current browser tab.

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
