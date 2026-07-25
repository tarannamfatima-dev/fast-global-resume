// supabase/functions/verify-payment/index.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0';
import crypto from 'node:crypto';

const supabaseUrl = Deno.env.get('MY_SUPABASE_URL');
const supabaseKey = Deno.env.get('MY_SUPABASE_ANON_KEY');
const razorpayKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET');

const supabase = createClient(supabaseUrl, supabaseKey);

Deno.serve(async (req) => {
  try {
    // Handle CORS
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get request body
    const { orderId, paymentId, signature } = await req.json();

    // Validate required fields
    if (!orderId || !paymentId || !signature) {
      return new Response(JSON.stringify({
        error: 'Missing required fields: orderId, paymentId, signature',
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Verify signature
    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto
      .createHmac('sha256', razorpayKeySecret)
      .update(body)
      .digest('hex');

    const isValid = expectedSignature === signature;

    if (!isValid) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid signature',
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    // Store payment in Supabase
    const { data, error } = await supabase
      .from('payments')
      .insert([
        {
          order_id: orderId,
          payment_id: paymentId,
          status: 'success',
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) {
      throw new Error(error.message);
    }

    // Return success
    return new Response(JSON.stringify({
      success: true,
      message: 'Payment verified successfully',
      payment: data[0],
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return new Response(JSON.stringify({
      success: false,
      error: error.message || 'Failed to verify payment',
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
});