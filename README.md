# Playwright workshop enrollment

A small, original TypeScript Playwright framework for a fictional workshop enrollment page. The form runs locally and uses synthetic data. It keeps the enrollment in the browser for the current session.

## Run it from Codex Desktop

Open the extracted `playwright-enrollment` folder as a Codex Desktop project. Ask Codex to run the commands below from that workspace. You’ll need a supported Node.js version (20 or newer), npm, and a free local port 4173.

```sh
npm ci
npx playwright install chromium
npm test
npm run report
```

Playwright starts the page at `http://127.0.0.1:4173/` for the test run and stops it afterward. To try the page yourself, run `npm start` and open that address. Stop the manual server before starting the tests so the suite can launch its own instance.

## Build it from an empty folder

1. Run `npm init -y` and `npm install -D --save-exact @playwright/test@1.65.1`. Add the scripts from [package.json](package.json).
2. Build the [HTML page](app/index.html) and the [Node server](app/server.mjs). Start with the details, review, and confirmation panels. Give the form controls labels and name each panel from its heading.
3. Add [the Playwright config](playwright.config.ts). Set the test directory, the Chromium project, and the base URL. Connect `webServer` to `npm start` and add the terminal list and HTML reporters.
4. Create [EnrollmentPage.ts](test/playwright/pageobjects/EnrollmentPage.ts). Use role-based locators for the form and review controls. Wrap browser interactions in methods named after what the attendee does.
5. Add [the fixture](test/playwright/fixtures.ts). Extend Playwright’s built-in `test` with an enrollment page that already has the form open. Keep the fictional attendee name and workshop labels in [test data](test/playwright/test-data/workshops.ts).
6. Write [the enrollment spec](test/playwright/tests/enrollment.spec.ts). Let the test describe the scenario and assert the visible outcome. For the edit case, verify the first selection on review, the preserved name when editing, and the revised workshop on both review and confirmation.
7. Install Chromium and execute the suite. Open the HTML report to review each result and the steps in that test.

| Scenario | Expected outcome |
| --- | --- |
| Confirm the chosen workshop | The confirmation names the attendee and selected workshop. |
| Submit without a name | The form shows the error, focuses the name field, and stays on the details step. |
| Edit the workshop before confirming | The attendee name survives the edit and the new workshop appears in the confirmation. |

## Inspect a trace

```sh
npm run test:trace
npm run report
```

Open the revised-workshop test in the report, then select its trace. Step through the review, edit, and confirmation actions and compare the DOM snapshots. The regular test command retains traces and screenshots on failure. The trace command records and keeps traces for passing runs too.

To see the edit test catch a regression, temporarily change the confirmation in `app/index.html` to always display `Playwright Foundations`. Run `npm test -- --grep "confirms the revised workshop"`. The review should show the revised selection and the confirmation assertion should fail. Restore the confirmation to use `workshop.value`, then rerun `npm test`.

Playwright reference guides for [page objects](https://playwright.dev/docs/pom), [fixtures](https://playwright.dev/docs/test-fixtures), and [Trace Viewer](https://playwright.dev/docs/trace-viewer).

## Run the suite on a GitHub pull request

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs for pull requests targeting `main`. It starts an Ubuntu runner, installs Node.js 24 and the locked npm dependencies, installs Chromium and its Linux dependencies, then calls `npm test -- --workers=1`. The Playwright config starts and stops the demo server on the runner.

Open the pull request's **Checks** tab and select **Chromium tests**. In the workflow run, download the **playwright-report** artifact and extract it. To serve the extracted report with the local Playwright CLI, run:

```sh
npx playwright show-report /path/to/extracted/playwright-report
```

The workflow uploads the report after a passing or failing test run. A test failure still fails the check.
