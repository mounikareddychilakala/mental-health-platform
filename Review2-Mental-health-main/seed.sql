USE mental_health_db;

-- Seed Resources
INSERT INTO resource (title, content, category, type, url, tags) VALUES
('Understanding Anxiety', 'Anxiety is a natural response to stress. Learn how to identify triggers and manage symptoms through breathing techniques and mindfulness.', 'Anxiety', 'ARTICLE', 'https://www.nimh.nih.gov/health/topics/anxiety-disorders', 'anxiety,stress,mental health'),
('5-Minute Meditation for Beginners', 'A guided meditation session designed for beginners to help calm the mind and reduce daily stress in just 5 minutes.', 'Mindfulness', 'VIDEO', 'https://www.youtube.com/watch?v=inpok4MKVLM', 'meditation,mindfulness,beginners'),
('Overcoming Depression', 'Depression affects millions worldwide. This guide covers symptoms, coping strategies, and when to seek professional help.', 'Depression', 'GUIDE', 'https://www.helpguide.org/articles/depression', 'depression,mental health,coping'),
('Stress Management Techniques', 'Practical techniques to manage everyday stress including journaling, exercise, and time management strategies.', 'Stress', 'ARTICLE', 'https://www.apa.org/topics/stress', 'stress,wellness,productivity'),
('The Mindful Way Through Depression', 'A podcast exploring mindfulness-based cognitive therapy and how it helps prevent depression relapse.', 'Depression', 'PODCAST', 'https://www.mindful.org/podcast', 'depression,mindfulness,therapy'),
('Building Emotional Resilience', 'Learn how to bounce back from adversity and build long-term emotional resilience through proven psychological techniques.', 'Wellness', 'GUIDE', 'https://www.apa.org/topics/resilience', 'resilience,wellness,emotional health'),
('Sleep and Mental Health', 'Discover the powerful connection between quality sleep and mental wellbeing, and tips to improve your sleep hygiene.', 'Wellness', 'ARTICLE', 'https://www.sleepfoundation.org/mental-health', 'sleep,wellness,mental health'),
('Breathing Exercises for Anxiety', 'Simple yet powerful breathing exercises that can immediately reduce anxiety and promote a sense of calm.', 'Anxiety', 'VIDEO', 'https://www.youtube.com/watch?v=tybOi4hjZFQ', 'anxiety,breathing,relaxation'),
('Journaling for Mental Health', 'How daily journaling can help process emotions, reduce stress, and improve overall mental clarity and wellbeing.', 'Wellness', 'ARTICLE', NULL, 'journaling,wellness,self-care'),
('Understanding Panic Attacks', 'A comprehensive guide to understanding panic attacks, their causes, and effective strategies to manage them.', 'Anxiety', 'GUIDE', 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks', 'anxiety,panic,mental health');

-- Seed Support Groups
INSERT INTO support_group (name, description, category) VALUES
('Anxiety Warriors', 'A safe space for people dealing with anxiety disorders to share experiences, coping strategies, and support each other through the journey.', 'Anxiety'),
('Depression Support Circle', 'Connect with others who understand the challenges of depression. Share your story, find hope, and build meaningful connections.', 'Depression'),
('Stress-Free Living', 'A community focused on practical stress management techniques, work-life balance, and building healthier daily habits.', 'Stress'),
('Mindfulness & Meditation', 'Join fellow mindfulness practitioners to share meditation experiences, tips, and support each other in building a consistent practice.', 'Mindfulness'),
('Wellness Warriors', 'A positive community dedicated to overall mental and physical wellness, healthy lifestyle choices, and personal growth.', 'Wellness'),
('Grief & Loss Support', 'A compassionate space for those navigating grief and loss, offering understanding, shared experiences, and gentle support.', 'Grief');
