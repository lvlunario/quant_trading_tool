# M5 public-safe defect register

Opened November 19, 2026 for the reduced local/synthetic release-candidate
rehearsal. This register contains no private account data, credentials, source
review evidence or personal reports.

## Register state

- Review status: `opened_not_completed`
- Recorded defects: **1**
- Critical-defect status: `unknown_pending_formal_review`
- Independent review completed: **no**
- November 19 automated rehearsal execution failures: **0**
- Zero-defect conclusion: **not supported**

The count is the number of entries filed in this register, not a claim that
every defect has been found. The November 28 candidate freeze has not been
accepted. Independent review and founder UAT are not recorded here. The
pre-freeze rehearsal command replays the November 19 opening state (zero filed
then); its receipt is not the current defect count.

## Entry contract

Every future defect row must include:

| Field | Required content |
|---|---|
| Defect ID | Stable public-safe identifier |
| Observed at | Asia/Manila timestamp and exact candidate commit/build |
| Severity | Critical, high, medium or low with rationale |
| Affected workstream | One of the four frozen candidate workstreams |
| Reproduction | Synthetic or disposable steps only |
| Expected / actual | Verifiable behavior without private values |
| Evidence | Test, log reference or screenshot that contains no secrets |
| Status | Open, fixed, retest passed, deferred or not reproducible |
| Release effect | Block, review required or non-blocking |

Incorrect portfolio/risk arithmetic, privacy exposure, order-path enablement or
unauthorized data access is release-blocking regardless of test count.

## Recorded defects

### M5-001 — Inconsistent displayed allocation weights

- Recorded: December 3, 2026, 19:17 Asia/Manila; reproduced against downloadable build
  `eb1d1e9c9cc118f49d03f74d221d20ebd4793849`.
- Severity / workstream: medium, synthetic portfolio. Cash totals were exact,
  but percentage labels in the baseline and hypothetical purchase could be off
  by 0.01 percentage point. Hold the affected artifact for correction.
- Reproduce: enter $7.71 of paper cash and $0.29 of DEMO. The $8.00 total
  should show a 3.63% equity weight under half-up rounding; it showed 3.62%.
  At the maximum supported total a position just below a rounding boundary
  also rounded up incorrectly, masking a one-cent transfer across it.
- Status: fixed and retested in the rebuilt HTML; two bundle regressions failed
  before the fix and passed after. See the [December 3 evidence](daily/2026-12-03.md).
  This closes the display defect only, not candidate or release acceptance.

## Known limitations are not defect closures

- Fidelity compatibility remains unverified pending an authorized
  representative export ([issue #2](https://github.com/lvlunario/quant_trading_tool/issues/2)).
- Private persistence and recovery remain unimplemented; the inherited
  environment file still needs private owner review
  ([issue #3](https://github.com/lvlunario/quant_trading_tool/issues/3)).
- Licensed sourced research remains blocked pending rights and dataset evidence
  ([issue #4](https://github.com/lvlunario/quant_trading_tool/issues/4)).
- Managed authentication, log-redaction evidence, independent security review
  and founder UAT remain incomplete.

These limitations constrain the candidate scope. They must not be converted
into fabricated defects, closures, approvals or compatibility claims.
