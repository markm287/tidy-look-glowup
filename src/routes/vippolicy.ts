import { createFileRoute } from "@tanstack/react-router";

// Unlisted patient handout: no site links, kept out of search and AI crawlers.
const HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>VIP Membership &amp; GLP-1/Peptide Policy | Radiance Med Spa</title>
<link rel="icon" href="/favicon.png">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
<style>
@font-face{font-family:Hunter;src:url(/fonts/Hunter.otf);font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#E6EBE9;color:#2D3536;font:16px/1.65 Nunito,system-ui,sans-serif}
main{max-width:860px;margin:0 auto;padding:56px 24px 72px}
h1,h2,.tier-name{font-family:Hunter,Georgia,serif;font-weight:400;color:#2D3536;line-height:1.15}
h1{font-size:clamp(2rem,5vw,3rem);margin:0 0 8px}
h2{font-size:1.6rem;margin:48px 0 16px}
h2 em{font-style:normal;color:#6E8471}
h3{font-size:1.05rem;margin:0 0 6px;color:#6E8471}
.eyebrow,.section-eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;color:#6E8471;font-weight:700;margin:0}
.section-title{margin-top:8px}
.tiers-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.tier-card,.vip-policy-item{background:#fff;border:1px solid #B5C8C9;border-radius:12px;padding:22px}
.tier-name{font-size:1.5rem}.tier-price{font-weight:700;color:#6E8471}
.tier-divider{height:1px;background:#B5C8C9;margin:12px 0}
.tier-perks{padding-left:18px;margin:0}.tier-perks li{margin-bottom:6px}
.tier-note{font-size:.9rem;color:#5a6566}
.vip-policy-grid{display:grid;gap:14px}
.vip-policy-date{display:block;font-family:Nunito,sans-serif;font-size:.9rem;color:#5a6566;margin-top:4px}
a{color:#4f6553}
.sign{margin-top:48px;display:grid;gap:28px;grid-template-columns:1fr 1fr}
.sign div{border-top:1px solid #2D3536;padding-top:6px;font-size:.85rem}
footer{margin-top:48px;font-size:.85rem;color:#5a6566;border-top:1px solid #B5C8C9;padding-top:16px}
.print{margin-top:20px;background:#6E8471;color:#fff;border:0;border-radius:999px;padding:10px 22px;font:inherit;font-weight:700;cursor:pointer}
@media print{body{background:#fff}.print{display:none}main{padding:0}.tier-card,.vip-policy-item{break-inside:avoid}}
</style></head><body><main>
<p class="eyebrow">Radiance Med Spa</p>
<h1>VIP Membership Policy</h1>
<p>Thank you for joining Radiance VIP. Please review the plan details and program terms below. Keep this page for your records.</p>
<button class="print" type="button" onclick="window.print()">Print or save as PDF</button>
    <div class="section-header">
      <p class="section-eyebrow">Choose Your Tier</p>
      <h2 class="section-title">Glow. Luminary. <em>Radiant.</em></h2>
      <p class="section-desc">Your monthly payment becomes a service credit for future treatments. Enjoy automatic savings on eligible services and injectables, plus tier-specific perks. VIP retail benefits vary by tier — ask our team for details.</p>
      <p class="section-desc"><strong>Founder VIP offer:</strong> The first 20 VIPs receive an additional discount. Ask our team for details.</p>
    </div>

    <div class="tiers-grid">

      <div class="tier-card">
        <div class="tier-name">Glow</div>
        <div class="tier-price">$100 / month</div>
        <div class="tier-divider"></div>
        <ul class="tier-perks">
          <li><div><strong>5% off eligible services &amp; injectables</strong> — applied automatically at every visit</div></li>
          <li><div>1 facial or chemical peel per quarter</div></li>
          
          <li><div>Birthday month: complimentary LED upgrade</div></li>
          <li><div>Quarterly facial or peel must be used within its calendar quarter</div></li>
        </ul>
        <p class="tier-note">Best for: skincare-focused clients building a maintenance routine.</p>
      </div>

      <div class="tier-card">
        <div class="tier-name">Luminary</div>
        <div class="tier-price">$200 / month</div>
        <div class="tier-divider"></div>
        <ul class="tier-perks">
          <li><div><strong>Everything in Glow, plus:</strong></div></li>
          <li><div><strong>10% off eligible services &amp; injectables</strong> — supersedes Glow discount</div></li>
          <li><div>1 complimentary booster add-on per quarter</div></li>
          
          <li><div>Birthday month: complimentary LED upgrade + complimentary Glacé facial</div></li>
        </ul>
        <p class="tier-note">Best for: clients combining injectables with skin treatments.</p>
      </div>

      <div class="tier-card">
        <div class="tier-name">Radiant</div>
        <div class="tier-price">$350 / month</div>
        <div class="tier-divider"></div>
        <ul class="tier-perks">
          <li><div><strong>Everything in Luminary, plus:</strong></div></li>
          <li><div><strong>15% off eligible services &amp; injectables</strong> — supersedes Luminary discount</div></li>
          <li><div>2 complimentary booster add-ons per quarter</div></li>
          
          <li><div>Birthday month: complimentary LED upgrade + Glacé facial + $100 service credit + complimentary IV drip</div></li>
          <li><div>First access to new services & limited promotions</div></li>
        </ul>
        <p class="tier-note">Best for: full-service aesthetic clients who visit 2–3x per month.</p>
      </div>

        <section class="vip-policy" aria-labelledby="vip-policy-title">
          <h2>VIP program terms <small class="vip-policy-date">Effective November 29, 2026</small></h2>
          <div class="vip-policy-grid">
        <div class="vip-policy-item">
          <h3>Your monthly payment is yours to use</h3>
          <p>Each monthly payment is banked as a service credit for eligible treatments. Unused credits roll over indefinitely while your plan is active and remain usable for 12 months after cancellation, then expire. They can be used toward weight management and peptide programs at full price. Credits are non-transferable and cannot be redeemed for cash, except for the early-cancellation refund described below.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Included perks are separate</h3>
          <p>Complimentary quarterly perks, such as a facial, peel, or booster, must be used within the calendar quarter in which they are issued; they expire at quarter's end and do not roll over. Birth month perks must be redeemed during your birth month and expire at the end of that month. Unlike banked credits, all unused perks are forfeited immediately upon cancellation; they have no cash value and cannot be transferred or exchanged for credit.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Where discounts apply</h3>
          <p>Your tier's discount applies automatically to eligible services and injectables at checkout. It cannot be combined with promotions or sale pricing, applied after a completed appointment, or used on weight management or peptide programs. All VIP tiers receive package pricing at 20% off the regular single-session total; tier discounts don't stack on top. Retail benefits vary by tier — ask our team for current details.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Billing and cancellation</h3>
          <p>VIP is for adults 18+ and begins with a signed agreement and first payment. Plans have an initial 6-month term, then renew month to month; billing recurs on your enrollment date (or the next business day if it falls on a weekend or holiday). After two consecutive failed payments, benefits are suspended; unresolved accounts may be cancelled after 15 days. Price changes require 30 days' email notice, and you may cancel without penalty within 15 days of that notice. You may cancel at any time without a cancellation penalty by giving 30 days' written notice to <a href="mailto:contact@radiancepa.com">contact@radiancepa.com</a> or in person. Notice given fewer than 30 days before your next billing date results in one more billing cycle.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Refunds and plan changes</h3>
          <p>If you cancel within your first 6 months, you are eligible for a refund of unused funds: total dues paid minus funds used toward services and treatments at VIP pricing and the standard non-VIP retail price of included perks used. Refunds return to the original payment method within 10 business days of the effective cancellation date. After 6 months, dues are non-refundable, but banked credits remain usable for 12 months after cancellation. You may upgrade or downgrade at any time; the new rate and benefits start with your next billing cycle. For qualifying reasons, you may request one pause of up to 60 days per 12 months in writing at least 5 business days before billing; no dues or new credits accrue, and all benefits, including all quarterly perks, are paused during the pause.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Appointments and care</h3>
          <p>Please cancel or reschedule at least 48 hours in advance. Late cancellations and no-shows may incur a fee of up to $50, not deducted from your credits; three no-shows within 12 months may require prepayment for future bookings. All treatments require consultation and provider approval; VIP status does not guarantee treatment eligibility. If we cancel a treatment, any credit used is restored to your account.</p>
        </div>
        <div class="vip-policy-item">
          <h3>Conduct, privacy and policy updates</h3>
          <p>Radiance Med Spa may cancel a VIP plan for abuse of policy, chargebacks, or conduct inconsistent with our code of conduct, with written notice. Your information is handled in accordance with our privacy policy and applicable Pennsylvania and federal regulations, including HIPAA, and is never sold or shared for third-party marketing without your written consent. We may amend these terms with at least 30 days' email notice; continued participation after the effective date constitutes acceptance.</p>
        </div>
          </div>
<h2>GLP-1 &amp; peptide program policy</h2>
<div class="vip-policy-grid">
<div class="vip-policy-item"><h3>Program pricing</h3><p>GLP-1 — Semaglutide: $250 / month. GLP-1 — Tirzepatide: $350 / month. Peptide Protocol: from $200 to $2,075 / month/course, individualized.</p></div>
<div class="vip-policy-item"><h3>What's included</h3><p>Includes all necessary visits, medication, injection supplies, and shipping; price stays the same if the dose changes. Billed monthly until cancelled.</p></div>
<div class="vip-policy-item"><h3>VIP benefits</h3><p>VIP discounts do not apply to weight management or peptide programs. Banked VIP credits may be used toward these programs at full price.</p></div>
</div>
<div class="sign"><div>VIP signature &amp; date</div><div>Radiance team member &amp; date</div></div>
<footer>Radiance Med Spa · 154 Franklin Farm Lane, Chambersburg, PA 17202 · (717) 423-1799 · <a href="mailto:contact@radiancepa.com">contact@radiancepa.com</a><br>Radiance Med Spa, PLLC is not associated with any other health care system or any other business entity.</footer>
</main></body></html>`;

export const Route = createFileRoute("/vippolicy")({
  server: {
    handlers: {
      GET: async () =>
        new Response(HTML, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300",
            "X-Robots-Tag": "noindex, nofollow, noarchive",
          },
        }),
    },
  },
});
