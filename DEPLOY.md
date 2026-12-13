# Deploying 3logiq.com to CloudPanel

`.github/workflows/deploy.yml` builds the static site (`npm ci && npm run build` → `out/`) on GitHub's runners and copies `out/` to the server over SSH with rsync. Then it checks that `/`, `/privacy/`, `/terms/` and `/refund-policy/` return HTTP 200.

It runs on every push to `main`. You can also run it by hand from **Actions → Deploy to CloudPanel → Run workflow** and pick any branch.

## 1. The site in CloudPanel

If 3logiq.com already exists in CloudPanel (it serves the old coming-soon page), reuse it. Otherwise:

1. Go to **Sites → Add Site → Create a Static HTML Site** and enter the domain `3logiq.com`.
2. Note the **site user** CloudPanel creates (for example `threelogiq`).
3. The site root is `/home/<site-user>/htdocs/3logiq.com`.
4. On the **SSL/TLS** tab, issue a Let's Encrypt certificate.

rsync runs with `--delete`, so the old coming-soon files in that folder are replaced. `/new-year/` is part of the build, so it keeps working.

## 2. A deploy SSH key

On your own machine, create a key used only for this deploy:

```bash
ssh-keygen -t ed25519 -C "github-actions-3logiq" -f ~/.ssh/3logiq_deploy -N ""
```

On the server, as root, authorise it for the **site user**. Never use root for deploys.

```bash
SITE_USER=threelogiq
install -d -m 700 -o $SITE_USER -g $SITE_USER /home/$SITE_USER/.ssh
cat >> /home/$SITE_USER/.ssh/authorized_keys <<'KEY'
<paste the contents of ~/.ssh/3logiq_deploy.pub here>
KEY
chown $SITE_USER:$SITE_USER /home/$SITE_USER/.ssh/authorized_keys
chmod 600 /home/$SITE_USER/.ssh/authorized_keys
command -v rsync || apt-get install -y rsync
```

Test it from your machine, then print the server's host key for the pinned `known_hosts`:

```bash
ssh -i ~/.ssh/3logiq_deploy threelogiq@<server-ip> 'ls ~/htdocs'
ssh-keyscan -p 22 -t ed25519 <server-ip>
```

Check the fingerprint against `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` on the server.

## 3. GitHub secrets and variables

The workflow uses the GitHub environment **`CLOUDPANEL_PROD`** (Settings → Environments). Put the secrets below in that environment, or at repository level under **Settings → Secrets and variables → Actions**. `SITE_URL` works as either a secret or a variable.

**Secrets**

| Name | Example |
|---|---|
| `SSH_HOST` | `203.0.113.10` |
| `SSH_PORT` | `22` (optional) |
| `SSH_USER` | `threelogiq` |
| `SSH_PRIVATE_KEY` | the full contents of `~/.ssh/3logiq_deploy` |
| `SSH_KNOWN_HOSTS` | the line printed by `ssh-keyscan` |
| `DEPLOY_PATH` | `/home/threelogiq/htdocs/3logiq.com` |

**Variables**

These are public and end up in the HTML, so they go in Variables, not Secrets.

| Name | What it is |
|---|---|
| `SITE_URL` | `https://3logiq.com` (canonical URLs and the smoke test) |
| `NEXT_PUBLIC_CONTACT_WEBHOOK` | the n8n webhook for the enquiry form |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (optional) |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analytics token (optional) |
| `NEXT_PUBLIC_BUSINESS_NAME` | registered business name, as on the PayHere application |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | registered address, one line |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | support email shown on the policy pages |
| `NEXT_PUBLIC_SUPPORT_PHONE` | support phone, with +94 |

The workflow refuses to deploy unless `DEPLOY_PATH` is inside a CloudPanel `htdocs` folder.

## 4. Nginx rules (Vhost)

The site can be a **PHP site** or a **Static HTML site** in CloudPanel. The build is plain HTML, CSS and JS, so PHP never runs for it. On a PHP site, the default `location /` sends unknown paths to `/index.php`, which doesn't exist here. Replace that block with the one below. Leave the `location ~ \.php$` block alone: it's harmless.


In CloudPanel, open **Sites → 3logiq.com → Vhost**. Add these inside the `server { ... }` block for port 443, and replace the existing `location /` with the one below:

```nginx
# Next.js static export: /about/ is /about/index.html; unknown paths get the site's own 404 page
location / {
  try_files $uri $uri/ $uri.html =404;
}
error_page 404 /404.html;

# Hashed build assets never change: cache for a year
location /_next/static/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}

# Kit assets and screenshots: cache for 30 days
location ~* ^/(assets|work)/ {
  add_header Cache-Control "public, max-age=2592000";
}

# HTML: always revalidate, so a deploy shows at once
location ~* \.html$ {
  add_header Cache-Control "no-cache";
}

add_header X-Content-Type-Options nosniff always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
add_header Permissions-Policy "camera=(self), microphone=(), geolocation=()" always;

gzip on;
gzip_comp_level 6;
gzip_types text/css application/javascript application/json image/svg+xml text/plain application/xml;
```

Save, and CloudPanel reloads Nginx. If Cloudflare sits in front, purge its cache after the first deploy.

## Troubleshooting

- **`Permission denied (publickey)`:** the key isn't in the site user's `authorized_keys`, or the permissions are wrong (`700` on `~/.ssh`, `600` on the file, owned by the site user).
- **`Host key verification failed`:** `SSH_KNOWN_HOSTS` doesn't match the server. Run `ssh-keyscan` again.
- **Smoke test fails but files are uploaded:** check DNS, the SSL certificate, and that `DEPLOY_PATH` is the site's root.
- **A page is 404 except the home page:** the `location /` rule from step 4 is missing.
