
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbz_ypqaXKdWWEpGIUl3VdfJJnm2tJC0X8svujob8xxn_W94azW54s7UZSLgyLLT_bE0/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method Not Allowed"
    });
  }

  try {
    const body =
      typeof req.body === "string"
        ? req.body
        : JSON.stringify(req.body);

    const response = await fetch(GAS_URL + "?path=result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: body
    });

    console.log("GAS Status:", response.status);

    return res.status(200).json({
      success: true,
      message: "Forwarded to GAS",
      gasStatus: response.status
    });

  } catch (error) {
    console.error("Result Error:", error.message);

    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
