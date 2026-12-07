# Daily Decisions dashboard pilot

A responsive, dependency-free web interface for the WorkersCompensation.com Daily Decisions source-monitoring pilot.

## Preview locally in GitHub Codespaces

From the repository root, run:

```bash
python -m http.server 8080
```

Open the forwarded port 8080, then navigate to `/daily-decisions-dashboard/`.

## Data refresh

The monitor workflow runs `daily-decisions-monitor/build_catalog.py` after generating each report. The builder combines daily JSON reports, deduplicates candidate links, and writes `daily-decisions-dashboard/catalog.json`.

## Important limitations

- Records are candidate links discovered from configured sources, not confirmed newly issued decisions.
- Editorial verification is required before publication as a legal decision record.
- Decision dates may be missing; do not infer dates or holdings from captions or URLs.
- Source checks do not establish complete coverage. Some configured sources require manual review or return access errors.
- This is a pilot interface, not a production authenticated subscription product.
