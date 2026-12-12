# Asset provenance and catalog media

The current catalog uses original realistic synthetic fashion photography. 145 products use 800 distinct garment/color views. Each view has responsive WebP/AVIF tiers, producing 3,200 files under public/catalog-real/. Three editorial images are in public/editorial/. All are included individually in the final ZIP. Source resolution limits zoom; filenames denote responsive tiers rather than invented source detail.

New designs have four primary-color views and one secondary-color front view. Original 25 products have four views for each of two colors. Children use modest age-appropriate garment presentations; underwear/essentials use product-only flat-lays. Products, specifications, reviews and contact profiles are fictional.

Generation prompts are recorded in IMAGE_PROMPTS.json. Raw generation sheets, toolchains and private generation/session data are excluded. The ZIP does not need photo generation to run. scripts/prepare-catalog-photos.py is an optional regeneration utility requiring your source sheets and Pillow.

Legacy SVG/PNG catalog assets remain under public/designs, public/catalog and public/assets for historical/fallback source references; they are not the current product photo galleries. Catalog preview images in screenshots/ are explicitly labeled product imagery, not UI screenshots.

Three.js is bundled with its license in vendor/THREE-LICENSE.txt. Silk/orbit rendering and procedural audio are original VELMORA code. No Igloo branding, copy, photos or audio were copied. Legacy seed fallback code retains external image references, but the current complete seed catalog uses included local photography.
