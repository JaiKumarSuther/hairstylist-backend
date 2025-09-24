-- Populate Hairstylist Database with Real Data
-- This script adds comprehensive real data to the hairstylist database

-- Insert Users
INSERT INTO users (id, email, name, password, avatar, bio, isPremium, trialDaysLeft, specialties, socialLinks, createdAt, updatedAt) VALUES
('user_001', 'sarah.johnson@email.com', 'Sarah Johnson', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face', 'Professional hairstylist with 10+ years experience. Specializing in color techniques and bridal styling.', true, 0, '["Color Specialist", "Bridal Styling", "Balayage", "Highlights"]', '{"instagram": "https://instagram.com/sarahjohnson_hair", "website": "https://sarahjohnsonhair.com"}', NOW(), NOW()),
('user_002', 'mike.chen@email.com', 'Mike Chen', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 'Master barber and men\'s grooming specialist. Expert in classic cuts and modern styling.', false, 8, '["Men\'s Grooming", "Classic Cuts", "Beard Styling", "Fade Techniques"]', '{"instagram": "https://instagram.com/mikechen_barber", "twitter": "https://twitter.com/mikechen_hair"}', NOW(), NOW()),
('user_003', 'emma.rodriguez@email.com', 'Emma Rodriguez', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', 'Creative director and hair artist. Passionate about avant-garde styling and editorial work.', true, 0, '["Editorial Styling", "Avant-garde", "Creative Color", "Photoshoot Styling"]', '{"instagram": "https://instagram.com/emmarodriguez_hair", "website": "https://emmarodriguez.com"}', NOW(), NOW()),
('user_004', 'alex.kim@email.com', 'Alex Kim', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', 'Hair educator and salon owner. Teaching advanced techniques to aspiring stylists.', false, 12, '["Hair Education", "Salon Management", "Advanced Cutting", "Business Coaching"]', '{"instagram": "https://instagram.com/alexkim_hair", "website": "https://alexkimhair.com"}', NOW(), NOW()),
('user_005', 'lisa.thompson@email.com', 'Lisa Thompson', '$2b$10$rQZ8K9mN2pL3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face', 'Specialist in natural hair care and protective styling. Advocate for healthy hair practices.', false, 5, '["Natural Hair Care", "Protective Styling", "Hair Health", "Textured Hair"]', '{"instagram": "https://instagram.com/lisathompson_natural", "website": "https://lisathompsonhair.com"}', NOW(), NOW());

-- Insert Workshops
INSERT INTO workshops (id, title, description, instructor, instructorId, date, time, image, category, duration, skillLevel, materials, maxParticipants, currentParticipants, price, isFree, createdAt, updatedAt) VALUES
('workshop_001', 'Advanced Balayage Techniques', 'Master the art of balayage with hands-on training. Learn color placement, blending techniques, and client consultation.', 'Sarah Johnson', 'user_001', '2024-02-15 14:00:00', '2:00 PM', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop', 'Color Techniques', 180, 'ADVANCED', '["Bleach", "Toner", "Brushes", "Foil", "Gloves", "Color Bowl"]', 12, 8, 150.00, false, NOW(), NOW()),
('workshop_002', 'Classic Men\'s Haircutting', 'Learn traditional barbering techniques including scissor work, clipper techniques, and styling.', 'Mike Chen', 'user_002', '2024-02-20 10:00:00', '10:00 AM', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=300&fit=crop', 'Men\'s Grooming', 120, 'INTERMEDIATE', '["Clippers", "Scissors", "Combs", "Razor", "Styling Products"]', 15, 12, 75.00, false, NOW(), NOW()),
('workshop_003', 'Editorial Hair Styling', 'Create stunning editorial looks for photoshoots. Learn advanced styling techniques and product knowledge.', 'Emma Rodriguez', 'user_003', '2024-02-25 15:00:00', '3:00 PM', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=300&fit=crop', 'Creative Styling', 240, 'ADVANCED', '["Hair Spray", "Pins", "Heat Tools", "Extensions", "Styling Products"]', 10, 6, 200.00, false, NOW(), NOW()),
('workshop_004', 'Natural Hair Care Workshop', 'Comprehensive guide to caring for natural and textured hair. Learn proper techniques and product selection.', 'Lisa Thompson', 'user_005', '2024-03-01 11:00:00', '11:00 AM', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop', 'Natural Hair', 150, 'BEGINNER', '["Natural Oils", "Deep Conditioner", "Wide-tooth Comb", "Satin Scarf", "Leave-in Conditioner"]', 20, 15, 50.00, false, NOW(), NOW()),
('workshop_005', 'Business of Hair Styling', 'Learn how to build and grow your hair styling business. Marketing, pricing, and client retention strategies.', 'Alex Kim', 'user_004', '2024-03-05 13:00:00', '1:00 PM', 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop', 'Business', 120, 'BEGINNER', '["Notebook", "Calculator", "Business Cards", "Portfolio"]', 25, 20, 0.00, true, NOW(), NOW());

-- Insert Hairstyles
INSERT INTO hairstyles (id, title, image, category, difficulty, duration, instructions, createdAt, updatedAt) VALUES
('hairstyle_001', 'Elegant Wedding Updo', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop', 'Wedding', 'INTERMEDIATE', 45, '["Start with clean, dry hair", "Create a center part", "Section hair into three parts", "Begin French braiding from the crown", "Secure with bobby pins", "Add finishing spray"]', NOW(), NOW()),
('hairstyle_002', 'Beach Wave Styling', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=600&fit=crop', 'Casual', 'BEGINNER', 30, '["Apply heat protectant", "Use a curling wand", "Alternate curl directions", "Finger comb for natural look", "Apply texturizing spray"]', NOW(), NOW()),
('hairstyle_003', 'Classic Bob Cut', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=600&fit=crop', 'Professional', 'ADVANCED', 60, '["Section hair into four quadrants", "Start with back sections", "Cut at 45-degree angle", "Blend sides with back", "Check for symmetry", "Style with round brush"]', NOW(), NOW()),
('hairstyle_004', 'Messy Bun Tutorial', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop', 'Casual', 'BEGINNER', 15, '["Gather hair into ponytail", "Twist hair around base", "Secure with hair tie", "Pull sections for volume", "Pin loose pieces", "Apply hairspray"]', NOW(), NOW()),
('hairstyle_005', 'Curtain Bangs Styling', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=600&fit=crop', 'Trending', 'INTERMEDIATE', 25, '["Part hair in center", "Section bang area", "Cut at angle", "Blend with sides", "Style with flat iron", "Apply finishing product"]', NOW(), NOW()),
('hairstyle_006', 'Romantic Braided Crown', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop', 'Wedding', 'ADVANCED', 90, '["Create center part", "Start Dutch braid on one side", "Continue around head", "Repeat on other side", "Pin braids together", "Add decorative pins"]', NOW(), NOW());

-- Insert Tutorials
INSERT INTO tutorials (id, title, description, videoUrl, thumbnail, duration, difficulty, category, instructor, instructorId, createdAt, updatedAt) VALUES
('tutorial_001', 'Complete Hair Color Theory', 'Learn the fundamentals of hair color theory, color wheel, and how to achieve perfect color results.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=225&fit=crop', 1800, 'BEGINNER', 'Color Theory', 'Sarah Johnson', 'user_001', NOW(), NOW()),
('tutorial_002', 'Advanced Cutting Techniques', 'Master precision cutting with scissors and clippers. Learn different cutting angles and techniques.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=225&fit=crop', 2400, 'ADVANCED', 'Cutting', 'Mike Chen', 'user_002', NOW(), NOW()),
('tutorial_003', 'Editorial Styling Masterclass', 'Create stunning editorial looks for photoshoots and fashion shows.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=225&fit=crop', 3600, 'ADVANCED', 'Styling', 'Emma Rodriguez', 'user_003', NOW(), NOW()),
('tutorial_004', 'Natural Hair Care Guide', 'Complete guide to caring for natural and textured hair types.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=225&fit=crop', 2100, 'BEGINNER', 'Natural Hair', 'Lisa Thompson', 'user_005', NOW(), NOW()),
('tutorial_005', 'Business Building for Stylists', 'Learn how to build and grow your hair styling business successfully.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=225&fit=crop', 2700, 'INTERMEDIATE', 'Business', 'Alex Kim', 'user_004', NOW(), NOW());

-- Insert Posts
INSERT INTO posts (id, authorId, content, images, category, likes, comments, createdAt, updatedAt) VALUES
('post_001', 'user_001', 'Just finished this amazing balayage technique! The color transition is so smooth. What do you think? #balayage #haircolor #stylist', '["https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1594736797933-d0c29b1a0b5a?w=400&h=300&fit=crop"]', 'Technique', 24, 8, NOW(), NOW()),
('post_002', 'user_002', 'Looking for advice on cutting curly hair. Any tips for maintaining the natural curl pattern while adding layers? #curlyhair #cutting #advice', NULL, 'Question', 12, 15, NOW(), NOW()),
('post_003', 'user_003', 'Behind the scenes of our latest photoshoot! The team worked so hard to create this stunning look. #photoshoot #editorial #behindthescenes', '["https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop"]', 'Behind the Scenes', 45, 12, NOW(), NOW()),
('post_004', 'user_004', 'Business tip: Always follow up with clients after their appointment. A simple text or call can make a huge difference in retention! #business #clientcare', NULL, 'Business', 18, 6, NOW(), NOW()),
('post_005', 'user_005', 'Natural hair is beautiful hair! Here are my top 5 tips for maintaining healthy natural hair. What are your favorite natural hair care tips? #naturalhair #haircare #tips', '["https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"]', 'Natural Hair', 32, 20, NOW(), NOW());

-- Insert Comments
INSERT INTO comments (id, postId, authorId, content, parentId, likes, createdAt, updatedAt) VALUES
('comment_001', 'post_001', 'user_002', 'This looks absolutely stunning! The color placement is perfect.', NULL, 5, NOW(), NOW()),
('comment_002', 'post_001', 'user_003', 'Love the technique! What products did you use?', NULL, 3, NOW(), NOW()),
('comment_003', 'post_002', 'user_001', 'For curly hair, I recommend cutting dry and using the DevaCurl method. It helps maintain the natural curl pattern.', NULL, 8, NOW(), NOW()),
('comment_004', 'post_003', 'user_004', 'Amazing work! The styling is so creative and editorial.', NULL, 4, NOW(), NOW()),
('comment_005', 'post_005', 'user_001', 'Great tips! I especially love the oil treatment recommendation.', NULL, 6, NOW(), NOW());

-- Insert Workshop Registrations
INSERT INTO workshop_registrations (id, userId, workshopId, createdAt) VALUES
('reg_001', 'user_002', 'workshop_001', NOW()),
('reg_002', 'user_003', 'workshop_001', NOW()),
('reg_003', 'user_004', 'workshop_001', NOW()),
('reg_004', 'user_005', 'workshop_001', NOW()),
('reg_005', 'user_001', 'workshop_002', NOW()),
('reg_006', 'user_003', 'workshop_002', NOW()),
('reg_007', 'user_004', 'workshop_002', NOW()),
('reg_008', 'user_005', 'workshop_002', NOW()),
('reg_009', 'user_001', 'workshop_003', NOW()),
('reg_010', 'user_002', 'workshop_003', NOW()),
('reg_011', 'user_004', 'workshop_003', NOW()),
('reg_012', 'user_005', 'workshop_003', NOW()),
('reg_013', 'user_001', 'workshop_004', NOW()),
('reg_014', 'user_002', 'workshop_004', NOW()),
('reg_015', 'user_003', 'workshop_004', NOW()),
('reg_016', 'user_004', 'workshop_004', NOW()),
('reg_017', 'user_005', 'workshop_004', NOW()),
('reg_018', 'user_001', 'workshop_005', NOW()),
('reg_019', 'user_002', 'workshop_005', NOW()),
('reg_020', 'user_003', 'workshop_005', NOW());

-- Insert Hairstyle Favorites
INSERT INTO hairstyle_favorites (id, userId, hairstyleId, createdAt) VALUES
('fav_001', 'user_001', 'hairstyle_001', NOW()),
('fav_002', 'user_001', 'hairstyle_003', NOW()),
('fav_003', 'user_002', 'hairstyle_002', NOW()),
('fav_004', 'user_002', 'hairstyle_004', NOW()),
('fav_005', 'user_003', 'hairstyle_001', NOW()),
('fav_006', 'user_003', 'hairstyle_006', NOW()),
('fav_007', 'user_004', 'hairstyle_003', NOW()),
('fav_008', 'user_004', 'hairstyle_005', NOW()),
('fav_009', 'user_005', 'hairstyle_004', NOW()),
('fav_010', 'user_005', 'hairstyle_002', NOW());

-- Insert Tutorial Progress
INSERT INTO tutorial_progress (id, userId, tutorialId, progress, completed, createdAt, updatedAt) VALUES
('progress_001', 'user_001', 'tutorial_001', 100, true, NOW(), NOW()),
('progress_002', 'user_001', 'tutorial_002', 75, false, NOW(), NOW()),
('progress_003', 'user_002', 'tutorial_001', 50, false, NOW(), NOW()),
('progress_004', 'user_002', 'tutorial_004', 100, true, NOW(), NOW()),
('progress_005', 'user_003', 'tutorial_003', 100, true, NOW(), NOW()),
('progress_006', 'user_003', 'tutorial_002', 25, false, NOW(), NOW()),
('progress_007', 'user_004', 'tutorial_005', 100, true, NOW(), NOW()),
('progress_008', 'user_004', 'tutorial_001', 80, false, NOW(), NOW()),
('progress_009', 'user_005', 'tutorial_004', 100, true, NOW(), NOW()),
('progress_010', 'user_005', 'tutorial_001', 60, false, NOW(), NOW());

-- Insert Likes
INSERT INTO likes (id, userId, postId, commentId, createdAt) VALUES
('like_001', 'user_002', 'post_001', NULL, NOW()),
('like_002', 'user_003', 'post_001', NULL, NOW()),
('like_003', 'user_004', 'post_001', NULL, NOW()),
('like_004', 'user_005', 'post_001', NULL, NOW()),
('like_005', 'user_001', 'post_002', NULL, NOW()),
('like_006', 'user_003', 'post_002', NULL, NOW()),
('like_007', 'user_004', 'post_002', NULL, NOW()),
('like_008', 'user_005', 'post_002', NULL, NOW()),
('like_009', 'user_001', 'post_003', NULL, NOW()),
('like_010', 'user_002', 'post_003', NULL, NOW()),
('like_011', 'user_004', 'post_003', NULL, NOW()),
('like_012', 'user_005', 'post_003', NULL, NOW()),
('like_013', 'user_001', 'post_004', NULL, NOW()),
('like_014', 'user_002', 'post_004', NULL, NOW()),
('like_015', 'user_003', 'post_004', NULL, NOW()),
('like_016', 'user_005', 'post_004', NULL, NOW()),
('like_017', 'user_001', 'post_005', NULL, NOW()),
('like_018', 'user_002', 'post_005', NULL, NOW()),
('like_019', 'user_003', 'post_005', NULL, NOW()),
('like_020', 'user_004', 'post_005', NULL, NOW());

-- Insert Chat Sessions
INSERT INTO chat_sessions (id, userId, messages, createdAt, updatedAt) VALUES
('chat_001', 'user_001', '{"messages": [{"id": "1", "type": "user", "content": "How do I achieve the perfect balayage?", "timestamp": "2024-01-15T10:00:00Z"}, {"id": "2", "type": "ai", "content": "For perfect balayage, start with clean, dry hair and section it properly. Use a lightening powder mixed with developer, and paint the color onto the hair in a sweeping motion. Remember to start lighter at the ends and work your way up for a natural gradient effect.", "timestamp": "2024-01-15T10:01:00Z"}]}', NOW(), NOW()),
('chat_002', 'user_002', '{"messages": [{"id": "1", "type": "user", "content": "What\'s the best way to cut curly hair?", "timestamp": "2024-01-16T14:30:00Z"}, {"id": "2", "type": "ai", "content": "When cutting curly hair, it\'s important to cut it dry so you can see the natural curl pattern. Use the DevaCurl method or similar techniques that work with the curl rather than against it. Always cut less than you think you need to, as curly hair shrinks when it dries.", "timestamp": "2024-01-16T14:31:00Z"}]}', NOW(), NOW()),
('chat_003', 'user_003', '{"messages": [{"id": "1", "type": "user", "content": "How do I create volume in fine hair?", "timestamp": "2024-01-17T09:15:00Z"}, {"id": "2", "type": "ai", "content": "For fine hair, use lightweight volumizing products and avoid heavy oils. Blow-dry with a round brush, lifting the roots. Consider texturizing sprays and dry shampoo for added volume. Layering the hair can also create the illusion of more volume.", "timestamp": "2024-01-17T09:16:00Z"}]}', NOW(), NOW());

-- Insert Notifications
INSERT INTO notifications (id, userId, type, title, message, read, createdAt) VALUES
('notif_001', 'user_001', 'INFO', 'New Workshop Available', 'Advanced Balayage Techniques workshop is now open for registration!', false, NOW()),
('notif_002', 'user_002', 'SUCCESS', 'Registration Confirmed', 'You have successfully registered for the Classic Men\'s Haircutting workshop.', false, NOW()),
('notif_003', 'user_003', 'INFO', 'New Tutorial Added', 'Check out the new Editorial Styling Masterclass tutorial!', false, NOW()),
('notif_004', 'user_004', 'SUCCESS', 'Progress Updated', 'Great job! You\'ve completed 80% of the Hair Color Theory tutorial.', false, NOW()),
('notif_005', 'user_005', 'INFO', 'Community Post', 'Someone liked your post about natural hair care tips!', false, NOW());
