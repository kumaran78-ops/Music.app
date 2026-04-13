const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Clearing old data...');
  // We delete in reverse order to prevent foreign key constraint issues
  await prisma.playlist.deleteMany();
  await prisma.song.deleteMany();
  await prisma.singer.deleteMany();
  await prisma.category.deleteMany();

  console.log('Seeding Categories...');
  const catTamil = await prisma.category.create({ data: { name: 'Tamil Hits' } });
  const catMalayalam = await prisma.category.create({ data: { name: 'Malayalam / Keralam' } });
  const catTelugu = await prisma.category.create({ data: { name: 'Telugu Top 50' } });
  const catKuthu = await prisma.category.create({ data: { name: 'Kuthu / Dance' } });

  console.log('Seeding Singers...');
  const singerAnirudh = await prisma.singer.create({ data: { name: 'Anirudh Ravichander', imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=1000' } });
  const singerARR = await prisma.singer.create({ data: { name: 'A. R. Rahman', imageUrl: 'https://images.unsplash.com/photo-1516280440502-863a13b482fd?w=1000' } });
  const singerSushin = await prisma.singer.create({ data: { name: 'Sushin Shyam', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000' } });
  
  // Prominent Tamil Singers
  const singerSPB = await prisma.singer.create({ data: { name: 'S. P. Balasubrahmanyam', imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c090bf821bd?w=1000' } });
  const singerIlaiyaraaja = await prisma.singer.create({ data: { name: 'Ilaiyaraaja', imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1000' } });
  const singerYuvan = await prisma.singer.create({ data: { name: 'Yuvan Shankar Raja', imageUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=1000' } });
  const singerHarris = await prisma.singer.create({ data: { name: 'Harris Jayaraj', imageUrl: 'https://images.unsplash.com/photo-1520446266423-6daca23fb8c5?w=1000' } });
  const singerSid = await prisma.singer.create({ data: { name: 'Sid Sriram', imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000' } });
  const singerChithra = await prisma.singer.create({ data: { name: 'K. S. Chithra', imageUrl: 'https://images.unsplash.com/photo-1529518969858-8baa65152fc8?w=1000' } });
  const singerShreya = await prisma.singer.create({ data: { name: 'Shreya Ghoshal', imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1000' } });
  const singerHariharan = await prisma.singer.create({ data: { name: 'Hariharan', imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1000' } });
  const singerKarthik = await prisma.singer.create({ data: { name: 'Karthik', imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1000' } });
  const singerGVP = await prisma.singer.create({ data: { name: 'G. V. Prakash Kumar', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000' } });
  const singerSanthosh = await prisma.singer.create({ data: { name: 'Santhosh Narayanan', imageUrl: 'https://images.unsplash.com/photo-1516280440502-863a13b482fd?w=1000' } });
  const singerChinmayi = await prisma.singer.create({ data: { name: 'Chinmayi Sripaada', imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=1000' } });
  const singerVidyasagar = await prisma.singer.create({ data: { name: 'Vidyasagar', imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c090bf821bd?w=1000' } });
  const singerDeva = await prisma.singer.create({ data: { name: 'Deva', imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1000' } });
  const singerImman = await prisma.singer.create({ data: { name: 'D. Imman', imageUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=1000' } });
  const singerJanaki = await prisma.singer.create({ data: { name: 'S. Janaki', imageUrl: 'https://images.unsplash.com/photo-1520446266423-6daca23fb8c5?w=1000' } });
  const singerSusheela = await prisma.singer.create({ data: { name: 'P. Susheela', imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000' } });
  const singerVijayYesudas = await prisma.singer.create({ data: { name: 'Vijay Yesudas', imageUrl: 'https://images.unsplash.com/photo-1529518969858-8baa65152fc8?w=1000' } });
  const singerUnnikrishnan = await prisma.singer.create({ data: { name: 'Unnikrishnan', imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1000' } });
  const singerSujatha = await prisma.singer.create({ data: { name: 'Sujatha Mohan', imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1000' } });
  const singerSwarnalatha = await prisma.singer.create({ data: { name: 'Swarnalatha', imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=1000' } });
  const singerAnuradha = await prisma.singer.create({ data: { name: 'Anuradha Sriram', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000' } });
  const singerMano = await prisma.singer.create({ data: { name: 'Mano', imageUrl: 'https://images.unsplash.com/photo-1516280440502-863a13b482fd?w=1000' } });
  const singerTMS = await prisma.singer.create({ data: { name: 'T. M. Soundararajan', imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=1000' } });
  const singerVani = await prisma.singer.create({ data: { name: 'Vani Jairam', imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c090bf821bd?w=1000' } });


  console.log('Seeding Songs...');
  await prisma.song.create({
    data: {
      title: 'Hukum - Thalaivar Alapparai',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500',
      isNew: true,
      categoryId: catKuthu.id,
      singerId: singerAnirudh.id
    }
  });

  await prisma.song.create({
    data: {
      title: 'Illuminati (Malayalam)',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      coverUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=500',
      isNew: true,
      categoryId: catMalayalam.id,
      singerId: singerSushin.id
    }
  });

  await prisma.song.create({
    data: {
      title: 'Kun Faya Kun',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
      coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500',
      isNew: false,
      categoryId: catTamil.id,
      singerId: singerARR.id
    }
  });

  console.log('Seeding completed successfully! You now have Songs, Categories, and Singers in your Postgres Database.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
