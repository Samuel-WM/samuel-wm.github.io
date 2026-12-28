# samuel-wm.github.io

Source for [samuel-wm.github.io](https://samuel-wm.github.io/), the personal academic website of Samuel Wales-McGrath.

It is a static site: one HTML page, one stylesheet, and one small script. There is nothing to install and no build step. GitHub Pages publishes whatever is on the `main` branch.

## Making a change

1. Open [`index.html`](index.html) on GitHub and click the pencil icon.
2. Edit the text. A comment marks the start of each section.
3. Click **Commit changes**. The live site updates within a few minutes. If the old version still shows, reload the page.

Everything in this repository is public, including earlier versions of every file. Do not upload a CV, drafts, or unpublished results, even temporarily.

### Biography

Find `ABOUT`. The biography is the paragraph below the name, followed by the contact links. If your title or focus changes, also update the two descriptions and `jobTitle` in the `<head>` at the top of the file. Search engines and link previews use those.

### Current research

Find `<h3>Current Research</h3>`. Each project is one block. Copy a block to add a project, or delete one to remove it.

```html
<article class="row">
  <header>
    <h4>Project name</h4>
    <p class="muted">Lab, University</p>
  </header>
  <p>One or two sentences.</p>
</article>
```

### Publications

Find `<h3>Selected Publications</h3>`. Copy a whole `<article class="row paper">` block and change the text and links.

- Put your own name in `<strong>`. The `&nbsp;` between the parts of a name keeps it on one line.
- When a preprint is accepted, replace `arXiv preprint, 2026` with the venue and year.

To add the figure:

1. In the `images` folder, choose **Add file**, then **Upload files**. A WebP or PNG about 1600 pixels wide works well.
2. In the new block, point both `class="zoom"` links and the `<img>` `src` at the new file.
3. Delete the `srcset` and `sizes` lines, unless you also upload a smaller version.
4. Set `width` and `height` to the image's real size in pixels.
5. Rewrite the `alt` text and the credit line, and check that the paper's license allows reuse.

### Experience and education

Find `EXPERIENCE`. Each position is one `<li>`, newest first.

```html
<li>
  <p class="org">Institution</p>
  <p>Role</p>
  <p class="when">Summer 2027</p>
</li>
```

### Photo

Replace the three `headshot` files in `images`, keeping the same names and a square shape: 440 and 660 pixels wide for the WebP files, and 800 for the JPG.

### Colors, fonts, and spacing

These are set at the top of [`css/style.css`](css/style.css).

## Undoing a change

Open the file on GitHub and click **History** to see every earlier version. Open the one you want, copy its contents, and commit them again.

## Moving the site

The files work on any web host. For a new address, replace `samuel-wm.github.io` in the `<head>` of `index.html`, in `robots.txt`, and in `sitemap.xml`. If the new address includes a folder, such as `/home/`, also update the links in `404.html`, which start with `/`.

## Credits

- Typefaces: Newsreader and Geist, under the SIL Open Font License 1.1. The license texts are in `fonts`.
- `images/context-spectrum*.webp`: from Yao et al., [arXiv:2607.23304](https://arxiv.org/abs/2607.23304), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Converted to WebP and resized.
- `images/pathoscribe-overview*.webp`: Figure 1 of Akbar et al., [arXiv:2603.08935](https://arxiv.org/abs/2603.08935), [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Converted to WebP and resized, otherwise unmodified. This license does not allow sharing edited versions.
