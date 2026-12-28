HS TECH SOLUTIONS WEBSITE

Files:
- index.html: complete responsive website
- api/contact.js: server-side contact email endpoint
- package.json: Node.js project configuration

Email recipient:
hstechsolutionn@gmail.com

Before email works on Vercel:
1. Install dependencies with: npm install
2. In Vercel Project Settings > Environment Variables, add:
   GMAIL_USER = hstechsolutionn@gmail.com
   GMAIL_APP_PASSWORD = your Google App Password
3. Redeploy the project.

Do not put the Gmail App Password in index.html or share it publicly.
The contact form cannot send email from VS Code Live Server alone;
test it on the deployed Vercel website after environment variables are set.
