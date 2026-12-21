export interface InstallTab {
  id: string;
  label: string;
  filename: string;
  note: string;
  code: string;
}

export const INSTALL_TABS: InstallTab[] = [
  {
    id: 'cli-install',
    label: 'CLI Install',
    filename: 'terminal · Python >= 3.11 + git',
    note: 'Install directly from the pinned v0.1.0 GitHub release tag.',
    code: `# Isolated global CLI (recommended)
pipx install git+https://github.com/zaaammmmm/PyTestOracle.git@v0.1.0

# Or inside a project virtualenv
pip install git+https://github.com/zaaammmmm/PyTestOracle.git@v0.1.0

# Verify installation
pytest-oracle --version`,
  },
  {
    id: 'cli-usage',
    label: 'CLI Usage',
    filename: 'terminal · day-to-day commands',
    note: 'Run with zero arguments inside any Git repo, or scope explicitly.',
    code: `pytest-oracle                                   # analyze changed/untracked tests vs main/master/develop
pytest-oracle --all                             # scan all matching tests without git diff
pytest-oracle --paths tests/test_billing.py     # explicit file or directory
pytest-oracle --cached                          # staged changes only (pre-commit)
pytest-oracle --base origin/main                # custom git base ref
pytest-oracle --criteria criteria.yaml          # enable spec-driven W08 coverage
pytest-oracle --threshold 50                    # gate threshold (0-100)
pytest-oracle --format sarif --output results.sarif`,
  },
  {
    id: 'pre-commit',
    label: 'Pre-commit',
    filename: '.pre-commit-config.yaml',
    note: 'Runs pytest-oracle --cached on staged test files as defined in .pre-commit-hooks.yaml.',
    code: `repos:
  - repo: https://github.com/zaaammmmm/PyTestOracle
    rev: v0.1.0
    hooks:
      - id: pytest-oracle`,
  },
  {
    id: 'github-actions',
    label: 'GitHub Actions',
    filename: '.github/workflows/pytest-oracle.yml',
    note: 'Keep fetch-depth: 0 on actions/checkout@v4 so git merge-base resolves cleanly.',
    code: `name: PyTestOracle Quality Gate

on:
  pull_request:
    branches: [main, master]

permissions:
  contents: read
  security-events: write

jobs:
  pytest-oracle:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Install PyTestOracle
        run: pip install git+https://github.com/zaaammmmm/PyTestOracle.git@v0.1.0

      - name: Run PyTestOracle (SARIF v2.1.0)
        id: oracle
        continue-on-error: true
        run: pytest-oracle --format sarif --output results.sarif

      - name: Upload SARIF to GitHub Code Scanning
        if: always() && hashFiles('results.sarif') != ''
        uses: github/codeql-action/upload-sarif@v3
        with:
          sarif_file: results.sarif

      - name: Enforce Quality Gate
        if: steps.oracle.outcome == 'failure'
        run: exit 1`,
  },
  {
    id: 'config',
    label: 'Config',
    filename: 'pyproject.toml & criteria.yaml',
    note: 'Optional Zero-Config overrides and Spec-Driven W08 acceptance criteria.',
    code: `# pyproject.toml
[tool.pytest_oracle]
base_branch = "main"
threshold = 50
test_patterns = ["tests/**/test_*.py", "tests/**/*_test.py"]
criteria_file = "criteria.yaml"
format = "rich"

# criteria.yaml (activates Spec-Driven W08 mode)
version: 1
criteria:
  - id: AC-01
    kind: normal
    description: "10% discount on valid price"
    oracle_kind: value
    tests: ["test_discount_valid"]
  - id: AC-02
    kind: negative
    description: "Negative price raises ValueError"
    oracle_kind: exception
# Link tests via tests: [...] or @pytest.mark.criteria("AC-02")`,
  },
];

export const WALKTHROUGH_SNIPPET = `# 1. Initialize a throwaway git repo
mkdir discount-demo && cd discount-demo && git init -b main

# 2. Add a production module (src/discount.py)
mkdir -p src tests
cat <<'EOF' > src/discount.py
def apply_discount(price: float, rate: float) -> float:
    if price < 0:
        raise ValueError("price must be non-negative")
    return round(price * (1 - rate), 2)
EOF
git add src/discount.py && git commit -m "add discount"

# 3. Write a test with a silent Python tuple assertion bug
cat <<'EOF' > tests/test_discount.py
from src.discount import apply_discount

def test_discount_tuple_bug():
    assert (apply_discount(100.0, 0.1) == 90.0, "wrong total")
EOF

# 4. Run PyTestOracle - catches W02 with OWI [65.0, 65.0] and exits 1
pytest-oracle

# 5. Remove the outer parentheses around assert (...) and re-run - OWI [0.0, 0.0], exit 0`;
