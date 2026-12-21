"""Offline checks for the same catalog used in a fresh checkout."""
import json
from pathlib import Path
import re
import shutil
import tempfile
import unittest

import studies


class StudyGalleryTests(unittest.TestCase):
    def test_single_file_contains_every_page_and_both_previews(self):
        html, _, _ = studies.build()
        encoded = html.split('id="study-assets">', 1)[1].split("</script>", 1)[0]
        payload = json.loads(encoded)
        for author in ("three.js authors", "Liam Brummitt"):
            self.assertIn(author, html)
        ids = {p.stem for p in studies.ROOT.glob("*.html") if p.name != "index.html"}
        self.assertEqual(set(payload["pages"]), ids)
        self.assertEqual(set(payload["images"]),
                         {i + suffix for i in ids for suffix in (".webp", "-phone.webp")})
        for doc in [html, *payload["pages"].values()]:
            self.assertNotIn('href="base.css"', doc)
            self.assertNotRegex(doc, r'<script\b[^>]*\bsrc=')
            self.assertNotRegex(doc, r"""(?:src=|url\()\s*["']?(?:img|preview)/""")

    def test_motion_collection_has_valid_studies_and_unique_projects(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder) / "studies"
            shutil.copytree(studies.ROOT, root)
            catalog = root / "catalog.js"
            source = catalog.read_text(encoding="utf-8")
            start = source.index("[", source.index("const motionPicks ="))
            picks, length = json.JSONDecoder().raw_decode(source[start:])
            self.assertEqual(len(picks), 10)
            for rows, error in [([dict(picks[0], study=picks[1]["study"]), *picks[1:]], "重复使用"),
                                ([dict(picks[0], clip="../a.mp4"), *picks[1:]], "资源路径"),
                                (picks + picks[:1], "重复项目"),
                                ([dict(picks[0], study="missing"), *picks[1:]], "missing")]:
                catalog.write_text(source[:start] + json.dumps(rows) + source[start+length:],
                                   encoding="utf-8")
                with self.assertRaisesRegex(ValueError, error):
                    studies.build(root)

    def test_bad_reference_and_missing_preview_are_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder) / "studies"
            shutil.copytree(studies.ROOT, root)
            catalog = root / "catalog.js"
            source = catalog.read_text(encoding="utf-8")
            catalog.write_text(re.sub(r"(const picks\s*=\s*\[)", r'\1"missing",', source),
                               encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "missing"):
                studies.build(root)
            catalog.write_text(source, encoding="utf-8")
            next((root / "preview").glob("*-phone.webp")).unlink()
            with self.assertRaises(FileNotFoundError):
                studies.build(root)


if __name__ == "__main__":
    unittest.main()
