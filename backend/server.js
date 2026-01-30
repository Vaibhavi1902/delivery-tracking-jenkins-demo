
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/track/:id', (req, res) => {
  const lat = 12.9 + Math.random() * 0.05;
  const lng = 77.5 + Math.random() * 0.05;

  res.json({
    trackingId: req.params.id,
    status: "In Transit",
    location: { lat, lng },
    updatedAt: new Date()
  });
});

app.listen(4000, () => {
  console.log("Backend running on port 4000");
});
