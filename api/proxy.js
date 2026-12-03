export default async function handler(req, res) {
  const targetUrl = "https://keypanel-irfynbix.manus.space" + req.url;
  
  try {
    const response = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });
    
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ status: false, valid: false });
  }
}
