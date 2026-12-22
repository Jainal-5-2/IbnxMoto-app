import json
from collections import defaultdict
from pathlib import Path

INPUT_FILE = "../src/data/problems.json"
OUTPUT_DIR = Path("problems_by_bike")


def split_problems():
    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        problems = json.load(f)

    grouped = defaultdict(list)
    for problem in problems:
        bike_ids = problem.get("motorcycleIds", [])
        if not bike_ids:
            grouped["unassigned"].append(problem)
        else:
            for bike_id in bike_ids:
                grouped[bike_id].append(problem)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for bike_id, items in sorted(grouped.items()):
        out_path = OUTPUT_DIR / f"{bike_id}.json"
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)
        print(f"Wrote {len(items):>2} problems -> {out_path}")


if __name__ == "__main__":
    split_problems()