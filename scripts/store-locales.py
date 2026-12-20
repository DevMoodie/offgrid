#!/usr/bin/env python3
"""Checks docs/store/locales/*.json against the stores' limits (docs/store/locales/README.md)."""
import json
import re
import sys
from pathlib import Path

LIMITS = dict(title=30, subtitle=30, keywords=100, promo=170, description=4000, playShort=80, playDescription=4000, releaseNotes=500, tagline=34, searchHeadline=48)
bad = 0
for f in sorted((Path(__file__).resolve().parents[1] / 'docs/store/locales').glob('*.json')):
    d = json.loads(f.read_text())
    errors = [f'{k}: {len(d.get(k, ""))} of {n}' for k, n in LIMITS.items() if not 0 < len(d.get(k, '')) <= n]
    errors += [f'headline {i + 1}: {len(h)}' for i, h in enumerate(d['headlines']) if not 0 < len(h) <= 34] + ([] if len(d['headlines']) == 6 else ['not 6 headlines'])
    errors += [f'{k} is missing' for k in ('mapCredit', 'plan') if not d.get(k)]
    if not d['title'].startswith('Offgrid: '):
        errors.append('title must start with "Offgrid: "')
    if re.search(r',\s', d['keywords']):
        errors.append('space after a comma in keywords')
    if re.search(r'carplay', json.dumps(d), re.I):
        errors.append('CarPlay is not in our build')
    if re.search(r'apple', d['playDescription'], re.I):
        errors.append('Apple is named on Google Play')
    bad += len(errors)
    print(f.stem, '; '.join(errors) or 'ok', {k: len(d.get(k, '')) for k in ('title', 'subtitle', 'keywords', 'description', 'playDescription')})
sys.exit(bool(bad))
