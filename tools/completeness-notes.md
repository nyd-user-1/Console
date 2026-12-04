# Completeness: how it is made

`parts/completeness-data.js` and `parts/coverage-data.js` are written by `tools/completeness.mjs`. To refresh the source totals:

    node tools/with-keys.mjs ~/Code/NYSgpt/.env.local -- node tools/completeness.mjs

`with-keys.mjs` reads the keys from the env file and passes them to the script as environment variables only. The script makes one GET at a time, a second apart, with a plain User-Agent, about 280 requests (5 minutes). `--reuse` rebuilds the files from the totals already stored, with no requests; `--only=<text>` asks again only for entries whose id contains the text.

Inputs: `~/Code/NYSgpt/docs/reports/2026-11-14-data-holdings/data/holdings-tables.csv` (rows held, counted 16 November 2026), `~/Code/NYSgpt/docs/sketches/apimap/registry.json` and `index.json`, `~/Downloads/NYSgpt-catalog-2026-11-12/catalog-topics.js` (Lab name to stored name, and the planned tables), `parts/lab-catalog.js`.

## Decisions

- Coverage: the 70 APIs that `index.json` marks as held, plus GovInfo and the New York State Senate's Open Legislation API (named in brief 95), plus six sources whose tables are held and match endpoint names one to one: Regulations.gov, openFDA, ClinicalTrials.gov, PubMed, OpenAlex and the Federal Audit Clearinghouse.
- Keys: an api.data.gov key from NYSgpt's env file (`OPENEI_API_KEY`) serves Congress.gov, GovInfo, Regulations.gov, OpenFEC, the Federal Audit Clearinghouse and OpenEI. Stored requests show `DEMO_KEY` in its place, so anyone can run them.
- A fifth status, "Different unit", for entries with a unit note: the source total is shown, the percent is not.
- Entries asked by Congress or year (Congress.gov, GovInfo bill status, Lobbying Disclosure, Federal Register): the source total is the sum over the range the table holds, and each Congress or year is listed. Rows held per Congress or year are "Not measured": that needs one Athena count per table, which is AWS spend.
- Federal Register: the documents list's `count` stops at 10,000, so the total is the sum of the yearly facet.
- Status comes from the unrounded ratio; a percent under 100 rounds down (99.96 reads 99.9 and Short).
- Lab ties: 190 entries link to a Lab table, by the catalog's stored name, by name and row count within 2%, and two FDIC tables by hand. The rest are not in the Lab's catalog. The Lab's catalog has no views, so no view lists its source tables.
- Care Compare (data.cms.gov provider data) is left out: its tables hold more rows than the current release (`cc_23ew_n7w9` holds 46,344; the source's current release has 7,471), so they likely hold several releases.
- The menu item sits under References after API explorer, in the list's alphabetical order.
- API explorer endpoints with no entry open a "Not measured" report.

## Held APIs with no entry, and why

- Listed twice in the index; the other listing has entries: Federal Register API, Census Data API.
- Loaded from bulk files, with no endpoint tied to a table: CFPB HMDA files, Survey files, Agreements databases, Consumer Credit Trends, Mortgage Performance Trends; EIA API v2 (both listings; also no EIA key on hand); RePORTER ExPORTER files; Form 5500 filings; Exempt and political organization data; FERC eLibrary and Form 1/714 data; FERC Data API; U.S. Code downloads (both listings); USAspending API (counts by POST only).
- No table found in the holdings file: CFPB Consumer Complaint Database API, OpenFEMA API, USAJOBS (three APIs), the NREL and DOE developer APIs (alternative fuel stations, PVWatts, solar, wind, buildings, incentives, utility rates by region), DOE CODE, DOE Data Explorer, DOE PAGES, E-Link 2, Conference Information, CISA KEV feed, CSAF advisories, RSS feeds, Vulnrichment, .gov registry data, Data Commons.
- The source states no count that matches a table: eCFR API (both listings), EDGAR APIs (both listings; per-company files), NuDat.
- HMDA Data Browser API: the year range of `hmda_lar` is not on file, so the matching source total cannot be chosen.
- data.cms.gov (both listings): see Care Compare above.
- USPTO Open Data Portal: no key on hand (the PatentsView entry records it).
- DataWeb API: counts by POST only.
- The state bill tables in `govblock_legislative` (bills, votes, sponsors and others) were not tied to a source API.

## Planned tables in the Lab's catalog, never built (132)

- AI Chips and Data Centers (1): Data Centers and Chips
- AI Models and Benchmarks (3): Benchmark Leaders, Model Prices and Scores, Models by Organization
- AI Policy and Safety (1): AI Labs and Lobbying
- Bills (4): Bills and the U.S. Code, Bills by Subject and Year, Days to Passage, Model Bill Copies
- Campaign Donations (4): Donors and Lobbyists, Donors by Employer and Occupation, Donors by ZIP Code, Federal Contractors and Donations
- Campaign Spending (2): Money Between Committees, Spending by Vendor and Purpose
- Candidates and Committees (1): Candidate Money by Cycle
- Child Care (5): Child Care Awards by County, Cost and Income by County, Facilities by Legislative District, Legislators and Child Care Supply, Slots per Child by County
- Election Results (6): District Margins over Time, Ranked-Choice Rounds, Results and Campaign Money, Results by Office and Year, Split-Ticket Counties, Turnout by County
- Electricity Demand (1): Load and Prices by Hour
- Electricity Prices (2): Hourly Prices by Region, Price Spikes
- Employee Benefit Plans (6): Employers' Plans and Company Filings, Insurance Contracts in Plans, Pension Funding Levels, Plan Assets by Year, Plan Service Providers and Fees, Plans by Employer
- Federal Budget and Accounts (2): Daily Cash Balance, Tax Collections and Federal Awards by State
- Federal Contracts (5): Agency Spending by Industry, Awards by Recipient and Year, Contractors and Company Filings, Opportunities to Awards, Sole-Source Contracts
- Federal Debt and Interest Rates (3): Auction Results, Debt by Month, Interest Costs by Security Type
- Federal Grants and Loans (2): Awards and Patents, Awards by State and District
- Federal Trust Funds (1): Trust Fund Balances
- Health Care Prices (2): Price Range by Procedure and County, Rates Compared to Medicare
- Health Care Providers (2): Providers and Federal Awards, Providers by County and Specialty
- Health Insurance Plans and Networks (3): Employers' Health Plans, Network Size by Plan, Providers in Many Networks
- Legislators and Committees (4): Bill Outcomes by Sponsor, Committee Throughput, Legislators and Campaign Money, Results and Legislators
- Lobbying (7): Former Officials Who Lobby, Lobbying and Bills, Lobbying and Campaign Giving, Lobbying and Federal Awards, Lobbying by Issue and Year, Lobbying Spend by Client and Year, Lobbyists and Their Clients
- New York State Budget (4): Contracts by Vendor, School Funding per Pupil, Spending by Agency and Year, State Contractors and Federal Awards
- Nonprofits (6): Foundation Grants, Nonprofit Finances by Year, Nonprofits and Benefit Plans, Nonprofits and Federal Grants, Nonprofits by State and Type, Revoked Organizations by State
- Nuclear Experiments (1): Measurements by Nuclide
- Nuclear Reaction Data (1): Cross Sections by Nuclide and Reaction
- Nuclear Science Papers (4): Authors and Labs by Output, Nuclear Patents, Nuclear Research Awards, Papers by Nuclide
- Nuclear Structure and Decay (1): Decay Data by Nuclide
- Patent Citations (2): Most-Cited Patents, Patents and Research Papers
- Patent Examination (1): Examination Time by Technology
- Patent Litigation (1): Patent Litigation by Company
- Patent Owners and Inventors (1): Patents by Company and Year
- Patent Ownership Transfers (1): Ownership Transfers
- Patents (1): AI Patents by Company
- Political Advertising (10): Ads by ZIP and County, Ads Running by Week, Advertiser Profiles, Audience Targeting, Cost per 1,000 Impressions, Spend and Campaign Finance, Spend and Election Results by District, Spend and Nonprofit Filings, Spend by Congressional District, Spend by Election Cycle
- Polls and Surveys (4): Poll Accuracy, Poll Averages by Race, Question Trends, Survey Answers by Group
- Power Generation and Fuel Mix (1): Fuel Mix by Region and Day
- Power Plants and Utilities (1): Power Plants by State
- Research Papers (3): AI Labs and Federal Awards, Papers by Organization and Year, Research Funding by Funder
- School Sports (3): Player Season Leaders, School Results and Sports, Team Records by Season
- SEC Filings (3): Companies and Lobbying, Companies and Patents, Filings by Form and Year
- SEC Financial Statements (1): Company Financials by Quarter
- SEC Fund Holdings (2): Fund Holdings by Stock, Fund Portfolios
- SEC Insider Trading (1): Insider Trades by Company
- Solar Energy (2): Energy Awards and Solar Capacity by State, Rooftop Solar by County
- Tariffs and Trade (5): Duty Rates by Country, Imports and Duties by Country, Rulings by Product Word, Rulings by Tariff Code and Year, Tariffs and Lobbying
- U.S. Law (3): Laws Behind Federal Programs, Section Cross-References, Sections by Title
- Vehicle Safety (1): Ratings by Make and Year
- Votes (1): Voting Agreement
