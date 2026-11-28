import { Resend } from 'resend';

// ⚠️ Ensure karo ke tumhare .env mein RESEND_API_KEY majood hai
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOrderConfirmationEmail(
  email: string,
  orderNumber: string,
  totalAmount: number,
  customerName: string
) {
  try {
    // ✅ Tumhara Logo URL (Public folder se)
    // Note: Agar tum localhost pe test kar rahe ho to email mein localhost image nahi khulegi. 
    // Production domain (jaise https://zunlly.com/logo.png) dalna padega.
    const logoUrl = "https://lyvmgdykpinqaunqbplo.supabase.co/storage/v1/object/public/product-images/logo.png"; 
    // (Agar tumhara logo Supabase pe nahi hai, to usey Supabase storage 'product-images' bucket mein upload karke wahan se link le lo)

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #292722; background-color: #ffffff;">
        
        <!-- ✅ LOGO ADD KIYA HAI -->
        <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #eaeaea;">
          <img src="${logoUrl}" alt="ZUNLLY" width="120" style="display: inline-block;" />
        </div>

        <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 10px; color: #1d1c1a;">Thank you for your order, ${customerName}!</h2>
        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">We have received your order and are processing it. Here are your order details:</p>

        <!-- ✅ ORDER DETAILS BOX -->
        <div style="background-color: #f8f7f4; border: 1px solid #e6e1d9; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
          
          <!-- ✅ TRACKING NUMBER LAGAYA HAI -->
          <p style="margin: 0 0 12px 0; font-size: 16px; color: #292722;">
            <strong>Tracking Number:</strong> <span style="color: #b49a62; font-weight: bold;">#${orderNumber}</span>
          </p>
          
          <p style="margin: 0; font-size: 16px; color: #292722;">
            <strong>Total Amount:</strong> PKR ${totalAmount.toLocaleString('en-PK')}
          </p>
        </div>

        <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">
          You can track your order status anytime using the Tracking Number above on our website's <a href="https://zunlly.com/track-order" style="color: #b49a62; text-decoration: underline;">Track Order</a> page. We will notify you once your order is shipped.
        </p>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eaeaea;">
          <p style="margin: 0; color: #666;">Best regards,</p>
          <p style="font-weight: bold; margin: 5px 0 0 0; color: #1d1c1a; font-size: 16px;">The ZUNLLY Team</p>
        </div>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: 'ZUNLLY <orders@zunlly.com>', // ⚠️ Apna verified domain email yahan dalna
      to: email,
      subject: `Order Confirmed - Tracking #${orderNumber}`,
      html: htmlContent,
    });

    if (error) {
      console.error("❌ RESEND API ERROR:", error);
      return { success: false, error };
    }

    console.log("✅ Email sent successfully:", data);
    return { success: true, data };

  } catch (err: any) {
    console.error("❌ EMAIL CATCH ERROR:", err);
    return { success: false, error: err.message };
  }
}