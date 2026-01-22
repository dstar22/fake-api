export default function handler(req, res) {
  const fakeQRs = [
    {
      code: "QR123",
      type: "product",
      name: "Whey Protein",
      brand: "Test Nutrition",
      price: 2499
    },
    {
      code: "QR456",
      type: "user",
      name: "John Doe",
      role: "Member"
    }
  ];

  res.status(200).json(fakeQRs);
}
