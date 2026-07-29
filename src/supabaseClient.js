import { createClient } from '@supabase/supabase-js'

//SUPABASE DATABASE FOR TASK-BOARD

const supabaseUrl = 'https://ycinawhcrhtydaeqpdjd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljaW5hd2hjcmh0eWRhZXFwZGpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzNTM0MzgsImV4cCI6MjEwMDkyOTQzOH0.a7nPFg5dxsSYt3YkepcY90WbnnLA9MLnr8IsA_12x8g'

export const supabase = createClient(supabaseUrl, supabaseKey)