const assert=require('node:assert/strict'),fs=require('node:fs');
const products=JSON.parse(fs.readFileSync('server/seed.json'));assert.equal(products.length,145);assert.equal(new Set(products.map(p=>p.id)).size,145);assert.equal(new Set(products.map(p=>p.sku)).size,145);
for(const category of ['Women','Men','Streetwear','Accessories','Formal'])assert(products.filter(p=>p.category===category).length>=5,category);
for(const p of products){assert(fs.existsSync('.'+p.image),p.image);assert(p.colors.length>=2);assert(p.images.length>=4);assert(p.stock>0);assert(p.price>0);if(p.salePrice)assert(p.salePrice<p.price)}
console.log('PASS 145 unique products/SKUs, established categories, photo paths, 2 colors, galleries and prices');
