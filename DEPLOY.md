# Deploying the FIKA-Bench Project Page

The project page is a pure static site. The repository root is the web root:
`index.html` and `assets/` should stay at the top level.

## Local Preview

```bash
cd fika-bench-project-page
python3 -m http.server 8129
```

Then open:

```text
http://127.0.0.1:8129/
```

## GitHub Pages

Recommended for public paper project pages.

1. Push or mirror this repository to GitHub.
2. Open the GitHub repository page.
3. Go to `Settings` -> `Pages`.
4. Set `Source` to `Deploy from a branch`.
5. Select branch `master` and folder `/root`.
6. Save.

The page will be available at:

```text
https://<github-user>.github.io/<repo-name>/
```

If you use a custom domain, add a `CNAME` file containing the domain.

## Gitee Pages

If Gitee Pages is available for the account or organization:

1. Push this repository to Gitee.
2. Open the repository page.
3. Enable Gitee Pages from the repository services.
4. Select branch `master` and the repository root directory.
5. Deploy or update the Pages service.

## Vercel or Netlify

Both can host the same static page.

Use these settings:

```text
Build command: empty
Publish directory: .
```

No Node.js build step is required.
