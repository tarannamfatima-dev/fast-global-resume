// supabase/functions/razorpay-webhook/index.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0';
import crypto from 'node:crypto';

const supabaseUrl = Deno.env.get('MY_SUPABASE_URL');
const supabaseKey = Deno.env.get('MY_SUPABASE_ANON_KEY');
const razorpayKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');

const supabase = createClient(supabaseUrl, supabaseKey);

Deno.serve(async (req) => {
  try {
    // Only allow POST requests
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get the webhook signature from headers
    const signature = req.headers.get('x-razorpay-signature');
    if (!signature) {
      return new Response(JSON.stringify({ error: 'Missing signature' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get raw body for verification
    const rawBody = await req.text();

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    const isValid = expectedSignature === signature;

    if (!isValid) {
      return new Response(JSON.stringify({ error: 'Invalid signature' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Parse webhook body
    const webhookData = JSON.parse(rawBody);
    const { event, payload } = webhookData;

    // Handle different events
    if (event === 'payment.captured') {
      const payment = payload.payment.entity;
      
      // Update payment status in Supabase
      const { error } = await supabase
        .from('payments')
        .update({
          status: 'captured',
          captured_at: new Date().toISOString(),
          webhook_data: webhookData,
        })
        .eq('payment_id', payment.id);

      if (error) {
        console.error('Error updating payment:', error);
      }

      console.log(`Payment ${payment.id} captured successfully`);
    } else if (event === 'payment.failed') {
      const payment = payload.payment.entity;
      
      // Update payment status in Supabase
      const { error } = await supabase
        .from('payments')
        .update({
          status: 'failed',
          failure_reason: payment.error_reason || 'Unknown error',
          webhook_data: webhookData,
        })
        .eq('payment_id', payment.id);

      if (error) {
        console.error('Error updating payment:', error);
      }

      console.log(`Payment ${payment.id} failed`);
    } else if (event === 'order.paid') {
      const order = payload.order.entity;
      
      // Handle order paid event
      console.log(`Order ${order.id} paid successfully`);
    }

    // Acknowledge webhook
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return new Response(JSON.stringify({
      error: error.message || 'Failed to process webhook',
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});