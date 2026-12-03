export default async function handler(req, res) {
  // Ambil path aslinya (misal: mod/deepseek-keys.php)
  const path = req.query.path || '';
  const targetUrl = new URL("https://keypanel-irfynbix.manus.space/" + path);

  // Forward parameter GET (buat yang ada ?hwid=...)
  Object.keys(req.query).forEach(key => {
    if (key !== 'path') targetUrl.searchParams.append(key, req.query[key]);
  });

  const options = {
    method: req.method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  // Kalo POST, baca data mentahnya dan teruskan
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
    const data = await response.json();
    
    // Balikin respon ke script
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ status: false, valid: false, error: "Proxy error" });
  }
}
