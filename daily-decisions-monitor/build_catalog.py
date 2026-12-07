#!/usr/bin/env python3
"""Build a deduplicated dashboard catalog from the monitor's daily JSON reports."""
from __future__ import annotations
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REPORTS = ROOT / "reports"
OUTPUT = ROOT.parent / "daily-decisions-dashboard" / "catalog.json"

def main():
    reports = sorted(REPORTS.glob("*.json"))
    decisions = {}
    latest = None
    for path in reports:
        try:
            report = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            continue
        report_date = report.get("report_date") or path.stem
        if latest is None or report_date > latest.get("report_date", ""):
            latest = report
        for item in report.get("new_candidates", []):
            record = dict(item)
            record["discovered_on"] = report_date
            key = record.get("id") or record.get("decision_url")
            if key:
                decisions.setdefault(key, record)
    latest = latest or {}
    catalog = {
        "generated_at": latest.get("generated_at"),
        "latest_report_date": latest.get("report_date"),
        "candidate_count": len(decisions),
        "source_checks": latest.get("source_checks", []),
        "coverage_notice": latest.get(
            "coverage_notice",
            "Pilot discovery data only. Candidate links require editorial verification."
        ),
        "decisions": sorted(
            decisions.values(),
            key=lambda x: (x.get("decision_date") or "", x.get("case_name_or_title") or ""),
            reverse=True
        )
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")
    print(f"Built dashboard catalog: {len(decisions)} unique candidate links from {len(reports)} reports.")

if __name__ == "__main__":
    main()
