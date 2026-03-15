import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://kmevcumxhxolfbjhnffd.supabase.co"
const supabaseKey = "sb_publishable_8BRBVEJPjSIqQ6a2z7RnuA_5_2ByLo4"

export const supabase = createClient(supabaseUrl, supabaseKey)