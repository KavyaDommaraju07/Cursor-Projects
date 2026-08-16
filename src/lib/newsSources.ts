export interface Feed {
  name: string
  url: string
  tier: 1 | 2 | 3
  topics: string[]
}

/** Weighted RSS pool for daily + weekly briefs (~70 feeds). */
export const NEWS_FEEDS: Feed[] = [
  // Tier 1
  { name: 'The Economist', url: 'https://www.economist.com/finance-and-economics/rss.xml', tier: 1, topics: ['finance', 'policy'] },
  { name: 'Bloomberg', url: 'https://feeds.bloomberg.com/markets/news.rss', tier: 1, topics: ['finance'] },
  { name: 'Reuters', url: 'https://feeds.reuters.com/reuters/businessNews', tier: 1, topics: ['finance'] },
  { name: 'Financial Times', url: 'https://www.ft.com/rss/home', tier: 1, topics: ['finance', 'ai'] },
  { name: 'Livemint', url: 'https://www.livemint.com/rss/markets', tier: 1, topics: ['finance', 'india'] },
  { name: 'Economic Times', url: 'https://economictimes.indiatimes.com/rssfeedsdefault.cms', tier: 1, topics: ['finance', 'india'] },
  { name: 'Business Standard', url: 'https://www.business-standard.com/rss/home_page_top_stories.rss', tier: 1, topics: ['finance', 'india'] },
  { name: 'Hindu BusinessLine', url: 'https://www.thehindubusinessline.com/news/feeder/default.rss', tier: 1, topics: ['finance', 'india'] },
  { name: 'Moneycontrol', url: 'https://www.moneycontrol.com/rss/latestnews.xml', tier: 1, topics: ['finance', 'india'] },
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/', tier: 1, topics: ['ai', 'vc'] },
  { name: 'Stratechery', url: 'https://stratechery.com/feed/', tier: 1, topics: ['ai'] },
  { name: 'The Ken', url: 'https://the-ken.com/feed/', tier: 1, topics: ['vc', 'india'] },
  { name: 'Inc42', url: 'https://inc42.com/feed/', tier: 1, topics: ['vc', 'india'] },
  { name: 'MIT Tech Review', url: 'https://www.technologyreview.com/feed/', tier: 1, topics: ['ai'] },
  { name: 'PIB India', url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3', tier: 1, topics: ['policy', 'india'] },
  // Tier 2
  { name: 'CNBC TV18', url: 'https://www.cnbctv18.com/commonfeeds/v1/cne/rss/latest.xml', tier: 2, topics: ['finance', 'india'] },
  { name: 'Financial Express', url: 'https://www.financialexpress.com/feed/', tier: 2, topics: ['finance', 'india'] },
  { name: 'The Telegraph', url: 'https://www.telegraphindia.com/rss', tier: 2, topics: ['finance'] },
  { name: 'Zerodha Daily Brief', url: 'https://thedailybrief.zerodha.com/feed', tier: 2, topics: ['finance', 'india'] },
  { name: 'Finshots', url: 'https://finshots.in/rss/', tier: 2, topics: ['finance', 'india'] },
  { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', tier: 2, topics: ['ai'] },
  { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index', tier: 2, topics: ['ai'] },
  { name: 'Wired', url: 'https://www.wired.com/feed/rss', tier: 2, topics: ['ai'] },
  { name: 'VentureBeat', url: 'https://feeds.feedburner.com/venturebeat/SZYF', tier: 2, topics: ['ai', 'vc'] },
  { name: 'Techmeme', url: 'https://www.techmeme.com/feed.xml', tier: 2, topics: ['ai'] },
  { name: 'Product Hunt', url: 'https://www.producthunt.com/feed', tier: 2, topics: ['ai'] },
  { name: 'Import AI', url: 'https://importai.substack.com/feed', tier: 2, topics: ['ai'] },
  { name: 'The Batch', url: 'https://www.deeplearning.ai/the-batch/feed/', tier: 2, topics: ['ai'] },
  { name: 'Nikkei Asia', url: 'https://asia.nikkei.com/rss/feed/nar', tier: 2, topics: ['policy'] },
  { name: 'YourStory', url: 'https://yourstory.com/feed', tier: 2, topics: ['vc', 'india'] },
  { name: 'Morning Context', url: 'https://www.morningcontext.com/feed', tier: 2, topics: ['vc', 'india'] },
  { name: 'ET Startups', url: 'https://economictimes.indiatimes.com/tech/startups/rssfeeds/13357270.cms', tier: 2, topics: ['vc', 'india'] },
  { name: 'Google News', url: 'https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en', tier: 2, topics: ['vc'] },
  { name: 'LinkedIn News', url: 'https://news.linkedin.com/rss', tier: 2, topics: ['vc'] },
  { name: 'Sajith Pai', url: 'https://www.sajithpai.com/rss/', tier: 2, topics: ['vc', 'india'] },
  { name: 'Hindu Sci-Tech', url: 'https://www.thehindu.com/sci-tech/feeder/default.rss', tier: 2, topics: ['policy', 'india'] },
  { name: 'Indian Railways', url: 'https://indianrailways.gov.in/railwayboard/rss.xml', tier: 2, topics: ['policy', 'india'] },
  { name: 'Ministry of Commerce', url: 'https://commerce.gov.in/feed/', tier: 2, topics: ['policy', 'india'] },
  { name: 'Reuters India Business', url: 'https://feeds.reuters.com/reuters/INbusinessNews', tier: 2, topics: ['policy', 'india'] },
  { name: 'STAT News', url: 'https://www.statnews.com/feed/', tier: 2, topics: ['health'] },
  { name: 'WHO News', url: 'https://www.who.int/rss-feeds/news-english.xml', tier: 2, topics: ['health'] },
  { name: 'Nature Medicine', url: 'https://www.nature.com/nm.rss', tier: 2, topics: ['health'] },
  { name: 'BioPharma Dive', url: 'https://www.biopharmadive.com/feeds/news/', tier: 2, topics: ['health'] },
  { name: 'Economic Times Health', url: 'https://health.economictimes.indiatimes.com/rss/topstories', tier: 2, topics: ['health', 'india'] },
  { name: 'Rest of World', url: 'https://restofworld.org/feed/latest', tier: 2, topics: ['geopolitics'] },
  { name: 'Foreign Affairs', url: 'https://www.foreignaffairs.com/rss.xml', tier: 2, topics: ['geopolitics'] },
  { name: 'Carnegie India', url: 'https://carnegieendowment.org/rss/solr/?fa=rss', tier: 2, topics: ['geopolitics', 'india'] },
  // Tier 3
  { name: 'Reddit r/startups', url: 'https://www.reddit.com/r/startups/.rss', tier: 3, topics: ['vc'] },
  { name: 'Hacker News', url: 'https://hnrss.org/frontpage', tier: 3, topics: ['ai'] },
  { name: 'Andrej Karpathy', url: 'https://karpathy.github.io/feed.xml', tier: 3, topics: ['ai'] },
  { name: 'Ben Thompson notes', url: 'https://stratechery.com/feed/', tier: 3, topics: ['ai'] },
  { name: 'CB Insights', url: 'https://www.cbinsights.com/research/feed/', tier: 3, topics: ['vc'] },
  { name: 'Crunchbase News', url: 'https://news.crunchbase.com/feed/', tier: 3, topics: ['vc'] },
  { name: 'PitchBook', url: 'https://pitchbook.com/news/feed', tier: 3, topics: ['vc'] },
  { name: 'Tracxn Blog', url: 'https://blog.tracxn.com/feed/', tier: 3, topics: ['vc', 'india'] },
  { name: 'Entrackr', url: 'https://entrackr.com/feed/', tier: 3, topics: ['vc', 'india'] },
  { name: 'Medianama', url: 'https://www.medianama.com/feed/', tier: 3, topics: ['policy', 'india'] },
  { name: 'PRS India', url: 'https://prsindia.org/theprsblog/feed', tier: 3, topics: ['policy', 'india'] },
  { name: 'NITI Aayog', url: 'https://www.niti.gov.in/rss.xml', tier: 3, topics: ['policy', 'india'] },
  { name: 'IEA', url: 'https://www.iea.org/rss', tier: 3, topics: ['policy'] },
  { name: 'Climate Policy Initiative', url: 'https://www.climatepolicyinitiative.org/feed/', tier: 3, topics: ['policy'] },
  { name: 'EdSurge', url: 'https://www.edsurge.com/news/feed', tier: 3, topics: ['edtech'] },
  { name: 'Hollywood Reporter Tech', url: 'https://www.hollywoodreporter.com/t/technology/feed/', tier: 3, topics: ['content'] },
  { name: 'Variety Digital', url: 'https://variety.com/v/digital/feed/', tier: 3, topics: ['content'] },
  { name: 'MobiHealthNews', url: 'https://www.mobihealthnews.com/rss.xml', tier: 3, topics: ['healthtech'] },
  { name: 'Fierce Biotech', url: 'https://www.fiercebiotech.com/rss/xml', tier: 3, topics: ['health'] },
  { name: 'The Hindu Business', url: 'https://www.thehindu.com/business/feeder/default.rss', tier: 3, topics: ['finance', 'india'] },
  { name: 'ET Industry', url: 'https://economictimes.indiatimes.com/industry/rssfeeds/13352306.cms', tier: 3, topics: ['policy', 'india'] },
  { name: 'Livemint Economy', url: 'https://www.livemint.com/rss/economy', tier: 3, topics: ['policy', 'india'] },
  { name: 'BS Economy', url: 'https://www.business-standard.com/rss/economy-policy-101.rss', tier: 3, topics: ['policy', 'india'] },
  { name: 'BS Companies', url: 'https://www.business-standard.com/rss/companies-101.rss', tier: 3, topics: ['vc', 'india'] },
  { name: 'Livemint Companies', url: 'https://www.livemint.com/rss/companies', tier: 3, topics: ['vc', 'india'] },
]

export function normalizeOutlet(name: string): string {
  const n = name.trim().toLowerCase()
  if (n.includes('stratechery') || n.includes('ben thompson')) return 'Stratechery'
  if (n.includes('economic times') || n === 'et') return 'Economic Times'
  if (n.includes('business standard') || n === 'bs') return 'Business Standard'
  if (n.includes('live mint') || n.includes('livemint')) return 'Livemint'
  if (n.includes('tech crunch') || n.includes('techcrunch')) return 'TechCrunch'
  if (n.includes('hindu business')) return 'Hindu BusinessLine'
  return name.trim()
}
