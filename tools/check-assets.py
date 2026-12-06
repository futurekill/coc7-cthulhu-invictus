#!/usr/bin/env python3
"""Fail when a pack source, script, style or template points to a module file that is not in the checkout.
Run from the module root: python3 tools/check-assets.py"""
import glob, json, os, re, sys

MOD = json.load(open('module.json'))['id']
PAT = re.compile(rf'modules/{re.escape(MOD)}/([A-Za-z0-9_./-]+\.(?:webp|png|jpg|jpeg|svg|ogg|mp3|woff2|json|hbs|css))')
files = (glob.glob('packs/*/_source/*.json') + glob.glob('scripts/**/*.js', recursive=True)
         + glob.glob('styles/**/*.css', recursive=True) + glob.glob('templates/**/*.hbs', recursive=True))
missing = {}
for f in files:
    for p in PAT.findall(open(f, encoding='utf-8').read()):
        if '${' not in p and not os.path.exists(p):
            missing.setdefault(p, f)
for p, f in sorted(missing.items()):
    print(f'missing: {p} (first used in {f})')
print(f'checked {len(files)} files, {len(missing)} missing')
sys.exit(1 if missing else 0)
