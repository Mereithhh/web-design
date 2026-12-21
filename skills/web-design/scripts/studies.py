"""校验网页样本集，可选导出无外部依赖的单文件 HTML。"""
import argparse
import base64
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1] / "assets" / "studies"


def entries(catalog, name):
    # catalog.js uses JSON arrays. Read the data without evaluating JavaScript.
    match = re.search(r"^const\s+" + name + r"\s*=\s*", catalog, re.M)
    if not match:
        raise ValueError(f"catalog.js 缺少 {name}")
    rows, _ = json.JSONDecoder().raw_decode(catalog, match.end())
    return rows


def webp(path):
    data = path.read_bytes()
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        raise ValueError(f"图片格式错误 {path.name}")
    return "data:image/webp;base64," + base64.b64encode(data).decode("ascii")


def build(root=ROOT):
    def read(name):
        return (root / name).read_text(encoding="utf-8")

    catalog = read("catalog.js")
    ids = [row[0] for row in entries(catalog, "studies")]
    if not ids or len(ids) != len(set(ids)) or any(not re.fullmatch(r"[a-z0-9-]+", key) for key in ids):
        raise ValueError("检查样例 ID 是否为空、重复或含路径字符")
    files = {p.stem for p in root.glob("*.html") if p.name != "index.html"}
    if files != set(ids):
        raise ValueError(f"页面和目录不匹配 {sorted(files ^ set(ids))}")
    for name, start in [("picks", 0), ("contrasts", 3), ("principles", 2)]:
        rows = entries(catalog, name)
        refs = rows if name == "picks" else [key for row in rows for key in row[start:]]
        missing = set(refs) - files
        if missing:
            raise ValueError(f"{name} 引用了不存在的样例 {sorted(missing)}")

    collection = entries(catalog, "motionPicks")
    if len(collection) != len({row["slug"] for row in collection}):
        raise ValueError("动效收藏含重复项目")
    for row in collection:
        if row.get("study") not in files:
            raise ValueError(f"动效收藏引用了不存在的样例 {row.get('study')}")

        for key, ext in (("clip", "mp4"), ("poster", "webp|jpg")):
            if not re.fullmatch(r"[a-z0-9/-]+\.(?:" + ext + ")", row.get(key, "")):
                raise ValueError(f"原站资源路径有误 {row['slug']} {key}")
    if len(collection) != len({row["study"] for row in collection}):
        raise ValueError("动效收藏重复使用本地案例")

    def inline(match):
        code = read(match[1]).replace("</script", r"<\/script")
        if match[1] in {"motion/three.js", "motion/matter-js.js"}:
            license_text = read(match[1][:-3] + "-LICENSE.txt")
            code = "/*!\n" + license_text + "\n*/\n" + code
        return "<script>" + code + "</script>"

    css = "<style>" + read("base.css") + "</style>"

    def page(key):
        html = read(key + ".html").replace('<link rel="stylesheet" href="base.css">', css)
        html = re.sub(r'<script src="(motion/[a-z-]+\.js)"></script>', inline, html)
        return re.sub(r"(?:img|preview)/[\w-]+\.webp\b", lambda m: webp(root / m[0]), html)

    pages = {key: page(key) for key in ids}
    images = {key + suffix: webp(root / "preview" / (key + suffix))
              for key in ids for suffix in (".webp", "-phone.webp")}
    data = json.dumps({"pages": pages, "images": images}, ensure_ascii=False, separators=(",", ":"))
    # Escape end tags in embedded pages, including their own closing script tags.
    bundle = '<script type="application/json" id="study-assets">' + data.replace("<", r"\u003c") + "</script>"
    html = page("index")
    for name in ("catalog.js", "motion-picks.js", "gallery.js"):
        tag = f'<script src="{name}"></script>'
        if html.count(tag) != 1:
            raise ValueError(f"index.html 的 {name} 入口有变")
        code = "<script>" + read(name) + "</script>"
        html = html.replace(tag, bundle + code if name == "catalog.js" else code)
    return html, len(pages), len(images)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--html", type=Path, help="写入一个新的 HTML 文件，省略则只校验")
    args = parser.parse_args()
    try:
        html, pages, images = build()
        if args.html:
            if args.html.suffix.lower() != ".html" or ROOT in args.html.resolve().parents:
                parser.error("请将 .html 文件保存在样本目录外")
            with args.html.open("x", encoding="utf-8", newline="\n") as output:
                output.write(html)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    print(f"{pages} 个样例，{images} 张预览图，引用检查通过")


if __name__ == "__main__":
    main()
