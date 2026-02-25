
/* =========================================
   SUPABASE CLIENT
========================================= */

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://rrkpaniyjirwqsygweuf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJya3Bhbml5amlyd3FzeWd3ZXVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MDk1OTgsImV4cCI6MjA4NDI4NTU5OH0.qUeaKu1hAwfIBYO7DdXI37ri1E9Z9Rho9uut9HL4OUY";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
