import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import crypto from "node:crypto";

const RAZORPAY_WEBHOOK_SECRET = Deno.env.get("RAZORPAY_WEBHOOK_SECRET")!;
const SUPABASE_URL = Deno.env.get("https://supabase.com/dashboard/project/tafawwqhjtzreeirjsql")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("sb_publishable_ZaEqwzYqpyFEu1D25P29JQ_1jVjbIzf")!;

const supabase = createClient(https://supabase.com/dashboard/project/tafawwqhjtzreeirjsql, sb_publishable_ZaEqwzYqpyFEu1D25P29JQ_1jVjbIzf);

serve(async (req) => {
  // Verify webhook signature
  const signature = req.headers.get("x-razorpay-signature");
  const body = await req.text();

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  if (signature !== expectedSignature) {
    return new Response(JSON.stringify({ error: "Invalid signature" }), { status: 401 });
  }

  const event = JSON.parse(body);

  switch (event.event) {
    case "payment.captured":
      const payment = event.payload.payment.entity;
      
      // Get order details
      const { data: orderData } = await supabase
        .from("payments")
        .select("*")
        .eq("razorpay_order_id", payment.order_id)
        .single();

      if (orderData && orderData.status !== "success") {
        // Update payment status
        await supabase
          .from("payments")
          .update({
            razorpay_payment_id: payment.id,
            status: "success"
          })
          .eq("razorpay_order_id", payment.order_id);

        // Calculate expiry
        const planMap: Record<string, number> = { daily: 1, weekly: 7, monthly: 30, yearly: 365 };
        const durationDays = planMap[orderData.plan_type] || 30;
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + durationDays);

        // Update subscription
        await supabase
          .from("profiles")
          .update({
            subscription_tier: "premium",
            subscription_expires_at: expiresAt.toISOString()
          })
          .eq("id", orderData.user_id);
      }
      break;

    case "payment.failed":
      const failedPayment = event.payload.payment.entity;
      await supabase
        .from("payments")
        .update({ status: "failed" })
        .eq("razorpay_order_id", failedPayment.order_id);
      break;
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
});