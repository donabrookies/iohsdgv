export default function handler(request, response) {
  response.status(200).json({
    message: "Hello from Vercel! 🚀",
    success: true,
    timestamp: new Date().toISOString()
  });
}