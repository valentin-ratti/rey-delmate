const sharp=require('sharp')
Promise.all(process.argv.slice(2).map(async file=>console.log(file,await sharp('art/'+file+'.png').webp({quality:94,alphaQuality:96,effort:5}).toFile('dist/art/'+file+'.webp'))))
