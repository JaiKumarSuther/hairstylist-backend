const prisma = require('../config/database');
const { hashPassword } = require('../utils/auth');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Create sample users
    const users = await Promise.all([
      prisma.user.upsert({
        where: { email: 'admin@hairstylist.com' },
        update: {},
        create: {
          name: 'Admin User',
          email: 'admin@hairstylist.com',
          password: await hashPassword('password123'),
          isPremium: true,
          specialties: ['Cutting', 'Coloring', 'Styling'],
          socialLinks: {
            instagram: 'https://instagram.com/admin',
            website: 'https://admin.com'
          }
        }
      }),
      prisma.user.upsert({
        where: { email: 'sarah@hairstylist.com' },
        update: {},
        create: {
          name: 'Sarah Johnson',
          email: 'sarah@hairstylist.com',
          password: await hashPassword('password123'),
          isPremium: true,
          specialties: ['Advanced Cutting', 'Color Theory'],
          socialLinks: {
            instagram: 'https://instagram.com/sarah',
            twitter: 'https://twitter.com/sarah'
          }
        }
      }),
      prisma.user.upsert({
        where: { email: 'mike@hairstylist.com' },
        update: {},
        create: {
          name: 'Mike Chen',
          email: 'mike@hairstylist.com',
          password: await hashPassword('password123'),
          isPremium: false,
          specialties: ['Curly Hair', 'Men\'s Styling']
        }
      })
    ]);

    console.log('✅ Users created');

    // Create sample workshops
    const workshops = await Promise.all([
      prisma.workshop.create({
        data: {
          title: 'Advanced Cutting Techniques',
          description: 'Learn advanced cutting techniques for modern hairstyles',
          instructor: 'Sarah Johnson',
          instructorId: users[1].id,
          date: new Date('2024-02-15T14:00:00Z'),
          time: '2:00 PM',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
          category: 'Cutting',
          duration: 120,
          skillLevel: 'INTERMEDIATE',
          materials: ['Scissors', 'Comb', 'Clippers'],
          maxParticipants: 20,
          price: 0,
          isFree: true
        }
      }),
      prisma.workshop.create({
        data: {
          title: 'Color Theory & Application',
          description: 'Master color theory and application techniques',
          instructor: 'Mike Chen',
          instructorId: users[2].id,
          date: new Date('2024-02-18T10:00:00Z'),
          time: '10:00 AM',
          image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
          category: 'Coloring',
          duration: 180,
          skillLevel: 'BEGINNER',
          materials: ['Color bowls', 'Brushes', 'Foil'],
          maxParticipants: 15,
          price: 0,
          isFree: true
        }
      }),
      prisma.workshop.create({
        data: {
          title: 'Business & Marketing for Stylists',
          description: 'Build your client base and grow your business',
          instructor: 'Admin User',
          instructorId: users[0].id,
          date: new Date('2024-02-20T18:00:00Z'),
          time: '6:00 PM',
          image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400',
          category: 'Business',
          duration: 90,
          skillLevel: 'BEGINNER',
          materials: ['Notebook', 'Pen'],
          maxParticipants: 30,
          price: 0,
          isFree: true
        }
      })
    ]);

    console.log('✅ Workshops created');

    // Create sample hairstyles
    const hairstyles = await Promise.all([
      prisma.hairstyle.create({
        data: {
          title: 'Layered Bob',
          image: 'https://images.unsplash.com/photo-1594736797933-d0c29d6d0a3e?w=400',
          category: 'Cutting',
          difficulty: 'INTERMEDIATE',
          duration: 45,
          instructions: [
            'Section hair into four quadrants',
            'Start with bottom layers',
            'Create graduated layers',
            'Blend and refine'
          ]
        }
      }),
      prisma.hairstyle.create({
        data: {
          title: 'Balayage Highlights',
          image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
          category: 'Coloring',
          difficulty: 'ADVANCED',
          duration: 120,
          instructions: [
            'Section hair for balayage',
            'Apply lightener freehand',
            'Wrap in foil',
            'Process and rinse'
          ]
        }
      }),
      prisma.hairstyle.create({
        data: {
          title: 'Elegant Updo',
          image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
          category: 'Styling',
          difficulty: 'INTERMEDIATE',
          duration: 60,
          instructions: [
            'Create foundation with pins',
            'Build height and volume',
            'Secure with bobby pins',
            'Finish with hairspray'
          ]
        }
      })
    ]);

    console.log('✅ Hairstyles created');

    // Create sample tutorials
    const tutorials = await Promise.all([
      prisma.tutorial.create({
        data: {
          title: 'Basic Hair Cutting',
          description: 'Learn the fundamentals of hair cutting',
          videoUrl: 'https://example.com/video1',
          thumbnail: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
          duration: 1800, // 30 minutes
          difficulty: 'BEGINNER',
          category: 'Cutting',
          instructor: 'Sarah Johnson',
          instructorId: users[1].id
        }
      }),
      prisma.tutorial.create({
        data: {
          title: 'Color Correction',
          description: 'How to fix color mistakes',
          videoUrl: 'https://example.com/video2',
          thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
          duration: 2400, // 40 minutes
          difficulty: 'ADVANCED',
          category: 'Coloring',
          instructor: 'Mike Chen',
          instructorId: users[2].id
        }
      })
    ]);

    console.log('✅ Tutorials created');

    // Create sample posts
    const posts = await Promise.all([
      prisma.post.create({
        data: {
          content: 'Just finished this amazing balayage technique! The color transition is so smooth. What do you think?',
          images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400'],
          category: 'Technique',
          authorId: users[1].id
        }
      }),
      prisma.post.create({
        data: {
          content: 'Looking for advice on cutting curly hair. Any tips for maintaining the natural curl pattern while adding layers?',
          category: 'Question',
          authorId: users[2].id
        }
      }),
      prisma.post.create({
        data: {
          content: 'Behind the scenes of our latest photoshoot! The team worked so hard to create this stunning look.',
          images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400'],
          category: 'Behind the Scenes',
          authorId: users[0].id
        }
      })
    ]);

    console.log('✅ Posts created');

    // Create some workshop registrations
    await prisma.workshopRegistration.create({
      data: {
        userId: users[1].id,
        workshopId: workshops[1].id
      }
    });

    await prisma.workshopRegistration.create({
      data: {
        userId: users[2].id,
        workshopId: workshops[0].id
      }
    });

    console.log('✅ Workshop registrations created');

    // Create some likes
    await prisma.like.create({
      data: {
        userId: users[0].id,
        postId: posts[0].id
      }
    });

    await prisma.like.create({
      data: {
        userId: users[1].id,
        postId: posts[0].id
      }
    });

    console.log('✅ Likes created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- ${users.length} users created`);
    console.log(`- ${workshops.length} workshops created`);
    console.log(`- ${hairstyles.length} hairstyles created`);
    console.log(`- ${tutorials.length} tutorials created`);
    console.log(`- ${posts.length} posts created`);

  } catch (error) {
    console.error('❌ Seeding error:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('✅ Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = seedDatabase;
