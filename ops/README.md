# Publishing Vaayu

Push to `main` to build and deploy. Check **Actions → Deploy Vaayu to Hostinger** for the result. To retry the current commit, select **Run workflow** on `main`. To roll back, revert the affected commit on `main`. The workflow skips superseded commits.

The build job runs `npm ci` and `npm run build`. Each page in `src/seo.ts` gets its own HTML and sitemap entry. A separate deploy job uses the GitHub `production` environment, restricted to the `main` branch. It uploads the packaged `dist/` directory and checks all seven pages, the sitemap, robots.txt and favicons against the build.

## Server configuration

The Hostinger account has a dedicated SSH key labelled `vaayu-github-actions` with a forced command. Its entry in `~/.ssh/authorized_keys` starts with `restrict,command="/usr/bin/python3 -I /home/ACCOUNT/.vaayu-publish/publish.py"`, using the account's absolute home path. Keep this restriction when rotating the key.

The environment secrets are `HOSTINGER_USER`, `HOSTINGER_HOST`, `HOSTINGER_SSH_KEY` and `HOSTINGER_KNOWN_HOSTS`. The last holds the verified ED25519 host key for port 65002. Check any replacement fingerprint in hPanel before updating it.

The publisher lives outside the website directory. It validates the archive, publishes the homepage last, retains the previous set of hashed assets and only removes files it previously published. It accepts static files up to 100 MiB total. An administrator must install changes to `ops/publish.py` or `public/.htaccess` separately on Hostinger. Deployments stop if the packaged routing file differs from the live copy.
