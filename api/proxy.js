export default async function handler(req, res) {
  const path = req.query.path || '';
  const targetUrl = new URL("https://keypanel-irfynbix.manus.space/" + path);

  Object.keys(req.query).forEach(key => {
    if (key !== 'path') targetUrl.searchParams.append(key, req.query[key]);
  });

  const options = {
    method: req.method,
    headers: {
      "Content-Type": req.headers['content-type'] || "application/json",
      "Accept": "application/json"
    }
  };

  if (req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    options.body = Buffer.concat(chunks);
  }

  try {
    const response = await fetch(targetUrl.toString(), options);
    const data = await response.text();
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(response.status).send(data);
  } catch (error) {
    res.setHeader('Content-Type', 'application/json');
    res.status(500).send(JSON.stringify({ status: false, valid: false, error: "Proxy error" }));
  }
}
