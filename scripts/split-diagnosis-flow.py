import json
import re
from collections import defaultdict
from pathlib import Path

INPUT_FILE = "../src/data/s.json"
OUTPUT_DIR = Path("diagnosis-flows")


def to_camel_case(name: str) -> str:
    parts = re.split(r"[^a-zA-Z0-9]+", name)
    parts = [p for p in parts if p]
    if not parts:
        return "flows"
    return parts[0].lower() + "".join(p.capitalize() for p in parts[1:])


def split_flows():
    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        flows = json.load(f)

    grouped = defaultdict(list)
    for flow in flows:
        bike_ids = flow.get("motorcycleIds", [])
        if not bike_ids:
            grouped["unassigned"].append(flow)
        else:
            for bike_id in bike_ids:
                grouped[bike_id].append(flow)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    sorted_bike_ids = sorted(grouped.keys())

    for bike_id in sorted_bike_ids:
        items = grouped[bike_id]
        out_path = OUTPUT_DIR / f"{bike_id}.json"
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)
        print(f"Wrote {len(items):>2} flows -> {out_path}")

    imports = []
    spreads = []
    for bike_id in sorted_bike_ids:
        var_name = to_camel_case(bike_id)
        imports.append(f"import {var_name} from './{bike_id}.json';")
        spreads.append(f"  ...{var_name},")

    index_content = (
        "\n".join(imports)
        + "\n\nexport const diagnosisFlows = [\n"
        + "\n".join(spreads)
        + "\n];\n"
    )

    index_path = OUTPUT_DIR / "index.ts"
    with open(index_path, "w", encoding="utf-8") as f:
        f.write(index_content)
    print(f"Wrote index -> {index_path}")


if __name__ == "__main__":
    split_flows()