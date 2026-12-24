"""Exercise the standalone paper build, its shipped sample, and the two calculation kernels."""
from datetime import datetime, timezone
from decimal import Decimal
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import unittest
from unittest.mock import patch

from atlas.risk import snapshot_report


PRODUCT = Path(__file__).resolve().parents[1]
SOURCE = PRODUCT / "paper_workbench"
PAGE = PRODUCT / "preview" / "Atlas-Paper-Workbench.html"
NODE = shutil.which("node")
CHROME = shutil.which("google-chrome")


class PaperWorkbenchTests(unittest.TestCase):
    def test_downloadable_artifact_in_sandboxed_chrome(self):
        if not (NODE and CHROME):
            missing = ", ".join(name for name, binary in
                                (("Node", NODE), ("Google Chrome", CHROME)) if not binary)
            if os.environ.get("GITHUB_ACTIONS") == "true":
                self.fail(f"Required hosted paper-browser check cannot run: missing {missing}")
            self.skipTest(f"Local paper-browser check requires {missing}")
        subprocess.run([NODE, "chrome-smoke.cjs", CHROME], cwd=SOURCE, check=True, timeout=40)

    def test_missing_browser_tools_cannot_silently_skip_hosted_verification(self):
        for node, chrome, missing in ((None, "/chrome", "Node"),
                                      ("/node", None, "Google Chrome"),
                                      (None, None, "Node, Google Chrome")):
            with self.subTest(missing=missing), patch.multiple(
                    sys.modules[__name__], NODE=node, CHROME=chrome):
                for hosted, outcome in (("true", AssertionError), ("false", unittest.SkipTest)):
                    with patch.dict(os.environ, GITHUB_ACTIONS=hosted), self.assertRaisesRegex(
                            outcome, missing):
                        self.test_downloadable_artifact_in_sandboxed_chrome()

    def test_distributed_file_is_reproducible_and_has_no_network_or_external_scripts(self):
        subprocess.run([sys.executable, str(SOURCE / "build.py"), "--check"], check=True)
        page = PAGE.read_text(encoding="utf-8")
        for expected in ("default-src 'none'", "connect-src 'none'", "form-action 'none'",
                         "base-uri 'none'", "object-src 'none'", "script-src 'sha256-"):
            self.assertIn(expected, page)
        self.assertNotIn("'unsafe-inline'", page)
        self.assertNotIn("<script src=", page)

    @unittest.skipUnless(NODE, "Node.js required for browser-core replay")
    def test_node_financial_and_parser_cases(self):
        subprocess.run([NODE, "--test", "core.test.cjs", "bundle.test.cjs"], cwd=SOURCE,
                       capture_output=True, text=True, check=True)

    @unittest.skipUnless(NODE, "Node.js required for browser-core parity")
    def test_shipped_csv_matches_python_decimal_snapshot(self):
        result = subprocess.run(
            [NODE, "-e", "const c=require('./core.js'); const fs=require('node:fs');"
             "const r=c.parseCsv(fs.readFileSync('example-paper.csv','utf8'));"
             "process.stdout.write(JSON.stringify(c.analyze(r)))"],
            cwd=SOURCE, capture_output=True, check=True, text=True)
        report = json.loads(result.stdout)
        as_of = datetime(2026, 11, 27, tzinfo=timezone.utc)
        python = snapshot_report({
            "schema_version": 1, "currency": "USD", "mode": "synthetic",
            "as_of": as_of.isoformat(), "cash": "2500",
            "positions": [{"symbol": k, "quantity": "1", "price": v, "asset_type": "equity"}
                          for k, v in (("DEMO", "5000"), ("PAPER", "2500"))],
        }, now=as_of)
        self.assertEqual(report["totalCents"], Decimal(python["total_value"]) * 100)
        total = Decimal(report["totalCents"])
        self.assertEqual(report["cashCents"] / total, Decimal(python["cash_weight"]))
        self.assertEqual({p["symbol"]: p["cents"] / total for p in report["positions"]},
                         {s: Decimal(w) for s, w in python["equity_weights"].items()})
