# Ethnotech Job Info Table Generator + Email Sender

This repository provides a ready-to-deploy web app that generates a formatted job information table as an image and sends it via email in bulk.

## 🧩 Features
- Collects job details through a simple web form.
- Generates a blue-themed HTML table.
- Converts the table into an image.
- Sends the image to multiple email recipients using SendGrid.

## 🚀 Deployment Instructions
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/placement-table-email.git
   cd placement-table-email
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```
   Fill in your SendGrid API key and sender email.

4. Start the server:
   ```bash
   npm start
   ```
   The app will run at: [http://localhost:3000](http://localhost:3000)

5. Open `index.html` in your browser and test the form.

## 🌐 Hosting
- **Frontend:** GitHub Pages / Netlify / Vercel (static hosting)
- **Backend:** Render / Heroku / Railway

## 📧 Environment Variables
| Variable | Description |
|-----------|-------------|
| `SENDGRID_API_KEY` | Your SendGrid API key |
| `SENDER_EMAIL` | Verified sender email in SendGrid |
| `PORT` | Port number (default 3000) |

## 🏗️ Folder Structure
```
placement-table-email/
├── index.html
├── server.js
├── package.json
├── .env.example
└── README.md
```

## 🧾 License
MIT License © Ethnotech Academy
