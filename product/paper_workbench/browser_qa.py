"""Optional offline GUI check. Run against the single-file bundle, never an account file."""

from argparse import ArgumentParser
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def run(bundle: Path, chromium: str | None) -> None:
    if not bundle.is_file() or bundle.suffix.lower() != ".html":
        raise ValueError("Pass a generated local .html bundle.")
    uri = bundle.resolve().as_uri()
    requests, errors = [], []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=chromium, chromium_sandbox=True
        )
        ctx = browser.new_context(offline=True, service_workers="block")
        # Record even attempted external subrequests and block before transport.
        ctx.route("**/*", lambda route: (
            route.continue_() if route.request.url == uri else route.abort()
        ))
        ctx.on("request", lambda request: requests.append(request.url))
        ctx.add_init_script("""
            window.qaPolicyViolations = [];
            document.addEventListener('securitypolicyviolation', (event) =>
                window.qaPolicyViolations.push(event.violatedDirective));
        """)
        page = ctx.new_page()
        page.on("pageerror", lambda error: errors.append(error.name))
        page.goto(uri)
        ui = page.locator
        baseline, scenario = ui("#baseline"), ui("#scenario")

        ui("#sample").click()
        expect(baseline).to_contain_text("$10,000.00")
        expect(baseline).to_contain_text("80.00%")
        for name, value in zip(("spot","strike","premium","terminal","fee"),
                               ("20","18","1","12","0")):
            ui("#" + name).fill(value)
        ui("#put").click()
        expect(ui("#put-result")).to_contain_text("-$500.00")
        expect(ui("#put-result")).to_contain_text("-$800.00")
        ui("#reset").click()
        expect(ui("#compare")).to_be_disabled()
        expect(ui("#put-result")).to_be_empty()

        ui("#cash").fill("200.25")
        ui("#symbol").fill("TOY")
        ui("#value").fill("300.75")
        ui("#add").click()
        expect(baseline).to_contain_text("TOY")
        expect(baseline).to_contain_text("$501.00")

        def choose(payload: bytes):
            ui("#file").set_input_files({
                "name": "synthetic.csv", "mimeType": "text/csv", "buffer": payload,
            })

        choose(b"symbol,market_value_usd\r\nTEST,150.01\r\nCASH,99.99\r\n")
        expect(baseline).to_contain_text("TEST")
        expect(baseline).not_to_contain_text("TOY")
        expect(baseline).to_contain_text("$250.00")
        before = baseline.inner_text()
        ui("#candidate").fill("PAPER")
        ui("#amount").fill("60.00")
        ui("#compare").click()
        expect(scenario).to_contain_text("PAPER")
        expect(scenario).to_contain_text("$39.99")
        assert baseline.inner_text() == before, "Scenario modified baseline"
        ui("#amount").fill("100.00")
        ui("#compare").click()
        expect(ui("#scenario-error")).not_to_be_empty()
        expect(scenario).to_be_empty()
        assert baseline.inner_text() == before, "Rejected scenario modified baseline"

        choose(b"symbol,market_value_usd,UNSUPPORTED_PRIVATE_COLUMN\n"
               b"TEST,2.00,INVENTED_SENSITIVE_MARKER\nCASH,0.00,\n")
        expect(ui("#error")).not_to_be_empty()
        expect(ui("#status")).to_contain_text("last accepted snapshot")
        assert baseline.inner_text() == before, "Rejected file displaced previous snapshot"
        expect(ui("#compare")).to_be_enabled()
        expect(ui("body")).not_to_contain_text("INVENTED_SENSITIVE_MARKER")
        expect(ui("body")).not_to_contain_text("UNSUPPORTED_PRIVATE_COLUMN")

        ui("#reset").click()
        expect(baseline).not_to_contain_text("$250.00")
        expect(scenario).not_to_contain_text("$39.99")
        expect(ui("#file")).to_have_value("")
        page.reload()
        expect(baseline).not_to_contain_text("$250.00")
        assert not [url for url in requests if url != uri], "Unexpected subrequest"
        assert not errors, "Uncaught page error"
        assert not page.evaluate("window.qaPolicyViolations"), "CSP violation"
        print("PASS: sandboxed Chromium", browser.version,
              "offline sample / manual / CSV / scenario / rejection / reset")
        browser.close()


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    parser.add_argument("--chromium", help="Optional path to installed Chromium executable")
    args = parser.parse_args()
    run(args.bundle, args.chromium)
