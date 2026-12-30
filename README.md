# Industry Inventory & Order Portal — Open-Ended Security Practical Starter

## Real-world use case
A fictional small-business supplier uses a web portal to search its product catalogue, view order records, adjust stock and review management stock reports. This is a common business workflow in retail, wholesale, warehousing and distribution.

All products, order references and customer codes are synthetic. No university, student, staff, patient or real customer data is included.

## Which project should the group use?
The instructor will confirm one of these main-project options:
- Use this supplied starter application as the common practical project; or
- Use a group's own suitable application only if the instructor explicitly approves it.

For a consistent open-ended examination, the recommended default is this supplied starter application for every group. OWASP WebGoat is also required as a separate controlled learning environment.

## Requirements
- Node.js 20 LTS or later
- npm
- Git
- Browser
- Docker Desktop/Engine for WebGoat

## Run this application
1. Extract the ZIP.
2. Open a terminal in the `Industry_Inventory_Order_Security_Lab` folder.
3. Install packages: `npm install`
4. Start: `npm start`
5. Browse to `http://127.0.0.1:3000`
6. Run baseline tests in another terminal: `npm test`

The app binds to loopback only. Do not expose it publicly.

## Application features
- Product catalogue search
- Order record lookup
- Stock adjustment
- Management stock report

The source contains multiple deliberately introduced security weaknesses suitable for investigation. Students must identify and validate the weaknesses, explain their impact, choose fixes and prove the fixes with tests and re-scanning. The source comments point to broad learning areas but do not provide secure remediation code.

## Static analysis
Install Semgrep using its official documentation, then run:
`semgrep scan --config auto .`

Use SonarQube Community Build if available and supported for your environment. Follow the current official scanner instructions.

Use CodeQL if the current CodeQL CLI supports the project's JavaScript source and your environment can create and analyse a database. If unavailable, document the limitation and perform Semgrep plus manual source review. Never invent scan output.

## Dynamic assessment
OWASP ZAP can be used against `http://127.0.0.1:3000` only. Start with passive analysis. Active scanning requires instructor approval and must remain limited to this local training application.

## WebGoat
Use the official OWASP WebGoat project and documentation:
- https://github.com/WebGoat/WebGoat
- https://owasp.org/www-project-webgoat/

A commonly used local-only Docker launch command is:
`docker run --rm -p 127.0.0.1:8080:8080 -p 127.0.0.1:9090:9090 webgoat/webgoat`

Open `http://127.0.0.1:8080/WebGoat`. WebWolf may be available at `http://127.0.0.1:9090/WebWolf`. Confirm current instructions in the official repository if image or port configuration changes.

## Git workflow
Create a baseline commit and a working branch before edits:
`git init`
`git add .`
`git commit -m "Baseline inventory portal"`
`git switch -c security-review`

Commit each remediation separately. Add `node_modules/` and the generated database to `.gitignore` before committing.

## Safety
- Training application only; not production software.
- Do not use real business/customer data.
- Do not deploy publicly.
- Do not scan any external host.
- Preserve an original copy and work on a branch.
