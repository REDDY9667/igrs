# Working in Bhoomi Mitra

Follow [the project Git workflow](GIT_WORKFLOW.md). Its menu example illustrates the process. Choose a task from the current request.

- Keep main publishable. Check status before switching. Start a short feature branch from current main, using a fast-forward-only pull when there is an upstream.
- Work on one visitor task at a time. Verify each step in a browser at narrow and wide sizes and with a keyboard.
- Review the diff. Stage only related files by name, inspect the staged diff and make each commit small enough to describe in one sentence and revert independently.
- For GitHub work, push the feature branch, open a pull request into main with the actual checks performed, and read the full diff. Run the tests and production build. Merge when the task works and checks pass, delete the merged remote branch and fast-forward local main.
- Once deployed, repeat the task on the live site.

See [README.md](README.md) for commands. Keep Telugu and English guidance in sync. Leave sign-in, payments, identity checks and record retrieval to official services.
