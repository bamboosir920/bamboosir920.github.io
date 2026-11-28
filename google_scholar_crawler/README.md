# Google Scholar metrics

The sidebar shows **all-time citations and h-index** for profile `77x1NdQAAAAJ`.
The initial `_data/scholar.json` snapshot (353 citations, h-index 11) was provided
by the author on 28 November 2026. Its i10-index is unknown, not zero, and is not
shown. The crawler also retains i10-index when Scholar returns it.

`Sync Google Scholar metrics` runs daily at **08:23 UTC**, on crawler changes,
or manually from GitHub Actions. It makes one bounded public-profile request,
validates all metrics, and fast-forwards `google-scholar-stats/gs_data.json`.
There is no API key, paid service, proxy, or CAPTCHA bypass. The old secret
`GOOGLE_SCHOLAR_ID` is no longer required.

The page reads that data branch directly, so updates do not depend on a new
GitHub Pages build. It falls back to the newest valid browser-cached or bundled
snapshot if fetching fails. The displayed date is the snapshot date, never the
visitor's current date. Incomplete, malformed, wrong-profile, and older data
cannot overwrite a newer snapshot. No-JavaScript visitors see the bundled data.

Google Scholar can block automated requests. A blocked request fails the Action
without changing existing data; subsequent scheduled runs try again. GitHub can
delay schedules or disable them on inactive public repositories. Check Actions
if the displayed date becomes old; it is **not a real-time or guaranteed sync**.

Local checks (standard-library Python, no dependency installation):

```sh
python -m unittest discover -s google_scholar_crawler -p 'test_*.py'
node scripts/test-scholar-stats.mjs
```

For an intentional refresh, run `python google_scholar_crawler/main.py`.
Only successful, validated results should be published. A manually verified
snapshot may be updated in `_data/scholar.json` with its true observation date
and provenance; never fill missing metrics with estimates.
