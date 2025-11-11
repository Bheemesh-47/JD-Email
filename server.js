import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.post('/send-email', async (req, res) => {
  const { image, emails } = req.body;
  try {
    const msg = {
      to: emails,
      from: process.env.SENDER_EMAIL,
      subject: 'Ethnotech Job Information Summary',
      html: '<p>Please find attached the generated job information summary.</p>',
      attachments: [
        {
          content: image.split(',')[1],
          filename: 'Job_Info.png',
          type: 'image/png',
          disposition: 'attachment'
        }
      ]
    };
    await sgMail.sendMultiple(msg);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

app.use(express.static('.'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));