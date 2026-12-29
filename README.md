# CSE343 Lab 10: to-do app

server/ = Express + MongoDB, client/ = React (Vite). Run commands from this folder.

## 1. Run the backend with docker run (Docker Desktop must be running)
    docker run -d -p 27017:27017 --name mongo mongo:7
    docker build -t first-time ./server
    docker run -p 5000:5000 -e MONGO_URI=mongodb://host.docker.internal:27017/lab first-time
Open http://localhost:5000/api/health, then stop with Ctrl+C (or `docker stop` the container).
Clean up before the next step: `docker rm -f mongo`, and make sure port 5000 is free (`docker ps`).

## 2. Run with Docker Compose
    docker compose up --build
In a second terminal, start the frontend:

    cd client
    npm ci
    npm run dev
Open http://localhost:5173.

## 3. Push to GitHub
Create an empty repository on github.com, then:

    git init
    git add .
    git commit -m "Lab 10"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/YOUR_REPO.git
    git push -u origin main
Open the Actions tab and wait for a green check.

## 4. Deploy backend and MongoDB on Railway
1. railway.com > New Project > Deploy from GitHub repo.
2. Open the service > Settings > Root Directory: `/server`. Name the service `backend`.
3. + New > Database > MongoDB.
4. backend > Variables: `MONGO_URI` = `${{MongoDB.MONGO_URL}}` , then Deploy.
5. backend > Settings > Networking > Generate Domain (port 5000 if asked; if Deploy Logs show another "Listening on" port, use that one).
6. Open https://YOUR-BACKEND.up.railway.app/api/health

## 5. Wait for CI
backend > Settings > turn on Wait for CI.

## 6. Break the test, then fix it
In server/app.test.js change `{ status: "ok" }` to `{ status: "broken" }`, then:

    git commit -am "Break the test on purpose"
    git push
Screenshot the red Actions run, and check that Railway shows the deployment as skipped.
Change it back, commit, push, and screenshot the green run.

## Bonus: frontend on Railway
1. + New > GitHub Repo > same repo. Root Directory: `/client`.
2. Variables: `VITE_API_URL` = your backend URL (https://..., no trailing slash). Deploy.
3. Settings > Networking > Generate Domain (use the port in its Deploy Logs if asked).
4. On the backend, add `CLIENT_URL` = the frontend URL (no trailing slash). Deploy.

## Submit
Your Railway URL, one green Actions screenshot and one red one.
