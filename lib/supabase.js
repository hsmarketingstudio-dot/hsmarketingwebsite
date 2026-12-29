
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://foppxrozkxindvtivfdy.supabase.co';

const supabaseKey = 'sb_publishable_tbNS0270MYgFsg2JUxUOJA_O7X-1bdW';

export const supabase = createClient(supabaseUrl, supabaseKey);
