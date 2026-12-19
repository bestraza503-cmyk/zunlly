import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  Clock,
  CreditCard,
  Home,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

// ✅ SEO Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Order Confirmed #${id.slice(0, 8)} | ZUNLLY`,
    description:
      'Thank you for shopping with ZUNLLY. Your order has been confirmed successfully. Track your order or continue exploring our premium fragrance collection.',
    robots: { index: false, follow: true },
    openGraph: {
      title: 'Order Confirmed | ZUNLLY',
      description: 'Your ZUNLLY order is confirmed. Thank you for choosing us.',
      siteName: 'ZUNLLY',
      type: 'website',
    },
  }
}

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .or(`id.eq.${id},order_number.eq.${id}`)
    .maybeSingle()

  if (error) {
    console.error('Order fetch error:', error)
  }

  if (!order) {
    notFound()
  }

  // ✅ Smart Data Extraction (multiple possible column names)
  const totalAmount = Number(order.total_amount ?? order.total ?? 0)
  const orderNumber = order.order_number || order.orderNumber || order.id
  const customerName =
    order.customer_name ||
    order.customerName ||
    order.full_name ||
    order.name ||
    'Valued Customer'
  const customerPhone = order.phone || order.customer_phone || order.customerPhone || ''
  const customerEmail = order.email || order.customer_email || order.customerEmail || ''
  const customerAddress = order.address || order.delivery_address || order.shipping_address || ''
  const customerCity = order.city || ''
  const paymentMethod = order.payment_method || order.paymentMethod || 'cod'
  const paymentStatus = order.payment_status || 'pending'
  const orderStatus = order.status || 'confirmed'

  const trackUrl = `/track-order?order=${encodeURIComponent(orderNumber)}`

  return (
    <>
      {/* ✅ Full Media Query CSS */}
      <style>{`
        .oc-page {
          min-height: 100vh;
          background: #f8f7f4;
          color: #292722;
          padding: 32px 16px 64px;
          font-family: inherit;
          position: relative;
          overflow-x: hidden;
        }
        .oc-wrap {
          max-width: 960px;
          margin: 0 auto;
        }
        /* Top Back Button — ab proper visible button */
        .oc-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #ffffff;
          border: 1px solid #d8d1c5;
          color: #1d1c1a;
          padding: 12px 22px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(41, 39, 34, 0.06);
          border-radius: 999px;
        }
        .oc-back-btn:hover {
          background: #1d1c1a;
          color: #ffffff;
          border-color: #1d1c1a;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px -10px rgba(29, 28, 26, 0.45);
        }
        .oc-back-btn svg {
          transition: transform 0.3s ease;
        }
        .oc-back-btn:hover svg {
          transform: translateX(-3px);
        }

        .oc-card {
          margin-top: 28px;
          background: #ffffff;
          border: 1px solid #e6e1d9;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 24px 60px -28px rgba(41, 39, 34, 0.28);
          position: relative;
        }
        .oc-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(180, 154, 98, 0.12), transparent 60%);
          pointer-events: none;
        }
        .oc-top-bar {
          height: 6px;
          width: 100%;
          background: linear-gradient(90deg, #b49a62, #e2cfa0, #b49a62);
        }
        .oc-inner {
          padding: 56px 48px;
          position: relative;
          z-index: 1;
        }

        .oc-hero {
          text-align: center;
        }
        .oc-icon-wrap {
          position: relative;
          width: 96px;
          height: 96px;
          margin: 0 auto 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .oc-icon-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(22, 163, 74, 0.12);
          animation: ocPulse 2.4s ease-out infinite;
        }
        .oc-icon-circle {
          position: relative;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ecfdf5, #d1fae5);
          border: 1px solid #a7f3d0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #15803d;
        }
        @keyframes ocPulse {
          0% { transform: scale(0.95); opacity: 0.6; }
          70% { transform: scale(1.25); opacity: 0; }
          100% { transform: scale(1.25); opacity: 0; }
        }

        .oc-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(180, 154, 98, 0.12);
          border: 1px solid rgba(180, 154, 98, 0.35);
          color: #8a7344;
          padding: 6px 16px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .oc-title {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 46px;
          line-height: 1.15;
          margin: 18px 0 0;
          color: #1d1c1a;
          letter-spacing: -0.01em;
        }
        .oc-title span {
          color: #b49a62;
        }
        .oc-subtitle {
          max-width: 560px;
          margin: 16px auto 0;
          color: #6f685e;
          font-size: 15px;
          line-height: 1.7;
        }

        /* Order Number Box */
        .oc-order-box {
          margin: 32px auto 0;
          max-width: 440px;
          background: linear-gradient(180deg, #faf8f4, #ffffff);
          border: 1px dashed #cfc4b1;
          border-radius: 16px;
          padding: 20px 24px;
          text-align: left;
          box-shadow: inset 0 1px 0 #ffffff;
        }
        .oc-order-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #8c8377;
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 0;
        }
        .oc-order-value {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 20px;
          font-weight: 800;
          color: #1d1c1a;
          margin: 8px 0 0;
          word-break: break-all;
          letter-spacing: 0.01em;
        }
        .oc-order-hint {
          font-size: 11px;
          color: #9b9387;
          margin: 8px 0 0;
        }

        /* Details Grid */
        .oc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 40px;
          padding-top: 36px;
          border-top: 1px solid #eee9e1;
        }
        .oc-info-card {
          background: #faf9f6;
          border: 1px solid #ece7de;
          border-radius: 16px;
          padding: 24px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .oc-info-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 30px -16px rgba(41, 39, 34, 0.18);
        }
        .oc-info-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: Georgia, serif;
          font-size: 18px;
          margin: 0 0 16px;
          color: #1d1c1a;
        }
        .oc-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #b49a62;
          display: inline-block;
        }
        .oc-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          padding: 7px 0;
          color: #6f685e;
        }
        .oc-row strong {
          color: #1d1c1a;
          font-weight: 600;
        }
        .oc-row.total {
          margin-top: 10px;
          padding-top: 14px;
          border-top: 1px solid #e6e1d9;
          font-size: 15px;
        }
        .oc-row.total .amount {
          font-family: Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: #1d1c1a;
        }
        .oc-contact-line {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: #292722;
          margin-bottom: 10px;
          line-height: 1.5;
        }
        .oc-contact-line svg {
          color: #b49a62;
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Action Buttons */
        .oc-actions {
          margin-top: 40px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }
        .oc-btn-primary,
        .oc-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.3s ease;
          min-width: 220px;
        }
        .oc-btn-primary {
          background: #1d1c1a;
          color: #ffffff;
          border: 2px solid #1d1c1a;
          box-shadow: 0 12px 28px -14px rgba(29, 28, 26, 0.55);
        }
        .oc-btn-primary:hover {
          background: #b49a62;
          border-color: #b49a62;
          transform: translateY(-2px);
          box-shadow: 0 16px 32px -14px rgba(180, 154, 98, 0.65);
        }
        .oc-btn-secondary {
          background: #ffffff;
          color: #1d1c1a;
          border: 2px solid #1d1c1a;
        }
        .oc-btn-secondary:hover {
          background: #1d1c1a;
          color: #ffffff;
          transform: translateY(-2px);
        }

        .oc-footer-note {
          margin-top: 28px;
          text-align: center;
          font-size: 12px;
          color: #8c8377;
        }
        .oc-footer-note a {
          color: #b49a62;
          font-weight: 700;
          text-decoration: none;
        }
        .oc-footer-note a:hover {
          text-decoration: underline;
        }

        /* ✅ Responsive Media Queries */
        @media (max-width: 768px) {
          .oc-page {
            padding: 20px 14px 48px;
          }
          .oc-inner {
            padding: 36px 22px;
          }
          .oc-title {
            font-size: 34px;
          }
          .oc-subtitle {
            font-size: 14px;
          }
          .oc-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-top: 30px;
            padding-top: 26px;
          }
          .oc-order-value {
            font-size: 16px;
          }
          .oc-actions {
            flex-direction: column;
            align-items: stretch;
            margin-top: 30px;
          }
          .oc-btn-primary,
          .oc-btn-secondary {
            width: 100%;
            min-width: 0;
            padding: 15px 20px;
          }
        }
        @media (max-width: 480px) {
          .oc-back-btn {
            width: 100%;
            justify-content: center;
            padding: 12px 16px;
          }
          .oc-title {
            font-size: 28px;
          }
          .oc-inner {
            padding: 28px 16px;
          }
          .oc-order-box {
            padding: 16px;
          }
          .oc-icon-wrap {
            width: 84px;
            height: 84px;
          }
          .oc-icon-circle {
            width: 70px;
            height: 70px;
          }
        }
      `}</style>

      <main className="oc-page">
        <div className="oc-wrap">
          {/* ✅ Visible Back Button */}
          <Link href="/shop" className="oc-back-btn" aria-label="Continue shopping at ZUNLLY">
            <ArrowLeft size={16} strokeWidth={2.5} />
            <span>Continue Shopping</span>
          </Link>

          <section className="oc-card" aria-labelledby="order-confirmation-heading">
            <div className="oc-top-bar" />

            <div className="oc-inner">
              {/* Hero */}
              <div className="oc-hero">
                <div className="oc-icon-wrap" aria-hidden="true">
                  <div className="oc-icon-ring" />
                  <div className="oc-icon-circle">
                    <CheckCircle2 size={40} strokeWidth={2.2} />
                  </div>
                </div>

                <span className="oc-badge">
                  <Sparkles size={12} />
                  Order Confirmed
                </span>

                <h1 id="order-confirmation-heading" className="oc-title">
                  Thank you, <span>{customerName}</span>!
                </h1>

                <p className="oc-subtitle">
                  Aap ka order confirm ho gaya hai. ZUNLLY par bharosa karne ka bohat shukriya!
                  Hamari team jald hi aap ke order ko process karegi aur aap ko updates bhejti rahegi.
                </p>

                {/* Order Number */}
                <div className="oc-order-box">
                  <p className="oc-order-label">
                    <ShieldCheck size={13} />
                    Your Order Number
                  </p>
                  <p className="oc-order-value">{orderNumber}</p>
                 
                </div>
              </div>

              {/* Info Grid */}
              <div className="oc-grid">
                {/* Payment */}
                <article className="oc-info-card" aria-label="Payment details">
                  <h2 className="oc-info-title">
                    <span className="oc-dot" />
                    Payment Details
                  </h2>
                  <div className="oc-row">
                    <span>Payment Method</span>
                    <strong>
                      {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Advance Payment'}
                    </strong>
                  </div>
                  <div className="oc-row">
                    <span>Payment Status</span>
                    <strong style={{ color: paymentStatus === 'paid' ? '#15803d' : '#b49a62', textTransform: 'capitalize' }}>
                      {paymentStatus}
                    </strong>
                  </div>
                  <div className="oc-row">
                    <span>Order Status</span>
                    <strong style={{ textTransform: 'capitalize' }}>{orderStatus}</strong>
                  </div>
                  <div className="oc-row total">
                    <span>Total Amount</span>
                    <span className="amount">
                      PKR {totalAmount.toLocaleString('en-PK')}
                    </span>
                  </div>
                </article>

                {/* Delivery */}
                <article className="oc-info-card" aria-label="Delivery information">
                  <h2 className="oc-info-title">
                    <span className="oc-dot" />
                    Delivery Information
                  </h2>
                  {customerPhone ? (
                    <div className="oc-contact-line">
                      <Phone size={15} />
                      <span>{customerPhone}</span>
                    </div>
                  ) : null}
                  {customerEmail ? (
                    <div className="oc-contact-line">
                      <Mail size={15} />
                      <span style={{ wordBreak: 'break-word' }}>{customerEmail}</span>
                    </div>
                  ) : null}
                  {(customerAddress || customerCity) ? (
                    <div className="oc-contact-line">
                      <MapPin size={15} />
                      <span>
                        {[customerAddress, customerCity].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  ) : null}
                  <div className="oc-contact-line" style={{ marginTop: 14, color: '#6f685e', fontSize: 13 }}>
                    <Clock size={15} />
                    <span>Estimated delivery: 2–4 business days</span>
                  </div>
                </article>
              </div>

              {/* Buttons */}
              <div className="oc-actions">
                <Link
                  href={trackUrl}
                  className="oc-btn-primary"
                  aria-label="Track your ZUNLLY order"
                >
                  <Truck size={17} />
                  Track Your Order
                </Link>

                <Link
                  href="/shop"
                  className="oc-btn-secondary"
                  aria-label="Continue shopping on ZUNLLY"
                >
                  <Package size={17} />
                  Continue Shopping
                </Link>
              </div>

              {/* Footer help */}
              <p className="oc-footer-note">
                Need help? Reach us on{' '}
                <a
                  href="https://wa.me/923028770999"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>{' '}
                or{' '}
                <a href="mailto:zunllyofficial@gmail.com">Email</a>
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}