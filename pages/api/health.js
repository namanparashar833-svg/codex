export default function handler(req, res) {
  res.status(200).json({
    app: 'Shosel Network',
    status: 'ok',
    services: {
      supabase: 'configured via env vars',
      firebase: 'configured via env vars'
    }
  });
}
