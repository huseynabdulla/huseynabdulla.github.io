# huseynabdulla.com

Personal academic website of Huseyn Abdulla, hosted on GitHub Pages from the repository `huseynabdulla/huseynabdulla.github.io`. Plain HTML, CSS and a little JavaScript, no build step.

```
index.html            the whole site (one scrolling page)
assets/css/style.css  colors (UT Orange, White, Smokey), fonts and layout
assets/js/main.js     mobile menu, nav highlighting, typing effect, comments carousel
images/headshot.jpg   portrait
favicon.svg           browser tab icon
404.html              "page not found" page
research.html, teaching.html, honors.html, on-media.html, contact.html, home.html
                      redirect old Google Sites links (/research etc.) to the matching section
.nojekyll             tells GitHub to serve the files as-is
```

---

## 1. Upload the files

1. Unzip `huseynabdulla-site.zip`. You get a folder with the files listed above, plus two subfolders: `assets` and `images`.
2. Go to https://github.com/huseynabdulla/huseynabdulla.github.io
3. Click **Add file → Upload files**.
4. Open the unzipped folder, select **everything inside it** (not the folder itself), and drag it onto the upload area. Folders upload with their contents.
   - `.nojekyll` is a hidden file. On a Mac, press **Cmd + Shift + .** in Finder to show hidden files. On Windows, tick **View → Show → Hidden items** in File Explorer.
5. Type a short message such as `New website`, keep **Commit directly to the main branch** selected, and click **Commit changes**.

`index.html` must be at the top level of the repository, next to `README.md`, not inside a subfolder.

## 2. Turn on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to `main`, folder `/ (root)`, and click **Save**.
3. Wait 1–2 minutes (progress shows under the **Actions** tab), then open https://huseynabdulla.github.io/

## 3. Move www.huseynabdulla.com to GitHub

Do this once you are happy with the site at huseynabdulla.github.io.

**a. Add the domain in GitHub.** In **Settings → Pages → Custom domain**, enter `www.huseynabdulla.com` and click **Save**. GitHub adds a `CNAME` file to the repository; leave it there.

**b. Change the DNS records** at the company where you registered the domain (for example Squarespace Domains, which took over Google Domains, GoDaddy, or Namecheap). Delete the existing `www` and `@` records that point to Google Sites, then add:

| Type  | Host / Name | Value                       |
|-------|-------------|-----------------------------|
| CNAME | `www`       | `huseynabdulla.github.io`   |
| A     | `@`         | `185.199.108.153`           |
| A     | `@`         | `185.199.109.153`           |
| A     | `@`         | `185.199.110.153`           |
| A     | `@`         | `185.199.111.153`           |

Leave MX and TXT records (email, verification) untouched.

**c. Release the domain from Google Sites.** In Google Sites, open the site, click the gear icon (**Settings**) → **Custom domains**, and remove `www.huseynabdulla.com`.

**d. Turn on HTTPS.** DNS changes usually take effect within an hour, occasionally up to a day. When **Settings → Pages** shows "DNS check successful", tick **Enforce HTTPS** (it can take a few more minutes to become available).

Recommended: verify the domain so nobody else can claim it on GitHub. Click your profile picture → **Settings → Pages → Add a domain**, enter `huseynabdulla.com`, and add the TXT record GitHub shows you at your DNS provider.

## 4. Updating the site later

Click `index.html` in the repository, then the pencil icon to edit. Click **Commit changes** when done; the live site updates in about a minute.

- **Add a publication:** copy one block from `<li class="pub">` to its closing `</li>`, paste it at the top of the list, and edit it. For an award-winning paper, copy the trophy link (`<a class="award-link" …>…</a>`) from an existing award paper and point its `href` at the award's `id` in Honors.
- **Add a media mention:** copy one `<li>…</li>` block in "In the media", paste it at the top, and edit it.
- **Add a student comment:** copy one `<figure class="quote" …>…</figure>` block in Teaching. The counter updates automatically.
- **Add your CV:** upload `cv.pdf` to the repository, then in `index.html` delete the `<!--` and `-->` around the line mentioning `cv.pdf`.
- **Change colors or fonts:** edit the values at the top of `assets/css/style.css`.
