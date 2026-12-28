# Git and GitHub for a solo website developer

Keep `main` ready to publish. Make each commit small enough that you can explain it in one sentence and undo it without losing unrelated work.

## Set up the project once

1. Create a GitHub repository with a README and clone it to your computer.
2. In the README, write down how to run, test, and publish the site.
3. Set up `.gitignore` before staging files. Leave out local secrets such as `.env`, installed dependencies, and temporary build files.
4. Review, commit, and push the README and `.gitignore` to `main`. Then use the routine below to build the first page on `feature/homepage`. Start with a title, a short introduction, and a working link.

## Follow this routine for each change

### 1. Pick one thing a visitor should be able to do

For example, “On my phone, I can open the menu and reach the Contact section.” Use a GitHub issue if you want to save the task for later or keep a screenshot with it.

### 2. Start a short branch

Run these commands from the project folder, replacing `feature/mobile-menu` with your branch name throughout. If `git status` shows unfinished work, take care of it before switching branches.

```sh
git status
git switch main
git pull --ff-only
git switch -c feature/mobile-menu
```

### 3. Build and check one small step

Open the page in a browser. Try the change on a narrow screen and a wide one. Use the keyboard, too. If you spot an unrelated footer bug, save it for a separate task.

### 4. Review and commit the step

Use the actual filenames in your project. Stage the files that belong together, then read the staged changes before committing.

```sh
git diff
git add index.html styles.css menu.js
git diff --staged
git commit -m "Add a menu button on small screens"
```

Repeat steps 3 and 4 as the feature takes shape. Your history might read like this, oldest first.

```text
Add a menu button on small screens
Close the menu when a visitor follows a link
Return focus to the menu button after Escape
```

Let the work decide the number of commits. Keep HTML, CSS, and JavaScript together when they make one behavior work. If a fix takes one line, a single commit is enough.

### 5. Push and review on GitHub

```sh
git push -u origin feature/mobile-menu
```

Open a pull request into `main`. Give it a short title, describe what changed, and list the checks you actually ran. A screenshot helps when the layout changed.

Read the full diff once. Run the project's tests and build if available. Merge when the checks pass and the visitor can complete the task. Delete the merged branch on GitHub.

### 6. Check the published site

Switch back to `main` and pull the merged work.

```sh
git switch main
git pull --ff-only
```

Once the site is deployed, try the same task on the live URL. For the mobile menu, tap **Menu**, choose **Contact**, and check that the menu closes and the Contact section is visible.
