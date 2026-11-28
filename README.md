# Loop Digital website

Source for loopdigital.co.nz (served from the Hostinger VPS).

Right now this repo holds the Work page images (`img/work/`) and a one-off patch
(`deploy/patch_work.py`) that adds seven concept cards and the PooPals case-study image to `work.html`.
The rest of the site still lives only on the VPS; next step is to commit it here so every change goes
through git.

## Deploy the Work page update (on the VPS)
    git clone https://github.com/stu-poo/loop-digital-site /tmp/loop-site
    cp /tmp/loop-site/img/work/*.jpg <web root>/img/work/
    python3 /tmp/loop-site/deploy/patch_work.py <web root>
