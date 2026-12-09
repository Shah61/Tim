"""Build the globe decal from Natural Earth's public-domain ne_50m_land.geojson.
Run: python3 art/globe/map.py land.geojson GRAY_50M_SR_W.tif (requires Pillow).
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

width, height = 3072, 1536
image = Image.new("RGB", (width, height), "#225284")
mask = Image.new("L",image.size)
draw = ImageDraw.Draw(mask)

def pixel(lon, lat):
    return ((lon + 180) * width / 360, (90 - lat) * height / 180)

for feature in json.loads(Path(sys.argv[1]).read_text())["features"]:
    geometry = feature["geometry"]
    polygons = geometry["coordinates"]
    if geometry["type"] == "Polygon":
        polygons = [polygons]
    for polygon in polygons:
        for index, ring in enumerate(polygon):
            points = [pixel(*point[:2]) for point in ring]
            draw.polygon(points, fill=255 if index == 0 else 0)


# Shaded relief makes physical features visible in the engraved land tint.
terrain = Image.open(sys.argv[2]).convert("L").resize(image.size, Image.Resampling.LANCZOS)
land = ImageOps.colorize(terrain, black="#697E75", mid="#D7CBA7", white="#FFF3CE",
                        blackpoint=75, midpoint=164, whitepoint=245)
image.paste(land, mask=mask)

# Fine screen-printed graticule. The heavy dashed line is the equator.
ink = Image.new("RGBA", image.size)
grid = ImageDraw.Draw(ink)
for lon in range(-180, 180, 15):
    grid.line([pixel(lon, -90), pixel(lon, 90)], fill=(222,227,222,92), width=2)
for lat in range(-75, 90, 15):
    if lat:
        grid.line([pixel(-180,lat),pixel(180,lat)],fill=(222,227,222,92),width=2)
for lon in range(-180,180,3):
    grid.line([pixel(lon,0),pixel(lon+1.8,0)],fill=(255,193,112,230),width=3)
image.paste(ink,mask=ink.getchannel("A"))
image.save(Path(__file__).with_name("world.png"), optimize=True)
