import requests
import os
import json
import re

from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from PIL import Image
from io import BytesIO

OUTPUT = "motorcycle_candidates"
os.makedirs(OUTPUT, exist_ok=True)

MOTORCYCLES = {
    "honda-click-125i-ph": "https://www.zigwheels.ph/new-motorcycles/honda/click-125i/images",
    "honda-general": "https://www.motoxpress.ph/",
    "yamaha-mio-i-125": "https://www.zigwheels.ph/new-motorcycles/yamaha/mio-i-125/images",
    "yamaha-aerox-155": "https://www.zigwheels.ph/new-motorcycles/yamaha/aerox-155/images",
    "yamaha-general": "https://www.motoxpress.ph/",
    "suzuki-raider-r150-fi": "https://www.zigwheels.ph/new-motorcycles/suzuki/raider-r150-fi/images",
    "suzuki-burgman-street": "https://www.zigwheels.ph/new-motorcycles/suzuki/burgman-street/images",
    "kawasaki-rouser-ns125-fi": "https://www.zigwheels.ph/new-motorcycles/kawasaki/rouser-ns125fi/images",
    "kawasaki-barako-ii": "https://www.zigwheels.ph/new-motorcycles/kawasaki/barako-ii/images",
}

session = requests.Session()

session.headers.update({
    "User-Agent": (
        "Mozilla/5.0 (X11; Linux x86_64) "
        "AppleWebKit/537.36 Chrome/120 Safari/537.36"
    )
})

manifest = {}


def collect_images(page_url):
    response = session.get(page_url, timeout=30)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "html.parser")

    images = set()

    # Open Graph image
    og = soup.find("meta", property="og:image")
    if og and og.get("content"):
        images.add(urljoin(page_url, og["content"]))

    # Image tags
    for img in soup.find_all("img"):
        for attr in ["src", "data-src", "data-original"]:
            value = img.get(attr)

            if value:
                images.add(urljoin(page_url, value))

        srcset = img.get("srcset")

        if srcset:
            for item in srcset.split(","):
                url = item.strip().split(" ")[0]
                images.add(urljoin(page_url, url))

    # Gallery links
    for anchor in soup.find_all("a", href=True):
        href = anchor["href"]

        if re.search(r"\.(jpg|jpeg|png|webp)(\?|$)", href, re.I):
            images.add(urljoin(page_url, href))

    return list(images)


def download_candidate(url, folder, index):
    try:
        response = session.get(url, timeout=30)
        response.raise_for_status()

        image = Image.open(BytesIO(response.content))
        image = image.convert("RGB")

        width, height = image.size

        if width < 500 or height < 300:
            return None

        filename = f"{index:02d}.jpg"
        path = os.path.join(folder, filename)

        image.save(path, "JPEG", quality=92)

        return {
            "filename": filename,
            "url": url,
            "width": width,
            "height": height,
            "aspect_ratio": round(width / height, 2)
        }

    except Exception:
        return None


for motorcycle_id, page_url in MOTORCYCLES.items():

    print(f"\nCollecting {motorcycle_id}")

    folder = os.path.join(OUTPUT, motorcycle_id)
    os.makedirs(folder, exist_ok=True)

    try:
        urls = collect_images(page_url)

        results = []

        for url in urls:
            result = download_candidate(
                url,
                folder,
                len(results) + 1
            )

            if result:
                results.append(result)

            if len(results) >= 15:
                break

        manifest[motorcycle_id] = {
            "source_page": page_url,
            "images": results
        }

        print(f"Downloaded {len(results)} candidates")

    except Exception as error:
        print(f"Failed: {error}")

        manifest[motorcycle_id] = {
            "source_page": page_url,
            "error": str(error),
            "images": []
        }


with open(
    os.path.join(OUTPUT, "manifest.json"),
    "w",
    encoding="utf-8"
) as file:
    json.dump(manifest, file, indent=2)

print("\nFinished!")