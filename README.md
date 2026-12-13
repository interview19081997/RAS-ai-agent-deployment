# Mini Jira — Jenkins and Docker practice
A static Kanban board with browser-local ticket storage. No server database, login, or shared tickets.

## Requirements
Windows, Docker Desktop in Linux container mode, Git, and Jenkins with Git and Pipeline plugins, a Linux shell, Docker CLI and Docker daemon access. Verify with `docker exec jenkins docker version` (adjust container name if needed).

## Local test (Git Bash or PowerShell)
Run `docker compose up -d --build` from this folder. Open http://localhost:9091. Create a ticket, change its status, refresh and delete it. Stop with `docker compose down`.

## GitHub
Create a new empty repository named mini-jira-app. In this folder run:
```
git init -b main
git add .
git commit -m "Initial Mini Jira application"
git remote add origin https://github.com/YOUR_USERNAME/mini-jira-app.git
git push -u origin main
```
## Jenkins
Create a Pipeline job named Mini-Jira-Pipeline. Select Pipeline script from SCM, Git, your new repository URL, branch */main, script path Jenkinsfile. Add credentials if private. Save and Build Now once. Poll SCM is registered by the first run. Open http://localhost:9090 after success. If the old html-app container occupies 9090, stop it first (`docker stop html-app`) or change the Jenkins host port.

Change a heading in index.html, commit and push; wait for automatic SCM trigger. The smoke test checks HTTP responses and a page marker, not browser interactions. Tickets are stored per browser origin; localhost:9090 and localhost:9091 have separate storage. Redeployment briefly interrupts service. Docker socket access is privileged; use only trusted repositories in this local lab. This is not Atlassian Jira or a production system.
