import { supabase } from './supabaseClient';

// --- TRANSACTIONS ---
export async function fetchTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function addTransaction(userId, tx) {
  const { data, error } = await supabase
    .from('transactions')
    .insert([{ ...tx, user_id: userId }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTransaction(id, updates) {
  const { data, error } = await supabase
    .from('transactions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTransaction(id) {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

// --- BUDGETS ---
export async function fetchBudget(month) {
  const { data, error } = await supabase
    .from('budgets')
    .select('*')
    .eq('month', month)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveBudget(userId, month, overallLimit, categoryLimits) {
  const { data, error } = await supabase
    .from('budgets')
    .upsert(
      {
        user_id: userId,
        month,
        overall_limit: overallLimit,
        category_limits: categoryLimits,
      },
      { onConflict: 'user_id,month' }
    )
    .select()
    .single();
  if (error) throw error;
  return data;
}

// --- PROFILE / SETTINGS ---
export async function fetchProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveCurrency(userId, currency) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ id: userId, currency }, { onConflict: 'id' })
    .select()
    .single();
  if (error) throw error;
  return data;
}