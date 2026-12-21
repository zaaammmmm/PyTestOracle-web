export interface DemoCase {
  id: 'w01' | 'w02' | 'w03' | 'w07' | 'clean';
  tabLabel: string;
  shortRule: string;
  fileName: string;
  funcName: string;
  command: string;
  codeLines: string[];
  highlightLine: number | null; // 1-indexed line highlighted in code viewer
  severity: 'fail' | 'warn' | 'pass';
  statusLabel: 'FAIL' | 'PASS';
  exitCode: 0 | 1;
  owiMin: number;
  owiMax: number;
  findingTag: string;
  suggestion: string;
  outputs: {
    rich: string;
    json: string;
    sarif: string;
  };
}

// All outputs below were captured verbatim from `pytest-oracle 0.1.0`
// using `--paths tests/test_discount.py --format <rich|json|sarif>`.
export const DEMO_CASES: DemoCase[] = [
  {
    id: 'w01',
    tabLabel: 'W01 · No Oracle',
    shortRule: 'W01',
    fileName: 'tests/test_discount.py',
    funcName: 'test_discount_no_oracle',
    command: 'pytest-oracle --paths tests/test_discount.py',
    codeLines: [
      'from src.discount import apply_discount',
      '',
      '',
      'def test_discount_no_oracle():',
      '    apply_discount(100.0, 0.1)',
    ],
    highlightLine: 4,
    severity: 'fail',
    statusLabel: 'FAIL',
    exitCode: 1,
    owiMin: 70.0,
    owiMax: 70.0,
    findingTag: 'W01(certain)@4',
    suggestion: 'Add a specific `assert` or `with pytest.raises(...)` verifying expected behavior.',
    outputs: {
      rich: `pytest-oracle | status=FAIL | mode=zero-config | base=paths | threshold=50
                                              Analyzed Test Functions (1)                                               
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Location                 ┃ Function                ┃          OWI ┃ Findings       ┃ Suggestion                      ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ tests/test_discount.py:4 │ test_discount_no_oracle │ [70.0, 70.0] │ W01(certain)@4 │ Add a specific \`assert\` or      │
│                          │                         │              │                │ \`with pytest.raises(...)\`       │
│                          │                         │              │                │ verifying expected behavior.    │
└──────────────────────────┴─────────────────────────┴──────────────┴────────────────┴─────────────────────────────────┘
                           Criteria W08 (1)                           
┏━━━━━┳━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ ID  ┃ Kind   ┃ Status  ┃ Reason                                    ┃
┡━━━━━╇━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ W08 │ normal │ skipped │ Zero-config mode: criteria.yaml not found │
└─────┴────────┴─────────┴───────────────────────────────────────────┘`,
      json: `{
  "base_ref": "paths",
  "criteria_results": [
    {
      "id": "W08",
      "kind": "normal",
      "linked_tests": [],
      "reason": "Zero-config mode: criteria.yaml not found",
      "status": "skipped"
    }
  ],
  "exit_code": 1,
  "functions": [
    {
      "file": "tests/test_discount.py",
      "findings": [
        {
          "col_offset": 0,
          "confidence_q": 1.0,
          "end_lineno": 5,
          "file": "tests/test_discount.py",
          "func_name": "test_discount_no_oracle",
          "lineno": 4,
          "node_key": "tests/test_discount.py:4:0",
          "reason": "Test function has no assert, pytest.raises/warns, mock assert, or conditional pytest.fail",
          "rule_id": "W01",
          "status": "certain"
        }
      ],
      "func_name": "test_discount_no_oracle",
      "has_unknown": false,
      "lineno": 4,
      "owi_max": 70.0,
      "owi_min": 70.0,
      "paired_targets": []
    }
  ],
  "mode": "zero-config",
  "threshold": 50.0
}`,
      sarif: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "runs": [
    {
      "results": [
        {
          "level": "error",
          "locations": [
            {
              "physicalLocation": {
                "artifactLocation": {
                  "uri": "tests/test_discount.py"
                },
                "region": {
                  "endLine": 5,
                  "startColumn": 1,
                  "startLine": 4
                }
              }
            }
          ],
          "message": {
            "text": "[test_discount_no_oracle] Test function has no assert, pytest.raises/warns, mock assert, or conditional pytest.fail (OWI=[70.0, 70.0])"
          },
          "properties": {
            "confidence_q": 1.0,
            "func_name": "test_discount_no_oracle",
            "owi_max": 70.0,
            "owi_min": 70.0,
            "status": "certain"
          },
          "ruleId": "W01"
        }
      ],
      "tool": {
        "driver": {
          "informationUri": "https://github.com/zaaammmmm/PyTestOracle",
          "name": "PyTestOracle",
          "rules": [
            {
              "help": {
                "text": "Add a specific \`assert\` or \`with pytest.raises(...)\` verifying expected behavior."
              },
              "id": "W01",
              "name": "NoOracle",
              "shortDescription": {
                "text": "Test function has no assertion or oracle construct"
              }
            }
          ],
          "version": "0.1.0"
        }
      }
    }
  ],
  "version": "2.1.0"
}`,
    },
  },
  {
    id: 'w02',
    tabLabel: 'W02 · Tuple Bug',
    shortRule: 'W02',
    fileName: 'tests/test_discount.py',
    funcName: 'test_discount_tuple_bug',
    command: 'pytest-oracle --paths tests/test_discount.py',
    codeLines: [
      'from src.discount import apply_discount',
      '',
      '',
      'def test_discount_tuple_bug():',
      '    assert (apply_discount(100.0, 0.1) == 90.0, "wrong total")',
    ],
    highlightLine: 5,
    severity: 'fail',
    statusLabel: 'FAIL',
    exitCode: 1,
    owiMin: 65.0,
    owiMax: 65.0,
    findingTag: 'W02(certain)@5',
    suggestion: 'Remove outer parentheses around `assert (cond, msg)` and assert a real computed value.',
    outputs: {
      rich: `pytest-oracle | status=FAIL | mode=zero-config | base=paths | threshold=50
                                              Analyzed Test Functions (1)                                               
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Location                 ┃ Function                ┃          OWI ┃ Findings       ┃ Suggestion                      ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ tests/test_discount.py:4 │ test_discount_tuple_bug │ [65.0, 65.0] │ W02(certain)@5 │ Remove outer parentheses around │
│                          │                         │              │                │ \`assert (cond, msg)\` and assert │
│                          │                         │              │                │ a real computed value.          │
└──────────────────────────┴─────────────────────────┴──────────────┴────────────────┴─────────────────────────────────┘
                           Criteria W08 (1)                           
┏━━━━━┳━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ ID  ┃ Kind   ┃ Status  ┃ Reason                                    ┃
┡━━━━━╇━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ W08 │ normal │ skipped │ Zero-config mode: criteria.yaml not found │
└─────┴────────┴─────────┴───────────────────────────────────────────┘`,
      json: `{
  "base_ref": "paths",
  "criteria_results": [
    {
      "id": "W08",
      "kind": "normal",
      "linked_tests": [],
      "reason": "Zero-config mode: criteria.yaml not found",
      "status": "skipped"
    }
  ],
  "exit_code": 1,
  "functions": [
    {
      "file": "tests/test_discount.py",
      "findings": [
        {
          "col_offset": 4,
          "confidence_q": 1.0,
          "end_lineno": 5,
          "file": "tests/test_discount.py",
          "func_name": "test_discount_tuple_bug",
          "lineno": 5,
          "node_key": "tests/test_discount.py:5:4",
          "reason": "assert on a non-empty tuple is always truthy (silent pass)",
          "rule_id": "W02",
          "status": "certain"
        }
      ],
      "func_name": "test_discount_tuple_bug",
      "has_unknown": false,
      "lineno": 4,
      "owi_max": 65.0,
      "owi_min": 65.0,
      "paired_targets": []
    }
  ],
  "mode": "zero-config",
  "threshold": 50.0
}`,
      sarif: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "runs": [
    {
      "results": [
        {
          "level": "error",
          "locations": [
            {
              "physicalLocation": {
                "artifactLocation": {
                  "uri": "tests/test_discount.py"
                },
                "region": {
                  "endLine": 5,
                  "startColumn": 5,
                  "startLine": 5
                }
              }
            }
          ],
          "message": {
            "text": "[test_discount_tuple_bug] assert on a non-empty tuple is always truthy (silent pass) (OWI=[65.0, 65.0])"
          },
          "properties": {
            "confidence_q": 1.0,
            "func_name": "test_discount_tuple_bug",
            "owi_max": 65.0,
            "owi_min": 65.0,
            "status": "certain"
          },
          "ruleId": "W02"
        }
      ],
      "tool": {
        "driver": {
          "informationUri": "https://github.com/zaaammmmm/PyTestOracle",
          "name": "PyTestOracle",
          "rules": [
            {
              "help": {
                "text": "Remove outer parentheses around \`assert (cond, msg)\` and assert a real computed value."
              },
              "id": "W02",
              "name": "ConstantOrTupleAssert",
              "shortDescription": {
                "text": "Assertion evaluates a truthy constant, non-empty tuple, or identical literals"
              }
            }
          ],
          "version": "0.1.0"
        }
      }
    }
  ],
  "version": "2.1.0"
}`,
    },
  },
  {
    id: 'w03',
    tabLabel: 'W03 · Shallow Check',
    shortRule: 'W03',
    fileName: 'tests/test_discount.py',
    funcName: 'test_discount_shallow',
    command: 'pytest-oracle --paths tests/test_discount.py',
    codeLines: [
      'from src.discount import apply_discount',
      '',
      '',
      'def test_discount_shallow():',
      '    result = apply_discount(100.0, 0.1)',
      '    assert result is not None',
    ],
    highlightLine: 6,
    severity: 'warn',
    statusLabel: 'PASS',
    exitCode: 0,
    owiMin: 25.0,
    owiMax: 25.0,
    findingTag: 'W03(certain)@6',
    suggestion: 'Assert exact expected output value or specific exception type with `match=`.',
    outputs: {
      rich: `pytest-oracle | status=PASS | mode=zero-config | base=paths | threshold=50
                                              Analyzed Test Functions (1)                                               
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Location                 ┃ Function              ┃          OWI ┃ Findings       ┃ Suggestion                        ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ tests/test_discount.py:4 │ test_discount_shallow │ [25.0, 25.0] │ W03(certain)@6 │ Assert exact expected output      │
│                          │                       │              │                │ value or specific exception type  │
│                          │                       │              │                │ with \`match=\`.                    │
└──────────────────────────┴───────────────────────┴──────────────┴────────────────┴───────────────────────────────────┘
                           Criteria W08 (1)                           
┏━━━━━┳━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ ID  ┃ Kind   ┃ Status  ┃ Reason                                    ┃
┡━━━━━╇━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ W08 │ normal │ skipped │ Zero-config mode: criteria.yaml not found │
└─────┴────────┴─────────┴───────────────────────────────────────────┘`,
      json: `{
  "base_ref": "paths",
  "criteria_results": [
    {
      "id": "W08",
      "kind": "normal",
      "linked_tests": [],
      "reason": "Zero-config mode: criteria.yaml not found",
      "status": "skipped"
    }
  ],
  "exit_code": 0,
  "functions": [
    {
      "file": "tests/test_discount.py",
      "findings": [
        {
          "col_offset": 4,
          "confidence_q": 1.0,
          "end_lineno": 6,
          "file": "tests/test_discount.py",
          "func_name": "test_discount_shallow",
          "lineno": 6,
          "node_key": "tests/test_discount.py:6:4",
          "reason": "Shallow None check (\`is not None\` / \`!= None\`) does not verify value",
          "rule_id": "W03",
          "status": "certain"
        }
      ],
      "func_name": "test_discount_shallow",
      "has_unknown": false,
      "lineno": 4,
      "owi_max": 25.0,
      "owi_min": 25.0,
      "paired_targets": []
    }
  ],
  "mode": "zero-config",
  "threshold": 50.0
}`,
      sarif: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "runs": [
    {
      "results": [
        {
          "level": "warning",
          "locations": [
            {
              "physicalLocation": {
                "artifactLocation": {
                  "uri": "tests/test_discount.py"
                },
                "region": {
                  "endLine": 6,
                  "startColumn": 5,
                  "startLine": 6
                }
              }
            }
          ],
          "message": {
            "text": "[test_discount_shallow] Shallow None check (\`is not None\` / \`!= None\`) does not verify value (OWI=[25.0, 25.0])"
          },
          "properties": {
            "confidence_q": 1.0,
            "func_name": "test_discount_shallow",
            "owi_max": 25.0,
            "owi_min": 25.0,
            "status": "certain"
          },
          "ruleId": "W03"
        }
      ],
      "tool": {
        "driver": {
          "informationUri": "https://github.com/zaaammmmm/PyTestOracle",
          "name": "PyTestOracle",
          "rules": [
            {
              "help": {
                "text": "Assert exact expected output value or specific exception type with \`match=\`."
              },
              "id": "W03",
              "name": "ShallowCheck",
              "shortDescription": {
                "text": "Oracle only verifies presence, type, length, or broad Exception"
              }
            }
          ],
          "version": "0.1.0"
        }
      }
    }
  ],
  "version": "2.1.0"
}`,
    },
  },
  {
    id: 'w07',
    tabLabel: 'W07 · Swallowed Oracle',
    shortRule: 'W07',
    fileName: 'tests/test_discount.py',
    funcName: 'test_discount_swallowed',
    command: 'pytest-oracle --paths tests/test_discount.py',
    codeLines: [
      'from src.discount import apply_discount',
      '',
      '',
      'def test_discount_swallowed():',
      '    try:',
      '        assert apply_discount(100.0, 0.1) == 90.0',
      '    except Exception:',
      '        pass',
    ],
    highlightLine: 6,
    severity: 'fail',
    statusLabel: 'FAIL',
    exitCode: 1,
    owiMin: 65.0,
    owiMax: 65.0,
    findingTag: 'W07(certain)@6',
    suggestion: 'Move `assert` outside broad `try/except` or re-raise `AssertionError`.',
    outputs: {
      rich: `pytest-oracle | status=FAIL | mode=zero-config | base=paths | threshold=50
                                              Analyzed Test Functions (1)                                               
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Location                 ┃ Function                ┃          OWI ┃ Findings       ┃ Suggestion                      ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ tests/test_discount.py:4 │ test_discount_swallowed │ [65.0, 65.0] │ W07(certain)@6 │ Move \`assert\` outside broad     │
│                          │                         │              │                │ \`try/except\` or re-raise        │
│                          │                         │              │                │ \`AssertionError\`.               │
└──────────────────────────┴─────────────────────────┴──────────────┴────────────────┴─────────────────────────────────┘
                           Criteria W08 (1)                           
┏━━━━━┳━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ ID  ┃ Kind   ┃ Status  ┃ Reason                                    ┃
┡━━━━━╇━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ W08 │ normal │ skipped │ Zero-config mode: criteria.yaml not found │
└─────┴────────┴─────────┴───────────────────────────────────────────┘`,
      json: `{
  "base_ref": "paths",
  "criteria_results": [
    {
      "id": "W08",
      "kind": "normal",
      "linked_tests": [],
      "reason": "Zero-config mode: criteria.yaml not found",
      "status": "skipped"
    }
  ],
  "exit_code": 1,
  "functions": [
    {
      "file": "tests/test_discount.py",
      "findings": [
        {
          "col_offset": 8,
          "confidence_q": 1.0,
          "end_lineno": 6,
          "file": "tests/test_discount.py",
          "func_name": "test_discount_swallowed",
          "lineno": 6,
          "node_key": "tests/test_discount.py:6:8",
          "reason": "Oracle inside try block is swallowed by except handler without re-raise",
          "rule_id": "W07",
          "status": "certain"
        }
      ],
      "func_name": "test_discount_swallowed",
      "has_unknown": false,
      "lineno": 4,
      "owi_max": 65.0,
      "owi_min": 65.0,
      "paired_targets": []
    }
  ],
  "mode": "zero-config",
  "threshold": 50.0
}`,
      sarif: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "runs": [
    {
      "results": [
        {
          "level": "error",
          "locations": [
            {
              "physicalLocation": {
                "artifactLocation": {
                  "uri": "tests/test_discount.py"
                },
                "region": {
                  "endLine": 6,
                  "startColumn": 9,
                  "startLine": 6
                }
              }
            }
          ],
          "message": {
            "text": "[test_discount_swallowed] Oracle inside try block is swallowed by except handler without re-raise (OWI=[65.0, 65.0])"
          },
          "properties": {
            "confidence_q": 1.0,
            "func_name": "test_discount_swallowed",
            "owi_max": 65.0,
            "owi_min": 65.0,
            "status": "certain"
          },
          "ruleId": "W07"
        }
      ],
      "tool": {
        "driver": {
          "informationUri": "https://github.com/zaaammmmm/PyTestOracle",
          "name": "PyTestOracle",
          "rules": [
            {
              "help": {
                "text": "Move \`assert\` outside broad \`try/except\` or re-raise \`AssertionError\`."
              },
              "id": "W07",
              "name": "SwallowedOracle",
              "shortDescription": {
                "text": "Oracle inside try/suppress block is silently swallowed"
              }
            }
          ],
          "version": "0.1.0"
        }
      }
    }
  ],
  "version": "2.1.0"
}`,
    },
  },
  {
    id: 'clean',
    tabLabel: 'Clean · Strong Oracle',
    shortRule: 'CLEAN',
    fileName: 'tests/test_discount.py',
    funcName: 'test_discount_valid',
    command: 'pytest-oracle --paths tests/test_discount.py',
    codeLines: [
      'from src.discount import apply_discount',
      '',
      '',
      'def test_discount_valid():',
      '    assert apply_discount(100.0, 0.1) == 90.0',
    ],
    highlightLine: null,
    severity: 'pass',
    statusLabel: 'PASS',
    exitCode: 0,
    owiMin: 0.0,
    owiMax: 0.0,
    findingTag: 'clean',
    suggestion: 'No oracle weaknesses detected. Test verifies exact return value.',
    outputs: {
      rich: `pytest-oracle | status=PASS | mode=zero-config | base=paths | threshold=50
                              Analyzed Test Functions (1)                              
┏━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━┳━━━━━━━━━━┳━━━━━━━━━━━━┓
┃ Location                 ┃ Function            ┃        OWI ┃ Findings ┃ Suggestion ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━╇━━━━━━━━━━╇━━━━━━━━━━━━┩
│ tests/test_discount.py:4 │ test_discount_valid │ [0.0, 0.0] │ clean    │ -          │
└──────────────────────────┴─────────────────────┴────────────┴──────────┴────────────┘
                           Criteria W08 (1)                           
┏━━━━━┳━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ ID  ┃ Kind   ┃ Status  ┃ Reason                                    ┃
┡━━━━━╇━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ W08 │ normal │ skipped │ Zero-config mode: criteria.yaml not found │
└─────┴────────┴─────────┴───────────────────────────────────────────┘`,
      json: `{
  "base_ref": "paths",
  "criteria_results": [
    {
      "id": "W08",
      "kind": "normal",
      "linked_tests": [],
      "reason": "Zero-config mode: criteria.yaml not found",
      "status": "skipped"
    }
  ],
  "exit_code": 0,
  "functions": [
    {
      "file": "tests/test_discount.py",
      "findings": [],
      "func_name": "test_discount_valid",
      "has_unknown": false,
      "lineno": 4,
      "owi_max": 0.0,
      "owi_min": 0.0,
      "paired_targets": []
    }
  ],
  "mode": "zero-config",
  "threshold": 50.0
}`,
      sarif: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "runs": [
    {
      "results": [],
      "tool": {
        "driver": {
          "informationUri": "https://github.com/zaaammmmm/PyTestOracle",
          "name": "PyTestOracle",
          "rules": [],
          "version": "0.1.0"
        }
      }
    }
  ],
  "version": "2.1.0"
}`,
    },
  },
];
