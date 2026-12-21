export interface OracleRule {
  id: string;
  type: string;
  weight: string;
  catches: string;
  weakExample: string;
  strongExample: string;
}

export const ORACLE_RULES: OracleRule[] = [
  {
    id: 'W01',
    type: 'Binary',
    weight: '[70, 70]',
    catches:
      'No oracle (assert, pytest.raises/warns, *.assert_*(), or conditional pytest.fail)',
    weakExample: 'discount(100)',
    strongExample: 'assert discount(100) == 90',
  },
  {
    id: 'W02',
    type: 'Proportional',
    weight: '[65, 65]',
    catches:
      'Truthy constant, non-empty tuple assert (cond, msg), or identical literal compare',
    weakExample: 'assert (x == 1, "err")',
    strongExample: 'assert x == 1, "err"',
  },
  {
    id: 'W03',
    type: 'Proportional',
    weight: '[25, 30]',
    catches:
      'Shallow check (is not None, isinstance, len(x) > 0, bare var, broad raises(Exception))',
    weakExample: 'assert res is not None',
    strongExample: 'assert res == 90',
  },
  {
    id: 'W04',
    type: 'Binary',
    weight: '[40, 40]',
    catches:
      'Changed production target called without verifying its return value or state',
    weakExample: 'res = discount(100); assert 1 + 1 == 2',
    strongExample: 'assert res == 90',
  },
  {
    id: 'W05',
    type: 'Proportional',
    weight: '[35, 35]',
    catches: 'Tautological comparison (ast.dump(left) == ast.dump(right))',
    weakExample: 'assert discount(100) == discount(100)',
    strongExample: 'assert discount(100) == 90',
  },
  {
    id: 'W06a/b/c',
    type: 'Binary subrules',
    weight: '[50/50/30, 50]',
    catches:
      'Uncalled mock.assert_called*, patching the changed target itself, or mock-only on non-void target',
    weakExample: 'mock.save.assert_called_once',
    strongExample: 'mock.save.assert_called_once()',
  },
  {
    id: 'W07',
    type: 'Proportional',
    weight: '[65, 65]',
    catches:
      'Oracle inside try/except without re-raise or inside contextlib.suppress',
    weakExample: 'try: assert x == 1 / except Exception: pass',
    strongExample: 'Remove try or re-raise AssertionError',
  },
  {
    id: 'W08',
    type: 'Suite-level',
    weight: 'Non-OWI',
    catches:
      'Uncovered boundary/negative criteria in Spec-Driven mode (skipped in Zero-Config)',
    weakExample: 'Missing pytest.raises for negative criterion',
    strongExample: 'Add linked test with @pytest.mark.criteria',
  },
];

export const ENGINE_PILLARS = [
  {
    tag: '// ast-only',
    title: 'Zero target execution',
    body: 'Parses Python with stdlib ast.parse. Never imports target modules or executes top-level code (verified against trap_zero_exec.py).',
  },
  {
    tag: '// git-diff',
    title: 'Deterministic diff scoping',
    body: 'Resolves merge-base against main, master, or develop and forces -c diff.mnemonicPrefix=false and -c core.quotepath=false.',
  },
  {
    tag: '// owi-interval',
    title: 'Interval scoring [min, max]',
    body: 'Separates certain AST violations (OWI_min) from static ambiguity (unknown contributes to OWI_max) so heuristic gaps warn instead of blocking CI.',
  },
  {
    tag: '// dedup',
    title: 'Per-node deduplication',
    body: 'Caps the W06 family at 50, applies W07 > W02 > W06 > W05 > W03 per AST node_key, and zeroes W04 when W01 fires.',
  },
  {
    tag: '// w08-suite',
    title: 'Full-suite W08 coverage',
    body: 'Scans the full test suite (test_patterns) for W08 criteria so unchanged passing tests are never flagged uncovered in PR diffs.',
  },
  {
    tag: '// lazy-import',
    title: 'Lean startup path',
    body: 'Lazy-imports PyYAML and Pydantic only when criteria.yaml exists, and loads Rich only when rendering --format rich.',
  },
];
