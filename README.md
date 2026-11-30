# Shoulder fixes, 30 Nov 2026 (Lisa: "guy has a right shoulder missing", "gloria shoulder fix")

Drop-in replacements for the site, same paths and sizes as on main:
- src/assets/people/david-byrne-photo.webp + david-byrne-polaroid.webp
  Rebuilt from the FULL Commons original "David Byrne San Diego.jpg" (1481x1909) instead of the 1024 px crop that cut his right shoulder.
  Credit unchanged: Portrait after a photo by Raph_PH, 2018 (CC BY 2.0), in our photocopy style.
- src/assets/people/gloria-gaynor-photo.webp + gloria-gaynor-polaroid.webp
  Rebuilt from the uncropped parent "Gloria Gaynor (15387585969).jpg" (same shoot as the old "Gloria Gaynor 2012 (cropped).jpg").
  Credit unchanged: Portrait after a photo by Thomas Rodenbücher, 2012 (CC BY 2.0), in our photocopy style.

Built with scripts/person-portraits/polaroid.py (same labels, line and mentions as before); Gloria cut out with rembg u2net_human_seg
(cleaner edge than isnet). Shoulder rule: both reach the picture edges (zoom 1.12 Byrne, 1.0 Gloria).
People/ = the Mac People folder copies; md5.txt covers every file.
