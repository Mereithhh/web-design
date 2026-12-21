"""Build the public gallery and installable artifacts from tracked skill files."""
from hashlib import sha256
import json
from pathlib import Path
import shutil
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "web-design"
SITE = ROOT / ".site"
TOOLS = ROOT / "tools" / "site"
sys.path.insert(0, str(SKILL / "scripts"))
import studies


def package():
    paths = subprocess.check_output(
        ["git", "ls-files", "-z", "--", "."], cwd=SKILL
    ).decode().strip("\0").split("\0")
    if "SKILL.md" not in paths:
        raise ValueError("Stage the skill in Git before building")
    archive = SITE / "web-design.zip"
    with zipfile.ZipFile(archive, "w") as z:
        for name in sorted(paths):
            path = SKILL / name
            if not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(SKILL):
                raise ValueError(name)
            info = zipfile.ZipInfo(name)
            info.external_attr = 0o100644 << 16
            z.writestr(info, path.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
            if name.startswith("assets/studies/"):
                public = SITE / path.relative_to(studies.ROOT)
                public.parent.mkdir(exist_ok=True, parents=True)
                shutil.copyfile(path, public)
    description = next(line.removeprefix("description: ") for line in
                       (SKILL / "SKILL.md").read_text(encoding="utf-8").splitlines()
                       if line.startswith("description: "))
    digest = sha256(archive.read_bytes()).hexdigest()
    index = {
        "$schema": "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
        "skills": [{"name": "web-design", "description": description,
                    "type": "archive", "url": f"/web-design.zip?v={digest[:12]}",
                    "digest": "sha256:" + digest}]
    }
    discovery = SITE / ".well-known" / "agent-skills"
    discovery.mkdir(parents=True)
    (discovery / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (SITE / "web-design.zip.sha256").write_text(f"{digest}  web-design.zip\n", encoding="ascii")
    print(f"{len(paths)} files • {digest}")


def gallery():
    offline, count, previews = studies.build()
    print(f"{count} studies • {previews} previews")
    (SITE / "gallery.html").write_text(offline, encoding="utf-8")
    for name in ("install.css", "install.js", "icon.svg", "404.html", "_headers"):
        shutil.copyfile(TOOLS / name, SITE / name)
    path = SITE / "index.html"
    page = path.read_text(encoding="utf-8")
    replacements = {
        "<title>网页设计样本集 · 设计原则与交互</title>": f"""<title>Web Design · 网页设计样本集 by Mereith</title>
<meta name="description" content="{count} 个可交互网页样例，切换桌面与手机，比较同一任务的不同设计。可安装到 Codex、Claude Code 和 Cursor。">
<meta property="og:title" content="Web Design · 网页设计样本集">
<meta property="og:description" content="Mereith 精选的 {count} 个交互样例与可安装的网页设计技能。">
<meta property="og:image" content="https://web-design.mereith.dev/preview/grove.webp">
<link rel="icon" href="/icon.svg" type="image/svg+xml">""",
        "</style>": '</style>\n<link rel="stylesheet" href="/install.css">',
        "<span>FORM STUDIES</span>": "<span>Web Design</span><small>by Mereith</small>",
        "设计原则</button></nav>": """设计原则</button>
<a href="https://github.com/Mereithhh/web-design" target="_blank" rel="noopener">GitHub ↗</a>
<button id="showInstall" aria-haspopup="dialog">安装 Skill<b aria-hidden="true">↓</b></button></nav>""",
        "<footer>": "<footer><span>",
        "</footer>": """</span><nav><a href="/gallery.html" download>下载离线样本 ↓</a>
<a href="/web-design.zip" download>下载技能包 ↓</a>
<a href="https://github.com/Mereithhh/web-design#参考与署名">参考与署名 ↗</a></nav></footer>""",
        "</html>": (TOOLS / "install.html").read_text(encoding="utf-8") + "</html>",
    }
    for original, replacement in replacements.items():
        if page.count(original) != 1:
            raise ValueError(f"Expected a single gallery insertion point: {original}")
        page = page.replace(original, replacement)
    # A returning visitor may still have scripts from an earlier catalog in cache.
    # Version only the online links, leaving offline HTML and direct URLs intact.
    for asset in ("catalog.js", "motion-picks.js", "gallery.js", "base.css",
                  "/install.css", "install.js", "/web-design.zip"):
        suffix = sha256((SITE / asset.lstrip("/")).read_bytes()).hexdigest()[:12]
        page = page.replace(f'"{asset}"', f'"{asset}?v={suffix}"')
    path.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir()
    package()
    gallery()
