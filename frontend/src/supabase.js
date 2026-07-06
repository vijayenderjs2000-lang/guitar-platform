import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://srukzvveiyuscuobaukw.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydWt6dnZlaXl1c2N1b2JhdWt3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4MDAyNzksImV4cCI6MjA5ODM3NjI3OX0.4ZWsONNxOvvIw_WFkOyosN0o7u9_6RyCoo8WrlOPlKA",
);