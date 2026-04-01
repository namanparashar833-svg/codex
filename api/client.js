import { supabase } from '../lib/supabase';

export const feedApi = {
  async listFeed(limit = 12) {
    return supabase.from('feed').select('*').limit(limit);
  }
};

export const storeApi = {
  async listProducts() {
    return supabase.from('products').select('*');
  },
  async createOrder(order) {
    return supabase.from('orders').insert(order).select('*').single();
  }
};
