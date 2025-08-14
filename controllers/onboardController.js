const onboardUser = (req, res) => {
  const { phone, age, topic } = req.body;

  if (!phone || !age || !topic) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  const level = age < 16 ? 'basic' : age < 25 ? 'advanced' : 'expert';

  return res.status(200).json({
    message: '✅ User onboarded',
    phone,
    age,
    topic,
    level
  });
};

module.exports = { onboardUser };