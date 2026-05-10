import { SITE_METADATA, CONTACT_INFO } from '@/lib/constants'

export async function GET() {
  const baseUrl = SITE_METADATA.url

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE_METADATA.siteName}</title>
    <link>${baseUrl}</link>
    <description>${SITE_METADATA.description}</description>
    <language>en-us</language>
    <managingEditor>${CONTACT_INFO.email}</managingEditor>
    <webMaster>${CONTACT_INFO.email}</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <item>
      <title>Construction Estimating Services</title>
      <link>${baseUrl}</link>
      <description>${SITE_METADATA.description}</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
    </item>
  </channel>
</rss>`

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  })
}
