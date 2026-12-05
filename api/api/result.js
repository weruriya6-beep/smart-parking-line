
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  const GAS_URL =
    "https://script.google.com/macros/s/AKfycbz_ypqaXKdWWEpGIUl3VdfJJnm2tJC0X8svujob8xxn_W94azW54s7UZSLgyLLT_bE0/exec?path=result";

  try {
    const response = await fetch(GAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req.body),
      redirect: "manual"
    });

    console.log("GAS initial status:", response.status);

    // GAS อาจตอบ 302 แต่ ESP จะได้รับ 200 จาก Vercel
    return res.status(200).send("OK");

  } catch (error) {
    console.error("GAS forwarding error:", error);
    return res.status(200).send("OK");
  }
}
