import { createClient } from '../lib/supabase/server'
import { HomeView, type HomeProduct, type HomeSettings } from '../components/home-view'
import { cleanBrand } from '../lib/brand'

export default async function Home() {
  const supabase = await createClient()
  const [{ data: products }, { data: settings }] = await Promise.all([
    supabase.from('products').select('id,name,price,badge,colors,image_urls').eq('is_active', true).order('created_at', { ascending: false }),
    supabase.from('store_settings').select('*').eq('id', true).single(),
  ])

  const raw = settings || {}
  const s: HomeSettings = {
    brand_name: cleanBrand(raw.brand_name),
    phone: raw.phone || '0798460604',
    instagram: raw.instagram || 'zankstudio',
    locations: raw.locations || 'Algiers / Oran',
    announcement_text: raw.announcement_text || 'NEW DROP • PERSONALIZED TEES • COD AVAILABLE • DELIVERY ACROSS ALGERIA',
    announcement_enabled: settings ? Boolean(raw.announcement_enabled) : true,
  }

  return <HomeView products={(products || []) as HomeProduct[]} settings={s} />
}
