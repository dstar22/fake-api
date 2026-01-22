export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (email === 'test@test.com' && password === '123456') {
    return res.status(200).json({
      success: true,
      token: 'fake-jwt-token-123',
      user: {
        id: 1,
        name: 'Test User',
        email
      }
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid credentials'
  });
}
