export default function handler(req, res) {
  const { code } = req.query;

  const data = {
    QR123: {
      type: "product",
      name: "Whey Protein",
      price: 2499,
      expiry: "2026-12-31"
    },
    QR456: {
      type: "user",
      name: "John Doe",
      membership: "Gold"
    }
  };

  if (!data[code]) {
    return res.status(404).json({
      success: false,
      message: "QR not found"
    });
  }

  res.status(200).json({
    success: true,
    data: data[code]
  });
}
