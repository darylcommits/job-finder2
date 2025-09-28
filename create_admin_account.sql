-- Create a new admin account
-- Replace the values below with your desired admin details

INSERT INTO "public"."profiles" (
    "id", 
    "role", 
    "full_name", 
    "email", 
    "phone", 
    "avatar_url", 
    "location", 
    "location_coords", 
    "bio", 
    "headline", 
    "is_verified", 
    "is_active", 
    "anonymous_mode", 
    "profile_completion", 
    "last_active", 
    "created_at", 
    "updated_at"
) VALUES (
    gen_random_uuid(), -- Generate a new UUID for the admin
    'admin', 
    'New Administrator', -- Change this to your desired name
    'newadmin@jobfinder.com', -- Change this to your desired email
    null, 
    null, 
    null, 
    null, 
    'System Administrator Account', 
    'Platform Administrator', 
    'true', 
    'true', 
    'false', 
    '100', 
    NOW(), 
    NOW(), 
    NOW()
);

-- You'll also need to create the corresponding auth user
-- This should be done through your Supabase dashboard or auth API
-- The email and password will be set through the Supabase Auth system
