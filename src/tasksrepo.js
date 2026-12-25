import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing supabase keys");
}

const supabase = createClient(supabaseUrl, supabaseKey);

export async function listTasks() {
  const { data, error } = await supabase
    .from("tasks")
    .select("id, title, minutes, done")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function createTask({ title, minutes }) {
  const { data, error } = await supabase
    .from("tasks")
    .insert({ title, minutes, done: false })
    .select("id, title, minutes, done")
    .single();
  if (error) throw error;
  return data;
}
