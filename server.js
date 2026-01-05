const express = require("express");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/confirm", async (req, res) => {
  try {
    const { id, clientTransactionId, token } = req.body;

    if (!id || !clientTransactionId || !token) {
      return res.status(400).json({
        ok: false,
        message: "Faltan parámetros: id, clientTransactionId o token",
      });
    }

    const response = await fetch(
      "https://pay.payphonetodoesposible.com/api/button/V2/Confirm",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: Number(id),
          clientTxId: String(clientTransactionId),
        }),
      }
    );

    const data = await response.json();
    return res.status(response.ok ? 200 : 400).json({ ok: response.ok, data });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error del servidor al confirmar",
      error: String(error),
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor listo en http://localhost:3000");
});
