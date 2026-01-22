import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ykdkhaxjwbymadhwzylj.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlrZGtoYXhqd2J5bWFkaHd6eWxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MTQ3NTgsImV4cCI6MjA4NDI5MDc1OH0.-HEHYu6CCcSHGceyNlKxKehiX5SnOJlP7L4ofZRZ7HE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
