export default async function handler(req, res) {
  const path = req.query.path || '';
  const targetUrl = new URL("https://keypanel-irfynbix.manus.space/" + path);

  Object.keys(req.query).forEach(key => {
    if (key !== 'path') targetUrl.searchParams.append(key, req.query[key]);
  });

  const options = {
    method: req.method,
    headers: {
      "Content-Type": "application/json"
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
    // Tembak ke API Manus
    const response = await fetch(targetUrl.toString(), options);
    
    // Ambil respon sebagai teks mentah (JANGAN di-parse JSON)
    const data = await response.text();
    
    // Kirim balik ke script dengan status code yang sama
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).send('Proxy error');
  }
}
