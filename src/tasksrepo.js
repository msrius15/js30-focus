import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Missing supabase keys");
}

export function createUserClient(accessToken) {
  return createClient(supabaseUrl, supabasePublishableKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}

export async function listTasks(accessToken) {
  const supabase = createUserClient(accessToken);
  const { data, error } = await supabase
    .from("tasks")
    .select("id, project_id, title, minutes, done")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function createTask(
  accessToken,
  { userId, projectId, title, minutes },
) {
  const supabase = createUserClient(accessToken);
  const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: userId,
      project_id: projectId,
      title,
      minutes,
      done: false,
    })
    .select("id, project_id, title, minutes, done")
    .single();
  if (error) throw error;
  return data;
}
