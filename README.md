# Agasthya's Astrology

The website at https://agasthyasastrology.in, built with Jekyll and hosted on GitHub Pages.

## Add an article

1. Open the `_posts` folder on GitHub and click **Add file > Create new file**.
2. Name it `YEAR-MONTH-DAY-short-title.md`, for example `2027-01-15-saturn-transit.md`.
3. Start the file with this block, then write the article below it in Markdown:

   ```
   ---
   title: "Saturn's transit through Pisces"
   category: transits
   summary: One sentence that appears under the title.
   ---
   ```

4. Click **Commit changes**. The site updates in a minute or two.

`category` groups articles on the Articles page. Use any word; `research` articles are linked from the Research page.

Images: upload them to `assets/img/` and use `![Description](/assets/img/your-image.jpg)`.

## Change the app link

Edit `app_url` in `_config.yml`.

## Other pages

- `index.html` home page
- `research/index.md` research method and studies table
- `about/index.md` about page
- `assets/css/site.css` colours and fonts (parchment and saffron, same as the app)
