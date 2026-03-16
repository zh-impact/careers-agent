import { PlaywrightCrawler, Dataset } from 'crawlee'

const crawler = new PlaywrightCrawler({
  async requestHandler({ request, page, enqueueLinks, log }) {
    const title = await page.title()

    log.info(`Title of ${request.loadedUrl} is ${title}`)

    await Dataset.pushData({ title, url: request.loadedUrl })

    await enqueueLinks()
  },

  headless: true,

  maxRequestsPerCrawl: 10,
})

await crawler.run(['https://crawlee.dev'])

await crawler.exportData('output/crawled-data.json')
