import { createClient } from '@supabase/supabase-js';

// 1. Paste your Project URL here (keep the quotes!)
const supabaseUrl = 'https://gqbgrvrhipgbuebwviro.supabase.co';

// 2. Paste your Anon Key here (keep the quotes!)
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdxYmdydnJoaXBnYnVlYnd2aXJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNTM2NzEsImV4cCI6MjA3OTYyOTY3MX0.f-sBsmzzYgjfdhRS4wstknmDllWR9GTRGdJzNAJ3mQ8';

export const supabase = createClient(supabaseUrl, supabaseKey);