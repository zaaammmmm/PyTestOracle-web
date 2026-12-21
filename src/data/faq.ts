export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does PyTestOracle execute my code or call an LLM?',
    answer:
      'No. PyTestOracle parses test and production files using Python 3.11+ stdlib ast and scopes changes via git diff. It never imports your modules, never runs pytest, and never makes network or LLM calls.',
  },
  {
    question: 'Why did --all or --paths not report W04, W06b, or W06c?',
    answer:
      'Rules W04, W06b, and W06c pair each test function with changed production symbols discovered from git diff. Because --all and --paths skip production diffing, those target-pairing rules only run in Git-diff mode.',
  },
  {
    question:
      'How does it handle unittest.TestCase, Hypothesis @given, custom fixtures, or helpers in conftest.py?',
    answer:
      'Unrecognized patterns and unittest.TestCase classes are marked W01 (unknown), which contributes 0.0 to OWI_min and 1.0 to OWI_max. They emit warnings without failing the CI gate. Local helper tracing resolves 1 level within the same file or class.',
  },
  {
    question: 'Why did pytest-oracle analyze 0 files in my monorepo or custom branch?',
    answer:
      'By default, PyTestOracle scans tests/**/test_*.py and tests/**/*_test.py against main, master, or develop. For custom layouts or default branch names, configure test_patterns and base_branch under [tool.pytest_oracle] in pyproject.toml.',
  },
  {
    question: 'What do exit codes 0, 1, and 2 mean?',
    answer:
      'Exit 0 means all analyzed functions have OWI_min < threshold and no boundary or negative W08 criteria are uncovered. Exit 1 means the policy gate failed. Exit 2 reports CLI usage, Git, SyntaxError, or config/YAML validation errors.',
  },
  {
    question: 'Does it support Windows, macOS, and Linux?',
    answer:
      'PyTestOracle is written for cross-platform Python 3.11+ with POSIX path normalization. CI currently verifies ubuntu-latest on Python 3.11 and 3.12; Windows and macOS CI runners are not yet automated.',
  },
];
