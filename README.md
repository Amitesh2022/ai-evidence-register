# AI Evidence Register

## One-sentence benefit
Keep important information about every workplace AI system in one clear and trusted place.

## Live demo
[Watch the product demo](docs/demo.webm)

## Screenshots
![AI Evidence Register](docs/screenshot.png)

## Main features
- See registered AI systems and owners.
- Find systems needing urgent attention.
- Add a system through a clear form.
- Follow work from draft to approval.

## Technology used
React provides the user interface. Java and Spring Boot provide the shared service. Automated checks cover both parts.

## Installation instructions
1. Run `cd backend && mvn spring-boot:run`.
2. In another terminal, run `npm install` and `npm run dev`.
3. Open `http://localhost:5173`.

## Commercial licensing/contact
For commercial use, support, or partnerships, contact [Amitesh2022 on GitHub](https://github.com/Amitesh2022).

## Business problem and users
Organisations need to know which AI systems they use, who owns them, and whether they have been reviewed. Business owners, risk teams, legal teams, procurement teams, and public-service managers can use this product.

## Key workflows
- Review the full register.
- See approved and high-priority systems.
- Add a system and assign an owner.
- Follow review progress.

## React highlights
React keeps the pages, form, summary cards, and list in sync. The screen refreshes after Java saves a system. Automated checks protect important behaviour.

## Java backend highlights
Spring Boot lists, searches, creates, and updates records. It checks information, gives clear errors, provides a health check, and includes Java tests.

## Architecture and state flow
The browser asks Java for the register. Java checks and saves new information, then React refreshes the list.

## Accessibility and responsive behaviour
Clear headings, labels, keyboard-friendly controls, status text, strong contrast, and flexible layouts help people use the product on phones and desktops.

## Verification commands
Run `npm test`, `npm run build`, and `cd backend && mvn test package`.

## Project structure
`src` holds React, `backend` holds Java, and `docs` holds the screenshot and demo.

## Tradeoffs
Sample information is kept in memory and resets when Java restarts.

## Roadmap
Add sign-in, evidence files, reminders, multilingual pages, reports, and a permanent database.
