import app from './app.js';
import connectDB from './config/db.js';

connectDB();

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log(`NexStore Server running on port ${PORT}`);
});
