# GENOVA AI Studio website

Static site for https://genovaaistudio.com. No build step: `index.html` at the root is the whole page.

Deploy on Vercel: import this repo, Framework preset "Other", leave build command and output directory empty.

## AI chatbot

`chatbot.js` adds the chat bubble to the page; `api/chat.js` is a Vercel serverless function that answers with Claude.

- Required: add `ANTHROPIC_API_KEY` in Vercel > Project > Settings > Environment Variables, then redeploy.
- Optional: `CHAT_MODEL` to use a different Claude model (default `claude-opus-5-5`).
- Leads: when a visitor shares their details, the lead is emailed to hello@genovaaistudio.com through FormSubmit (the first lead sends a one-time activation email to that inbox) and also printed in Vercel > Logs as `NEW LEAD`.
