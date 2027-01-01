-- SL KAZE GAMING HUB — idempotent catalog seed.
-- Run with: psql "$DATABASE_URL" -f scripts/seed.sql

INSERT INTO games (slug, title, tagline, description, category, platforms, cover_image, download_url, play_url, file_size, version, rating, featured, accent)
VALUES
  ('kandy-kings', 'Kandy Kings', 'Rule the ancient city',
   $$An open-world fantasy RPG set in a neon-lit Kandy at the edge of midnight. Build your alliance, master sword mastery, and take on the dragon lords hunting the last sacred flame of the city. Built for high-end PC rigs with ray-traced lighting and a fully voiced Sinhala and English storyline.$$,
   'pc', '{Windows,Linux}', '/covers/kandy-kings.jpg', '/api/downloads/kandy-kings', '', '18.4 GB', '1.2', 5, true, 'purple'),
  ('cyber-colombo', 'Cyber Colombo', 'Neon streets. No brakes.',
   $$A cyberpunk arcade racer tearing through the futuristic skyline of Colombo. Customise your machine, chase rival crews across rain-soaked highways and climb the leaderboard with nitro boosts, drift physics and a pulsing synth-wave soundtrack.$$,
   'pc', '{Windows}', '/covers/cyber-colombo.jpg', '/api/downloads/cyber-colombo', '', '12.1 GB', '1.0', 5, true, 'cyan'),
  ('nuwara-eli-rush', 'Nuwara Eli Rush', 'Run the mist. Beat the clock.',
   $$A fast, colourful endless runner sprinting through the misty tea country of Nuwara Eliya. Chain boosts, collect tea-leaf tokens and outrun the endless fog. Touch controls, one-hand play and daily challenge modes for Android and iOS.$$,
   'mobile', '{Android,iOS}', '/covers/nuwara-eli-rush.jpg', '/api/downloads/nuwara-eli-rush', '', '86 MB', '2.3', 5, true, 'blue'),
  ('temple-clash', 'Temple Clash', 'Arena battles in the rock fortress',
   $$A 3D mobile arena brawler where three-player squads clash inside a collapsing ancient temple. Unlock warriors, craft energy blades and dominate ranked seasons with cross-play support.$$,
   'mobile', '{Android,iOS}', '/covers/temple-clash.jpg', '/api/downloads/temple-clash', '', '412 MB', '1.4', 4, false, 'purple'),
  ('jaffna-strike', 'Jaffna Strike', 'Harbor defence, zero mercy',
   $$A twin-stick browser shooter defending a neon harbour from waves of drone raiders. Runs instantly in any modern browser, saves progress in the cloud and works beautifully on touchscreens and gamepads.$$,
   'browser', '{Web}', '/covers/jaffna-strike.jpg', '', '', '24 MB', '1.1', 5, true, 'cyan'),
  ('neon-kite', 'Neon Kite', 'Arcade flight through the neon sky',
   $$Our flagship SL KAZE arcade title. Steer a glowing dragon-kite through a neon skyline, collect energy orbs and dodge the storm. Play the free in-browser demo right here on this page.$$,
   'browser', '{Web}', '/covers/neon-kite.jpg', '', '', '6 MB', '3.0', 5, true, 'purple'),
  ('sigiriya-ascent', 'Sigiriya Ascent', 'Climb the rock fortress',
   $$A cinematic 3D exploration puzzler set inside a floating recreation of the ancient rock fortress. Solve light-based puzzles, uncover hidden frescoes and climb to the summit with a fully dynamic day-night cycle.$$,
   '3d', '{Windows,PS5,Xbox}', '/covers/sigiriya-ascent.jpg', '/api/downloads/sigiriya-ascent', '', '22.7 GB', '1.0', 5, true, 'blue'),
  ('tsunami-defense', 'Tsunami Defense', 'Hold the coast. Save the island.',
   $$A strategic 2D tower defence game. Build coastal defence towers, read the ocean rhythm and protect the temple town from escalating tidal waves. Available on mobile and in the browser.$$,
   '2d', '{Android,Web}', '/covers/tsunami-defense.jpg', '/api/downloads/tsunami-defense', '', '64 MB', '2.0', 4, false, 'cyan')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO channel_videos (video_id, title, description, position)
VALUES (
  'lk_A_6L_uCI',
  '😱 මේක නම් පිස්සු හැදෙන GAME එකක්! 🔥 | IGI Sinhala Edition Gameplay 🇱🇰',
  $$Sinhala IGI gameplay straight from the SL KAZE YouTube channel. Watch more on youtube.com/@slkaze.$$,
  0
)
ON CONFLICT (video_id) DO NOTHING;
