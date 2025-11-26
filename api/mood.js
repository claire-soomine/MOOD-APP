// api/mood.js

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只支持 POST 请求' });
  }

  const { moodKey, moodText, note } = req.body || {};

  const now = new Date().toISOString();
  console.log(`\n[${now}] 收到一次签到：`);
  console.log(`情绪键值：${moodKey}`);
  console.log(`情绪描述：${moodText}`);
  console.log(`备注：${note || '（无）'}`);

  return res.status(200).json({
    ok: true,
    message: 'Vercel 已收到你的情绪记录 😊'
  });
}
