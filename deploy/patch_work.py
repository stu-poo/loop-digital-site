"""Add the 7 concept cards and the case-study image to work.html. Run from the site root. Keeps a backup."""
import pathlib, shutil, sys
root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
page = root / "work.html"
html = page.read_text(encoding="utf-8")
if 'img/work/med-spa.jpg' in html:
    sys.exit("Already patched, nothing to do.")
shutil.copy(page, root / "work.html.bak")

cards = (pathlib.Path(__file__).parent / "new-cards.html").read_text(encoding="utf-8")
grid_end = "    </div>\n  </div>\n</section>\n\n<section class=\"dark\" id=\"case-study\">"
assert html.count(grid_end) == 1, "work grid end not found"
html = html.replace(grid_end, cards + grid_end)

html = html.replace("<h2>19 builds, sorted by what they do for the business</h2>",
                    "<h2>26 builds, sorted by what they do for the business</h2>")

case_end = "    </div>\n  </div>\n</section>\n\n<section class=\"cta-band\">"
assert html.count(case_end) == 1, "case study end not found"
img = ('    </div>\n'
       '  </div>\n'
       '  <div class="wrap"><img src="img/work/case-study-poopals.jpg" '
       'alt="The PooPals system: website and instant quote, field app, route planner and business dashboard" '
       'loading="lazy" style="display:block;width:100%;height:auto;border-radius:var(--radius);margin-top:40px"></div>\n'
       '</section>\n\n<section class="cta-band">')
html = html.replace(case_end, img)

page.write_text(html, encoding="utf-8")
print("work.html patched; backup at work.html.bak")
