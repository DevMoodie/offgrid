# Package hosting (Offgrid)

Where the country packages (maps, routing packs, their side files) live, and when GitHub Releases stops being enough.

## Now: GitHub Releases on DevMoodie/offgrid

- The workflows are repo-relative (`$GITHUB_REPOSITORY`, `github.token`): `country-packages.yml` (+ `country-build.yml`),
  `official-points.yml` and `admin-boundaries.yml` publish to the repo they run in. No secret or variable is needed;
  the workflow token's `contents: write` is enough.
- The app reads `https://github.com/DevMoodie/offgrid/releases/download/{routing-index,maps-index}/…-manifest.json`
  (`REPO` in `src/features/maps/routing-packs.ts` and `country-maps.ts`) and downloads each file from the release the
  catalog names.
- Order on a fresh repo: `official-points.yml` and `admin-boundaries.yml` first (else packs build without official
  points, and every pack asks Overpass for its boundaries), then `country-packages.yml`.

## Volume (measured on Nomad Pocket's December 2026 catalogs)

| | Entries | One month | Largest entry | Largest file |
|---|---|---|---|---|
| Routing packs | 237 | 105 GB | us-south 6.2 GB | 1.99 GB (parts) |
| Country maps | 258 | 144 GB | us-south 5.7 GB | 1.99 GB (parts) |

The prune keeps the current and the previous catalog's releases, so ~500 GB sits in releases at any time.

## GitHub's limits

- Per GitHub's docs on releases: each file under 2 GiB (the builds already split into ≤ 1.99 GB parts), and no limit on
  the total size of a release's files or on the bandwidth used to deliver them. 1000 assets per release (the builds
  already make one release per continent).
- Not a CDN with an SLA: the Acceptable Use Policy allows GitHub to throttle or stop "excessive bandwidth" use, and
  downloads redirect to `objects.githubusercontent.com`, which can answer 429/5xx under load. The app already retries,
  resumes and probes (downloads manager), so a hiccup costs time, not data.
- Actions: free and unmetered on standard runners for a public repo; a job is capped at 6 h (Spain's pack ~45 min;
  the biggest are well under the cap). A private repo would break both: release files would need auth (the app can't
  download them) and a full run would blow the free minutes. **Keep the repo public.**

## When to add a mirror

Not needed to launch. Add one when any of these happens: GitHub support asks about the bandwidth, downloads see
repeated 429s, or monthly egress passes a few TB (a country averages ~1 GB, so roughly a hundred country downloads a day).

Cheapest fit: **Cloudflare R2** (no egress fees; ~500 GB stored ≈ $7.50/month, plus per-request fees that stay small at
this size). The publish job would also upload each run's files to `r2://<bucket>/<release>/<name>` (rclone or the S3
API, with R2 keys as repo secrets) before writing the catalogs.

App side: both catalogs already accept a `baseUrl` (`routing-core.ts` `assetUrl`, `country-core.ts` `mapAssetUrl`),
but it replaces the whole `…/releases/download/<release>` prefix, while one catalog mixes entries of several months
(countries not rebuilt carry last month's). So a mirror needs one small change: build `<baseUrl>/<release>/<name>`
when `baseUrl` is set, and have the manifest scripts write it. Shipping that change before the mirror exists keeps
the switch to a catalog-only change later (old app versions keep reading GitHub).
