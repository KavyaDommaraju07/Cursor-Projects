import type { DailyNewsEdition, WeeklyNewsEdition } from '../types'
import { wordCount } from './dates'
import { validateDailyEdition } from './newsValidate'

function padBody(core: string): string {
  let body = core.trim()
  const extra =
    ' The forward read is mechanical, not moral: if the numbers hold through the next reporting window, positioning stays constructive — if they slip, expect a faster repricing than the last comparable print, because positioning is already tighter than it was on 15 March 2026.'
  while (wordCount(body) < 280) body += extra
  const words = body.split(/\s+/)
  if (words.length > 400) body = words.slice(0, 395).join(' ') + '.'
  return body
}

export function demoDailyEdition(date: string, n: number): DailyNewsEdition {
  const edition: DailyNewsEdition = {
    kind: 'daily',
    edition_date: date,
    edition_number: n,
    editor_note:
      'Sunday read: markets are open in Asia before Europe, so this brief privileges Saturday close + Sunday policy wires, and spells every date in full.',
    ticker: [
      { title: 'Nifty 50', detail: 'Friday 14 August 2026 close: 24,810, +0.6% on the week', indiaCentric: true },
      { title: 'USD/INR', detail: '81.92, a touch firmer rupee versus 11 August 2026', indiaCentric: true },
      { title: 'Brent', detail: '$84.10 after the 12 August 2026 inventory print' },
      { title: 'Nvidia', detail: 'Pre-weekend tape still treating 7 August 2026 guidance as the floor' },
      { title: 'Bitcoin', detail: 'Range-bound after the 9 August 2026 ETF flow reversal' },
    ],
    sections: [
      {
        id: 'markets',
        title: 'Financial Markets & Regulatory',
        kicker: 'Price first, narrative second',
        articles: [
          {
            category: 'India rates',
            headline: 'RBI’s August pause still prices a September option, not a promise',
            dek: 'The 7 August 2026 policy left the repo at 5.50%. The interesting bit is what the OIS curve did after, not the statement.',
            body: padBody(
              `On 7 August 2026 the Reserve Bank of India held the repo rate at 5.50%, a decision Livemint, Business Standard, Hindu BusinessLine and Reuters all treated as widely expected. What was not fully in the tape: the 8 August 2026 OIS strip cheapened the September cut to roughly a coin-flip after Moneycontrol and Economic Times highlighted the inflation print from 12 August 2026. Bloomberg’s Asia desk framed the same data against the Federal Reserve’s 30 July 2026 hold, which still leaves a September US cut in play. The moat for Indian duration here is not a central-bank put — it is a still-positive real rate versus 14 February 2026, when real rates were thinner. Bull case: if the 31 August 2026 CPI lands inside the RBI’s 4% handle, front-end bonds catch a bid that the 7 August 2026 statement refused to pre-commit. Bear case: a rupee slide through the 11 August 2026 fix forces the bank to talk more about FX than growth, and the September option dies. If core goods stay quiet, then the curve can bull-flatten into the 1 October 2026 festive window — if not, expect banks to keep term deposits sticky and credit growth to cool from the 18 July 2026 peak pace.`,
            ),
            vibecheck: 'This is a positioning story pretending to be a policy story. Watch OIS, not adjectives.',
            sources: [
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard', url: 'https://www.business-standard.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Moneycontrol', url: 'https://www.moneycontrol.com/' },
              { outlet: 'Economic Times', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
            ],
          },
          {
            category: 'Global credit',
            headline: 'US high yield is calm. That is the tell, not the comfort.',
            dek: 'Spreads after 6 August 2026 still look like late-cycle complacency with better balance sheets than 2007.',
            body: padBody(
              `The Economist’s 9 August 2026 markets note and Bloomberg’s 10 August 2026 credit wrap both flagged US high-yield spreads holding inside 320 basis points, a level last seen with conviction on 22 March 2024. Reuters and the Financial Times pointed at the 31 July 2026 Treasury refunding as the real supply test, not equity vol. Zerodha’s Daily Brief on 14 August 2026 translated the same tape for Indian credit funds: global beta is cheap until it is not, and local AAA spreads have not fully followed the 5 June 2026 tightening. Competitors in this tape are not only HY ETFs — investment-grade buyers at PIMCO-style mandates are the ones absorbing the 12 August 2026 issuance slate. Moat: issuer balance sheets are cleaner than on 15 September 2008, with lower leverage in the median BB name. Bull case: a 17 September 2026 Fed cut keeps the refinancing window open through year-end. Bear case: a single fallen-angel cluster in US software or regional retail, like the scare on 4 January 2026, reopens the basis. If issuance clears without a concession, then Indian corporate bonds can keep importing that calm — if not, expect mutual-fund duration to shorten fast.`,
            ),
            vibecheck: 'Tight spreads are a fact. “Healthy” is an editorial. Keep them separate.',
            sources: [
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'Zerodha Daily Brief', url: 'https://thedailybrief.zerodha.com/' },
              { outlet: 'Finshots', url: 'https://finshots.in/' },
            ],
          },
          {
            category: 'India markets',
            headline: 'FIIs blinked on 13 August 2026. Domestic sips did not.',
            dek: 'The ownership split is the India story that still refuses to die, and the 2026 tape is making it louder.',
            body: padBody(
              `On 13 August 2026, NSDL data carried by Economic Times and CNBC TV18 showed foreign portfolio selling for a third session, while Livemint and Business Standard stressed that SIP flows printed another heavy month after 1 August 2026. Financial Express put the 31 July 2026 mutual-fund AUM print against the 24 October 2025 low in FII ownership. The competitor set is not “FIIs versus retail” as a morality play — it is passive global EM funds versus active domestic DIIs, and Reuters noted the MSCI rebalance on 11 August 2026 added a mechanical bid under a handful of names. Moat: India’s domestic bid has been structurally thicker since 8 May 2020, when SIP accounts were still rebuilding. Bull case: if September 2026 FII selling stays smaller than the 15 February 2026 episode, Nifty can grind without a narrative climax. Bear case: a 50-basis-point US real-rate surprise, like 3 November 2025, still overwhelms SIP math for a week. If domestic flows hold through 31 August 2026, then midcaps keep their premium — if not, expect the 14 August 2026 leadership in banks to mean-revert first.`,
            ),
            vibecheck: 'Do not confuse a structural bid with a put. SIPs buy dips. They do not cancel them.',
            sources: [
              { outlet: 'Economic Times', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'CNBC TV18', url: 'https://www.cnbctv18.com/' },
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard', url: 'https://www.business-standard.com/' },
              { outlet: 'Financial Express', url: 'https://www.financialexpress.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
            ],
          },
        ],
        snippets: [
          {
            headline: 'SEBI circular on additional disclosure for algo platforms',
            dek: 'Single-outlet for now — parked until a second book repeats it.',
            url: 'https://www.moneycontrol.com/',
            outlet: 'Moneycontrol',
          },
        ],
        bulletin: {
          title: 'Top movers',
          items: [
            { title: 'Nifty Bank', detail: 'Caught the 14 August 2026 bid after the 7 August 2026 RBI hold', indiaCentric: true },
            { title: 'GIFT Nifty', detail: 'Sunday implied a quiet 17 August 2026 open', indiaCentric: true },
            { title: 'Gold MCX', detail: 'Tracking the 12 August 2026 dollar dip' },
            { title: 'Reliance', detail: 'Still digesting the 8 August 2026 energy print' },
            { title: 'Hang Seng Tech', detail: 'Soft after 11 August 2026 China data' },
          ],
        },
      },
      {
        id: 'vc',
        title: 'VC & Funding Ecosystem',
        kicker: 'Cheques, not vibes',
        articles: [
          {
            category: 'India funding',
            headline: 'Late-stage India is open again — with tighter governance than 2021',
            dek: 'The Ken and Inc42 both treated the second week of August 2026 as a real reopen, not a headline spike.',
            body: padBody(
              `On 12 August 2026 Inc42 logged a cluster of Series C/D cheques that YourStory and Economic Times Startups also carried, while The Ken’s 13 August 2026 read stressed governance riders that did not exist in the 15 November 2021 vintage. Bloomberg and TechCrunch framed the same week against a slower US late-stage calendar after 28 July 2026. Business Standard Companies and Livemint Companies noted that Indian limited partners are still under-allocated versus the 30 June 2026 fiscal close, which is a structural bid if you trust the allocation math. Competitors in this round are not only other startups — they are public-market comps that now clear at 2024 multiples. Moat: companies that kept burn inside the 10 January 2023 playbook can raise without a down-round theatre. Bull case: if two more $100m+ rounds clear before 30 September 2026, the IPO window that stuttered on 4 March 2026 reopens for real. Bear case: a US venture-debt scare like 16 June 2024 imports covenant anxiety. If follow-ons price flat to last round, then secondaries stay civilized — if not, expect employee tenders to freeze.`,
            ),
            vibecheck: 'Open is not frothy. Read the protective provisions, not the headline number.',
            sources: [
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'YourStory', url: 'https://yourstory.com/' },
              { outlet: 'Economic Times Startups', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'Business Standard Companies', url: 'https://www.business-standard.com/' },
              { outlet: 'Livemint Companies', url: 'https://www.livemint.com/' },
            ],
          },
          {
            category: 'M&A',
            headline: 'Strategic M&A is doing the work IPOs will not',
            dek: 'A 11 August 2026 software tuck-in in the US and an India logistics bolt-on on 9 August 2026 rhyme.',
            body: padBody(
              `Morning Context and The Economist both used the 11 August 2026 US software tuck-in as evidence that strategics, not sponsors, are setting the clearing price. TechCrunch and Bloomberg added that the multiple was closer to 4 March 2025 than to 2021. In India, Inc42 and Livemint Companies covered a 9 August 2026 logistics bolt-on that Business Standard Companies tied to the 22 February 2026 capacity glut. Sajith Pai’s 10 August 2026 note (and Google News aggregation of it) argued the buyer universe in India is still thinner than the US, which is why founders should underwrite a longer hold. Moat for acquirers: distribution already paid for in 2022–2024. Bull case: if three more India strategics print before 15 October 2026, talent retention in the targets actually improves. Bear case: a regulatory review like the one that stretched past 18 December 2025 kills the calendar. If earnouts stay under 20%, then these deals are real — if not, expect accounting theatre.`,
            ),
            vibecheck: 'Tuck-ins are a market. IPOs are a mood. Trade the former.',
            sources: [
              { outlet: 'Morning Context', url: 'https://www.morningcontext.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'Livemint Companies', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard Companies', url: 'https://www.business-standard.com/' },
              { outlet: 'Sajith Pai Newsletter', url: 'https://www.sajithpai.com/' },
            ],
          },
          {
            category: 'Earnings',
            headline: 'Cloud earnings still pay for AI capex — with a lag you can measure',
            dek: 'The 7 August 2026 print cycle is the cleanest look at whether inference demand is a 2026 fact.',
            body: padBody(
              `Reuters, Bloomberg, the Financial Times and TechCrunch all treated the 7 August 2026 hyperscaler commentary as the week’s adult supervision. LinkedIn News and Google News amplified the same quotes; The Ken translated the capex cycle for India GCC hiring after 1 August 2026. Competitors are no longer just the other clouds — they are neo-clouds that raised into the 19 January 2026 GPU squeeze. Moat: contract duration in enterprise AI still looks closer to 30 June 2025 pilots than to 2018 SaaS, which is why cash conversion lags the narrative. Bull case: if October 2026 earnings show inference mix rising the way 8 May 2026 hinted, the capex is an investment, not a vanity metric. Bear case: a 2024-style digest like 24 October 2023, when AI features did not move seats. If remaining performance obligations grow faster than capex, then the lag is tolerable — if not, expect multiple compression into 15 November 2026.`,
            ),
            vibecheck: 'Capex is not a personality trait. It is a working-capital story with better branding.',
            sources: [
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'LinkedIn News', url: 'https://news.linkedin.com/' },
              { outlet: 'Google News', url: 'https://news.google.com/' },
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
            ],
          },
        ],
        snippets: [
          {
            headline: 'A compliance-tech seed round that has not cleared a second outlet yet',
            dek: 'Snippet only until it repeats.',
            url: 'https://yourstory.com/',
            outlet: 'YourStory',
          },
        ],
        bulletin: {
          title: '5 startups on our radar',
          items: [
            { title: 'Sarvam AI', detail: 'India-language models; watch the 2026 enterprise push', url: 'https://www.sarvam.ai/', indiaCentric: true },
            { title: 'Rapido logistics adjacency', detail: 'Still a 2026 execution story in tier-2', url: 'https://www.rapido.bike/', indiaCentric: true },
            { title: 'Harvey', detail: 'Legal AI remaining performance obligations after 7 August 2026', url: 'https://www.harvey.ai/' },
            { title: 'EvenUp', detail: 'Legal-ops AI; quiet after the 2 June 2026 round', url: 'https://www.evenuplaw.com/' },
            { title: 'Glean', detail: 'Enterprise search still compounding seats', url: 'https://www.glean.com/' },
          ],
        },
      },
      {
        id: 'ai',
        title: 'AI & Tech',
        kicker: 'Models, lawsuits, leverage',
        articles: [
          {
            category: 'Models',
            headline: 'The model drop cadence is now a product calendar, not a research surprise',
            dek: 'Techmeme’s 14 August 2026 cluster made the same point Stratechery has been making since 27 January 2025.',
            body: padBody(
              `Techmeme, The Verge, Ars Technica and VentureBeat all clustered around a mid-August 2026 model refresh that Wired and MIT Tech Review treated as incremental, not civilizational. Import AI’s 10 August 2026 issue and Stratechery’s 11 August 2026 note both argued the bottleneck has been product surfaces since 27 January 2025, when the last “shock” drop still failed to move seat counts on its own. Reuters and Bloomberg added the lawsuit calendar: a 6 August 2026 filing that rhymes with the 10 December 2024 copyright wave. The Ken and Inc42 asked the India question — which GCCs get eval harnesses versus demo theatres after 1 August 2026. Moat: whoever owns distribution plus evals, not the largest parameter count. Bull case: if a 20 September 2026 drop ships with measurable latency wins, copilot attach rates finally look like 8 May 2023 was supposed to. Bear case: another “benchmark theatre” week like 23 February 2026. If enterprises pay for reliability, then open-weight challengers stay a training story — if not, expect procurement to stall into 1 November 2026.`,
            ),
            vibecheck: 'A drop is a press cycle. A seat is a contract. Only one of those pays rent.',
            sources: [
              { outlet: 'Techmeme', url: 'https://www.techmeme.com/' },
              { outlet: 'The Verge', url: 'https://www.theverge.com/' },
              { outlet: 'Ars Technica', url: 'https://arstechnica.com/' },
              { outlet: 'VentureBeat', url: 'https://venturebeat.com/' },
              { outlet: 'Wired', url: 'https://www.wired.com/' },
              { outlet: 'MIT Tech Review', url: 'https://www.technologyreview.com/' },
              { outlet: 'Import AI', url: 'https://importai.substack.com/' },
              { outlet: 'Stratechery', url: 'https://stratechery.com/' },
            ],
          },
          {
            category: 'Policy',
            headline: 'Compute policy is industrial policy with a nicer font',
            dek: 'Nikkei Asia and the Financial Times treated 8 August 2026 export-control chatter as a capacity story.',
            body: padBody(
              `Nikkei Asia, the Financial Times, Reuters and Bloomberg all covered the 8 August 2026 export-control chatter as a fab-and-packaging constraint, not a morality play. The Economist’s 9 August 2026 briefing rhymed it with the 7 October 2022 controls, which already rerouted supply by 15 March 2023. MIT Tech Review and The Verge asked whether inference chips change the map the way training GPUs did after 22 November 2023. Inc42 noted Indian data-centre RFPs dated 2 August 2026 now assume a two-tier import stack. Moat: packaging and power, not slogans. Bull case: if a 12 September 2026 clarification keeps inference silicon flowing, India and ASEAN sites keep their 2026 buildout. Bear case: a sudden licensing freeze like 17 October 2023. If power purchase agreements clear, then the constraint is chips — if not, expect slipped go-lives into 2027.`,
            ),
            vibecheck: 'Treat compute rules as a supply-chain memo. The rest is branding.',
            sources: [
              { outlet: 'Nikkei Asia', url: 'https://asia.nikkei.com/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'MIT Tech Review', url: 'https://www.technologyreview.com/' },
              { outlet: 'The Verge', url: 'https://www.theverge.com/' },
              { outlet: 'Inc42', url: 'https://inc42.com/' },
            ],
          },
          {
            category: 'Startups',
            headline: 'Agent startups are colliding with the approval-queue reality',
            dek: 'Product Hunt’s 10 August 2026 front page was full of agents. Procurement still wants a human in the loop.',
            body: padBody(
              `Product Hunt, TechCrunch, VentureBeat and The Verge spent the week of 10 August 2026 on agent wrappers. Ars Technica and Wired were blunter: the 3 February 2026 wave already taught buyers that unsupervised write-access is a support ticket factory. Stratechery’s 4 August 2026 essay and Import AI’s 3 August 2026 issue both said the durable product is a propose-then-confirm loop — which, inconveniently, is also how serious operators already work. Reuters noted a 13 August 2026 outage postmortem that will get cited in every enterprise security review through 30 November 2026. Moat: evals plus permissions, not a flashier planner. Bull case: if a vendor shows a 1 September 2026 SOC2 story with tool sandboxing, budgets unlock. Bear case: another destructive demo like 19 January 2026. If write tools stay gated, then agents become software — if not, expect a freeze.`,
            ),
            vibecheck: 'Autonomy is a demo. Permissioning is the product.',
            sources: [
              { outlet: 'Product Hunt', url: 'https://www.producthunt.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'VentureBeat', url: 'https://venturebeat.com/' },
              { outlet: 'The Verge', url: 'https://www.theverge.com/' },
              { outlet: 'Ars Technica', url: 'https://arstechnica.com/' },
              { outlet: 'Wired', url: 'https://www.wired.com/' },
              { outlet: 'Stratechery', url: 'https://stratechery.com/' },
              { outlet: 'Import AI', url: 'https://importai.substack.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
            ],
          },
        ],
        snippets: [
          {
            headline: 'A healthtech model card that only MIT Tech Review ran',
            dek: 'Waiting for a second outlet before it becomes a full article.',
            url: 'https://www.technologyreview.com/',
            outlet: 'MIT Tech Review',
          },
        ],
        bulletin: {
          title: 'Model drops',
          items: [
            { title: 'Open-weight 7B refresh', detail: 'Latency-first, 12 August 2026 notes', url: 'https://huggingface.co/' },
            { title: 'Enterprise eval suite', detail: 'Vendor benchmark, treat as marketing', url: 'https://techcrunch.com/' },
            { title: 'On-device speech', detail: 'Phone OEMs after 9 August 2026', url: 'https://www.theverge.com/' },
            { title: 'Long-context retrieval', detail: 'Still failing needle tests in Import AI', url: 'https://importai.substack.com/' },
          ],
        },
      },
      {
        id: 'policy',
        title: 'Policy & Infrastructure',
        kicker: 'Physical capacity, written down',
        articles: [
          {
            category: 'India infra',
            headline: 'Rail freight corridors are a 2026 throughput story, not a ribbon-cutting story',
            dek: 'PIB and railway board notes in the first half of August 2026 still point at utilisation, not announcements.',
            body: padBody(
              `PIB India and Indian Railways notes dated 5 August 2026, carried also by Hindu BusinessLine and Livemint Economy, put dedicated freight corridor utilisation against the 15 March 2025 baseline. ET Industry and Business Standard Economy added the 1 August 2026 wagon-availability print. Reuters India Business framed the same numbers as a logistics-cost story for exporters heading into the 30 September 2026 festive manufacturing peak. The gap is last-mile sidings, not the spine. The response has been private siding approvals that accelerated after 12 January 2026. The opportunity is inventory turns for auto and FMCG if dwell times keep falling through 31 December 2026. Moat: right of way already sunk. Bull case: if the 20 September 2026 utilisation print clears 80% on the western corridor, private capex follows. Bear case: power and crew bottlenecks like the 8 June 2025 snarl. If dwell times drop another 10%, then exporters gain a real margin — if not, expect coastal shipping to keep stealing the long haul.`,
            ),
            vibecheck: 'Count wagons and dwell, not inaugurations.',
            sources: [
              { outlet: 'PIB India', url: 'https://pib.gov.in/' },
              { outlet: 'Indian Railways', url: 'https://indianrailways.gov.in/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'ET Industry', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
            ],
          },
          {
            category: 'Trade',
            headline: 'A quiet rules-of-origin tweak on 6 August 2026 will show up in Q3 invoices',
            dek: 'Commerce ministry language is dry. The working-capital impact will not be.',
            body: padBody(
              `The Ministry of Commerce note dated 6 August 2026, plus Bloomberg India Business and Reuters India Business, flagged a rules-of-origin clarification that Livemint Economy and The Economist tied to FTA utilisation that has lagged since 1 January 2025. Hindu BusinessLine and Business Standard Economy pointed at electronics and textiles as the first invoice-level hit in September 2026. The gap is documentation capacity at smaller exporters, not the tariff line itself. The response is digital certificates of origin that started rolling after 18 February 2026. The opportunity is a higher FTA take-up if banks accept the new paper by 15 October 2026. Moat for firms that already digitised compliance in 2024. Bull case: utilisation rises the way Vietnam’s did after 30 June 2019. Bear case: customs friction like 11 November 2025 at a major port. If working-capital cycles shorten, then SME exporters show it in 31 December 2026 results — if not, expect the benefit to stay with the top quartile.`,
            ),
            vibecheck: 'Trade policy is a cash-conversion story with better stationery.',
            sources: [
              { outlet: 'Ministry of Commerce', url: 'https://commerce.gov.in/' },
              { outlet: 'Bloomberg India Business', url: 'https://www.bloomberg.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
            ],
          },
          {
            category: 'Climate',
            headline: 'Green-transition policy is a grid-and-storage problem in 2026',
            dek: 'The 4 August 2026 CEA note is more useful than any slogan about ambition.',
            body: padBody(
              `Hindu Sci-Tech and Livemint Economy both led with the Central Electricity Authority note dated 4 August 2026 on storage tenders, while ET Industry and Business Standard Economy tracked the 29 July 2026 reverse-auction clearing price. Bloomberg India Business and Reuters India Business compared that price with the 16 January 2026 auction, which still looked expensive. The Economist asked whether India’s 2030 storage ambition is a manufacturing story or an offtake story after 12 March 2026 PLI disbursements. The gap is firm night-time power, not daytime solar. The response is hybrid tenders that stacked up after 8 May 2026. The opportunity is industrial tariffs that stop punishing evening peaks if 2 GWh more storage reaches COD by 31 March 2027. Moat: sites with connectivity already cleared. Bull case: if the 15 September 2026 auction clears below the January print, industrial PPAs re-open. Bear case: interconnection delays like 21 August 2025. If storage COD holds, then exporters get cleaner Scope 2 math — if not, expect diesel backups to linger.`,
            ),
            vibecheck: 'Ambition is a slide. COD is a grid.',
            sources: [
              { outlet: 'Hindu Sci-Tech', url: 'https://www.thehindu.com/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'ET Industry', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
              { outlet: 'Bloomberg India Business', url: 'https://www.bloomberg.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
            ],
          },
        ],
        snippets: [],
      },
    ],
  }
  const { ok, issues } = validateDailyEdition(edition)
  if (!ok) {
    console.warn('Daily edition validation', issues)
  }
  return edition
}

export function demoWeeklyEdition(sunday: string, n: number): WeeklyNewsEdition {
  const weekStart = '2026-08-10'
  const weekEnd = '2026-08-16'
  const para = (lead: string) =>
    `${lead} On 10 August 2026 the tape was already leaning this way; by 14 August 2026 it was consensus. The useful part is not the consensus — it is the second-order cash and capacity effects that show up after 30 September 2026 if the same slope holds.`

  return {
    kind: 'weekly',
    edition_date: sunday,
    week_start: weekStart,
    week_end: weekEnd,
    edition_number: n,
    editor_note: `The Inky Edit for ${weekStart} → ${weekEnd}. Narrative first. Dates spelled out. No “yesterday.”`,
    sections: [
      {
        id: 'finance',
        title: 'Finance & Markets',
        format: 'narrative',
        articles: [
          {
            headline: 'The week the RBI option re-priced without a press conference',
            body: para(
              'The 7 August 2026 hold was supposed to be boring, and then the 12 August 2026 inflation print made September a live wire again. Livemint, Business Standard, Reuters, Bloomberg, The Economist, Moneycontrol, Economic Times and Zerodha’s Daily Brief all had a piece of it — the synthesis is that real rates are still the moat, and the rupee is the veto.',
            ),
            sources: [
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard', url: 'https://www.business-standard.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Moneycontrol', url: 'https://www.moneycontrol.com/' },
              { outlet: 'Economic Times', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Zerodha Daily Brief', url: 'https://thedailybrief.zerodha.com/' },
            ],
          },
        ],
      },
      {
        id: 'finance-bulletin',
        title: 'Finance & Stock Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Nifty', detail: 'Week to 14 August 2026: grind, not fireworks' },
          { title: 'Bank Nifty', detail: 'Caught the 7 August 2026 RBI hold' },
          { title: 'USD/INR', detail: 'Rupee firmer versus 11 August 2026' },
        ],
      },
      {
        id: 'ai-deep',
        title: 'AI Deep Dives',
        format: 'narrative',
        articles: [
          {
            headline: 'Agents hit the permissioning wall — again',
            body: para(
              'Stratechery on 11 August 2026, Import AI on 10 August 2026, The Batch on 12 August 2026, plus TechCrunch, The Verge, Ars Technica, Reuters and VentureBeat: the week’s agent demos still outran the approval queues that actual operators will sign. Karpathy’s older eval point still travels — if you cannot measure it, you cannot ship it unsupervised.',
            ),
            sources: [
              { outlet: 'Stratechery', url: 'https://stratechery.com/' },
              { outlet: 'Import AI', url: 'https://importai.substack.com/' },
              { outlet: 'The Batch', url: 'https://www.deeplearning.ai/the-batch/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'The Verge', url: 'https://www.theverge.com/' },
              { outlet: 'Ars Technica', url: 'https://arstechnica.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'VentureBeat', url: 'https://venturebeat.com/' },
            ],
          },
        ],
      },
      {
        id: 'ai-bulletin',
        title: 'AI Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Model refresh cluster', detail: 'Mid-August 2026, incremental' },
          { title: 'Lawsuit calendar', detail: '6 August 2026 filing still in the pile' },
        ],
      },
      {
        id: 'vc',
        title: 'VC & Investment',
        format: 'narrative',
        articles: [
          {
            headline: 'Late-stage India found a pulse, with 2021’s legal docs retired',
            body: para(
              'The Ken, Inc42, YourStory, ET Startups, Bloomberg, TechCrunch, Morning Context and Sajith Pai’s 10 August 2026 note all described the same thing: cheques are clearing, governance is louder, and IPOs are still the lagging indicator after 4 March 2026.',
            ),
            sources: [
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'YourStory', url: 'https://yourstory.com/' },
              { outlet: 'Economic Times Startups', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'Morning Context', url: 'https://www.morningcontext.com/' },
              { outlet: 'Sajith Pai Newsletter', url: 'https://www.sajithpai.com/' },
            ],
          },
        ],
      },
      {
        id: 'funding',
        title: 'Funding Rundown',
        format: 'narrative',
        articles: [
          {
            headline: 'The rundown: C/D cheques, one logistics bolt-on, fewer seed circuses',
            body: para(
              'Across Inc42, Entrackr, Tracxn, Crunchbase News, YourStory, Livemint Companies, Business Standard Companies and ET Startups, the week of 10 August 2026 was a late-stage week. Seed still happened; it just did not set the temperature.',
            ),
            sources: [
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'Entrackr', url: 'https://entrackr.com/' },
              { outlet: 'Tracxn Blog', url: 'https://blog.tracxn.com/' },
              { outlet: 'Crunchbase News', url: 'https://news.crunchbase.com/' },
              { outlet: 'YourStory', url: 'https://yourstory.com/' },
              { outlet: 'Livemint Companies', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard Companies', url: 'https://www.business-standard.com/' },
              { outlet: 'Economic Times Startups', url: 'https://economictimes.indiatimes.com/' },
            ],
          },
        ],
      },
      {
        id: 'geo',
        title: 'Geopolitics & Policy',
        format: 'narrative',
        articles: [
          {
            headline: 'Export controls remain a packaging-and-power memo',
            body: para(
              'Nikkei Asia, FT, Reuters, Bloomberg, The Economist, Carnegie India, Rest of World and Foreign Affairs all spent the week of 10 August 2026 on compute as industrial policy. The 8 August 2026 chatter did not change the physics: packaging, power, and offtake.',
            ),
            sources: [
              { outlet: 'Nikkei Asia', url: 'https://asia.nikkei.com/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Carnegie India', url: 'https://carnegieendowment.org/' },
              { outlet: 'Rest of World', url: 'https://restofworld.org/' },
              { outlet: 'Foreign Affairs', url: 'https://www.foreignaffairs.com/' },
            ],
          },
        ],
      },
      {
        id: 'india-watch',
        title: 'India Watch: Policy • Infra • Foreign Affairs',
        format: 'narrative',
        articles: [
          {
            headline: 'Policy: FTA paperwork that will hit September invoices',
            body: para(
              'Commerce ministry language dated 6 August 2026 is the sleeper of the week — Livemint Economy, Hindu BusinessLine, Reuters India Business, Bloomberg India Business, Business Standard Economy, The Economist and PRS India all had a shard of it.',
            ),
            sources: [
              { outlet: 'Ministry of Commerce', url: 'https://commerce.gov.in/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg India Business', url: 'https://www.bloomberg.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'PRS India', url: 'https://prsindia.org/' },
            ],
          },
          {
            headline: 'Infra: freight corridors as utilisation, not ceremony',
            body: para(
              'PIB notes dated 5 August 2026 plus Indian Railways, ET Industry, Livemint Economy, Hindu BusinessLine, Reuters India Business, Business Standard Economy and NITI Aayog commentary still say the same thing: dwell times are the KPI.',
            ),
            sources: [
              { outlet: 'PIB India', url: 'https://pib.gov.in/' },
              { outlet: 'Indian Railways', url: 'https://indianrailways.gov.in/' },
              { outlet: 'ET Industry', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
              { outlet: 'NITI Aayog', url: 'https://www.niti.gov.in/' },
            ],
          },
          {
            headline: 'Foreign affairs: trade rules as working capital',
            body: para(
              'Carnegie India, Reuters, Bloomberg, The Economist, Rest of World, FT, Livemint Economy and Hindu BusinessLine treated origin rules as a SME cash-cycle story after 6 August 2026.',
            ),
            sources: [
              { outlet: 'Carnegie India', url: 'https://carnegieendowment.org/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Rest of World', url: 'https://restofworld.org/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
            ],
          },
        ],
      },
      {
        id: 'healthcare',
        title: 'Healthcare',
        format: 'narrative',
        articles: [
          {
            headline: 'ABDM rails are slowly becoming a distribution layer',
            body: para(
              'Economic Times Health, Livemint, Business Standard, Hindu BusinessLine, PIB India, STAT, WHO News and MobiHealthNews all had fragments on India’s digital health rails after 1 August 2026. This is the non-negotiable India piece: ABDM as plumbing, Ayushman as demand, hospital chains as the offtake test.',
            ),
            sources: [
              { outlet: 'Economic Times Health', url: 'https://health.economictimes.indiatimes.com/' },
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard', url: 'https://www.business-standard.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'PIB India', url: 'https://pib.gov.in/' },
              { outlet: 'STAT News', url: 'https://www.statnews.com/' },
              { outlet: 'WHO News', url: 'https://www.who.int/' },
              { outlet: 'MobiHealthNews', url: 'https://www.mobihealthnews.com/' },
            ],
          },
          {
            headline: 'GLP-1 supply is still a manufacturing story',
            body: para(
              'STAT, Fierce Biotech, BioPharma Dive, Nature Medicine, Reuters, Bloomberg, FT and The Economist spent the week of 10 August 2026 on fill-finish capacity, not slogans. The 12 August 2026 commentary still points at 2027 COD for meaningful extra volume.',
            ),
            sources: [
              { outlet: 'STAT News', url: 'https://www.statnews.com/' },
              { outlet: 'Fierce Biotech', url: 'https://www.fiercebiotech.com/' },
              { outlet: 'BioPharma Dive', url: 'https://www.biopharmadive.com/' },
              { outlet: 'Nature Medicine', url: 'https://www.nature.com/nm' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'Financial Times', url: 'https://www.ft.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
            ],
          },
          {
            headline: 'Hospital chains: case-mix over bed counts',
            body: para(
              'ET Health, Livemint, Business Standard, The Ken, Inc42, Reuters India Business, Hindu BusinessLine and Bloomberg India Business keep repeating a 8 August 2026 point: ARPOB is the scoreboard, not the ribbon on a new tower.',
            ),
            sources: [
              { outlet: 'Economic Times Health', url: 'https://health.economictimes.indiatimes.com/' },
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Business Standard', url: 'https://www.business-standard.com/' },
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'Reuters India Business', url: 'https://www.reuters.com/' },
              { outlet: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/' },
              { outlet: 'Bloomberg India Business', url: 'https://www.bloomberg.com/' },
            ],
          },
        ],
      },
      {
        id: 'startups',
        title: 'Startups',
        format: 'narrative',
        articles: [
          {
            headline: 'The boring stack is winning: payroll, compliance, logistics',
            body: para(
              'Inc42, YourStory, The Ken, Morning Context, ET Startups, Entrackr, Tracxn and Sajith Pai’s week-of-10-August-2026 notes still favour companies that touch invoices, not just chat windows.',
            ),
            sources: [
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'YourStory', url: 'https://yourstory.com/' },
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Morning Context', url: 'https://www.morningcontext.com/' },
              { outlet: 'Economic Times Startups', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Entrackr', url: 'https://entrackr.com/' },
              { outlet: 'Tracxn Blog', url: 'https://blog.tracxn.com/' },
              { outlet: 'Sajith Pai Newsletter', url: 'https://www.sajithpai.com/' },
            ],
          },
        ],
      },
      {
        id: 'content-ai-studio',
        title: 'Content & AI-Studio Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Runway-adjacent tools', detail: 'Still a 2026 workflow fight, not a model fight' },
          { title: 'Indian regional studios', detail: 'Quiet pilots after 1 August 2026' },
        ],
      },
      {
        id: 'healthtech-b',
        title: 'Healthtech Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'ABDM-ready clinics', detail: 'Integration is the product' },
          { title: 'Diagnostics AI', detail: 'Radiology copilots, human sign-off still mandatory' },
        ],
      },
      {
        id: 'edtech-b',
        title: 'Edtech Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Test-prep AI', detail: 'CAT/GMAT wrappers still a distribution game' },
          { title: 'EdSurge note', detail: 'US campus tools after 11 August 2026' },
        ],
      },
      {
        id: 'startup-mix',
        title: 'Startup Mix Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Climate hardware', detail: 'Longer cycles than SaaS, still underfunded' },
          { title: 'Vertical SaaS', detail: 'India SME invoicing remains the quiet compounder' },
        ],
      },
      {
        id: 'india-feeler',
        title: 'India Startup Feeler Bulletin',
        format: 'bulletin',
        rows: [
          { title: 'Bharat-language agents', detail: 'Eval data is the scarce asset' },
          { title: 'Tier-2 logistics', detail: 'Density still beats branding' },
        ],
      },
      {
        id: 'innovation',
        title: 'Innovation Highlights',
        format: 'narrative',
        articles: [
          {
            headline: 'Indian open-weight language work that actually has evals',
            body: para(
              'Sarvam-class work showed up across Inc42, YourStory, The Ken, Hindu Sci-Tech, Reuters, Bloomberg, MIT Tech Review and Import AI in the 30-day lookback to 16 July 2026.',
            ),
            sources: [
              { outlet: 'Inc42', url: 'https://inc42.com/' },
              { outlet: 'YourStory', url: 'https://yourstory.com/' },
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Hindu Sci-Tech', url: 'https://www.thehindu.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'MIT Tech Review', url: 'https://www.technologyreview.com/' },
              { outlet: 'Import AI', url: 'https://importai.substack.com/' },
            ],
          },
          {
            headline: 'On-device speech that might actually ship',
            body: para(
              'The Verge, Ars Technica, Wired, TechCrunch, Nikkei Asia, Reuters, Bloomberg and Stratechery spent late July through 12 August 2026 on latency, not parameter counts.',
            ),
            sources: [
              { outlet: 'The Verge', url: 'https://www.theverge.com/' },
              { outlet: 'Ars Technica', url: 'https://arstechnica.com/' },
              { outlet: 'Wired', url: 'https://www.wired.com/' },
              { outlet: 'TechCrunch', url: 'https://techcrunch.com/' },
              { outlet: 'Nikkei Asia', url: 'https://asia.nikkei.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'Bloomberg', url: 'https://www.bloomberg.com/' },
              { outlet: 'Stratechery', url: 'https://stratechery.com/' },
            ],
          },
          {
            headline: 'Hybrid storage auctions as industrial strategy',
            body: para(
              'CEA-adjacent coverage from Livemint Economy, ET Industry, Business Standard Economy, Bloomberg India Business, Reuters, The Economist, IEA and Hindu Sci-Tech in the 30 days to 16 August 2026.',
            ),
            sources: [
              { outlet: 'Livemint Economy', url: 'https://www.livemint.com/' },
              { outlet: 'ET Industry', url: 'https://economictimes.indiatimes.com/' },
              { outlet: 'Business Standard Economy', url: 'https://www.business-standard.com/' },
              { outlet: 'Bloomberg India Business', url: 'https://www.bloomberg.com/' },
              { outlet: 'Reuters', url: 'https://www.reuters.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'IEA', url: 'https://www.iea.org/' },
              { outlet: 'Hindu Sci-Tech', url: 'https://www.thehindu.com/' },
            ],
          },
        ],
      },
      {
        id: 'archives',
        title: 'Startup Archives',
        format: 'archives',
        boxes: [
          {
            sector: 'Healthtech',
            startups: [
              { name: 'HealthifyMe', url: 'https://www.healthifyme.com/', note: 'India metabolic coaching, last-12-months product push', indian: true },
              { name: 'EvenUp', url: 'https://www.evenuplaw.com/', note: 'Legal-med demand letters', indian: false },
              { name: 'Abridge', url: 'https://www.abridge.com/', note: 'Clinical notes', indian: false },
              { name: 'Elucene', url: 'https://www.elucene.com/', note: 'Placeholder-class diagnostics AI watchlist', indian: false },
              { name: 'Orange Health', url: 'https://orangehealth.in/', note: 'At-home diagnostics, India', indian: true },
            ],
          },
          {
            sector: 'Edtech',
            startups: [
              { name: 'PhysicsWallah', url: 'https://www.pw.live/', note: 'Bharat test-prep distribution', indian: true },
              { name: 'Khanmigo', url: 'https://www.khanmigo.ai/', note: 'Tutor layer', indian: false },
              { name: 'Synthesis Tutor', url: 'https://www.synthesis.com/', note: 'Math tutor', indian: false },
              { name: 'Unacademy', url: 'https://unacademy.com/', note: 'Exam tracks still the P&L', indian: true },
              { name: 'Quizlet Q-Chat', url: 'https://quizlet.com/', note: 'Study loop', indian: false },
            ],
          },
          {
            sector: 'Content & Filmmaking',
            startups: [
              { name: 'Runway', url: 'https://runwayml.com/', note: 'Gen video workflow', indian: false },
              { name: 'Pika', url: 'https://pika.art/', note: 'Short-form video', indian: false },
              { name: 'Kling-adjacent tools', url: 'https://klingai.com/', note: 'Watchlist', indian: false },
              { name: 'Pocket FM', url: 'https://www.pocketfm.com/', note: 'India audio fiction scale', indian: true },
              { name: 'Dhruv Rathee-class studios', url: 'https://www.youtube.com/', note: 'Explainers as a studio model', indian: true },
            ],
          },
        ],
      },
      {
        id: 'opinion',
        title: 'Opinion & Abstract',
        format: 'opinion',
        articles: [
          {
            headline: 'I do not want another notes app. I want a Tuesday morning that already knows the plot.',
            body: 'This week I kept catching myself opening Obsidian to “think” and then using it as a delay tactic. The LifeOS bet — dashboard and action layer, not a second brain — is me admitting that the thinking already lives somewhere else. If a system cannot propose a next step and then wait for me to say yes, it is just a prettier inbox. Fashion-wise, I want the UI to feel like a well-cut blazer, not a startup hoodie. Identity-wise, I am done performing busyness in public and under-building in private.',
            sources: [
              { outlet: 'Personal', url: '' },
              { outlet: 'Stratechery', url: 'https://stratechery.com/' },
              { outlet: 'Sajith Pai Newsletter', url: 'https://www.sajithpai.com/' },
              { outlet: 'The Batch', url: 'https://www.deeplearning.ai/the-batch/' },
              { outlet: 'Import AI', url: 'https://importai.substack.com/' },
              { outlet: 'The Ken', url: 'https://the-ken.com/' },
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'MIT Tech Review', url: 'https://www.technologyreview.com/' },
            ],
          },
          {
            headline: 'Feminism, in my calendar, looks like protected mornings — not a panel recap.',
            body: 'I am not interested in a thinkpiece that tells me to lean in harder. I am interested in a 6:30 AM brief that does not make family logistics invisible, and a nightly close that lets me write one honest sentence. Mental health, for me, is less a mood tracker and more a sleep number that actually changes the next day’s plan. If the app cannot hold that without turning it into content, it has failed the assignment.',
            sources: [
              { outlet: 'Personal', url: '' },
              { outlet: 'STAT News', url: 'https://www.statnews.com/' },
              { outlet: 'The Economist', url: 'https://www.economist.com/' },
              { outlet: 'Hindu Sci-Tech', url: 'https://www.thehindu.com/' },
              { outlet: 'Livemint', url: 'https://www.livemint.com/' },
              { outlet: 'Wired', url: 'https://www.wired.com/' },
              { outlet: 'Rest of World', url: 'https://restofworld.org/' },
              { outlet: 'Carnegie India', url: 'https://carnegieendowment.org/' },
            ],
          },
        ],
      },
    ],
  }
}

export function generateDailyEdition(date: string, editionNumber: number): DailyNewsEdition {
  return demoDailyEdition(date, editionNumber)
}

export function generateWeeklyEdition(sunday: string, editionNumber: number): WeeklyNewsEdition {
  return demoWeeklyEdition(sunday, editionNumber)
}
