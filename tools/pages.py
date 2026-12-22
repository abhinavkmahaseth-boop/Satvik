# -*- coding: utf-8 -*-
"""Content for the service pages and the policy pages.

Everything here is plain English copy. Keep it factual: no invented years,
counts, awards or reviews. Policy pages are DRAFTS until the owner approves
them; values in [square brackets] must be confirmed before launch.
"""

SERVICES = [
    {
        "slug": "wedding-catering-panvel",
        "title": "Pure Veg Wedding Catering in Panvel | Satvik Foods & Catering",
        "desc": "Pure-vegetarian wedding, engagement and reception catering in Nere, Panvel and Navi Mumbai. Maharashtrian, North Indian and Jain menus planned around your guest list.",
        "h1": "Pure-veg wedding catering in Panvel",
        "lede": "Weddings, engagements, haldi, mehendi and receptions in Nere, Panvel and across Navi Mumbai — with a pure-vegetarian menu planned around your guests, your traditions and your budget.",
        "image": ("assets/images/hero-catering.webp", 1600, 900, "A wedding buffet laid out for guests"),
        "service_type": "Wedding catering",
        "sections": [
            ("What we serve at weddings", [
                "<p>Every menu is pure vegetarian. Families usually choose a mix of Maharashtrian favourites, North Indian banquet dishes and sweets, and many add a Jain or no onion–garlic counter so every elder at the wedding can eat comfortably.</p>",
                "<p>Per-plate packages can be extended with optional extras — for example a live counter or traditional banana-leaf service. Current packages and per-plate prices are listed on the <a href=\"../#menu\">menu section</a> of the home page.</p>",
            ]),
            ("How planning works", [
                "<ol>"
                "<li><strong>Estimate your budget.</strong> Use the <a href=\"../#budget-estimator\">menu planner</a>: choose the occasion, number of guests, a package and any extras to see a per-plate rate and an estimated total.</li>"
                "<li><strong>Send an enquiry.</strong> Share your date, venue area and guest count. We reply to confirm availability for your date.</li>"
                "<li><strong>Finalise the menu.</strong> We agree the dishes, counters and service details with you and send a written quotation.</li>"
                "<li><strong>Hold the date.</strong> Your date is reserved once the advance stated on the quotation is received.</li>"
                "</ol>",
            ]),
            ("For every function of the wedding", [
                "<p>Wedding celebrations often run over several days. Tell us about each function — a small haldi lunch, a sangeet dinner or a large reception — and we can plan a separate menu and guest count for each one.</p>",
            ]),
            ("Areas we serve", [
                "<p>Satvik is based in Nere, Panvel, and caters events in Panvel and across Navi Mumbai. If your venue is further away, mention it in your enquiry and we will tell you whether we can serve it.</p>",
            ]),
        ],
        "cta": ("Estimate my wedding budget", "../#budget-estimator"),
    },
    {
        "slug": "pooja-jain-catering",
        "title": "Pooja & Jain Catering in Panvel | Satvik Foods & Catering",
        "desc": "Sattvik pure-veg food for poojas, katha, griha pravesh and religious functions in Panvel and Navi Mumbai, with Jain and no onion–garlic menus on request.",
        "h1": "Pooja and Jain catering",
        "lede": "Simple, sattvik food for poojas, Satyanarayan katha, griha pravesh, naming ceremonies and festivals — and Jain or no onion–garlic menus whenever your family needs them.",
        "image": ("assets/images/gallery-03-sattvik-leaf.webp", 960, 720, "A sattvik meal served on a banana leaf"),
        "service_type": "Pooja and Jain catering",
        "sections": [
            ("Food for religious functions", [
                "<p>For a pooja or katha most families want food that is light, familiar and made without onion or garlic. We plan prasad-style menus, festival thalis and simple lunches for small gatherings at home as well as larger community events.</p>",
            ]),
            ("Jain menus", [
                "<p>A Jain menu leaves out onion, garlic and root vegetables such as potato, carrot and beetroot. Rules differ between families and between festivals, so tell us exactly what your family follows — for example during Paryushan — and we will plan the dishes around it.</p>",
                "<p>You can choose <em>Jain</em> or <em>No onion, no garlic</em> as the dietary preference when you send an enquiry, and add a separate Jain counter to a larger event.</p>",
            ]),
            ("How to book", [
                "<ol>"
                "<li>Get an estimate in the <a href=\"../#budget-estimator\">menu planner</a> by choosing <em>Pooja</em> as the occasion.</li>"
                "<li>Send an enquiry with the date, guest count and your dietary rules.</li>"
                "<li>We confirm the menu and send a written quotation.</li>"
                "</ol>",
            ]),
        ],
        "cta": ("Plan a pooja menu", "../#budget-estimator"),
    },
    {
        "slug": "office-meals-navi-mumbai",
        "title": "Office Lunch & Corporate Catering in Navi Mumbai | Satvik",
        "desc": "Daily pure-veg office lunches and corporate event catering in Panvel and Navi Mumbai, with daily headcounts through a private link and one monthly bill.",
        "h1": "Office meals and corporate catering in Navi Mumbai",
        "lede": "Home-style pure-vegetarian meals for offices, factories and teams in Panvel and Navi Mumbai — every working day or for a single event.",
        "image": ("assets/images/gallery-05-homestyle-thali.webp", 960, 720, "A home-style vegetarian thali"),
        "service_type": "Corporate and office meal catering",
        "sections": [
            ("Daily office meals", [
                "<p>For regular orders, each office gets a private link where the person in charge enters the next day's headcount for breakfast, lunch or dinner before an agreed cut-off time. There is nothing to install and no daily phone calls.</p>",
                "<p>At the end of the month you receive one bill for the meals actually ordered, at the per-meal rate agreed with your company.</p>",
            ]),
            ("Corporate events", [
                "<p>We also cater one-off events such as office celebrations, client meetings, training days and festival lunches. Use the <a href=\"../#budget-estimator\">menu planner</a> with <em>Office / corporate</em> as the occasion to get an estimate.</p>",
            ]),
            ("Getting started", [
                "<p>Send an enquiry with your location, the approximate number of people, the meals you need and how often. We will reply with a menu plan and a per-meal rate.</p>",
            ]),
        ],
        "cta": ("Ask about office meals", "../#enquiry"),
    },
]

LEGAL = [
    {
        "file": "privacy.html",
        "title": "Privacy Policy | Satvik Foods & Catering",
        "desc": "How Satvik Foods and Catering Services collects, uses and protects the details you share through this website.",
        "h1": "Privacy policy",
        "updated": "[date of approval]",
        "body": """
<p>This notice explains what personal data Satvik Foods and Catering Services (“Satvik”, “we”) collects through this website, why, how long we keep it and the rights you have. Satvik is the data fiduciary under the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025.</p>

<h2>What we collect</h2>
<ul>
<li><strong>Enquiry details you type in:</strong> name, mobile number, occasion, event date, number of guests, dietary preference, the package and extras you selected and any message you write.</li>
<li><strong>How you reached the site:</strong> the page address, the website or campaign link that sent you (for example an Instagram link) and the language you used.</li>
<li><strong>Booking records:</strong> if you book, the event details, venue, quotations, invoices and payments for your booking. When online payment is offered it is handled by our payment provider; we never see or store your card number, UPI PIN or bank login.</li>
<li><strong>Office meal accounts:</strong> company name, contact person, phone, email, GSTIN, delivery address and daily meal counts.</li>
<li><strong>Reviews:</strong> if you choose to leave one, your name, review text and rating.</li>
</ul>
<p>We do not use advertising cookies, tracking pixels or analytics tools. The website remembers your language choice in your own browser.</p>

<h2>Why we use it</h2>
<ul>
<li>To reply to your enquiry, check whether your date is free, prepare a quotation and plan your event.</li>
<li>To manage bookings, payments and invoices, and to keep the accounts and tax records the law requires.</li>
<li>To publish your review, only after you have agreed to it.</li>
<li>To protect the website from spam and misuse.</li>
</ul>
<p>You give us these details voluntarily to get a quotation or a booking, and we use them only for that purpose. We do not sell personal data and we do not send marketing messages unless you ask for them.</p>

<h2>Withdrawing consent</h2>
<p>Where we rely on your consent (for example to publish a review or to send you offers), you can withdraw it at any time, as easily as you gave it, by writing to us at the contact below. Withdrawal does not affect anything done before it, and we may still keep records the law requires.</p>

<h2>Who else handles it</h2>
<p>We use service providers who process data on our instructions: our database and login provider (servers in Mumbai, India), our website host, Google Fonts (which receives your device's internet address when a page loads), WhatsApp (when you choose to send your enquiry through it) and, when online payment is enabled, our payment provider. Some of these may process limited technical data outside India. We share data with authorities only when the law requires it.</p>

<h2>How long we keep it</h2>
<p>Enquiries that do not lead to a booking are kept for [one year] from your last contact with us and then erased; we will tell you [48 hours] before erasure where the law requires. Booking, invoice and payment records are kept for as long as tax and accounting laws require. Security logs are kept for at least one year.</p>

<h2>Your rights</h2>
<ul>
<li>Ask for a summary of the personal data we hold about you and how we use it.</li>
<li>Ask us to correct, complete or update it.</li>
<li>Ask us to erase it, unless we must keep it by law.</li>
<li>Nominate another person to use these rights for you if you die or become unable to.</li>
<li>Have a complaint about your data resolved by us.</li>
</ul>
<p>If you are not satisfied with our reply, you can complain to the Data Protection Board of India.</p>

<h2>Security and data breaches</h2>
<p>Data is sent over encrypted connections, stored with access limited to the owner and staff the owner authorises, and protected by login controls. If a breach affects your data, we will tell you and the Data Protection Board as the law requires.</p>

<h2>Children</h2>
<p>This website is meant for adults arranging events. We do not knowingly collect data from anyone under 18. If you believe a child has sent us their details, contact us and we will erase them.</p>

<h2>Contact for privacy questions and grievances</h2>
<p>[Name of the proprietor or the person handling privacy]<br />
Satvik Foods and Catering Services, [full address], Nere, Panvel, Maharashtra [PIN]<br />
Email: [email] · Phone: [phone]</p>
<p>We acknowledge requests within [7 days] and aim to resolve them within [30 days].</p>

<h2>Changes</h2>
<p>If we change this notice we will update the date at the top of this page.</p>
""",
    },
    {
        "file": "terms.html",
        "title": "Terms of Service | Satvik Foods & Catering",
        "desc": "Terms for using this website and booking catering with Satvik Foods and Catering Services.",
        "h1": "Terms of service",
        "updated": "[date of approval]",
        "body": """
<p>These terms apply to the use of this website and to catering services booked with Satvik Foods and Catering Services (“Satvik”, “we”). Your written quotation and booking confirmation set out the details of your event; if they differ from these terms, the quotation and confirmation apply.</p>

<h2>Estimates on this website</h2>
<p>The menu planner gives an indicative estimate only. It is not an offer or a booking. The final price depends on the confirmed menu, guest count, venue, date and service requirements, and is stated in a written quotation.</p>

<h2>Quotations and bookings</h2>
<ul>
<li>A quotation is valid until the date written on it.</li>
<li>Your date is reserved only after we receive the advance stated on the quotation ([25]% of the quoted total unless agreed otherwise).</li>
<li>The balance is payable [on or before the event day].</li>
<li>Prices include or exclude GST as stated on the quotation.</li>
</ul>

<h2>Menu and guest count</h2>
<ul>
<li>Menu changes can be made up to [7 days] before the event, subject to availability and any change in price.</li>
<li>The final guest count must be confirmed at least [3 days] before the event. We charge for the confirmed count or the number actually served, whichever is higher.</li>
</ul>

<h2>Food, allergies and dietary needs</h2>
<p>All our food is vegetarian. Jain and no onion–garlic menus are prepared when requested in writing. Our kitchen handles milk, nuts, wheat (gluten), sesame and other common allergens, so we cannot guarantee that any dish is free of them. Please tell us about allergies when you book.</p>

<h2>At the venue</h2>
<p>The host arranges venue access, a suitable area for cooking or serving, water and electricity as agreed in the quotation. For food safety, leftover food is handled as agreed at booking; food kept outside our supervision after service is the host's responsibility.</p>

<h2>Cancellations and refunds</h2>
<p>See our <a href="cancellation-refund.html">cancellation and refund policy</a>.</p>

<h2>Liability</h2>
<p>We take care to deliver what is agreed. Our total liability for any booking is limited to the amount paid for that booking, except where the law does not allow this limit. We are not responsible for delays or failures caused by events outside our control, such as extreme weather, government orders or venue restrictions; in such cases we will work with you to reschedule.</p>

<h2>Website content</h2>
<p>Photos, text and designs on this website belong to Satvik or are used with permission. Please do not copy them for commercial use.</p>

<h2>Governing law</h2>
<p>These terms are governed by the laws of India. Courts at [Panvel / Raigad district], Maharashtra have jurisdiction.</p>

<h2>Contact</h2>
<p>Satvik Foods and Catering Services, [full address], Nere, Panvel, Maharashtra [PIN] · [email] · [phone]</p>
""",
    },
    {
        "file": "cancellation-refund.html",
        "title": "Cancellation & Refund Policy | Satvik Foods & Catering",
        "desc": "How cancellations, date changes and refunds work for catering booked with Satvik Foods and Catering Services.",
        "h1": "Cancellation and refund policy",
        "updated": "[date of approval]",
        "body": """
<p>We buy ingredients, book staff and turn away other enquiries once your date is confirmed, so cancellations close to the event cost us money. This policy explains what is refunded.</p>

<h2>If you cancel</h2>
<table class="policy-table">
<thead><tr><th scope="col">Notice before the event</th><th scope="col">Refund of amount paid</th></tr></thead>
<tbody>
<tr><td>More than [30] days</td><td>[Full refund less ₹[ ] processing]</td></tr>
<tr><td>[15–30] days</td><td>[50]%</td></tr>
<tr><td>[7–14] days</td><td>[25]%</td></tr>
<tr><td>Less than [7] days</td><td>[No refund]</td></tr>
</tbody>
</table>
<p>Please cancel in writing (WhatsApp or email) — the date we receive your message is the date used above.</p>

<h2>Changing the date</h2>
<p>If you need to move your event, we will try to move your booking and advance to the new date at no charge if you tell us at least [15] days before and the new date is available within [6 months]. Price changes for the new date may apply.</p>

<h2>Smaller guest count</h2>
<p>You may reduce the guest count until [3] days before the event. After that we charge for the last confirmed count.</p>

<h2>If we cancel</h2>
<p>If we have to cancel for any reason within our control, we refund everything you have paid in full.</p>

<h2>Events outside anyone's control</h2>
<p>If an event cannot take place because of government orders, natural disasters or similar causes, we will first offer a new date. If that is not possible we refund the amount paid less costs already incurred for your event, which we will show you.</p>

<h2>How refunds are paid</h2>
<p>Refunds are paid to the original payment method or by bank transfer within [7–10] working days of the cancellation being confirmed.</p>

<h2>Office meal accounts</h2>
<p>Daily office meals can be changed or cancelled through your company's link until the daily cut-off time. Meals cancelled after the cut-off are charged.</p>

<h2>Contact</h2>
<p>[email] · [phone]</p>
""",
    },
]
