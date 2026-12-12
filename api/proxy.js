export default async function handler(req, res) {
  const targetUrl = "https://cipxitvip-ssbzygzt.manus.space/api/licenses/verify";
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" }
  };
  if (req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    options.body = Buffer.concat(chunks);
  }
  try {
    const response = await fetch(targetUrl, options);
    const data = await response.text();
    res.setHeader('Content-Type', 'application/json');
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).send(JSON.stringify({ status: false }));
  }
}
