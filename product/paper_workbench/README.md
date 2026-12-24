# Paper portfolio workbench

Download **[Atlas-Paper-Workbench.html](../preview/Atlas-Paper-Workbench.html)**.
Open the saved file in your browser (the GitHub file preview shows source).
The HTML is the whole app. No web server, packages, data feed or login.
The baseline and paper comparison live in memory; the app does not save them.
Use invented amounts, not a real account or a broker statement.

### Two-minute walkthrough

1. Try the built-in example or select [example-paper.csv](example-paper.csv).
   For the CSV example, DEMO is $5,000, PAPER is $2,500, and CASH is $2,500.
   The entered total is $10,000. DEMO weighs 50% of the entered total;
   cash is 25%.
   Atlas calculates each weight from integer cents and rounds it to the nearest
   0.01 percentage point, with exact ties rounded up. For example, $0.29 of
   $8.00 displays as 3.63%. The remaining $7.71 displays as 96.38%; the
   displayed weights can add to 100.01% even though every cent reconciles.
2. Model $1,000 of cash moving into a new paper symbol, TRIAL. Cash becomes
   $1,500 (15%); TRIAL becomes 10%. Total stays $10,000. Changing a scenario
   does not change the baseline. Alternatively, enter a single paper position:
   use its **whole position value** (not the share price) and specify paper cash,
   including zero if appropriate.
3. Ask what the position changes: Does one name dominate the entered amount?
   What cash remains? Are several names exposed to the same business cycle?
   A new ticker is not necessarily a diversifier. Atlas measures weights, not
   correlation, fair value or suitability. It cannot infer omitted holdings.
4. In **Buy 100 shares or write one cash-secured put?**, enter $20 stock entry,
   $18 strike, $1 premium, $12 at expiration and $0 fees. Buying 100 shares
   would lose $800; writing one put would lose $500. At a zero stock price the
   put would lose $1,700. Try $25 instead: the stock gains $500 but the put
   is capped at $100. These are alternative outcomes, not expected returns.
   For the separate kernel-backed Options Lab, from `product/` run
   `python3 -m atlas --preview-server`, open the displayed loopback address,
   and choose the interactive Options Lab. Compare the premium with the loss
   at a zero terminal price and cash needed upon assignment. Neither screen
   transfers balances or proves available collateral.

### Clear, reopen and replay

Use only the invented sample. Import it, then add a $7 paper position called
TOY. The total is now $10,007. Close the tab without clearing it, then open the
download again in a new tab. Expect no snapshot and disabled comparisons.
Select the same CSV again: the total is $10,000, not $10,007. The original
CSV is unchanged; manual additions and scenarios are not part of that file.
**Clear this session** also empties the workbench without deleting the source.
This walkthrough checks replay of a disposable input, not an encrypted backup,
device erasure, broker reconciliation, or private account recovery.

### If a download stops working: paper rollback

The maintenance check uses two **different** downloads:
[current (from this revision)](../preview/Atlas-Paper-Workbench.html)
and [fallback (December 3)](https://github.com/lvlunario/quant_trading_tool/blob/90d0e086b2fae6873f0b7f397a4a91968ec143c0/product/preview/Atlas-Paper-Workbench.html).
Use **Download raw file** on the fallback page; save it separately. Do not
replace any file on the branch. The fallback says **Clear everything**:
like the current version, it clears the session, not the source CSV.

From `product/` in the candidate checkout, with Node and sandboxed Chrome:

```sh
node paper_workbench/chrome-smoke.cjs google-chrome --rollback /path/to/downloaded-fallback.html
```

With Node but no Chrome, run `node paper_workbench/rollback.cjs /path/to/downloaded-fallback.html`.
This verifies the same three digests and exercises the embedded calculations in
both downloads. A pass here does **not** test the file picker, session clearing
or rollback in a real browser. Use the Chrome rehearsal for those.

The check matches the SHA-256 of both HTML files and the invented sample
against [the recorded pins](rollback.cjs) **before opening either app**. It
uses a disposable browser profile. The current version imports the $10,000
sample and adds $7 of TOY. The check closes that tab, opens the older HTML
empty, and imports the unchanged CSV. Expect $10,000 again: DEMO $5,000,
PAPER $2,500, CASH $2,500, and no TOY or comparison. No portfolio is restored.
To return to the current app, close the fallback and open the current download.

On a digest mismatch, stop: do not disable verification or use account data
to diagnose it. Retrieve the exact linked file again. If the build is
intentionally replaced, record the new commit and digest, retest both directions
of the version selection manually or in CI, and update the checkpoint links.
The rehearsal does not change a deployment, release a version, or verify
authenticated access, encrypted backup recovery or founder acceptance.

The stock-purchase and option comparisons use the same baseline but separate
assumptions. You can keep both results visible. Editing a scenario clears only
its own result; editing or replacing the baseline clears both.

### File contract

UTF-8, exact header `symbol,market_value_usd`, one long stock value per paper
symbol plus exactly one `CASH` row. CASH is reserved for USD cash, never a
security. Use ordinary nonnegative decimal dollars; no currency signs,
thousands separators, formulas, negatives or extra metadata. Use uppercase
letters (1–6), optionally followed by a dot/dash and a one- or two-letter
class suffix. These are labels, not verified securities. A snapshot must have
a positive total. Replacing a snapshot is all-or-nothing: if a file fails to
read or validate, Atlas clears the old comparison and labels the previously
accepted allocation as unchanged. If manual edits were pending, a rejected
file leaves those entries in place and comparisons disabled until you apply
the edits. An accepted replacement discards the draft. With no previous snapshot, analysis stays
unavailable. At most 200 data rows including cash, 64 KiB, and
$999,999,999,999.99 total. The whole file is rejected on any invalid row.
Header and cells may be individually double-quoted; LF/CRLF and an optional
leading UTF-8 BOM are supported. No footers, comments or blank data rows.

No broker reconciliation, identity checks, dates or live pricing. No shorts,
option holdings, debt, taxes, cost basis, fees, FX, forecasts or trade
recommendations. In particular, a calculated allocation is not a suggestion
to buy. Do not paste real holdings, screenshots or broker exports in issues,
comments, chat or this public repository. Offline processing reduces disclosure
by the app; it does not certify device/browser security or authorize private
use. The public file is application code and contains no submitted snapshot.

### Rebuild and verify

From `product/`, run:

```sh
python3 paper_workbench/build.py
python3 paper_workbench/build.py --check
node --test paper_workbench/core.test.cjs paper_workbench/bundle.test.cjs
python3 -m unittest discover -s tests
```

The distributed file embeds only the core, UI and stylesheet; its content
security policy pins the two exact script bodies and the stylesheet by SHA-256,
and disallows network connections and form submissions. Rebuild after source
changes. Tests compare the sample with the existing Decimal kernel; this is not
a substitute for testing the actual file picker on a supported device or for
founder acceptance.
