# Atlas — portfolio research and risk platform

Working name; trademark and domain availability are unverified. Target: a private, read-only research prototype by **December 12, 2026**. Current release: **0.1 foundation**, a local calculation kernel with synthetic demo. Not a customer-ready service.

Atlas will connect portfolio exposure, company fundamentals, economic conditions, systematic signals and option scenarios into an explainable weekly research process. Benchmark outperformance is a research hypothesis, never a product guarantee.

Project decisions are now delegated to engineering: the private read-only/paper scope and synthetic fallback are adopted, and M0’s engineering baseline is conditionally accepted for continued development. Browser/device QA and final release acceptance remain open. See [decision record](docs/PROGRAM.md#delegated-project-decisions--september-22-2026).

## Try the paper portfolio workbench — November 27, 2026

Download [Atlas-Paper-Workbench.html](preview/Atlas-Paper-Workbench.html) and
open the downloaded file in a desktop browser. No server, installation, sign-in,
or internet connection is required. Start with the built-in example, enter a
paper stock position manually, or select the [invented CSV](paper_workbench/example-paper.csv).
Inspect cash, position weights, the largest three equities and the effect of a
cash-funded hypothetical addition, or compare buying 100 shares with writing
one cash-secured put under the same invented expiration assumptions. The [quickstart](paper_workbench/README.md)
explains exactly what the numbers do and do not show. **Use invented positions
only**: this is not clearance for real account files, personalized investment
recommendations or orders. The existing Options Lab remains available separately.

## Earlier milestone evidence — November 23, 2026

As of November 23,
`python3 -m atlas --m5-regression-manifest-demo` content-addresses the complete
safe candidate code, fixtures, preview, tests and five release/security
runbooks. It emits three exact replay commands and expected exits while
recording that regression has not run and the candidate is not frozen. The
command exits `3` and cannot record acceptance or release. See the
[M5 iteration review](docs/reviews/2026-11-23-M5-iteration-review.md).

The [November 21 weekly public-equity packet](docs/research/2026-11-21-weekly-watchlist.html)
is the latest dated research artifact. It verifies the issuer, exchange and
class boundary for the requested universe, keeps CRBS blocked rather than
substituting CBRS, and ranks the next diligence workflows using current primary
evidence. It also carries fresh macro evidence and explicit point-in-time,
cost, holdout, benchmark, portfolio, options and data-rights limits. The packet
is a research-priority artifact, not an investment recommendation or trading
authorization.

As of November 19,
`python3 -m atlas --m5-workflow-rehearsal-demo` runs all four proposed
local/synthetic candidate slices in order. The rehearsal records zero automated
execution failures, opens the public-safe defect register and keeps critical-
defect status unknown until formal review. Because the build is not frozen, the
candidate gate remains blocked and the command exits `3`; it cannot record
acceptance or release. See the [defect register](docs/M5_DEFECT_REGISTER.md).

As of November 18,
`python3 -m atlas --m5-release-candidate-plan-demo` emits the typed reduced
November 28 scope-freeze plan. It proposes four already demonstrated
local/synthetic workstreams, defers eight private/live capabilities, reports all
five candidate-acceptance gates blocked and records the post-freeze change
policy without activating it. The command exits blocked and cannot record a
founder response, milestone acceptance, deployment, private-data use, release
or trading authority. See the
[M5 release-candidate plan](docs/M5_RELEASE_CANDIDATE.md).

The [November 17 separately dated public-evidence catch-up](docs/research/2026-11-17-public-evidence-catch-up.html)
records its reviewed macro and watchlist delta without backdating the
missed November 14 packet. It captures fresh CPI/PPI and Treasury evidence,
the NVDA leadership transition and still-pending earnings release, plus QBTS
and RGTI results. Observations, hypotheses and missing data remain separate;
CRBS stays blocked and no holding, valuation or option-chain conclusion is
invented.

As of November 16,
`python3 -m atlas --m4-iteration-review-demo` prepares the scheduled Monday
concept/iteration packet from the typed checkpoint execution. It reports the
0/5 private-control state, planned-versus-shipped scope, five dependencies and
exactly three unapproved recommendations. The command exits blocked and cannot
record a meeting, founder response, approval, acceptance, deployment,
private-data use, release or real-money authority. See the
[review packet](docs/reviews/2026-11-16-M4-iteration-review.md).

As of November 15,
`python3 -m atlas --m4-checkpoint-execution-demo` executes the elapsed
November 14 checkpoint without backdating it. The public receipt binds the
typed candidate, records `executed_late`, keeps all five private controls
deferred and continues only the local synthetic fallback. It cannot record a
founder response or promote milestone acceptance, deployment, private-data
use, release or real-money authority.

As of November 13,
`python3 -m atlas --m4-checkpoint-demo` composes the exact local synthetic
integration state with the typed 0/5 private-environment receipt. It emits a
candidate for the November 14 checkpoint, recommends deferring the private
milestone and continuing only the local synthetic fallback, and exits blocked.
All five control rows remain explicit deferrals. The candidate cannot record a
founder response, milestone acceptance, deployment, private-data use, release
or real-money authority.

As of November 11, the fixed localhost `/integrated-readiness` page projects
the typed M4 private-environment receipt beside the existing synthetic
portfolio, research and options status. It shows exactly 0/5 ready and the
five controlled criterion/blocker pairs. The handler uses the same request
time for local-boundary evaluation and receipt assessment, retains no-store
and restrictive browser headers, and adds no credential, upload, persistence,
approval or deployment path. The view is a gap register, not a private app.

As of November 10,
`python3 -m atlas --private-environment-readiness-demo` emits a typed,
public-safe M4 receipt for the five external controls still required by a
private single-customer application. Managed authentication, authorized
private storage, restore evidence, redacted operational logging and founder
UAT are each independently blocked; readiness is 0/5. The command accepts no
credentials, private files or caller-supplied promotion state and provisions
nothing. Local exposure reduction remains evidence about the synthetic
process, not evidence that any of those private controls exists.

As of November 8, every allowlisted GET page in the localhost preview passes
through a typed, short-lived process boundary. The default lifetime is 15
minutes and the maximum is 30 minutes; only the fixed local hosts, `GET`
method and exact existing routes are eligible. Reads before issue or at/after
expiry fail closed, and an expired route returns a restart message. The
boundary deliberately verifies no identity, issues no cookie, stores no
durable session and implements no private persistence, tenant isolation or
release authority. `python3 -m atlas --local-session-boundary-demo` shows the
count-only public contract.

The [November 7 public-evidence delta](docs/research/2026-11-07-weekly-watchlist.html)
updates the requested watchlist using dated primary/public evidence and keeps
observations, hypotheses and missing data separate. It advances QCOM, PLTR,
AMD and SPCX only to deeper research, records near-term evidence dates for
NVDA, QBTS and RGTI, corrects QBTS prospectively to Nasdaq common stock and
keeps CRBS blocked. It contains no portfolio optimization, live option-chain
claim or investment recommendation.

On November 5 Atlas executed the single authorized final synthetic holdout
inspection against published boundary commit `9043a68`. The public receipt
binds the exact 1,204-byte metric output by SHA-256 while withholding every
metric value. It records 35 eligible decisions on sessions 160–199, the frozen
candidate, aligned buy-and-hold comparator, and both registered cost/delay
policies. M3 engineering readiness is now 6/6, but M3 milestone acceptance,
real-data validation, investment performance, release, merge and trading
authority remain false. Repeat inspection and post-holdout tuning are not
authorized.

On November 4 the founder approved all three decisions presented in the M3
checkpoint: freeze the unchanged synthetic candidate, authorize exactly one
final synthetic holdout inspection after that freeze, and accept the fixed
synthetic options scenarios for engineering progression. The hash-bound record
advances M3 readiness to 5/6; the holdout has not yet been inspected and M3 is
not accepted. The response grants no merge, release, real-data or trading
authority.

As of November 2, `python3 -m atlas --integrated-readiness-demo` composes the
checked-in synthetic portfolio receipt, public research-readiness state and
synthetic options controls into one count-only localhost status. It processes
two invented import rows, preserves the public 8/8/0/0/0/0 research gate
counts and reports two fixed option scenarios with four controls. Authentication,
private persistence, durable replay protection, Fidelity validation, sourced
publication, live-chain validation and orders remain explicitly disabled.

As of November 4, the same allowlist is visible at the fixed localhost
`/integrated-readiness` route. The page uses semantic landmarks and labelled
sections, inherits no-store and restrictive security headers, accepts no query
variant or input, and adds no private-data or action path. Three focused browser
tests raise the full local suite to 432 tests.

As of October 31, a typed due-date checkpoint separates completed M3
engineering controls from three still-missing founder decisions. M3 remains
acceptance-blocked at 3/6 criteria and the final holdout remains sealed. Seven
focused tests raise the full local suite to 424 tests. The dated asynchronous
review packet is not a completed meeting or approval.

As of October 30, Atlas has a deterministic synthetic options-acceptance
receipt. A batch reservation ledger aggregates gross cash obligations for
cash-secured puts and share encumbrances for covered calls, rejects reuse of
the same cash or shares, and blocks stale, future or timezone-naive chain
timestamps. The public report is count-only and cannot validate a live chain,
authorize an actionable ranking or record founder acceptance. Nine focused
tests raise the full local suite to 417 tests.

As of October 22, the latest local suite has 380 passing tests. M3 includes a
hash-bound structural buy-and-hold comparator on both registered validation
calendars under the base and adverse execution assumptions; its receipt contains
only calendar and target/fill counts, not financial values or performance.

As of October 23, a separate synthetic arithmetic kernel fixes the definitions
for gross/net cumulative return, maximum drawdown, turnover and long exposure.
Six independently worked fixtures pass and the full local suite has 386 tests;
the registered experiment still emits no metric and the final holdout is sealed.

As of October 25, the registered candidate and buy-and-hold comparator emit a
hash-bound synthetic validation-only metric receipt across both fixed folds and
both cost/delay policies. It contains eight metric vectors but no prices, cash,
shares or fills. Selection is not frozen, real-data validation is false and the
final holdout remains sealed. The full local suite has 393 passing tests.

As of October 26, a separate hash-bound selection-freeze candidate recommends
freezing the existing synthetic rule and metric definitions without tuning
after validation. Its status is `review_required`: selection remains unfrozen,
holdout access is unauthorized, no founder response is recorded and no
performance or milestone claim is made. Seven focused tests raise the full
local suite to 400 tests.

As of October 27, a typed M3 readiness snapshot binds that freeze candidate to
the exact experiment evidence and reports three of six milestone criteria
ready. Registration, reproducible validation and cost/benchmark controls pass;
selection freeze, final holdout and options acceptance remain blocked. No
founder response or milestone acceptance is recorded. Eight focused tests raise
the full local suite to 408 tests.

The default repository page still shows the legacy README on `main`. Active Atlas work is in [draft PR #1](https://github.com/lvlunario/quant_trading_tool/pull/1); use this branch's product README for current progress. The merge remains a founder acceptance decision.

Today: twenty-eight local Python command-line reports/demos, an offline HTML workflow preview, a localhost-only interactive Options Lab, a fixed localhost Import Demo, a read-only Research workbench and a synthetic Weekly Review are available. Research shows a contract-backed synthetic metric, its exact document/provider/dataset provenance, the explicit blocked real-provider qualification state and an invented macro series with original, revised and not-yet-available states. It also shows the public source-rights queue: all eight resolved securities are blocked for missing review evidence, with retrieval disabled and release unauthorized. The M2 Research workbench composes the full nine-name universe and distinguishes unresolved identity, missing source candidate and missing rights evidence through four fixed, allowlisted routes without exposing source/review evidence. Its worksheet-readiness panel reports safe aggregate progress—eight reviews pending and zero of 64 required checks complete—while keeping private source and review details out of the page. The workbench also displays the two-key capture receipt and six-stage M2 gate trace: pass counts are 8/8/0/0/0/0 across identity, source discovery, rights, capture, extraction and metric release. It now displays the synthetic-versus-public conformance boundary as well: the invented path passes 6/6 technical gates while public extraction and metric release remain zero. All projections are aggregate and record neither milestone acceptance nor release authority. A synthetic M2 conformance report proves that one invented permitted source with an independent exact-source capture approval traverses all six technical gates while the independently built public trace remains 8/8/0/0/0/0. The report excludes identifiers, hashes and metric values and cannot authorize release or record acceptance. The Research workbench displays the same aggregate 6/6 synthetic versus 8/8/0/0/0/0 public boundary on every fixed route. A dated synthetic Weekly Review separately renders an observation, hypothesis, counterargument and missing evidence while refusing to record an investment conclusion, acceptance or release. Its readiness panel explicitly shows the synthetic shell ready and the sourced report blocked with zero sourced statements and metrics. A versioned source-completeness manifest fixes the evidence fields required for each claim type while reporting zero complete claims and no supplied evidence values; Weekly Review now projects only its four rule counts, required-field counts and zero completed claims. A synthetic claim-evidence receipt counts 13 present and 10 missing schema bindings across the four claim types while accepting no evidence values; Weekly Review now projects those counts and one structurally complete synthetic section still cannot make the actual report eligible. A separate publication decision composes those counts with sourced readiness and deterministically withholds publication. The October 17 executed checkpoint records all six unresolved sourced criteria as explicit deferrals, keeps publication withheld and records no founder response, milestone acceptance or release. M1 now has a runnable broker-mapping demonstration, a versioned synthetic profile and a bounded synthetic CSV command that requires exact headers, derives account totals from explicit footer rows and retains malformed records as failures. An optional private hash-only ledger prevents an identical file from publishing rows twice. The October 3 handoff accepts only this synthetic engineering scope for progression and defers Fidelity validation. M2 now has exact source-document-to-metric binding, a separate macro release/vintage contract, a bounded permission-gated source intake boundary, a fixed end-to-end synthetic source workflow, explicit extraction-quality evidence, a zero-tolerance synthetic extractor conformance suite and a fail-closed private-provider qualification protocol. Dated [weekly public-evidence packets](docs/research/) and a strict current-identity registry plus eight-item issuer-source candidate catalog start the sourced-workbench workflow. The latest packet is dated November 21; the November 17 catch-up remains separately dated and does not rewrite the missed November 14 event. The catalog links every resolved identity to a dated official issuer-release address; CRBS remains unresolved and uncatalogued. A deterministic blank worksheet now binds all eight source candidates to the exact reviewed-evidence fields and eight-step checklist while directing completed evidence to private storage. A separate review manifest records that terms evidence has not been reviewed and keeps network retrieval disabled. A reviewed-evidence schema distinguishes permitted, prohibited, counsel-required, expired, ambiguous and missing decisions. No actual reviewed record is checked in, so rights, capture, extraction and all metric values remain unavailable. These artifacts rank research priority and verify public metadata; they do not approve a security action or source use. The importer is not a Fidelity adapter. There is no hosted login, Fidelity connection or licensed stock-analysis feed yet. The latest local suite has 523 passing tests; test count measures verification coverage, not product completeness.

Portfolio now shows four contract-backed synthetic import receipts: eligible, blocked, duplicate and replay check required. Each displays only controlled state and row counts—never account aliases, totals, holdings or file paths. The offline page still does not accept a file or run an import. The localhost Import Demo runs only the checked-in invented CSV through the same parser, reconciliation and receipt pipeline used by the command-line workflow; it accepts no upload or caller-selected path. The adjacent M1 Conformance view shows four synthetic checks verified, four Fidelity-specific checks blocked on external evidence and private persistence not implemented. It now derives the October 3 engineering recommendation: accept only the synthetic evidence, defer Fidelity validation and continue the fallback; it cannot record founder approval or release authorization.

### Try the offline screen preview

On this branch, download [preview/index.html](preview/index.html) using GitHub's **Download raw file** control, then open the downloaded HTML in a desktop browser. Or open `product/preview/index.html` from your local checkout. No server, install or account login is needed. GitHub's file view displays source, not the running preview. The phase-checklist link requires the full checkout or reading the linked manual here on GitHub.

Click the five navigation links, inspect the four redacted import receipt states, expand the portfolio arithmetic and incomplete-import warning, inspect Research's exact synthetic source, blocked source-rights queue, blocked provider qualification and macro-vintage states, then compare the three Options Lab outcomes. See [preview review instructions](preview/README.md). The page contains fixed, non-editable examples. The checked-in values are regression-tested against the financial, source-binding, rights-evidence, provider-qualification and macro-vintage contracts, but the HTML does not call Python at runtime. It saves nothing and makes no network requests. Browser rendering verification is recorded separately in the daily log; structural and value-contract tests do not prove usability.

When served locally, choose **Open Research workbench** or open
`http://127.0.0.1:8765/research-work-items`. Its All, Identity, Source candidate
and Rights review views are exact allowlisted routes; query-string filters are
rejected. The workbench shows aggregate blank-worksheet progress but excludes
source addresses and evidence-field names. Its capture panel likewise exposes
only counts and blocked states, not approval or document identifiers. It is
read-only and does not retrieve or persist evidence. The adjacent gate-trace
table shows ordered pass/blocked counts and the controlled blocker for all six
stages. The adjacent conformance panel contrasts 6/6 invented technical gates
with the still-blocked 8/8/0/0/0/0 public path. Neither panel can record
milestone acceptance or authorize release.

The Weekly Review also shows a count-only M2 milestone panel: the invented path
is ready for review at 6/6 technical gates while all six sourced exit criteria
remain blocked behind five external dependencies. Its ordered table shows each
criterion's passed/required count and controlled blocker. It records neither milestone
acceptance nor release authority. The page also shows a count-only claim-evidence checklist: four
contract rules, 23 required fields, 13 synthetic presence declarations, 10
missing bindings and zero actual complete claims. Required field names,
evidence identifiers and evidence values do not enter the page.

For an editable synthetic put scenario, start the local Options Lab from a terminal:

```bash
cd product
python -m atlas --preview-server
```

Open the displayed `http://127.0.0.1:8765/overview` address. In Portfolio, select **Run fixed synthetic import demo** and verify the replay-check-required receipt, then select **View M1 conformance** to inspect the evidence boundary. In Research, open the workbench or the synthetic Weekly Review; the latter displays the four typed claim sections and no action controls. Then select **Open interactive Options Lab** in the Options section. Change strike, premium, expiration price, total fees or available cash, calculate, then use **Return to five-area overview**. The overview also links to the read-only founder checklist. Press **Ctrl+C** in the terminal to stop it. The server binds only to the local computer, stores nothing and calculates one standard cash-secured-put expiration scenario through `atlas.risk`. Use invented inputs only. This is not the authenticated November application and contains no quote, broker, account or order connection.

| Target | Founder experience | Dependency / state |
|---|---|---|
| Now | Run portfolio arithmetic, fixed CSV reconciliation, receipt and research-input checks locally | Implemented; synthetic data only; no file upload or account connection |
| September 19 | Review an early clickable screen prototype: dashboard, holdings, stock research and option scenarios | Offline navigation plus local editable kernel-backed put scenario implemented; M0 engineering baseline conditionally accepted for progression; full browser/device QA and founder workflow feedback pending |
| October 3 | Try a reconciled portfolio-import workflow | Synthetic engineering scope accepted for progression; Fidelity validation deferred pending a representative authorized export and provisioned private boundary |
| October 17 | Review a sourced stock-research workbench and weekly report | Requires verified identities and permitted data; first version may be local/report-based |
| October 31 | Try documented strategy experiments and option-risk scenarios | Data, benchmark and cost validation required |
| November 14 | Use the first integrated private browser application | Authentication, approved private storage and data access required |
| November 28 | Test the release candidate and paper-portfolio workflow | Feature scope closes for stabilization |
| December 12 | Accept the usable private read-only/paper prototype | Founder UAT and release gates; not a commercial or real-money launch |

Dates are delivery targets, not claims that these features already exist. Protect November 28–December 12 for stabilization.

## How the product will look

Planned navigation: **Overview · Portfolio · Research · Options Lab · Weekly Review**.

- **Overview:** portfolio value, cash, concentration, changes since last review and a prominent data freshness/completeness indicator.
- **Portfolio:** account aliases and positions, allocation views, import reconciliation and rows requiring attention.
- **Research:** watchlist, business/fundamental metrics, valuation, catalysts, macro exposure, cited evidence and counterarguments. Unresolved instruments remain visible as blocked.
- **Options Lab:** covered-call and cash-secured-put scenarios showing premium, collateral, breakeven, assignment exposure, capped upside and downside. Current chains and reconciled collateral are prerequisites for actionable comparisons.
- **Weekly Review:** what changed, research findings, missing evidence and a decision journal. Recommendations and performance claims require validated evidence.

The first screen prototype will use clearly labeled synthetic values and let the founder review navigation and workflow before account/data integration. It will not display invented live quotes or simulated results as measured performance.

Product briefings lead with what the founder can try, its next visible deliverable/date, tests, risks and decisions. The connected local preview is available; browser/device QA and founder feedback remain pending. The [metric-semantics contract](docs/METRICS.md) is now implemented as a backend dependency; sourced values and research integration remain pending.

Latest asynchronous review: [November 23 M5 iteration review](docs/reviews/2026-11-23-M5-iteration-review.md). The [November 15 executed checkpoint](docs/reviews/2026-11-15-M4-checkpoint.md) records five private-control deferrals and no founder response. Latest public evidence update: [November 21 weekly watchlist](docs/research/2026-11-21-weekly-watchlist.html). These artifacts present evidence and research hypotheses; none is a completed meeting, founder approval or investment recommendation.

## Run the foundation

Use Python 3.11 or later. This kernel uses only the standard library; it does not need the experimental root requirements.

```bash
cd product
python -m unittest discover -s tests -v
python -m atlas --demo
python -m atlas --research-demo
python -m atlas --source-demo
python -m atlas --extractor-conformance-demo
python -m atlas --provider-qualification-demo
python -m atlas --m1-handoff
python -m atlas --watchlist-registry-demo
python -m atlas --source-catalog-demo
python -m atlas --source-rights-demo
python -m atlas --rights-review-worksheet-demo
python -m atlas --rights-evidence-demo
python -m atlas --research-work-items-demo
python -m atlas --m2-acceptance-trace
python -m atlas --m2-synthetic-conformance
python -m atlas --m2-milestone-readiness-demo
python -m atlas --weekly-report-demo
python -m atlas --weekly-report-readiness-demo
python -m atlas --weekly-source-manifest-demo
python -m atlas --weekly-claim-receipt-demo
python -m atlas --weekly-publication-decision-demo
python -m atlas --integrated-readiness-demo
python -m atlas --local-session-boundary-demo
python -m atlas --private-environment-readiness-demo
python -m atlas --m4-checkpoint-demo
python -m atlas --m4-checkpoint-execution-demo
python -m atlas --m4-iteration-review-demo
python -m atlas --m5-release-candidate-plan-demo
python -m atlas --m5-workflow-rehearsal-demo
python -m atlas --broker-demo
python -m atlas --synthetic-csv-demo fixtures/synthetic-broker.csv
python -m atlas --synthetic-csv-demo fixtures/synthetic-broker.csv \
  --ledger /absolute/private/path/import-audit.sqlite3
python -m atlas --snapshot /absolute/private/path/snapshot.json
python -m atlas --reconcile /absolute/private/path/normalized-import.json
python -m atlas --reconcile /absolute/private/path/normalized-import.json \
  --ledger /absolute/private/path/import-audit.sqlite3
```

The demos use invented `DEMO` shares and hypothetical prices. `--broker-demo` runs two invented rows through the mapping and reconciliation path. `--synthetic-csv-demo` reads only the checked-in invented fixture, hashes its exact bytes, applies the bounded parser and prints safe counts/outcomes without position fields. Its source time is generated when the demo runs, not read from a broker statement. With `--ledger`, the first attempt is recorded and an identical retry returns zero publishable rows. Both remain explicitly not Fidelity-validated. The other demo output includes snapshot concentration, a put downside scenario and research-contract readiness. No market-data calls, account linking, order placement, or model recommendations exist yet. Keep any real input/output outside the repository, including GitHub issues and CI logs.

## Program manual

The `atlas.ingestion` interface and `--reconcile` command validate versioned normalized rows, produce per-row outcomes, and block publication when account totals or positions disagree. The optional private SQLite ledger records only an opaque source ID, exact-source SHA-256, outcome and first-seen time; it suppresses publication on exact replay. See [import contract](docs/IMPORT_CONTRACT.md). The general implemented adapter accepts Atlas-normalized JSON only. A separate synthetic broker-shaped mapping harness uses a validated, immutable profile for headers, row semantics, currency and rounding policy. Its demo CSV boundary is size/encoding limited, requires exact profile headers, accounts for footer and malformed records, and emits an exact-byte hash with redacted results. It is not a Fidelity CSV parser and should be used only with invented data.

The `atlas.reference` contracts resolve effective-dated security identities without treating ticker labels as stable IDs and block dataset use unless current evidence explicitly permits the requested purpose. See [security master and data-rights contract](docs/SECURITY_MASTER.md). No real watchlist records or provider permissions are populated yet.

The `atlas.provenance` contract records when a source revision became available and selects only evidence available at a historical decision time. See [point-in-time provenance](docs/PROVENANCE.md). This is synthetic contract infrastructure, not a populated research dataset or backtest.

The `atlas.source_evidence` contract binds a selected metric observation to one exact instrument-level source record before releasing its value. See [research source-document contract](docs/RESEARCH_SOURCE_CONTRACT.md). It verifies internal consistency and timing, not publisher authenticity, accuracy or permission.

The `atlas.source_intake` boundary admits already-retrieved bytes only after
strict size/encoding checks and explicit current permission for the intended
use, then returns exact-byte metadata without retaining content. See [permitted
source intake contract](docs/SOURCE_INTAKE.md). It does not fetch, persist,
authenticate or extract documents.

`--source-demo` runs the checked-in invented JSON source through permission
checking, exact-byte intake, typed extraction, point-in-time observation,
security identity and sourced-metric readiness. Its redacted output contains a
digest and released metric fields, not the URI or raw document. This is a fixed
contract demonstration—not a provider adapter, general upload or accuracy
claim.

`--m2-synthetic-conformance` composes that invented ready workflow with the
checked-in public M2 trace. It reports all six synthetic technical gates as
passed only when the exact fixture reaches metric readiness, while requiring
public extraction and metric-release counts to remain zero. Its summary omits
source identifiers, hashes and metric values and cannot authorize release or
record milestone acceptance.

`--weekly-report-demo` produces a dated, fixed synthetic report shell with one
observation, hypothesis, counterargument and missing-evidence section. Evidence
semantics are locked by section and every statement shares the report cutoff.
It contains no real issuer, licensed data, recommendation, acceptance or
release authority.

`--weekly-report-readiness-demo` contrasts that working four-section shell with
the current sourced-report gate state. The public pass counts remain
8/8/0/0/0/0, with zero sourced statements and zero sourced metrics. It does not
promote UI completion into research completion or release authority.

`--weekly-source-manifest-demo` publishes the versioned field requirements for
each weekly claim type. Observations require permitted source, rights,
availability and extraction-quality bindings; hypotheses, counterarguments and
missing-evidence entries require explicit labels, support or gaps and next
checks. It supplies no evidence values, completes no claim and exits blocked.

`--weekly-claim-receipt-demo` publishes one fixed, partial synthetic
field-presence receipt. It counts 13 provided and 10 missing bindings without
accepting or printing evidence values or field names. Structural completeness
for one synthetic section does not create a sourced statement, make the actual
report eligible or authorize release; the command exits blocked.

`--weekly-publication-decision-demo` composes sourced-report readiness with the
claim receipt and returns `withhold_publication`. Its output contains counts and
controlled states only. Even a separately tested all-fields-present synthetic
receipt cannot make the actual report eligible or authorize release.

The read-only Weekly Review projects the same typed decision and M2 readiness
snapshot as visible
`Withhold publication` panel. It exposes only controlled status and aggregate
counts and provides no approval, publication or release action.

`--m2-milestone-readiness-demo` composes the six-gate synthetic proof, blocked
public trace and weekly publication decision against the October 17 exit date.
It marks only the invented technical controls ready for review; the milestone,
acceptance and release remain blocked pending the listed external dependencies.

`--m2-disposition-demo` prepares a public-safe October 17 candidate receipt.
Each completed sourced criterion can only be recommended for founder review;
every unresolved criterion becomes an explicit deferral. The current receipt
defers all six and records no founder response, milestone acceptance or release.

The source demo also records whether extraction was deterministic, manual or
AI-assisted and binds that claim to the exact source and metric payload hashes.
Manual or AI-assisted values remain blocked without verified review evidence.
See [extraction-quality contract](docs/EXTRACTION_QUALITY.md).

`--extractor-conformance-demo` runs six checked-in invented positive/negative
cases and requires full category coverage with zero false accepts, false rejects
or other expectation mismatches. The all-pass result is synthetic contract
evidence—not real-provider compatibility or a measured accuracy rate. See
[extractor conformance contract](docs/EXTRACTOR_CONFORMANCE.md).

`--provider-qualification-demo` reports the adopted real-provider evidence
protocol and intentionally returns blocked while the private boundary,
authorized representative corpus, independent labels and measured quality are
absent. Its output omits evidence identifiers and can never authorize release.
See [private provider qualification](docs/PROVIDER_QUALIFICATION.md).

`--m1-handoff` returns the October 3 machine-readable disposition. It advances
only the verified synthetic engineering scope to M2, keeps Fidelity validation
deferred and cannot record founder approval or authorize release. See the
[M1 disposition](docs/reviews/2026-10-03-M1-disposition.md).

`--watchlist-registry-demo` validates the October 3 public identity snapshot
for eight resolved Nasdaq securities and the explicitly unresolved CRBS entry.
It contains no prices, holdings, provider-license claim or investment outcome.
See the [security-master contract](docs/SECURITY_MASTER.md).

`--source-catalog-demo` validates eight dated official issuer-release addresses
for every resolved watchlist identity against the stable identity registry.
It deliberately reports rights as not evaluated, extraction as not attempted
and every metric as unavailable. It fetches no document and makes no accuracy,
license or investment claim. See the [source-document contract](docs/RESEARCH_SOURCE_CONTRACT.md).

`--source-rights-demo` projects the document-level review queue and a bounded
future retrieval policy. It correctly exits blocked: no terms evidence is
recorded, network fetching and redirects are disabled, bytes are not retained
and no permission conclusion is made. See the [source-rights review contract](docs/SOURCE_RIGHTS_REVIEW.md).

`--rights-review-worksheet-demo` emits the deterministic blank worksheet for
all eight candidates: exact public source bindings, evidence-field names,
allowed conclusions/actions and the pending eight-step checklist. It records no
evidence value or reviewer and directs completed material to private storage.

`--rights-evidence-demo` assesses the reviewed-evidence register. The checked-in
register is deliberately empty, so all eight candidates report missing evidence
and the command exits blocked. Even complete rights evidence cannot enable
technical retrieval or authorize release by itself.

`--source-capture-authorization-demo` issues a redacted two-key receipt. Every
candidate requires a current permitted rights decision and a separate bounded
technical approval for its exact document. The checked-in register and approval
set are empty, so the command exits blocked with zero authorized captures. It
does not fetch, accept or retain source bytes and cannot authorize release.

`--research-work-items-demo` composes the current identity registry, eight-name
source catalog and empty reviewed-evidence register into nine public-safe work
items. It distinguishes unresolved identity, missing source candidates and
missing rights evidence while withholding extraction, metrics and release. It
contains no source/review identifiers, hashes, prices or recommendations.

`--m2-acceptance-trace` composes the checked-in evidence into six ordered gate
counts. Current pass counts are 8, 8, 0, 0, 0 and 0 across identity, source
discovery, rights review, capture authorization, extraction and metric release.
Exit code 3 is expected. The report contains no per-security, source, review or
approval identifiers and cannot record founder acceptance.

The `atlas.macro_vintages` contract keeps original and revised economic releases separate and selects only the vintage available at a historical decision time. See [macro release and vintage contract](docs/MACRO_VINTAGES.md). No real macro provider or economic forecast is included.

`--research-demo` runs the combined point-in-time, effective-identity and current-data-rights gate using invented metadata. A `ready` result means those three contract gates passed only; it is not a statement about source accuracy, investment quality or commercial readiness.

- [Founder phase approval checklist: what to verify, try and sign off](docs/PROGRAM.md#founder-phase-acceptance-checklist)
- [Program, roles, approvals and deadlines](docs/PROGRAM.md)
- [Requirements and metric inventory](docs/REQUIREMENTS.md)
- [Architecture and data contracts](docs/ARCHITECTURE.md)
- [Research validation and quality](docs/QUALITY.md)
- [Research extraction-quality contract](docs/EXTRACTION_QUALITY.md)
- [Synthetic extractor conformance contract](docs/EXTRACTOR_CONFORMANCE.md)
- [Private provider-extractor qualification protocol](docs/PROVIDER_QUALIFICATION.md)
- [Security and real-money release gates](docs/SECURITY.md)
- [Commercial and financing readiness](docs/COMMERCIAL.md)
- [Backlog and decisions](docs/BACKLOG.md)
- [Daily evidence logs](docs/daily/)
- [Iteration review packets](docs/reviews/)

The root `src/` quantum experiment is legacy research and is not imported by Atlas. Its historical validation approach is not accepted performance evidence.

M3 engineering work now includes a [registered synthetic experiment protocol](docs/M3_SYNTHETIC_EXPERIMENT.md), tested chronological split planner, deterministic 200-session invented series with fixed 20-session pre-holdout targets and validation-only base, adverse and buy-and-hold composition receipts bound to exact code/config/input/output hashes. The adverse amendment explicitly selects FIFO, 25-bps-per-side costs and a two-session delay; all receipts expose only structural counts. A separate hand-worked arithmetic kernel fixes four validation metric definitions but has not been connected to the registered experiment. Holdout inspection remains false. No complete backtest or performance result is available yet.
The preceding slice added a synthetic-only Decimal execution ledger for
next-event long/cash transitions, fixed per-side costs and base/adverse delays.
It is accounting infrastructure, not a broker/order adapter or performance claim.
