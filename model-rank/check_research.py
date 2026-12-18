"""Check research variants and verify that a partial outage cannot erase a good snapshot."""
import json
import math
from pathlib import Path
from tempfile import TemporaryDirectory

from unittest.mock import patch
import update_research as u


def snapshot():
    return json.loads(u.TARGET.read_text(encoding='utf8').removeprefix(u.PREFIX).strip().removesuffix(';'))


groups = snapshot()['groups']
assert {k for keys in u.SOURCES for k in keys} == set(groups)
for key, board in groups.items():
    rows = board['rows']
    assert board['source'].startswith('https://') and board['dateLabel'] and board['updatedAt']
    assert rows and all(r['model'] and r['agent'] and r['source'].startswith('https://') for r in rows)
    assert all(math.isfinite(r['score']) and abs(r['score'] - r['scoreRaw']) < 0.0001 for r in rows)
    assert all(-1 <= r['score'] <= 1 if key == 'spu-private' else 0 <= r['score'] <= 100 for r in rows)
    assert all(a['scoreRaw'] >= b['scoreRaw'] for a, b in zip(rows, rows[1:]))
    if key.startswith('drb'):
        assert all(0 <= r[k] <= 100 for r in rows for k in ('recall','analysis','presentation'))
    if key in ('fm13', 'fm4', 'gpqa'):
        assert len(set(r['rawModel'] for r in rows)) == len(rows)
    if key == 'aihot-science':
        assert all(0 <= r['coveragePercent'] <= 100 and '科研' in r['agent'] for r in rows)
    if key in ('fs-olympiad','fs-research','paperbanana','spu-private'):
        assert board['fixed']

with patch.object(u, 'fetch', return_value='missing router data'), patch.object(u, 'aihot', return_value=groups['aihot-science']) as backup:
    assert u.aihot_science()['aihot-science']['rows'] == groups['aihot-science']['rows']
    backup.assert_called_once_with(science=True)

maps = [{row['model']: row['scoreRaw'] for row in groups[k]['rows']} for k in ('hle','hle-reason','hle-knowledge')]
for name, overall in maps[0].items():
    assert abs(overall - (maps[1][name] + maps[2][name]) / 2) < 0.001


def fail():
    raise ValueError('simulated unavailable source')


with TemporaryDirectory() as folder:
    original = u.TARGET.read_bytes()
    u.TARGET = Path(folder) / 'research-data.js'
    u.TARGET.write_bytes(original)
    u.SOURCES = {
        ('gpqa',): fail,
        ('fm13', 'fm4'): lambda: {'fm13': groups['fm13']},
        ('sle',): lambda: {'sle': dict(groups['sle'], rows=groups['sle']['rows'][:1])},
        ('sgi',): lambda: {'sgi': dict(groups['sgi'], description='new')},
    }
    assert u.main() == 1
    updated = snapshot()
    assert updated['failed'] == ['gpqa','fm13','fm4','sle']
    assert updated['groups']['sgi']['description'] == 'new'
    for key in updated['failed']:
        assert updated['groups'][key] == groups[key]

print(f'Research checks passed: {len(groups)} boards and partial failures')
