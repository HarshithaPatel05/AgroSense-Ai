import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { text, phone } = await req.json()
    if (!text) throw new Error('No text provided')

    // Find user by phone in profiles (pseudo-logic, assuming phone exists in profile or we use a fallback)
    const { data: profile } = await supabase
      .from('profiles')
      .select('id, full_name')
      .limit(1)
      .single() // For demo, just pick a user or match phone if table has it

    const normalized = text.toUpperCase().trim()
    const words = normalized.split(/\s+/)
    let structured: any = { status: 'unknown', original: text }

    if (normalized.startsWith('CROP')) {
      const cropName = words[1]
      const area = words.slice(2).join(' ')
      structured = {
        command: "REGISTER_CROP",
        crop: cropName,
        area: area,
        status: 'success'
      }
      // Proactive DB insert
      await supabase.from('marketplace').insert([{
        name: cropName,
        category: 'Grains',
        quantity: area,
        price: 'Market Price',
        seller: profile?.full_name || 'SMS User',
        user_id: profile?.id
      }])
    } 
    
    else if (normalized.startsWith('PRICE')) {
      const crop = words[1]
      structured = {
        command: "GET_PRICE",
        crop: crop,
        status: 'success'
      }
    } 
    
    else if (normalized.startsWith('BOOK TRUCK') || normalized.startsWith('TRUCK')) {
      const weight = words[normalized.includes('TRUCK') ? words.indexOf('TRUCK') + 1 : 1] || '500kg'
      structured = {
        command: "BOOK_LOGISTICS",
        weight: weight,
        status: 'success'
      }
      await supabase.from('transport_bookings').insert([{
        user_id: profile?.id,
        crop: 'SMS Request',
        weight: weight,
        status: 'pending',
        pickup_location: 'Default Farm'
      }])
    }
    
    else if (normalized.startsWith('STORAGE')) {
      const weight = words.includes('REQUEST') ? words[words.indexOf('REQUEST') + 1] : words[1]
      structured = {
        command: "STORAGE_REQUEST",
        weight: weight,
        status: 'success'
      }
    }

    return new Response(JSON.stringify(structured), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })


  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
