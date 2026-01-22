export default async function handler(req, res) {
  const url = 'http://195.179.226.149:9080/feed/dedicated-server-stats.xml?code=NpKuTpPd1YJSAQj0';

  try {
    const response = await fetch(url);
    const xml = await response.text();

    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(xml);
  } catch (e) {
    res.status(500).send('ERROR FETCHING XML');
  }
}
