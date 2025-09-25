-- Comprehensive Hairstylist Database Population Script
-- This script adds realistic hairstyling data to make the app fully functional

-- Clear existing data (optional - uncomment if needed)
-- DELETE FROM likes;
-- DELETE FROM comments;
-- DELETE FROM posts;
-- DELETE FROM tutorial_progress;
-- DELETE FROM hairstyle_favorites;
-- DELETE FROM workshop_registrations;
-- DELETE FROM tutorials;
-- DELETE FROM hairstyles;
-- DELETE FROM workshops;
-- DELETE FROM users;

-- Insert Professional Hairstylists
INSERT INTO users (id, email, name, password, avatar, bio, isPremium, trialDaysLeft, specialties, socialLinks, createdAt, updatedAt) VALUES
('stylist_001', 'sarah.johnson@hairstylist.com', 'Sarah Johnson', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face', 'Master Colorist with 12+ years experience. Specializing in balayage, highlights, and bridal styling. Certified in advanced color techniques.', true, 0, '["Balayage", "Highlights", "Bridal Styling", "Color Correction", "Ombre"]', '{"instagram": "https://instagram.com/sarahjohnson_hair", "website": "https://sarahjohnsonhair.com", "facebook": "https://facebook.com/sarahjohnsonhair"}', NOW(), NOW()),

('stylist_002', 'mike.chen@hairstylist.com', 'Mike Chen', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 'Master Barber and Men\'s Grooming Specialist. Expert in classic cuts, modern styling, and beard grooming. 15+ years in the industry.', false, 8, '["Men\'s Grooming", "Classic Cuts", "Beard Styling", "Fade Techniques", "Hair Tattoos"]', '{"instagram": "https://instagram.com/mikechen_barber", "twitter": "https://twitter.com/mikechen_hair", "youtube": "https://youtube.com/mikechenbarber"}', NOW(), NOW()),

('stylist_003', 'emma.rodriguez@hairstylist.com', 'Emma Rodriguez', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', 'Creative Director and Hair Artist. Passionate about avant-garde styling, editorial work, and runway looks. Featured in Vogue and Elle.', true, 0, '["Editorial Styling", "Avant-garde", "Creative Color", "Photoshoot Styling", "Runway Hair"]', '{"instagram": "https://instagram.com/emmarodriguez_hair", "website": "https://emmarodriguez.com", "pinterest": "https://pinterest.com/emmarodriguez"}', NOW(), NOW()),

('stylist_004', 'alex.kim@hairstylist.com', 'Alex Kim', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', 'Hair Educator and Salon Owner. Teaching advanced techniques to aspiring stylists. Business coach for salon professionals.', false, 12, '["Hair Education", "Salon Management", "Advanced Cutting", "Business Coaching", "Mentoring"]', '{"instagram": "https://instagram.com/alexkim_hair", "website": "https://alexkimhair.com", "linkedin": "https://linkedin.com/in/alexkimhair"}', NOW(), NOW()),

('stylist_005', 'lisa.thompson@hairstylist.com', 'Lisa Thompson', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face', 'Natural Hair Specialist and Advocate. Expert in textured hair care, protective styling, and healthy hair practices. 10+ years experience.', false, 5, '["Natural Hair Care", "Protective Styling", "Hair Health", "Textured Hair", "Scalp Care"]', '{"instagram": "https://instagram.com/lisathompson_natural", "website": "https://lisathompsonhair.com", "tiktok": "https://tiktok.com/@lisathompsonhair"}', NOW(), NOW()),

('stylist_006', 'david.martinez@hairstylist.com', 'David Martinez', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', 'Wedding Hair Specialist. Creating stunning bridal looks for over 8 years. Expert in updos, braids, and elegant styling.', true, 0, '["Bridal Hair", "Wedding Styling", "Updos", "Braids", "Special Events"]', '{"instagram": "https://instagram.com/davidmartinez_bridal", "website": "https://davidmartinezbridal.com", "facebook": "https://facebook.com/davidmartinezbridal"}', NOW(), NOW()),

('stylist_007', 'jessica.wang@hairstylist.com', 'Jessica Wang', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face', 'Asian Hair Specialist. Expert in cutting and styling Asian hair textures. Specializing in modern cuts and color techniques.', false, 15, '["Asian Hair", "Modern Cuts", "Hair Color", "Styling", "Hair Care"]', '{"instagram": "https://instagram.com/jessicawang_hair", "website": "https://jessicawanghair.com", "youtube": "https://youtube.com/jessicawanghair"}', NOW(), NOW()),

('stylist_008', 'marcus.johnson@hairstylist.com', 'Marcus Johnson', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 'Barber and Men\'s Stylist. Specializing in modern men\'s cuts, beard styling, and grooming. 7+ years experience.', false, 10, '["Men\'s Cuts", "Beard Styling", "Grooming", "Fade Techniques", "Hair Tattoos"]', '{"instagram": "https://instagram.com/marcusjohnson_barber", "twitter": "https://twitter.com/marcusjohnson_barber"}', NOW(), NOW());

-- Insert Comprehensive Workshops
INSERT INTO workshops (id, title, description, instructor, instructorId, date, time, image, category, duration, skillLevel, materials, maxParticipants, currentParticipants, price, isFree, createdAt, updatedAt) VALUES
('workshop_001', 'Master Balayage Techniques', 'Learn advanced balayage techniques including color placement, blending, and client consultation. Hands-on training with live models.', 'Sarah Johnson', 'stylist_001', '2024-02-15 14:00:00', '2:00 PM', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop', 'Color Techniques', 180, 'ADVANCED', '["Bleach", "Toner", "Brushes", "Foil", "Gloves", "Color Bowl", "Developer"]', 12, 8, 150.00, false, NOW(), NOW()),

('workshop_002', 'Classic Men\'s Barbering', 'Master traditional barbering techniques including scissor work, clipper techniques, and modern styling methods.', 'Mike Chen', 'stylist_002', '2024-02-20 10:00:00', '10:00 AM', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop', 'Men\'s Grooming', 120, 'INTERMEDIATE', '["Clippers", "Scissors", "Combs", "Razor", "Styling Products", "Cape"]', 15, 12, 75.00, false, NOW(), NOW()),

('workshop_003', 'Editorial Hair Styling', 'Create stunning editorial looks for photoshoots and fashion shows. Learn advanced styling techniques and product knowledge.', 'Emma Rodriguez', 'stylist_003', '2024-02-25 15:00:00', '3:00 PM', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=300&fit=crop', 'Creative Styling', 240, 'ADVANCED', '["Hair Spray", "Pins", "Heat Tools", "Extensions", "Styling Products", "Hair Accessories"]', 10, 6, 200.00, false, NOW(), NOW()),

('workshop_004', 'Natural Hair Care Masterclass', 'Comprehensive guide to caring for natural and textured hair. Learn proper techniques, product selection, and styling methods.', 'Lisa Thompson', 'stylist_005', '2024-03-01 11:00:00', '11:00 AM', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop', 'Natural Hair', 150, 'BEGINNER', '["Natural Oils", "Deep Conditioner", "Wide-tooth Comb", "Satin Scarf", "Leave-in Conditioner", "Hair Masks"]', 20, 15, 50.00, false, NOW(), NOW()),

('workshop_005', 'Business of Hair Styling', 'Learn how to build and grow your hair styling business. Marketing, pricing, client retention, and salon management strategies.', 'Alex Kim', 'stylist_004', '2024-03-05 13:00:00', '1:00 PM', 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop', 'Business', 120, 'BEGINNER', '["Notebook", "Calculator", "Business Cards", "Portfolio", "Marketing Materials"]', 25, 20, 0.00, true, NOW(), NOW()),

('workshop_006', 'Bridal Hair Styling', 'Master the art of bridal hair styling. Learn updos, braids, and elegant styling techniques for special occasions.', 'David Martinez', 'stylist_006', '2024-03-10 16:00:00', '4:00 PM', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop', 'Bridal Styling', 180, 'INTERMEDIATE', '["Hair Pins", "Bobby Pins", "Hair Spray", "Heat Tools", "Hair Accessories", "Extensions"]', 12, 9, 125.00, false, NOW(), NOW()),

('workshop_007', 'Asian Hair Cutting Techniques', 'Specialized techniques for cutting and styling Asian hair textures. Learn modern cuts and styling methods.', 'Jessica Wang', 'stylist_007', '2024-03-15 14:00:00', '2:00 PM', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop', 'Hair Cutting', 150, 'INTERMEDIATE', '["Scissors", "Combs", "Clippers", "Hair Dryer", "Round Brush", "Styling Products"]', 15, 11, 100.00, false, NOW(), NOW()),

('workshop_008', 'Modern Men\'s Grooming', 'Contemporary men\'s grooming techniques including modern cuts, beard styling, and grooming products.', 'Marcus Johnson', 'stylist_008', '2024-03-20 10:00:00', '10:00 AM', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', 'Men\'s Grooming', 120, 'BEGINNER', '["Clippers", "Scissors", "Beard Trimmer", "Styling Products", "Grooming Tools"]', 18, 14, 65.00, false, NOW(), NOW());

-- Insert Realistic Hairstyles
INSERT INTO hairstyles (id, title, image, category, difficulty, duration, instructions, createdAt, updatedAt) VALUES
('hairstyle_001', 'Elegant Wedding Updo', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop', 'Wedding', 'INTERMEDIATE', 45, '["Start with clean, dry hair", "Create a center part", "Section hair into three parts", "Begin French braiding from the crown", "Secure with bobby pins", "Add finishing spray", "Accessorize with decorative pins"]', NOW(), NOW()),

('hairstyle_002', 'Beach Wave Styling', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=600&fit=crop', 'Casual', 'BEGINNER', 30, '["Apply heat protectant", "Use a curling wand", "Alternate curl directions", "Finger comb for natural look", "Apply texturizing spray", "Finish with hairspray"]', NOW(), NOW()),

('hairstyle_003', 'Classic Bob Cut', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=600&fit=crop', 'Professional', 'ADVANCED', 60, '["Section hair into four quadrants", "Start with back sections", "Cut at 45-degree angle", "Blend sides with back", "Check for symmetry", "Style with round brush", "Apply finishing products"]', NOW(), NOW()),

('hairstyle_004', 'Messy Bun Tutorial', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop', 'Casual', 'BEGINNER', 15, '["Gather hair into ponytail", "Twist hair around base", "Secure with hair tie", "Pull sections for volume", "Pin loose pieces", "Apply hairspray", "Add texture spray"]', NOW(), NOW()),

('hairstyle_005', 'Curtain Bangs Styling', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=600&fit=crop', 'Trending', 'INTERMEDIATE', 25, '["Part hair in center", "Section bang area", "Cut at angle", "Blend with sides", "Style with flat iron", "Apply finishing product", "Use round brush for volume"]', NOW(), NOW()),

('hairstyle_006', 'Romantic Braided Crown', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop', 'Wedding', 'ADVANCED', 90, '["Create center part", "Start Dutch braid on one side", "Continue around head", "Repeat on other side", "Pin braids together", "Add decorative pins", "Finish with hairspray"]', NOW(), NOW()),

('hairstyle_007', 'Modern Pixie Cut', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=600&fit=crop', 'Professional', 'ADVANCED', 45, '["Section hair properly", "Start with back sections", "Cut at desired length", "Blend sides with back", "Style with products", "Use flat iron for texture"]', NOW(), NOW()),

('hairstyle_008', 'Natural Curl Definition', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=600&fit=crop', 'Natural Hair', 'INTERMEDIATE', 35, '["Start with clean, wet hair", "Apply curl cream", "Use finger coiling technique", "Diffuse with hair dryer", "Apply gel for hold", "Scrunch out crunch"]', NOW(), NOW());

-- Insert Comprehensive Tutorials
INSERT INTO tutorials (id, title, description, videoUrl, thumbnail, duration, difficulty, category, instructor, instructorId, createdAt, updatedAt) VALUES
('tutorial_001', 'Complete Hair Color Theory', 'Master the fundamentals of hair color theory, color wheel, and how to achieve perfect color results. Learn about undertones, color correction, and client consultation.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=225&fit=crop', 1800, 'BEGINNER', 'Color Theory', 'Sarah Johnson', 'stylist_001', NOW(), NOW()),

('tutorial_002', 'Advanced Cutting Techniques', 'Master precision cutting with scissors and clippers. Learn different cutting angles, techniques, and how to create various styles.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=225&fit=crop', 2400, 'ADVANCED', 'Cutting', 'Mike Chen', 'stylist_002', NOW(), NOW()),

('tutorial_003', 'Editorial Styling Masterclass', 'Create stunning editorial looks for photoshoots and fashion shows. Learn advanced styling techniques, product knowledge, and creative approaches.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=225&fit=crop', 3600, 'ADVANCED', 'Styling', 'Emma Rodriguez', 'stylist_003', NOW(), NOW()),

('tutorial_004', 'Natural Hair Care Guide', 'Complete guide to caring for natural and textured hair types. Learn proper techniques, product selection, and styling methods for healthy hair.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=225&fit=crop', 2100, 'BEGINNER', 'Natural Hair', 'Lisa Thompson', 'stylist_005', NOW(), NOW()),

('tutorial_005', 'Business Building for Stylists', 'Learn how to build and grow your hair styling business successfully. Marketing, pricing, client retention, and salon management strategies.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=225&fit=crop', 2700, 'INTERMEDIATE', 'Business', 'Alex Kim', 'stylist_004', NOW(), NOW()),

('tutorial_006', 'Bridal Hair Styling', 'Master the art of bridal hair styling. Learn updos, braids, and elegant styling techniques for special occasions and weddings.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=225&fit=crop', 2400, 'INTERMEDIATE', 'Bridal Styling', 'David Martinez', 'stylist_006', NOW(), NOW()),

('tutorial_007', 'Asian Hair Cutting Techniques', 'Specialized techniques for cutting and styling Asian hair textures. Learn modern cuts and styling methods for Asian hair types.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=225&fit=crop', 1800, 'INTERMEDIATE', 'Hair Cutting', 'Jessica Wang', 'stylist_007', NOW(), NOW()),

('tutorial_008', 'Modern Men\'s Grooming', 'Contemporary men\'s grooming techniques including modern cuts, beard styling, and grooming products for the modern man.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop', 1500, 'BEGINNER', 'Men\'s Grooming', 'Marcus Johnson', 'stylist_008', NOW(), NOW());

-- Insert Community Posts
INSERT INTO posts (id, authorId, content, images, category, likes, comments, createdAt, updatedAt) VALUES
('post_001', 'stylist_001', 'Just finished this amazing balayage technique! The color transition is so smooth and natural. What do you think? #balayage #haircolor #stylist #colorist', '["https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=300&fit=crop"]', 'Technique', 24, 8, NOW(), NOW()),

('post_002', 'stylist_002', 'Looking for advice on cutting curly hair. Any tips for maintaining the natural curl pattern while adding layers? #curlyhair #cutting #advice #stylist', NULL, 'Question', 12, 15, NOW(), NOW()),

('post_003', 'stylist_003', 'Behind the scenes of our latest photoshoot! The team worked so hard to create this stunning editorial look. #photoshoot #editorial #behindthescenes #hairart', '["https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop"]', 'Behind the Scenes', 45, 12, NOW(), NOW()),

('post_004', 'stylist_004', 'Business tip: Always follow up with clients after their appointment. A simple text or call can make a huge difference in retention! #business #clientcare #salon #stylist', NULL, 'Business', 18, 6, NOW(), NOW()),

('post_005', 'stylist_005', 'Natural hair is beautiful hair! Here are my top 5 tips for maintaining healthy natural hair. What are your favorite natural hair care tips? #naturalhair #haircare #tips #healthyhair', '["https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"]', 'Natural Hair', 32, 20, NOW(), NOW()),

('post_006', 'stylist_006', 'Wedding season is here! Just finished this elegant updo for a bride. The braids and pins create such a romantic look. #wedding #bridal #updo #braids #romantic', '["https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop"]', 'Bridal Styling', 28, 14, NOW(), NOW()),

('post_007', 'stylist_007', 'Asian hair cutting techniques - it\'s all about understanding the hair texture and growth patterns. Here\'s my approach to modern Asian hair cuts. #asianhair #cutting #modern #techniques', '["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop"]', 'Hair Cutting', 19, 9, NOW(), NOW()),

('post_008', 'stylist_008', 'Modern men\'s grooming is evolving! Here\'s how to create the perfect fade and maintain it. #mensgrooming #fade #barber #modern #styling', '["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"]', 'Men\'s Grooming', 22, 11, NOW(), NOW());

-- Insert Comments
INSERT INTO comments (id, postId, authorId, content, parentId, likes, createdAt, updatedAt) VALUES
('comment_001', 'post_001', 'stylist_002', 'This looks absolutely stunning! The color placement is perfect. What products did you use?', NULL, 5, NOW(), NOW()),
('comment_002', 'post_001', 'stylist_003', 'Love the technique! The gradient is so smooth. Great work!', NULL, 3, NOW(), NOW()),
('comment_003', 'post_002', 'stylist_001', 'For curly hair, I recommend cutting dry and using the DevaCurl method. It helps maintain the natural curl pattern.', NULL, 8, NOW(), NOW()),
('comment_004', 'post_002', 'stylist_005', 'Also try the Ouidad method - it works wonders for curly hair cutting!', NULL, 4, NOW(), NOW()),
('comment_005', 'post_003', 'stylist_004', 'Amazing work! The styling is so creative and editorial. Love the vision!', NULL, 4, NOW(), NOW()),
('comment_006', 'post_005', 'stylist_001', 'Great tips! I especially love the oil treatment recommendation. Natural hair needs that extra care.', NULL, 6, NOW(), NOW()),
('comment_007', 'post_005', 'stylist_003', 'These tips are gold! Natural hair is so beautiful when properly cared for.', NULL, 3, NOW(), NOW()),
('comment_008', 'post_006', 'stylist_001', 'Gorgeous updo! The braids are so elegant and romantic. Perfect for a wedding!', NULL, 5, NOW(), NOW()),
('comment_009', 'post_007', 'stylist_002', 'Great techniques! Asian hair definitely requires a different approach. Thanks for sharing!', NULL, 4, NOW(), NOW()),
('comment_010', 'post_008', 'stylist_001', 'Love the fade technique! Modern men\'s grooming is so important. Great work!', NULL, 3, NOW(), NOW());

-- Insert Likes
INSERT INTO likes (id, userId, postId, commentId, createdAt) VALUES
('like_001', 'stylist_002', 'post_001', NULL, NOW()),
('like_002', 'stylist_003', 'post_001', NULL, NOW()),
('like_003', 'stylist_004', 'post_001', NULL, NOW()),
('like_004', 'stylist_005', 'post_001', NULL, NOW()),
('like_005', 'stylist_001', 'post_002', NULL, NOW()),
('like_006', 'stylist_003', 'post_002', NULL, NOW()),
('like_007', 'stylist_004', 'post_002', NULL, NOW()),
('like_008', 'stylist_005', 'post_002', NULL, NOW()),
('like_009', 'stylist_001', 'post_003', NULL, NOW()),
('like_010', 'stylist_002', 'post_003', NULL, NOW()),
('like_011', 'stylist_004', 'post_003', NULL, NOW()),
('like_012', 'stylist_005', 'post_003', NULL, NOW()),
('like_013', 'stylist_001', 'post_004', NULL, NOW()),
('like_014', 'stylist_002', 'post_004', NULL, NOW()),
('like_015', 'stylist_003', 'post_004', NULL, NOW()),
('like_016', 'stylist_005', 'post_004', NULL, NOW()),
('like_017', 'stylist_001', 'post_005', NULL, NOW()),
('like_018', 'stylist_002', 'post_005', NULL, NOW()),
('like_019', 'stylist_003', 'post_005', NULL, NOW()),
('like_020', 'stylist_004', 'post_005', NULL, NOW());

-- Insert Workshop Registrations
INSERT INTO workshop_registrations (id, userId, workshopId, createdAt) VALUES
('reg_001', 'stylist_002', 'workshop_001', NOW()),
('reg_002', 'stylist_003', 'workshop_001', NOW()),
('reg_003', 'stylist_004', 'workshop_001', NOW()),
('reg_004', 'stylist_005', 'workshop_001', NOW()),
('reg_005', 'stylist_001', 'workshop_002', NOW()),
('reg_006', 'stylist_003', 'workshop_002', NOW()),
('reg_007', 'stylist_004', 'workshop_002', NOW()),
('reg_008', 'stylist_005', 'workshop_002', NOW()),
('reg_009', 'stylist_001', 'workshop_003', NOW()),
('reg_010', 'stylist_002', 'workshop_003', NOW()),
('reg_011', 'stylist_004', 'workshop_003', NOW()),
('reg_012', 'stylist_005', 'workshop_003', NOW()),
('reg_013', 'stylist_001', 'workshop_004', NOW()),
('reg_014', 'stylist_002', 'workshop_004', NOW()),
('reg_015', 'stylist_003', 'workshop_004', NOW()),
('reg_016', 'stylist_004', 'workshop_004', NOW()),
('reg_017', 'stylist_005', 'workshop_004', NOW()),
('reg_018', 'stylist_001', 'workshop_005', NOW()),
('reg_019', 'stylist_002', 'workshop_005', NOW()),
('reg_020', 'stylist_003', 'workshop_005', NOW());

-- Insert Hairstyle Favorites
INSERT INTO hairstyle_favorites (id, userId, hairstyleId, createdAt) VALUES
('fav_001', 'stylist_001', 'hairstyle_001', NOW()),
('fav_002', 'stylist_001', 'hairstyle_003', NOW()),
('fav_003', 'stylist_002', 'hairstyle_002', NOW()),
('fav_004', 'stylist_002', 'hairstyle_004', NOW()),
('fav_005', 'stylist_003', 'hairstyle_001', NOW()),
('fav_006', 'stylist_003', 'hairstyle_006', NOW()),
('fav_007', 'stylist_004', 'hairstyle_003', NOW()),
('fav_008', 'stylist_004', 'hairstyle_005', NOW()),
('fav_009', 'stylist_005', 'hairstyle_004', NOW()),
('fav_010', 'stylist_005', 'hairstyle_002', NOW());

-- Insert Tutorial Progress
INSERT INTO tutorial_progress (id, userId, tutorialId, progress, completed, createdAt, updatedAt) VALUES
('progress_001', 'stylist_001', 'tutorial_001', 100, true, NOW(), NOW()),
('progress_002', 'stylist_001', 'tutorial_002', 75, false, NOW(), NOW()),
('progress_003', 'stylist_002', 'tutorial_001', 50, false, NOW(), NOW()),
('progress_004', 'stylist_002', 'tutorial_004', 100, true, NOW(), NOW()),
('progress_005', 'stylist_003', 'tutorial_003', 100, true, NOW(), NOW()),
('progress_006', 'stylist_003', 'tutorial_002', 25, false, NOW(), NOW()),
('progress_007', 'stylist_004', 'tutorial_005', 100, true, NOW(), NOW()),
('progress_008', 'stylist_004', 'tutorial_001', 80, false, NOW(), NOW()),
('progress_009', 'stylist_005', 'tutorial_004', 100, true, NOW(), NOW()),
('progress_010', 'stylist_005', 'tutorial_001', 60, false, NOW(), NOW());

-- Insert Chat Sessions
INSERT INTO chat_sessions (id, userId, messages, createdAt, updatedAt) VALUES
('chat_001', 'stylist_001', '{"messages": [{"id": "1", "type": "user", "content": "How do I achieve the perfect balayage?", "timestamp": "2024-01-15T10:00:00Z"}, {"id": "2", "type": "ai", "content": "For perfect balayage, start with clean, dry hair and section it properly. Use a lightening powder mixed with developer, and paint the color onto the hair in a sweeping motion. Remember to start lighter at the ends and work your way up for a natural gradient effect.", "timestamp": "2024-01-15T10:01:00Z"}]}', NOW(), NOW()),
('chat_002', 'stylist_002', '{"messages": [{"id": "1", "type": "user", "content": "What\'s the best way to cut curly hair?", "timestamp": "2024-01-16T14:30:00Z"}, {"id": "2", "type": "ai", "content": "When cutting curly hair, it\'s important to cut it dry so you can see the natural curl pattern. Use the DevaCurl method or similar techniques that work with the curl rather than against it. Always cut less than you think you need to, as curly hair shrinks when it dries.", "timestamp": "2024-01-16T14:31:00Z"}]}', NOW(), NOW()),
('chat_003', 'stylist_003', '{"messages": [{"id": "1", "type": "user", "content": "How do I create volume in fine hair?", "timestamp": "2024-01-17T09:15:00Z"}, {"id": "2", "type": "ai", "content": "For fine hair, use lightweight volumizing products and avoid heavy oils. Blow-dry with a round brush, lifting the roots. Consider texturizing sprays and dry shampoo for added volume. Layering the hair can also create the illusion of more volume.", "timestamp": "2024-01-17T09:16:00Z"}]}', NOW(), NOW());

-- Insert Notifications
INSERT INTO notifications (id, userId, type, title, message, read, createdAt) VALUES
('notif_001', 'stylist_001', 'INFO', 'New Workshop Available', 'Advanced Balayage Techniques workshop is now open for registration!', false, NOW()),
('notif_002', 'stylist_002', 'SUCCESS', 'Registration Confirmed', 'You have successfully registered for the Classic Men\'s Haircutting workshop.', false, NOW()),
('notif_003', 'stylist_003', 'INFO', 'New Tutorial Added', 'Check out the new Editorial Styling Masterclass tutorial!', false, NOW()),
('notif_004', 'stylist_004', 'SUCCESS', 'Progress Updated', 'Great job! You\'ve completed 80% of the Hair Color Theory tutorial.', false, NOW()),
('notif_005', 'stylist_005', 'INFO', 'Community Post', 'Someone liked your post about natural hair care tips!', false, NOW());

