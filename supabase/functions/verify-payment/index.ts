// Follow me on X for more: @rishabhnagaraj

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import crypto from "node:crypto";

const RAZORPAY_KEY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET")!;
const SUPABASE_URL = Deno.env.get("https://supabase.com/dashboard/project/tafawwqhjtzreeirjsql")!;
const SUPABASE_ANON_KEY = Deno.env.get("sb_publishable_ZaEqwzYqpyFEu1D25P29JQ_1jVjbIzf")!;

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

serve(async (req) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    // Verify signature
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return new Response(JSON.stringify({ success: false, error: "Invalid signature" }), { status: 400 });
    }

    // Get order from database
    const { data: payment, error: fetchError } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_order_id", razorpay_order_id)
      .single();

    if (fetchError || !payment) {
      return new Response(JSON.stringify({ success: false, error: "Order not found" }), { status: 404 });
    }

    // Update payment record
    const { error: updateError } = await supabase
      .from("payments")
      .update({
        razorpay_payment_id: razorpay_payment_id,
        razorpay_signature: razorpay_signature,
        status: "success"
      })
      .eq("razorpay_order_id", razorpay_order_id);

    if (updateError) {
      console.error("Update error:", updateError);
    }

    // Calculate subscription expiry
    const planMap: Record<string, number> = { daily: 1, weekly: 7, monthly: 30, yearly: 365 };
    const durationDays = planMap[payment.plan_type] || 30;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + durationDays);

    // Update user's profile with premium subscription
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        subscription_tier: "premium",
        subscription_expires_at: expiresAt.toISOString()
      })
      .eq("id", payment.user_id);

    if (profileError) {
      console.error("Profile update error:", profileError);
    }

    return new Response(JSON.stringify({
      success: true,
      message: "Payment verified successfully",
      expiresAt: expiresAt.toISOString()
    }), { status: 200 });

  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ success: false, error: "Internal server error" }), { status: 500 });
  }
});