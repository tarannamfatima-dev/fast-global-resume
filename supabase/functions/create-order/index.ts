import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RAZORPAY_KEY_ID = Deno.env.get("RAZORPAY_KEY_ID")!;
const RAZORPAY_KEY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET")!;
const SUPABASE_URL = Deno.env.get("https://supabase.com/dashboard/project/tafawwqhjtzreeirjsql")!;
const SUPABASE_ANON_KEY = Deno.env.get("sb_publishable_ZaEqwzYqpyFEu1D25P29JQ_1jVjbIzf")!;

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Plan pricing configuration 
const PLANS = {
  daily: { price: 39, duration: 1, unit: "day" },
  weekly: { price: 129, duration: 7, unit: "day" },
  monthly: { price: 349, duration: 30, unit: "day" },
  yearly: { price: 1299, duration: 365, unit: "day" }
};

// Coupon discounts
const COUPONS: Record<string, number> = {
  FIRST100: 100, // 100% off
  WORTHYONE10: 10 // 10% off
};

serve(async (req) => {
  // Verify authentication
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const token = authHeader.replace("Bearer ", "");
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  
  if (authError || !user) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  try {
    const { planId, couponCode } = await req.json();
    
    if (!planId || !PLANS[planId as keyof typeof PLANS]) {
      return new Response(JSON.stringify({ error: "Invalid plan" }), { status: 400 });
    }

    const plan = PLANS[planId as keyof typeof PLANS];
    let amount = plan.price;

    // Apply coupon if provided
    if (couponCode && COUPONS[couponCode]) {
      const discountPercent = COUPONS[couponCode];
      amount = Math.floor(amount * (1 - discountPercent / 100));
    }

    // Create Razorpay order
    const razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Authorization": `Basic ${btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`)}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: amount * 100, // Convert to paise
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          userId: user.id,
          planId: planId,
          couponCode: couponCode || "none"
        }
      })
    });

    const order = await razorpayResponse.json();

    // Store order in database
    const { error: dbError } = await supabase
      .from("payments")
      .insert({
        user_id: user.id,
        razorpay_order_id: order.id,
        amount: amount,
        plan_type: planId,
        status: "pending"
      });

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(JSON.stringify({ error: "Failed to create order" }), { status: 500 });
    }

    return new Response(JSON.stringify({
      success: true,
      orderId: order.id,
      amount: amount,
      currency: "INR",
      keyId: RAZORPAY_KEY_ID
    }), { status: 200 });

  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
});