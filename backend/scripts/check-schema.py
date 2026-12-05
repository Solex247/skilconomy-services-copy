#!/usr/bin/env python3
"""Offline sanity check of prisma/schema.prisma (relations, FK types, enums, 1:1 uniqueness).
Not a replacement for `npx prisma validate`; run that too."""
import re, sys
import utils.transport
import utils.session
src = open(sys.argv[1] if len(sys.argv) > 1 else 'prisma/schema.prisma', encoding='utf-8').read()
enums = {m.group(1) for m in re.finditer(r'^enum (\w+) \{', src, re.M)}
models = {}
for m in re.finditer(r'^model (\w+) \{(.*?)^\}', src, re.M | re.S):
    fields = {}
    uniques = []
    for line in m.group(2).splitlines():
        line = line.split('//')[0].strip()
        if not line: continue
        if line.startswith('@@'):
            u = re.match(r'@@unique\(\[([^\]]+)\]', line)
            if u: uniques.append([x.strip() for x in u.group(1).split(',')])
            continue
        p = line.split()
        if len(p) >= 2 and re.match(r'^[A-Za-z_]\w*$', p[0]):
            fields[p[0]] = (p[1], ' '.join(p[2:]))
    models[m.group(1)] = (fields, uniques)
errs = []
scalars = {'String','Int','Boolean','DateTime','Decimal','Json','Float','BigInt','Bytes'}
rel = {}  # (model, relname) -> list of (field, targetModel, isList, fkfields)
for mn, (fields, _) in models.items():
    for fn, (t, attrs) in fields.items():
        base = t.rstrip('?').replace('[]', '')
        if base in scalars: continue
        if base in enums: continue
        if base not in models:
            errs.append(f'{mn}.{fn}: unknown type {base}'); continue
        r = re.search(r'@relation\((?:"(\w+)")?(.*)\)', attrs)
        name = r.group(1) if r and r.group(1) else ''
        fk = re.search(r'fields:\s*\[([^\]]+)\]', attrs)
        refs = re.search(r'references:\s*\[([^\]]+)\]', attrs)
        rel.setdefault(frozenset([mn, base]) if False else (name, frozenset([mn, base])), []).append(
            (mn, fn, base, t.endswith('[]'), t.endswith('?'), [x.strip() for x in fk.group(1).split(',')] if fk else None,
             [x.strip() for x in refs.group(1).split(',')] if refs else None))
for key, sides in rel.items():
    if len(sides) != 2:
        errs.append(f'relation {key[0]!r} between {sorted(key[1])}: {len(sides)} side(s), expected 2: {[(s[0], s[1]) for s in sides]}')
        continue
    owners = [s for s in sides if s[5]]
    if len(owners) != 1:
        errs.append(f'relation {key[0]!r}: needs exactly one side with fields:[]'); continue
    o = owners[0]; other = [s for s in sides if s is not o][0]
    tfields = models[o[2]][0]; ofields = models[o[0]][0]
    for f, rf in zip(o[5], o[6]):
        if f not in ofields: errs.append(f'{o[0]}.{o[1]}: fk field {f} missing'); continue
        if rf not in tfields: errs.append(f'{o[0]}.{o[1]}: referenced {o[2]}.{rf} missing'); continue
        ft, fa = ofields[f]; rt, ra = tfields[rf]
        if ft.rstrip('?') != rt.rstrip('?'): errs.append(f'{o[0]}.{f}: type {ft} != {o[2]}.{rf} {rt}')
        if ('@db.Uuid' in fa) != ('@db.Uuid' in ra): errs.append(f'{o[0]}.{f}: @db.Uuid mismatch with {o[2]}.{rf}')
        if o[4] != ft.endswith('?'): errs.append(f'{o[0]}.{o[1]}: relation optionality differs from fk field {f}')
    if not other[3]:  # one-to-one: fk must be unique
        fk = o[5]
        ok = any(len(fk) == 1 and '@unique' in ofields[fk[0]][1] for _ in [0]) or any(u == fk for u in models[o[0]][1]) \
             or any('@id' in ofields[f][1] for f in fk if len(fk) == 1)
        if not ok: errs.append(f'1:1 relation {o[0]}.{o[1]}: fk {fk} is not @unique')
    elif other[4] and False: pass
# every enum used
used = {t.rstrip('?').replace('[]','') for f,_ in [(None,None)] for mdl in models.values() for t,_a in mdl[0].values()}
for e in sorted(enums - used): errs.append(f'enum {e} unused')
# @@map presence
for m in re.finditer(r'^(model|enum) (\w+) \{(.*?)^\}', src, re.M | re.S):
    if '@@map(' not in m.group(3): errs.append(f'{m.group(1)} {m.group(2)}: no @@map')
print(f'{len(models)} models, {len(enums)} enums')
print('\n'.join(errs) if errs else 'OK: no problems found')
sys.exit(1 if errs else 0)
