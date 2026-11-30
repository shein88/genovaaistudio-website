# GENOVA AI Studio website

Static site for https://genovaaistudio.com. No build step: `index.html` at the root is the whole page.

Deploy on Vercel: import this repo, Framework preset "Other", leave build command and output directory empty.

## Chatbot

`chatbot.js` adds the chat bubble. It needs no AI API key or server: answers come from the knowledge base (`KB`) inside the file, in English and Tanglish. Edit the `KB` entries to change answers.

Leads (name, WhatsApp, need) are emailed to hello@genovaaistudio.com through FormSubmit. The very first lead sends a one-time activation email to that inbox; click the link in it once.
