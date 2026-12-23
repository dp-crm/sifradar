#!/usr/bin/env python3
"""Build the SIF guide pages (/learn/ hub + six guides), the /about/ page, and the site-level structured data on /home/.

Pages are static text written in this file (no NAV or return numbers inside, so they never go stale between nightly runs).
Run through scripts/sync_routes.py, or alone:  python3 scripts/build_learn_pages.py
Facts: SEBI circular SEBI/HO/IMD/IMD-PoD-1/P/CIR/2025/26 (27 Feb 2025) and SEBI's SIF FAQ (22 Sep 2026) are VERIFIED sources.
Tax and NRI points come from published explainers and are labelled so on the page. Update REVIEWED when you re-check them.
"""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_fund_pages as B

ROOT, SITE, esc, write = B.ROOT, B.SITE, B.esc, B.write
REVIEWED = "19 Dec 2026"
REVIEWED_ISO = "2026-12-19"
DISC_LEARN = "Education only. Consult your Personal Finance Professional (PFP) before taking a decision."
AUTHOR = "Arjun K T M"
OWNER_NAME = "Deep Pocket Fintech Pvt Ltd"

SEBI_CIRC = ("SEBI circular on SIF, 27 Feb 2025", "https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1740659043547.pdf")
SEBI_FAQ = ("SEBI FAQs on Specialized Investment Funds, 22 Sep 2026", "https://www.sebi.gov.in/sebi_data/faqfiles/sep-2026/1790074512985.pdf")
SEBI_PMS = ("SEBI investor page: Portfolio Management Services", "https://investor.sebi.gov.in/pms_final.html")
SEBI_AIF = ("SEBI FAQs on Alternative Investment Funds", "https://www.sebi.gov.in/sebi_data/faqfiles/jan-2017/1485861425527.pdf")
EXP_TAX = ("Groww: SIF taxation in India", "https://groww.in/blog/sif-taxation-in-india")
EXP_NRI = ("Groww: SIF for NRIs", "https://groww.in/blog/sif-for-nri")
EXP_KOTAK = ("Kotak: Specialized Investment Funds", "https://www.kotakneo.com/platform/specialized-investment-funds/")

EXTRA_CSS = """
.fp .by{font-size:12px;color:var(--muted);margin:0 0 12px}
.fp .tx td,.fp .tx th{text-align:left;white-space:normal;vertical-align:top;min-width:110px}
.fp .tx table{min-width:560px}
.fp .tx.wide table{min-width:880px}
.fp .tx td:first-child,.fp .tx th:first-child{width:104px;min-width:96px;font-weight:700}
.fp .sw{display:none;font-size:11px;color:var(--muted);margin:4px 0}
@media(max-width:700px){.fp .sw{display:block}}
.fp p{margin:8px 0;line-height:1.6}
.fp .fq h3{font-size:15px;margin:14px 0 4px}
.fp .src li{margin:4px 0;font-size:13px}
.fp .disc{font-size:12px;color:var(--muted);border-top:1px solid var(--line);margin-top:22px;padding-top:10px}
.fp .tag{display:inline-block;font-size:11px;border:1px solid var(--line);border-radius:6px;padding:1px 6px;color:var(--muted);margin-left:6px}
.fp .hubl{list-style:none;padding:0;margin:10px 0}
.fp .hubl li{border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:8px 0;background:var(--soft)}
.fp .hubl a{font-weight:700}
.fp .hubl p{margin:4px 0 0;font-size:13px;color:var(--muted)}
"""

# ----------------------------------------------------------------------------------------------------------------------
# Content
# ----------------------------------------------------------------------------------------------------------------------
PAGES = []


def green(h):
    """One brand-green word in the headline: SIF, wherever it first appears."""
    m = re.search(r'\bSIFs?\b', h)
    return esc(h) if not m else '%s<span class="hgr">%s</span>%s' % (esc(h[:m.start()]), m.group(0), esc(h[m.end():]))


def page(**kw):
    PAGES.append(kw)


page(
    slug="what-is-sif",
    title="What is SIF? Full form, meaning and how it works | SIF Radar",
    desc="SIF full form is Specialised Investment Fund: a SEBI-regulated mutual fund product with a ₹10 lakh minimum and long-short strategies. A plain guide.",
    h1="What is a SIF (Specialised Investment Fund)?",
    sub="A SEBI-regulated fund that sits between a regular mutual fund and a PMS or AIF.",
    sections=[
        ("In one paragraph", """
<p>A Specialised Investment Fund (SIF) is a mutual fund product, run by a SEBI-approved fund house, that is allowed to follow more flexible strategies than a regular mutual fund. The main difference is that it can take limited unhedged short positions through derivatives. In return, SEBI keeps it for investors who put in at least ₹10 lakh and who understand the extra risk. <span class="tag">VERIFIED: SEBI FAQ</span></p>"""),
        ("Why SEBI created it", """
<p>Before SIFs, there was a big gap. Regular mutual funds are built for small tickets and have tight rules. PMS needs ₹50 lakh and AIFs need ₹1 crore. A SIF fills the space in between: more freedom for the fund manager than a mutual fund, with a lower entry ticket than PMS or AIF.</p>
<p>SEBI issued the framework in a circular dated 27 February 2025. News reports say it applied from 1 April 2025, and the first SIFs followed after that. <span class="tag">VERIFIED: SEBI circular; start date from news reports</span></p>"""),
        ("The strategy types", """
<p>SEBI's circular lists these strategy types. A fund house can run only one strategy in each category. Unhedged short exposure is capped at 25% of net assets.</p>
<div class="tw tx" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Group</th><th>Strategy</th><th>What the rule says</th></tr></thead><tbody>
<tr><td>Equity</td><td>Equity Long-Short</td><td>At least 80% in equity</td></tr>
<tr><td>Equity</td><td>Equity Ex-Top 100 Long-Short</td><td>At least 65% in stocks outside the top 100 by market cap</td></tr>
<tr><td>Equity</td><td>Sector Rotation Long-Short</td><td>At least 80% in a maximum of 4 sectors</td></tr>
<tr><td>Debt</td><td>Debt Long-Short</td><td>Debt of different durations, limited short exposure</td></tr>
<tr><td>Debt</td><td>Sectoral Debt Long-Short</td><td>At least 2 sectors, no more than 75% in one sector</td></tr>
<tr><td>Hybrid</td><td>Hybrid Long-Short</td><td>At least 25% in equity and at least 25% in debt</td></tr>
<tr><td>Hybrid</td><td>Active Asset Allocator Long-Short</td><td>Moves across asset classes as the manager decides</td></tr>
</tbody></table></div>
<p class="note">Source: SEBI circular, clauses 3.2 and 3.3. Each fund's own Investment Strategy Information Document (ISID) has the exact limits it follows.</p>"""),
        ('What "long-short" means', """
<p>"Long" means the fund buys something expecting the price to rise. "Short" means it takes a position that gains if the price falls. A regular mutual fund does not take unhedged short positions. A SIF may, within the limit. This can help in a falling market, but a wrong call on the short side can also add to losses.</p>"""),
        ("Who can run a SIF", """
<p>Only a SEBI-registered mutual fund can launch a SIF, and only after SEBI approval. The fund house must meet one of two eligibility routes (a long track record and large AUM, or a senior investment head with the required experience and AUM). A SIF must also have its own brand name and its own website. That is why you see names like qsif, Altiva or iSIF instead of the parent fund house name.</p>"""),
        ("The risks to know first", """
<ul class="l"><li>NAV can fall as well as rise. Nothing is guaranteed.</li>
<li>Short positions and derivatives can add to losses, and SEBI's FAQ flags short-position and basis risk.</li>
<li>Most SIFs started in 2025 or later, so the record is short. Past returns say little about the future.</li>
<li>Selling may need advance notice (up to 15 working days) in some strategies, so liquidity is not always daily.</li></ul>"""),
        ("Where to see SIF NAV and performance", """
<p>SIF Radar collects the published daily NAV of every SIF, works out returns, and ranks funds against others in their own category each month. It informs; it does not recommend any fund. See <a href="/funds/">SIF NAV today for every fund</a>, the <a href="/performance/">monthly ranking</a>, the <a href="/industry-aum/">industry AUM by fund house</a> or the <a href="/nfo/">SIF NFO list</a>.</p>"""),
    ],
    faqs=[
        ("What is the full form of SIF?", "SIF stands for Specialised Investment Fund. SEBI's circular spells it Specialized Investment Fund. Both mean the same product."),
        ("Is a SIF a mutual fund?", "Yes. SEBI treats a SIF as a mutual fund product under its Mutual Funds Regulations, with extra conditions for the more flexible strategies."),
        ("Is a SIF safe?", "No investment is risk-free. A SIF can use derivatives and limited short positions, so SEBI describes it as carrying relatively higher risk than a regular mutual fund."),
        ("Are SIF returns guaranteed?", "No. Returns are not guaranteed and a fund can lose money."),
        ("What is the minimum investment in a SIF?", "₹10 lakh at PAN level across all strategies of one SIF, unless the investor is an accredited investor. See the minimum investment guide."),
    ],
    sources=[SEBI_CIRC, SEBI_FAQ],
    related=["sif-vs-mutual-fund-pms-aif", "sif-minimum-investment-10-lakh", "how-to-read-sif-nav"],
)

page(
    slug="sif-vs-mutual-fund-pms-aif",
    title="SIF vs mutual fund vs PMS vs AIF: key differences | SIF Radar",
    desc="SIF vs mutual fund, PMS and AIF: minimum investment, structure, short positions and liquidity compared side by side, based on SEBI documents.",
    h1="SIF vs mutual fund vs PMS vs AIF",
    sub="Four SEBI-regulated ways to invest. The main differences are ticket size, structure and how much freedom the manager has.",
    sections=[
        ("The short version", """
<p>A SIF is a mutual fund product with a ₹10 lakh minimum that can take limited short positions. A regular mutual fund has a low ticket and tight rules. PMS manages a portfolio in your own name from ₹50 lakh. An AIF is a privately pooled fund from ₹1 crore.</p>"""),
        ("Side-by-side table", """
<p class="sw">Swipe the table sideways to see all columns.</p>
<div class="tw tx wide" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Point</th><th>Regular mutual fund</th><th>SIF</th><th>PMS</th><th>AIF</th></tr></thead><tbody>
<tr><td>Minimum investment</td><td>Low, set by each scheme</td><td>₹10 lakh at PAN level (accredited investors exempt)</td><td>₹50 lakh</td><td>₹1 crore per scheme (accredited investors exempt)</td></tr>
<tr><td>How you hold it</td><td>Units of a pooled fund</td><td>Units of a pooled strategy</td><td>An individually managed portfolio</td><td>Units of a privately pooled fund</td></tr>
<tr><td>Unhedged short positions</td><td>Not taken</td><td>Allowed, up to 25% of net assets</td><td>Depends on the PMS rules and your agreement</td><td>Depends on the AIF category and its terms</td></tr>
<tr><td>Redemption</td><td>Usually daily in open-ended schemes</td><td>Set by the strategy: daily, weekly or less often, with notice up to 15 working days</td><td>As per the agreement</td><td>As per the fund's terms</td></tr>
<tr><td>Regulated under</td><td>SEBI Mutual Funds Regulations</td><td>SEBI Mutual Funds Regulations (special conditions)</td><td>SEBI Portfolio Managers Regulations</td><td>SEBI AIF Regulations</td></tr>
</tbody></table></div>
<p class="note">Sources: SEBI circular on SIF (clauses 3, 4, 6, 7), SEBI's SIF FAQ (A2, A15 to A18), SEBI's PMS investor page and SEBI's AIF FAQ. Cells marked "depends" are not fixed by one common rule, so check the product's own document.</p>"""),
        ("The three differences that matter most", """
<ul class="l"><li><strong>Ticket size.</strong> ₹10 lakh for a SIF, ₹50 lakh for PMS and ₹1 crore for an AIF.</li>
<li><strong>Structure.</strong> In PMS you get an individually managed portfolio. In a SIF, a mutual fund or an AIF, you own units of a pool.</li>
<li><strong>Freedom of the manager.</strong> A SIF can go short within limits. A regular mutual fund cannot take unhedged short positions.</li></ul>"""),
        ("Questions worth asking yourself", """
<ul class="l"><li>Can I leave this money untouched if I need to wait for a notice period to sell?</li>
<li>Do I understand how a short position can lose money?</li>
<li>Is ₹10 lakh a small enough part of my overall savings that a fall would not hurt my plans?</li>
<li>Have I read the fund's ISID, and not only the brochure?</li></ul>
<p>These are questions to think through, not a recommendation. Your Personal Finance Professional can look at them with your whole situation in view.</p>"""),
    ],
    faqs=[
        ("Is a SIF better than a mutual fund?", "Neither is better in general. They do different jobs. A SIF can use more flexible strategies but needs ₹10 lakh and carries relatively higher risk."),
        ("Is a SIF the same as PMS?", "No. In PMS you get an individually managed portfolio from ₹50 lakh. In a SIF you hold units of a pooled strategy from ₹10 lakh."),
        ("Is a SIF the same as an AIF?", "No. A SIF is a mutual fund product under SEBI's Mutual Funds Regulations. An AIF is a privately pooled fund under separate regulations with a ₹1 crore minimum."),
    ],
    sources=[SEBI_CIRC, SEBI_FAQ, SEBI_PMS, SEBI_AIF],
    related=["what-is-sif", "sif-minimum-investment-10-lakh", "sif-taxation"],
)

page(
    slug="sif-minimum-investment-10-lakh",
    title="SIF minimum investment ₹10 lakh: who can invest | SIF Radar",
    desc="How the ₹10 lakh SIF minimum works: the PAN-level rule, accredited investors, and what happens if your value falls below it. Based on SEBI documents.",
    h1="SIF minimum investment: the ₹10 lakh rule",
    sub="How SEBI measures the ₹10 lakh, what counts towards it, and what happens if you fall below it.",
    sections=[
        ("The rule in simple words", """
<p>A SIF cannot accept less than ₹10 lakh from an investor in total across all its strategies. The check is made at PAN level. So ₹6 lakh in one strategy and ₹5 lakh in another strategy of the same SIF adds up to ₹11 lakh, which meets the rule. <span class="tag">VERIFIED: SEBI circular 4.1 and 4.1.1</span></p>"""),
        ("What counts and what does not", """
<ul class="l"><li>All strategies of the same SIF are added together, under one PAN.</li>
<li>Your regular mutual fund holdings, even with the same fund house, do not count (SEBI FAQ A6).</li>
<li>For a joint folio, the first holder's PAN is used (A8).</li>
<li>Transactions on the same day under one PAN can be added together (A9).</li>
<li>SIP, STP and SWP are possible where the scheme document allows them (A12, A13).</li></ul>"""),
        ("Accredited investors", """
<p>Accredited investors are exempt from the ₹10 lakh minimum. Who qualifies is decided by SEBI's separate accredited investor framework, not by the SIF rules. SEBI's SIF FAQ does not list the criteria, so check the current criteria with an accreditation agency.</p>"""),
        ("If your value falls below ₹10 lakh", """
<p>SEBI treats two cases differently. <span class="tag">VERIFIED: SEBI FAQ A10, A11</span></p>
<div class="tw tx" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Case</th><th>What causes it</th><th>What happens</th></tr></thead><tbody>
<tr><td>Passive breach</td><td>NAV falls and your value drops below ₹10 lakh</td><td>No forced redemption. While you are below ₹10 lakh you can only redeem your whole holding.</td></tr>
<tr><td>Active breach</td><td>Your own transaction, such as a redemption, takes you below ₹10 lakh</td><td>Units are frozen for debits. You get 30 calendar days to restore ₹10 lakh. Otherwise units are redeemed automatically at NAV on the next business day after day 30.</td></tr>
</tbody></table></div>
<p><strong>Example (illustration only).</strong> A family in Thrissur holds ₹11 lakh in a SIF and redeems ₹2 lakh. The value becomes ₹9 lakh because of their own transaction, so it is an active breach. They have 30 days to top up to ₹10 lakh. If the same ₹11 lakh had fallen to ₹9 lakh only because the market fell, it would be a passive breach, and they could only redeem the full amount.</p>"""),
        ("Before you invest", """
<ul class="l"><li>Read the fund's Investment Strategy Information Document (ISID) for the minimum additional purchase amount, the redemption frequency and any notice period.</li>
<li>Check how much of your savings ₹10 lakh represents and whether you can stay invested through a fall.</li>
<li>NRIs follow the same minimum. See the <a href="/learn/sif-for-nri/">SIF guide for NRIs</a>.</li></ul>"""),
    ],
    faqs=[
        ("Is the ₹10 lakh per scheme or per SIF?", "It is per PAN across all strategies of the same SIF, not per strategy."),
        ("Do my regular mutual fund holdings count towards ₹10 lakh?", "No. Only investments in that SIF count."),
        ("What if my SIF value falls below ₹10 lakh because of the market?", "There is no forced redemption. You can then redeem only the whole remaining amount."),
        ("Who is exempt from the ₹10 lakh minimum?", "Accredited investors. SEBI's separate accredited investor framework defines who qualifies."),
    ],
    sources=[SEBI_CIRC, SEBI_FAQ],
    related=["what-is-sif", "sif-for-nri", "sif-taxation"],
)

page(
    slug="sif-taxation",
    title="SIF taxation in India: capital gains tax explained | SIF Radar",
    desc="How SIF gains are taxed in India: equity-oriented, debt and hybrid strategies, short-term and long-term capital gains, with a worked example.",
    h1="How SIFs are taxed in India",
    sub="A plain guide to capital gains tax on SIF units, with a worked example.",
    sections=[
        ("What SEBI says, and what it does not", """
<p>SEBI's own FAQ says only that the tax treatment depends on how the strategy is classified and on the income-tax law at the time (A28). It gives no rates. The figures below come from published explainers and are <strong>not verified</strong> by SIF Radar against the Income-tax Act. Tax rules change with each Budget, so check the current position before you act. <span class="tag">ASSUMED: from published explainers, last reviewed %(rev)s</span></p>""" % {"rev": REVIEWED}),
        ("The broad picture", """
<ul class="l"><li>Explainers say a SIF is taxed like a mutual fund: no tax at the fund level under Section 10(23D), and tax in the investor's hands. A Category III AIF, by contrast, can be taxed at the fund level.</li>
<li>The rate depends on whether the strategy counts as <strong>equity-oriented</strong> (around 65% or more in equity; the exact test is in the Income-tax Act) or not.</li>
<li>The holding period matters. For equity-oriented funds the line is 12 months.</li></ul>"""),
        ("Rates reported by explainers", """
<div class="tw tx" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead><tr><th>Type of SIF strategy</th><th>Sold within 12 months</th><th>Sold after 12 months</th></tr></thead><tbody>
<tr><td>Equity-oriented</td><td>Short-term capital gains at 20%</td><td>Long-term capital gains at 12.5% on gains above ₹1.25 lakh in the year</td></tr>
<tr><td>Debt-oriented</td><td>Taxed at your income-tax slab rate</td><td>Taxed at your income-tax slab rate</td></tr>
<tr><td>Hybrid</td><td colspan="2">Depends on how much the strategy holds in equity. The fund's document states the treatment.</td></tr>
</tbody></table></div>
<p class="note">Rates exclude surcharge and cess. Sources: Groww and Kotak explainers, dated 2026. The ₹1.25 lakh exemption applies to your total long-term gains on equity-oriented investments in the year, not to each fund separately.</p>"""),
        ("Worked example (illustration only)", """
<p>Assume an equity-oriented SIF unit is sold after 14 months with a gain of ₹3,00,000, and you have no other long-term equity gains that year.</p>
<ul class="l"><li>Gain: ₹3,00,000</li><li>Less exemption: ₹1,25,000</li><li>Taxable gain: ₹1,75,000</li><li>Tax at 12.5%: 1,75,000 × 12.5% = ₹21,875, before surcharge and cess</li></ul>
<p>If the same gain came within 12 months, the explainers' rate is 20%: ₹3,00,000 × 20% = ₹60,000, before surcharge and cess.</p>"""),
        ("Practical points", """
<ul class="l"><li>Resident investors generally do not have tax deducted by a mutual fund on capital gains and report them in their own return.</li>
<li>NRIs can have tax deducted at source when they redeem. See the <a href="/learn/sif-for-nri/">NRI guide</a>.</li>
<li>Your capital gains statement from the registrar (CAMS or KFintech) lists the gains for each redemption.</li>
<li>Ask your chartered accountant to confirm the treatment of the specific strategy you hold.</li></ul>"""),
    ],
    faqs=[
        ("Is there tax inside the SIF?", "Explainers say a SIF pays no tax at the fund level (Section 10(23D)); the tax falls on the investor when units are sold. Please verify with a chartered accountant."),
        ("What is the long-term capital gains tax rate for an equity-oriented SIF?", "Explainers report 12.5% on gains above ₹1.25 lakh in a year, for units held more than 12 months. Rates can change with the Budget."),
        ("Are debt-oriented SIFs taxed differently?", "Explainers report that gains on debt-oriented strategies are taxed at the investor's slab rate."),
    ],
    sources=[SEBI_FAQ, EXP_TAX, EXP_KOTAK],
    related=["sif-for-nri", "sif-minimum-investment-10-lakh", "what-is-sif"],
)

page(
    slug="sif-for-nri",
    title="SIF for NRIs: eligibility, documents, NRE or NRO and tax | SIF Radar",
    desc="Can an NRI invest in a SIF? A plain guide to eligibility, the ₹10 lakh minimum, KYC documents, NRE or NRO account and TDS, with sources.",
    h1="SIF for NRIs: what to check first",
    sub="Eligibility, documents, account type and tax deducted at source, for NRIs in the GCC and elsewhere.",
    sections=[
        ("The short answer", """
<p>Explainers say NRIs can invest in SIFs, on the same footing as mutual funds, unless a particular fund's document restricts a category of investor. SEBI's SIF FAQ does not discuss NRIs, so the final word is each fund's own Investment Strategy Information Document (ISID) and the fund house's onboarding team. <span class="tag">UNKNOWN in SEBI FAQ; ASSUMED from explainers</span></p>
<p><strong>Check country restrictions early.</strong> Explainers say some fund houses restrict investors who are US persons or Canadian residents. If you live in the US or Canada, confirm with the fund house before you plan anything.</p>"""),
        ("The ₹10 lakh minimum applies to NRIs too", """
<p>The minimum is ₹10 lakh at PAN level across all strategies of the SIF, the same as for residents. See the <a href="/learn/sif-minimum-investment-10-lakh/">minimum investment guide</a>.</p>"""),
        ("NRE or NRO account", """
<ul class="l"><li><strong>NRE:</strong> explainers say proceeds can be sent abroad freely.</li>
<li><strong>NRO:</strong> explainers say repatriation is capped at USD 1 million per financial year, subject to tax compliance.</li></ul>
<p>Your bank can confirm the current rules for both accounts. For a Malayali family in Dubai or Doha planning to bring money back later, this choice matters, so decide it before the first investment.</p>
<p class="note">Source: Groww NRI guide, 2026. Not verified against RBI rules by SIF Radar.</p>"""),
        ("Documents usually asked for", """
<ul class="l"><li>PAN and passport copy (and OCI or PIO card where relevant)</li>
<li>Overseas address proof and a visa, work or residence permit</li>
<li>NRE or NRO bank account details</li>
<li>FATCA and CRS declarations (SEBI's FAQ mentions these in onboarding, A22)</li></ul>"""),
        ("Tax deducted at source", """
<p>Unlike residents, NRIs can have tax deducted when they redeem. Explainers report these rates for equity-oriented SIFs: 20% on gains within 12 months, and 12.5% on long-term gains above ₹1.25 lakh. Debt-oriented gains are taxed at slab rates. Residents of some countries may get a lower rate under a tax treaty (DTAA).</p>
<p>The rate you pay, the treaty position and what you must report in your home country depend on your own case. Ask your chartered accountant before you redeem. <span class="tag">ASSUMED: from published explainers</span></p>"""),
    ],
    faqs=[
        ("Can an NRI invest in a SIF?", "Explainers say yes, subject to the fund's own eligibility terms. Check the fund's ISID and the fund house."),
        ("Is the minimum different for NRIs?", "No. It is ₹10 lakh at PAN level across all strategies of the SIF."),
        ("Which account should an NRI use?", "An NRE account allows free repatriation. An NRO account has a yearly repatriation limit. Confirm current rules with your bank."),
        ("Is tax deducted when an NRI redeems?", "Explainers say yes, tax can be deducted at source on capital gains at the time of redemption."),
    ],
    sources=[SEBI_CIRC, SEBI_FAQ, EXP_NRI],
    related=["sif-minimum-investment-10-lakh", "sif-taxation", "what-is-sif"],
)

page(
    slug="how-to-read-sif-nav",
    title="How to read a SIF NAV, returns and risk band | SIF Radar",
    desc="What SIF NAV means, Regular vs Direct plans, how returns and CAGR are shown, what the SEBI risk band says, and common mistakes to avoid.",
    h1="How to read a SIF NAV, returns and risk band",
    sub="What the numbers on a SIF page mean, and the common mistakes to avoid.",
    sections=[
        ("What is NAV", """
<p>NAV is the Net Asset Value of one unit of the fund. It is the value of the fund's investments, less expenses, divided by the number of units. SEBI's FAQ says a SIF's NAV is calculated daily. The fund house publishes it, and SIF Radar shows it with the NAV date. <span class="tag">VERIFIED: SEBI FAQ A14</span></p>"""),
        ("Regular and Direct plans", """
<p>Both plans invest in the same portfolio. A Direct plan has no distributor commission, so its expenses are lower and its NAV grows a little faster over time. A Regular plan is bought through a distributor. The NAVs of the two plans are different numbers, so SIF Radar shows them separately. "Growth" means gains stay in the fund and show up in the NAV.</p>"""),
        ("Reading returns", """
<ul class="l"><li>Returns up to 12 months are <strong>absolute</strong>: the simple percentage change in NAV.</li>
<li>Returns of 2 years and longer are <strong>annualised (CAGR)</strong>: the yearly rate that would give the same result.</li>
<li>A period shows only when the fund has NAV from the start of that period. A new fund will have only short periods.</li></ul>
<p><strong>Example.</strong> NAV rises from 100 to 110 in 9 months: absolute return = (110 ÷ 100) − 1 = 10%. NAV rises from 100 to 121 in 2 years: CAGR = (121 ÷ 100)<sup>1/2</sup> − 1 = 10% a year.</p>"""),
        ("A higher NAV does not mean a better fund", """
<p>A NAV of 14 is not "cheaper" or "worse" than a NAV of 11. The NAV level only reflects the date the fund started and how it has grown since. Compare returns for the same period, within the same category, and look at the risk too.</p>"""),
        ("Risk band", """
<p>SEBI requires each SIF strategy to show a risk band on a five-level scale, from level 1 (lowest) to level 5 (highest). The fund house checks it every month and discloses it within 10 days of month-end. <span class="tag">VERIFIED: SEBI circular clause 12, SEBI FAQ A24</span></p>"""),
        ("Portfolio and benchmark", """
<ul class="l"><li>Fund houses disclose the portfolio, including derivatives, every alternate month (May, July, September, November, January and March), within 10 days.</li>
<li>Each strategy must name a benchmark. Equity strategies use a broad index such as the Nifty or Sensex.</li></ul>"""),
        ("How SIF Radar shows it", """
<p>On each fund page you see the Regular and Direct NAV, the NAV date and returns by period. Each month funds in the same category are ordered by return into four quartiles, Q1 (top 25%) to Q4 (bottom 25%). A quartile is relative to other funds, so a Q1 fund can still have fallen. The <a href="/performance/">ranking page</a> explains this in detail, and <a href="/funds/">all funds</a> lists every fund tracked.</p>"""),
    ],
    faqs=[
        ("How often is a SIF NAV published?", "SEBI's FAQ says NAV is calculated daily. The date shown on SIF Radar is the date of the latest NAV the fund house has published."),
        ("What is the difference between Regular and Direct NAV?", "Both plans hold the same portfolio. The Direct plan has lower expenses, so its NAV is higher over time."),
        ("Why does SIF Radar show absolute returns for short periods and CAGR for long ones?", "Returns up to 12 months are shown as absolute percentage change. From 2 years, they are shown as an annual rate so different periods can be compared."),
    ],
    sources=[SEBI_CIRC, SEBI_FAQ],
    related=["what-is-sif", "sif-vs-mutual-fund-pms-aif", "sif-minimum-investment-10-lakh"],
)

BY = {p["slug"]: p for p in PAGES}

LINKEDIN = "https://www.linkedin.com/in/arjunktm"
COMPANY_NAME = "Deep Pocket Fintech Private Limited"
COMPANY_BIO = [
    "%s is a technology-driven company committed to making financial knowledge, services and solutions more accessible, understandable and meaningful to the common public." % COMPANY_NAME,
    "We believe technology should not just simplify financial processes but also create real value in people's lives. Our vision is to bridge the gap between complex financial concepts and everyday financial decisions by developing simple, innovative and accessible digital solutions.",
    "Through technology, financial literacy initiatives and public-oriented digital platforms, we aspire to empower individuals to understand money better, make informed financial decisions and participate confidently in the evolving financial ecosystem.",
    "We also focus on empowering financial professionals through practical technology solutions that improve efficiency, transparency and service delivery.",
    "At Deep Pocket Fintech, our purpose goes beyond building products. It is about creating technology with a human touch, promoting financial awareness and contributing to a more financially informed and inclusive society.",
]
PHILOSOPHY = "Making Finance Simple. Making Technology Meaningful. Creating Value for Everyone."


# ----------------------------------------------------------------------------------------------------------------------
# Builders
# ----------------------------------------------------------------------------------------------------------------------
def publisher():
    return {"@type": "Organization", "name": "SIF Radar", "url": SITE + "/", "logo": {"@type": "ImageObject", "url": SITE + "/icons/icon-512.png"}}


def author():
    return {"@type": "Person", "name": AUTHOR, "url": SITE + "/about/"}


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + '</script>'


def faq_ld(faqs):
    return ld({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faqs]})


def article_ld(p, url):
    return ld({"@context": "https://schema.org", "@type": "Article", "headline": p["h1"], "description": p["desc"],
               "mainEntityOfPage": url, "author": author(), "publisher": publisher(),
               "datePublished": REVIEWED_ISO, "dateModified": REVIEWED_ISO, "inLanguage": "en-IN"})


def guide_inner(p):
    h = '<h1>%s</h1><p class="sub">%s</p>' % (green(p["h1"]), esc(p["sub"]))
    h += '<nav class="crumb"><a href="/">SIF Radar</a> › <a href="/learn/">Guides</a> › %s</nav>' % esc(p["h1"])
    h += '<p class="by">By <a href="/about/">%s</a> · Last reviewed %s</p>' % (AUTHOR, REVIEWED)
    for title, body in p["sections"]:
        h += "<h2>%s</h2>%s" % (esc(title), body.strip())
    h += '<h2>Frequently asked questions</h2><div class="fq">'
    h += "".join("<h3>%s</h3><p>%s</p>" % (esc(q), esc(a)) for q, a in p["faqs"]) + "</div>"
    h += '<h2>Sources</h2><ul class="l src">'
    h += "".join('<li><a href="%s" target="_blank" rel="noopener noreferrer">%s</a></li>' % (u, esc(n)) for n, u in p["sources"]) + "</ul>"
    h += '<h2>Keep reading</h2><ul class="l">'
    h += "".join('<li><a href="/learn/%s/">%s</a></li>' % (s, esc(BY[s]["h1"])) for s in p["related"])
    h += '<li><a href="/funds/">All SIFs with latest NAV</a></li></ul>'
    h += '<p class="disc">%s Owner: %s | ARN-281808.</p>' % (DISC_LEARN, OWNER_NAME)
    return h


def hub_learn_inner():
    h = '<h1><span class="hgr">SIF</span> guides</h1><nav class="crumb"><a href="/">SIF Radar</a> › Guides</nav>'
    h += '<p class="sub">Plain answers on Specialised Investment Funds, based on SEBI documents. Start with the first one.</p>'
    h += '<p class="by">By <a href="/about/">%s</a> · Last reviewed %s</p><ul class="hubl">' % (AUTHOR, REVIEWED)
    for p in PAGES:
        h += '<li><a href="/learn/%s/">%s</a><p>%s</p></li>' % (p["slug"], esc(p["h1"]), esc(p["sub"]))
    h += '<li><a href="/sif-glossary/">SIF glossary</a><p>SIF words in plain language, with examples from live funds.</p></li>'
    h += '</ul><div class="btns"><a class="btn btn-p" href="/funds/">All SIFs with latest NAV</a><a class="btn btn-g" href="/performance/">Monthly ranking</a></div>'
    h += '<p class="disc">%s Owner: %s | ARN-281808.</p>' % (DISC_LEARN, OWNER_NAME)
    return h


def about_inner():
    h = '<h1>About <span class="hgr">SIF</span> Radar</h1><nav class="crumb"><a href="/">SIF Radar</a> › About</nav>'
    h += '<p class="sub">An independent, education-first place to understand every SIF in India.</p>'
    h += ('<h2>What SIF Radar does</h2><p>SIF Radar collects the daily NAV of every Specialised Investment Fund, works out returns and risk, '
          'and ranks each fund against others in its own category every month. It informs. It does not recommend any fund.</p>'
          '<h2>Where the data comes from</h2><ul class="l"><li>Daily NAV: AMFI and the fund houses.</li><li>Industry figures: AMFI monthly SIF report.</li>'
          '<li>Rules: SEBI circulars and SEBI\'s SIF FAQ. See the <a href="/learn/">guides</a>.</li>'
          '<li>The method behind every number is in "How we calculate" on the home page.</li></ul>')
    h += '<h2>About %s</h2>' % esc(COMPANY_NAME)
    h += "".join("<p>%s</p>" % esc(x) for x in COMPANY_BIO)
    h += '<p><strong>Our philosophy:</strong> %s</p>' % esc(PHILOSOPHY)
    h += ('<h2>Founder</h2><p><strong>%s</strong>, Founder and CEO, %s.<br>'
          '<a href="%s" target="_blank" rel="me noopener noreferrer">LinkedIn profile</a></p>' % (AUTHOR, esc(COMPANY_NAME), LINKEDIN))
    h += ('<h2>Owner and contact</h2><p>%s, ARN-281808. AMFI Registered Mutual Fund Distributor &amp; SIF Distributor.</p>'
          '<p>Questions or corrections: use <a href="/feedback/">Feedback and grievances</a>, or '
          '<a href="https://wa.me/919943697216?text=Hi%%2C%%20I%%20was%%20on%%20SIF%%20Radar%%20and%%20would%%20like%%20to%%20talk%%20to%%20someone." '
          'target="_blank" rel="noopener noreferrer">talk to a person on WhatsApp</a>.</p>' % OWNER_NAME)
    h += '<p class="disc">%s</p>' % DISC_LEARN
    return h


def site_ld_block():
    """Organization + WebSite for /home/, and FAQPage built from the visible FAQ already on the home page."""
    src = open(os.path.join(ROOT, "index.src.html"), encoding="utf-8").read()
    faqs = []
    for m in re.finditer(r"<details><summary>(.*?)</summary><p>(.*?)</p></details>", src, flags=re.S):
        q = re.sub(r"<[^>]+>", "", m.group(1)).strip()
        a = re.sub(r"<[^>]+>", "", m.group(2)).strip()
        if q and a:
            faqs.append((q.replace("&amp;", "&"), a.replace("&amp;", "&")))
    org = {"@context": "https://schema.org", "@type": "Organization", "name": "SIF Radar", "legalName": COMPANY_NAME, "founder": {"@type": "Person", "name": AUTHOR, "url": SITE + "/about/"},
           "url": SITE + "/", "logo": SITE + "/icons/icon-512.png",
           "description": "Independent, education-first tracker of every Specialised Investment Fund (SIF) in India: daily NAV, returns and monthly ranking."}
    site = {"@context": "https://schema.org", "@type": "WebSite", "name": "SIF Radar", "url": SITE + "/", "inLanguage": "en-IN",
            "publisher": {"@type": "Organization", "name": "SIF Radar"}}
    return "<!--ld-site-->" + ld(org) + ld(site) + (faq_ld(faqs) if faqs else "") + "<!--/ld-site-->\n", len(faqs)


def inject_home_ld():
    block, n = site_ld_block()
    for path in (os.path.join(ROOT, "index.html"), os.path.join(ROOT, "home", "index.html")):   # / is the real home page; /home/ points to it
        t = open(path, encoding="utf-8").read()
        t = re.sub(r"<!--ld-site-->.*?<!--/ld-site-->\n?", "", t, flags=re.S)
        i = t.index('<meta name="theme-color"')
        open(path, "w", encoding="utf-8").write(t[:i] + block + t[i:])
    return n


FITQ = [("Can I invest less than ₹10 lakh?", "Only if you are an accredited investor. For others the minimum is ₹10 lakh per PAN, and regular mutual fund holdings do not count."),
        ("Does the check tell me which fund to buy?", "No. It compares your four answers with SEBI's published rules. It does not name a fund and it is not a recommendation."),
        ("Are my answers saved?", "No. They stay on the page and are cleared when you close the check.")]


def fit_inner():
    """/is-sif-for-me/: its own page since 23 Dec 2026 (before, it was a copy of the home page). The button opens the four-question check."""
    h = '<h1>Is a <span class="hgr">SIF</span> right for me?</h1><p class="sub">Four short questions, checked against SEBI\'s published SIF rules. Takes about a minute.</p>'
    h += '<nav class="crumb"><a href="/">SIF Radar</a> › Is a SIF right for me?</nav>'
    h += '<div class="btns"><button type="button" class="btn btn-p" data-chat>Start the 4 questions</button></div>'
    h += ('<h2>What we ask, and why</h2><ul class="l">'
          '<li><b>How much can you put in?</b> Below ₹10 lakh per PAN you cannot start, unless you are an accredited investor. Just above it, one withdrawal can take you under the limit.</li>'
          '<li><b>Will you need it within a year?</b> Some strategies let you redeem only on set days, with a notice of up to 15 working days.</li>'
          '<li><b>How long can it stay?</b> Most SIFs are new. There is little record of how they behave over a full market cycle.</li>'
          '<li><b>Are you fine with derivatives and falls?</b> A SIF can use derivatives and limited short positions. These can add to losses.</li></ul>')
    h += ('<h2>Who it may suit</h2><p>SEBI\'s FAQ describes investors who:</p><ul class="l"><li>understand market, liquidity and derivatives risk</li><li>can bear a loss of capital</li><li>accept the redemption terms</li></ul>'
          '<h2>When to think twice</h2><ul class="l"><li>This is your emergency money, or money for a known date soon.</li><li>₹10 lakh would be most of your savings.</li><li>A fall in NAV would make you sell at once.</li></ul><p class="note">The first list is from SEBI\'s FAQ. The second is our own plain reading of the rules.</p>'
          '<h2>Check these in the fund\'s document</h2><ul class="l"><li>How often you can redeem, and the notice period</li><li>Exit load and expenses</li><li>Risk band, from Level 1 to Level 5</li><li>How much the fund can put in derivatives</li></ul>')
    h += '<h2>Questions</h2><div class="fq">' + "".join("<h3>%s</h3><p>%s</p>" % (esc(q), esc(a)) for q, a in FITQ) + "</div>"
    h += '<h2>Next</h2><ul class="l"><li><a href="/learn/sif-minimum-investment-10-lakh/">How the ₹10 lakh rule works</a></li><li><a href="/learn/sif-vs-mutual-fund-pms-aif/">SIF vs mutual fund vs PMS vs AIF</a></li><li><a href="/find-my-sif/">Find My SIF: see strategies that match your answers</a></li></ul>'
    h += '<h2>Source</h2><ul class="l src"><li><a href="%s" target="_blank" rel="noopener noreferrer">%s</a></li></ul><p class="disc">%s</p>' % (SEBI_FAQ[1], esc(SEBI_FAQ[0]), DISC_LEARN)
    return h


def urls():
    return [SITE + "/learn/", SITE + "/about/", SITE + "/how-we-calculate/", SITE + "/privacy/"] + ["%s/learn/%s/" % (SITE, p["slug"]) for p in PAGES]


def main():
    B.CSS = B.CSS + EXTRA_CSS
    shell = B.split_shell()
    for p in PAGES:
        url = "%s/learn/%s/" % (SITE, p["slug"])
        crumbs = B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("Guides", SITE + "/learn/"), (p["h1"], url)])
        write(os.path.join(ROOT, "learn", p["slug"], "index.html"),
              B.put_in_shell(shell, p["title"], p["desc"], url, crumbs + article_ld(p, url) + faq_ld(p["faqs"]), guide_inner(p)))
    url = SITE + "/learn/"
    write(os.path.join(ROOT, "learn", "index.html"),
          B.put_in_shell(shell, "SIF guides: rules, tax, NRI and how to read NAV | SIF Radar",
                         "Plain guides on Specialised Investment Funds in India: what a SIF is, SIF vs mutual fund, PMS and AIF, the Rs 10 lakh minimum, tax, NRIs and how to read NAV.",
                         url, B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("Guides", url)]), hub_learn_inner()))
    url = SITE + "/about/"
    person = ld({"@context": "https://schema.org", "@type": "Person", "name": AUTHOR, "url": url,
                 "jobTitle": "Founder and CEO", "sameAs": [LINKEDIN],
                 "worksFor": {"@type": "Organization", "name": COMPANY_NAME}})
    write(os.path.join(ROOT, "about", "index.html"),
          B.put_in_shell(shell, "About SIF Radar and Deep Pocket Fintech | SIF Radar",
                         "SIF Radar is an independent, education-first tracker of SIFs in India, run by Deep Pocket Fintech. The company, the founder and our data sources.",
                         url, B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("About", url)]) + person, about_inner()))
    # the full method text as its own page, so reports and pictures can point to it
    m = json.load(open(os.path.join(ROOT, "data", "legal.json"), encoding="utf-8"))["method"]["h"]
    url = SITE + "/how-we-calculate/"
    write(os.path.join(ROOT, "how-we-calculate", "index.html"),
          B.put_in_shell(shell, "How we calculate: returns, risk and ranking | SIF Radar",
                         "How SIF Radar works out returns, risk, monthly quartile ranking and consistency for Specialised Investment Funds, with every source and assumption in plain words.",
                         url, B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("How we calculate", url)]),
                         '<h1>How we <span class="hgr">calculate</span></h1><p class="lead">Every formula, source and assumption behind the numbers on SIF Radar, in plain words.</p><div class="calc">' + m.replace("<h4>", "<h2>").replace("</h4>", "</h2>") + "</div>"))
    # the privacy policy as its own page; the footer links to it (the pop-up was removed on 23 Dec 2026)
    pv = json.load(open(os.path.join(ROOT, "data", "legal.json"), encoding="utf-8"))["privacy"]["h"]
    url = SITE + "/privacy/"
    write(os.path.join(ROOT, "privacy", "index.html"),
          B.put_in_shell(shell, "Privacy policy: what we collect and why | SIF Radar",
                         "What SIF Radar collects, what stays on your device, how phone alerts work and how to reach us. You can read the site without giving any personal information.",
                         url, B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("Privacy policy", url)]),
                         '<h1>Privacy <span class="hgr">policy</span></h1><div class="calc">' + pv.replace("<h4>", "<h2>").replace("</h4>", "</h2>") + "</div>"))
    url = SITE + "/is-sif-for-me/"
    write(os.path.join(ROOT, "is-sif-for-me", "index.html"),
          B.put_in_shell(shell, "Is a SIF right for me? A 4-question check | SIF Radar",
                         "Check in a minute if a SIF fits you: amount, when you need the money, time and comfort with risk, tested against SEBI's published SIF rules.",
                         url, B.breadcrumb_ld([("SIF Radar", SITE + "/"), ("Is a SIF right for me?", url)]) + faq_ld(FITQ), fit_inner()))
    n = inject_home_ld()
    print("built %d guides + hub + about; home JSON-LD with %d FAQ items" % (len(PAGES), n))


if __name__ == "__main__":
    main()
