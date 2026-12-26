
(function(){
"use strict";
/* Each page file holds only its own section. The other sections travel in this file (VH, filled by scripts/shell.py) and wait in memory,
   outside the page, until they are opened (viewIn). $, q1 and qa look in the page first and then in the waiting sections. */
var VH={"aum": "<section class=\"view lab\" id=\"v-aum\" hidden><div class=\"fmH lbH\"><div><h2 class=\"t\"><span>SIF industry <span class=\"hgr\">AUM<\/span><\/span><\/h2><p class=\"lead\">How big the SIF industry is, how fast it is growing, and which fund houses manage the money.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><path class=\"s1\" d=\"M90 170c24-22 58-18 84-34 30-16 66-14 92 0 22 8 38 18 54 34z\"/><path class=\"s2\" d=\"M140 170c18-14 46-12 66-22 26-10 56-8 78 4 14 4 26 10 36 18z\"/><path class=\"tb\" d=\"M160 118h22v34h-22zM194 98h22v54h-22zM228 74h22v78h-22zM262 44h22v108h-22z\"/><path class=\"ra\" d=\"M156 92l42-24 32-10 44-34\"/><path class=\"ra\" d=\"M258 22h18v18\"/><path class=\"cn\" d=\"M121 158v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"136\" cy=\"153\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M121 150v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"136\" cy=\"145\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 152v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"147\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 144v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"139\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 136v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"131\" rx=\"15\" ry=\"5\"/><\/svg><\/div><div id=\"aumBox\"><div class=\"empty\">Loading…<\/div><\/div><\/section>", "boards": "<section hidden class=\"view\" id=\"v-boards\">\n    <section class=\"slv\" id=\"slv\" hidden aria-label=\"Since your last visit\"><\/section>\n    <section class=\"land\" aria-label=\"SIF Radar\">\n      <div class=\"lq lq-head\">\n        <div class=\"hero-h\">India’s <span class=\"hgr\">Specialised Investment Fund (SIF)<\/span> Knowledge &amp; Research Platform<\/div>\n        <p class=\"htag\"><span>Learn.<\/span> <span>Analyse.<\/span> <span>Invest.<\/span><\/p>\n        <p class=\"hero-p\">Specialised Investment Funds bring a new dimension to India’s investment landscape, offering access to differentiated investment strategies within a regulated framework. Building on the established mutual fund ecosystem, SIFs open up new possibilities for investors. We help you understand their structures, opportunities and risks, empowering you to explore this evolving investment category with greater clarity. Welcome to a new era of investing!<\/p>\n        <div class=\"cta\"><button type=\"button\" class=\"btn btn-p\" data-jump=\"explore\">Explore SIFs<\/button><button type=\"button\" class=\"btn btn-g\" data-jump=\"learn\">Learn about SIFs<\/button><\/div>\n        <p id=\"asof\" hidden><\/p>\n      <\/div>\n      <div class=\"lq lq-ind\" id=\"ind\"><\/div>\n      <div class=\"lq lq-fom\"><div id=\"topland\"><\/div><\/div>\n      <div class=\"lq lq-news\"><div id=\"newsHome\"><\/div><\/div>\n    <\/section>\n    <section class=\"nfoh\" id=\"nfoHome\" hidden aria-label=\"New fund offers open now\"><\/section>\n    <section class=\"mine\" id=\"mine\" hidden aria-label=\"For you\"><\/section>\n    <section class=\"xplore\" id=\"explore\" aria-label=\"Explore SIFs\"><h2 class=\"t\">Explore <span class=\"hgr\">SIFs<\/span><\/h2><p class=\"lead\">Start with the tool that fits what you want to do.<\/p><div class=\"xgrid\"><button type=\"button\" class=\"xt\" data-go=\"quart\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/><\/svg><b>Ranking<\/b><span>Monthly quartile and consistency ranking of every SIF.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"screen\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5h18M6 12h12M10 19h4\"/><\/svg><b>Screener<\/b><span>Filter by category, fund house, risk and return.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"find\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3\"/><\/svg><b>Find My SIF<\/b><span>Answer seven short questions, see matching strategies.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"short\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><\/svg><b>Compare funds<\/b><span>Put up to three funds side by side.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"mixlab\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"12\" r=\"6\"/><circle cx=\"15\" cy=\"12\" r=\"6\"/><\/svg><b>MIXLAB<\/b><span>Mix two or three SIFs and see the combined result.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"labs\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3\"/><path d=\"M7.5 14h9\"/><\/svg><b>SIF Lab<\/b><span>Fall Cushion, Pain Meter, Fund Personality and more.<\/span><\/button><button type=\"button\" class=\"xt\" data-go=\"news\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 4h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/><\/svg><b>SIF News<\/b><span>Daily items from SEBI, AMFI and trusted news.<\/span><\/button><\/div><\/section>\n    <div class=\"bhead\" id=\"top3\"><h2 class=\"t\">Top 3 and bottom 3 <span class=\"hgr\">funds<\/span> by category<\/h2><div class=\"seg\" role=\"group\" aria-label=\"Return period\" id=\"bPeriods\"><\/div><\/div>\n    <p class=\"note bnote\" id=\"bNote\"><\/p>\n    <div id=\"boards\"><\/div>\n    <section class=\"learn\" id=\"learn\" aria-label=\"Learn about SIFs\">\n      <h2 class=\"t\">Learn about <span class=\"hgr\">SIFs<\/span><\/h2>\n      <p class=\"lead\">A clear, practical guide to Specialised Investment Funds (SIFs), a SEBI-regulated mutual fund product category.<\/p>\n      <div class=\"lch\" role=\"group\" aria-label=\"Topics\"><button type=\"button\" data-lt=\"basics\" aria-pressed=\"true\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14\"/><\/svg>Basics<\/button><button type=\"button\" data-lt=\"elig\" aria-pressed=\"false\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7\"/><\/svg>Eligibility<\/button><button type=\"button\" data-lt=\"cost\" aria-pressed=\"false\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/><\/svg>Costs<\/button><button type=\"button\" data-lt=\"risk\" aria-pressed=\"false\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4L2.5 20h19zM12 10v5M12 17.5v.1\"/><\/svg>Risks<\/button><button type=\"button\" data-lt=\"rule\" aria-pressed=\"false\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18\"/><\/svg>Regulations<\/button><\/div>\n      <div class=\"lqh\" id=\"faq\"><h3 class=\"faqh\">Frequently asked questions<\/h3><button type=\"button\" id=\"faqAll\">Expand all<\/button><\/div>\n      <div class=\"faq\" id=\"faqL\">\n        <div data-lq=\"basics\"><details><summary>What is a SIF?<\/summary><p>A Specialised Investment Fund (SIF) is a SEBI-regulated mutual fund product category that sits between a mutual fund and a PMS or AIF. It can use derivatives and take limited unhedged short positions, which a regular mutual fund does not.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14\"/><\/svg><\/span><\/div>\n        <div data-lq=\"basics\"><details><summary>How is a SIF different from a mutual fund?<\/summary><p>A SIF has a ₹10 lakh minimum, can use derivatives more widely and can hold limited unhedged short positions. A regular mutual fund does not take unhedged short positions. The strategy and the risk are different, so a SIF should not be treated like a mutual fund.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/><\/svg><\/span><\/div>\n        <div data-lq=\"basics\"><details><summary>How does SIF Radar help?<\/summary><p>We collect the daily NAV, work out returns and risk, and rank each fund against others in its own category every month, so you can compare on one page.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1\"/><\/svg><\/span><\/div>\n        <div data-lq=\"basics\"><details><summary>What do Q1 to Q4 mean?<\/summary><p>Each month, funds in the same category are ordered by return. Q1 is the top 25%, Q2 the next 25% (upper middle), Q3 the lower middle and Q4 the bottom 25%. A quartile is relative: a Q1 fund can still have fallen.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/><\/svg><\/span><\/div>\n        <div data-lq=\"basics\"><details><summary>What are the C1 to C4 consistency tags and the Gold and Silver badges?<\/summary><p>The C tag shows the quartile a fund has been in most often across its ranked months. Gold and Silver need 12 or more ranked months and show how often the fund was in Q1. The Performance page explains the method in full.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.5 4.5 3.5 4.8M17 6h3c0 3-1.5 4.5-3.5 4.8M12 14v4M8 20h8\"/><\/svg><\/span><\/div>\n        <div data-lq=\"basics\"><details><summary>Where does the data come from?<\/summary><p>Daily NAV is taken from AMFI and industry figures from AMFI's monthly SIF report. Scheme rules are with SEBI.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18\"/><\/svg><\/span><\/div>\n        <div data-lq=\"elig\" hidden><details><summary>Who can invest, and what is the minimum?<\/summary><p>The minimum is ₹10 lakh per PAN across the strategies of a SIF. Regular mutual fund holdings do not count towards it. Accredited investors are exempt.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7\"/><\/svg><\/span><\/div>\n        <div data-lq=\"elig\" hidden><details><summary>What if my SIF value falls below ₹10 lakh?<\/summary><p>If you drop below ₹10 lakh by your own redemption, you get 30 days to top up or the rest is redeemed. If only the NAV falls, you may stay, but later you can redeem only the whole amount.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z\"/><\/svg><\/span><\/div>\n        <div data-lq=\"cost\" hidden><details><summary>What does it cost to start?<\/summary><p>The minimum ticket is ₹10 lakh. Each fund also has an expense ratio, and some have an exit load. Read the scheme documents before you decide.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/><\/svg><\/span><\/div>\n        <div data-lq=\"cost\" hidden><details><summary>What is the difference between Regular and Direct plans?<\/summary><p>Both invest in the same portfolio. A Direct plan has no distributor commission, so its expenses are lower. A Regular plan is bought through a distributor. SIF Radar ranks the two separately, each against its own plan.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z\"/><\/svg><\/span><\/div>\n        <div data-lq=\"risk\" hidden><details><summary>What are the risks?<\/summary><p>NAV can fall as well as rise. Derivatives and short positions can add to losses. Most SIFs are new, so their record is short and past returns say little about the future.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4L2.5 20h19zM12 10v5M12 17.5v.1\"/><\/svg><\/span><\/div>\n        <div data-lq=\"risk\" hidden><details><summary>Are SIF returns guaranteed?<\/summary><p>No. Returns are not guaranteed and a fund can lose money. Past performance is not indicative of future returns.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z\"/><\/svg><\/span><\/div>\n        <div data-lq=\"rule\" hidden><details><summary>Who regulates SIFs?<\/summary><p>SEBI. SIFs run inside the mutual fund framework, under fund houses that SEBI has approved. AMFI publishes the daily NAV and a monthly SIF report.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18\"/><\/svg><\/span><\/div>\n        <div data-lq=\"rule\" hidden><details><summary>How often can I redeem?<\/summary><p>It depends on the strategy: equity may be daily, hybrid at least twice a week, debt at least weekly. A notice period of up to 15 working days can apply.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/><\/svg><\/span><\/div>\n        <div data-lq=\"rule\" hidden><details><summary>How often is the portfolio disclosed?<\/summary><p>Portfolios are disclosed every alternate month, and each SIF carries one of five risk-band levels.<\/p><\/details><span class=\"lqi\"><svg class=\"i\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/><\/svg><\/span><\/div>\n      <\/div>\n      <div class=\"lrf\"><span class=\"lqi\"><svg class=\"i\" width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18\"/><\/svg><\/span><div><h3>Official references<\/h3><p>Read the detailed rules and updates from the regulators.<\/p><div class=\"lrb\"><a href=\"https://www.sebi.gov.in/sebi_data/faqfiles/sep-2026/1790074512985.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">SEBI SIF FAQ ↗<\/a><a href=\"https://www.amfiindia.com/sif/sif-monthly\" target=\"_blank\" rel=\"noopener noreferrer\">AMFI SIF monthly report ↗<\/a><a href=\"/learn/\">SIF Radar guides →<\/a><\/div><\/div><\/div>\n      <p class=\"note\">SIF Radar is an information tool, not a recommendation. Consult your Personal Finance Professional (PFP) before taking a decision.<\/p>\n    <\/section>\n  <\/section>", "cush": "<section class=\"view lab\" id=\"v-cush\" hidden><div class=\"fmH lbH\"><div><h2 class=\"t\"><span>Fall <span class=\"hgr\">Cushion<\/span><\/span><\/h2><p class=\"lead\">How much did each SIF fall on the days the Nifty 500 fell? A strong cushion means it fell far less.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><path class=\"s1\" d=\"M90 170c24-22 58-18 84-34 30-16 66-14 92 0 22 8 38 18 54 34z\"/><path class=\"s2\" d=\"M140 170c18-14 46-12 66-22 26-10 56-8 78 4 14 4 26 10 36 18z\"/><path class=\"rl\" d=\"M150 22l22 14 14-8 24 26 12-6 14 20\"/><path class=\"ml\" d=\"M226 40v16M250 30v18M274 42v14\"/><circle class=\"yl\" cx=\"250\" cy=\"82\" r=\"21\"/><path class=\"ik\" d=\"M242 77v3M258 77v3M242 90q8 6 16 0\"/><path class=\"tb\" d=\"M176 120q-10 0-8 12 2 8-2 16 2 10 14 8 70 8 136 0 12 2 12-8-4-8-2-16 2-12-8-12-74-10-142 0z\"/><path class=\"tw\" d=\"M196 118q54 26 108-1l0 4q-54 28-108 2z\"/><path class=\"ln\" d=\"M176 138q-3 8 0 14M314 136q-3 8 0 14\"/><\/svg><\/div><div class=\"hw3\"><b>How to use this page<\/b><ol><li>Choose a category and a style of management.<\/li><li>Read the score, 0 to 100. 70 or more is strong, 40 to 69 is moderate, under 40 is weak.<\/li><li>Tap a fund for its full page, or add it to Compare.<\/li><\/ol><\/div><div id=\"cushBox\"><\/div><\/section>", "feedback": "<section class=\"view\" id=\"v-feedback\" hidden><h2 class=\"t\"><span class=\"hgr\">Feedback<\/span> and suggestions<\/h2><p class=\"lead\">Found something wrong, confusing or missing? Tell us. Every message reaches our inbox and is read by a person.<\/p><div id=\"fbBox\"><\/div><\/section>", "find": "<section class=\"view lab\" id=\"v-find\" hidden>\n    \n    <div class=\"fmH\"><div><h2 class=\"t\">Find My <span class=\"hgr\">SIF<\/span><\/h2><p class=\"lead\">Answer seven short questions and see which SIF strategies fit your style.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><defs><linearGradient id=\"fmB\" x1=\"1\" x2=\"0\"><stop offset=\"0\" stop-color=\"#ffe9a8\" stop-opacity=\".95\"/><stop offset=\"1\" stop-color=\"#ffe9a8\" stop-opacity=\"0\"/><\/linearGradient><\/defs><path fill=\"url(#fmB)\" d=\"M236 47L20 8v62z\"/><path class=\"s1\" d=\"M120 170c20-24 52-20 74-38 26-14 60-14 84 2 18 8 30 16 42 36z\"/><path class=\"s2\" d=\"M170 170c10-14 32-14 46-26 22-10 44-6 60 6 14 6 24 12 30 20z\"/><path class=\"tw\" d=\"M228 62h32l8 88h-48z\"/><path class=\"tb\" d=\"M226 84h36l2 20h-40zM223 122h43l2 16h-47z\"/><rect class=\"tb\" x=\"224\" y=\"56\" width=\"40\" height=\"7\" rx=\"2\"/><rect x=\"232\" y=\"38\" width=\"24\" height=\"18\" fill=\"#ffd964\"/><path class=\"tb\" d=\"M228 38h32l-16-16zM243 14h2v9h-2zM231 38h2v18h-2zM255 38h2v18h-2zM243 38h2v18h-2z\"/><\/svg><\/div><div class=\"hw3\"><b>How to use this page<\/b><ol><li>Pick one answer for each question. There are no right or wrong answers.<\/li><li>Seven questions are enough. Two more are optional.<\/li><li>See the strategies that fit, closest to your answers first, and filter them by category or style.<\/li><\/ol><\/div>\n    <div id=\"fndq\"><\/div>\n    <div id=\"fndr\"><\/div>\n  <\/section>", "houses": "<section class=\"view\" id=\"v-houses\" hidden><h2 class=\"t\" id=\"gpT-house\"><\/h2><div class=\"gpb\" id=\"gpB-house\"><div class=\"empty\">Loading…<\/div><\/div><\/section>", "labs": "<section class=\"view lab\" id=\"v-labs\" hidden><h2 class=\"t lbh\"><i><\/i><svg class=\"i\" width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M7.5 14h9\"/><\/svg><span><span class=\"hgr\">SIF<\/span> Lab<\/span><i><\/i><\/h2><p class=\"lead lbl\">Six tools that turn past NAV data into plain words. Pick one to start. Everything here is built on past data, not a prediction or a recommendation.<\/p><div id=\"labsBox\"><\/div><\/section>", "news": "<section class=\"view\" id=\"v-news\" hidden><h2 class=\"t\"><span class=\"hgr\">SIF<\/span> news archive<\/h2><p class=\"lead\">The top 5 items are added each morning from SEBI circulars, AMFI data and trusted news. Each item links to its reference page.<\/p><div id=\"newsAll\"><\/div><\/section>", "nfo": "<section class=\"view\" id=\"v-nfo\" hidden><h2 class=\"t\">SIF <span class=\"hgr\">NFO<\/span> list: new fund offers<\/h2><p class=\"lead\">An NFO is the first period in which a new scheme can be subscribed. Tap a scheme to open its fund house website. Nothing here is a recommendation; read the scheme document before you decide.<\/p><div id=\"nfoList\"><div class=\"empty\">Loading…<\/div><\/div><p class=\"note\" id=\"nfoNote\"><\/p><\/section>", "pain": "<section class=\"view lab\" id=\"v-pain\" hidden><div class=\"fmH lbH\"><div><h2 class=\"t\"><span>₹10 lakh <span class=\"hgr\">Pain<\/span> Meter<\/span><\/h2><p class=\"lead\">Put the minimum ₹10 lakh in on day one. This is the worst dip you would have sat through.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><path class=\"s1\" d=\"M90 170c24-22 58-18 84-34 30-16 66-14 92 0 22 8 38 18 54 34z\"/><path class=\"s2\" d=\"M140 170c18-14 46-12 66-22 26-10 56-8 78 4 14 4 26 10 36 18z\"/><path class=\"g1\" d=\"M166 126a62 62 0 0 1 31-53.7\"/><path class=\"g2\" d=\"M203 69a62 62 0 0 1 50 0\"/><path class=\"g3\" d=\"M259 72.3a62 62 0 0 1 31 53.7\"/><path class=\"nd\" d=\"M228 126l34-34\"/><circle class=\"tb\" cx=\"228\" cy=\"126\" r=\"9\"/><circle class=\"yl\" cx=\"292\" cy=\"38\" r=\"21\"/><path class=\"ik\" d=\"M284 33v3M300 33v3M284 48q8-6 16 0\"/><path class=\"bn\" d=\"M276 22l16 10M280 32l8-12\"/><\/svg><\/div><div class=\"hw3\"><b>How to use this page<\/b><ol><li>Choose a category and a style of management.<\/li><li>See the worst dip in rupees, and the lowest value on the way.<\/li><li>Check if the fund came back to its old high, and how long it took.<\/li><\/ol><\/div><div id=\"painBox\"><\/div><\/section>", "persona": "<section class=\"view lab\" id=\"v-persona\" hidden><div class=\"fmH lbH\"><div><h2 class=\"t\"><span>Fund <span class=\"hgr\">Personality<\/span><\/span><\/h2><p class=\"lead\">One plain line for each SIF: how bumpy it is, how it behaves in a fall, and how closely it follows the market.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><path class=\"s1\" d=\"M90 170c24-22 58-18 84-34 30-16 66-14 92 0 22 8 38 18 54 34z\"/><path class=\"s2\" d=\"M140 170c18-14 46-12 66-22 26-10 56-8 78 4 14 4 26 10 36 18z\"/><circle class=\"yl\" cx=\"170\" cy=\"72\" r=\"21\"/><path class=\"ik\" d=\"M162 67v3M178 67v3M162 79q8 6 16 0\"/><circle class=\"yl\" cx=\"232\" cy=\"58\" r=\"21\"/><path class=\"ik\" d=\"M224 53v3M240 53v3M225 66h14\"/><circle class=\"yl\" cx=\"292\" cy=\"72\" r=\"21\"/><path class=\"ik\" d=\"M284 67v3M300 67v3M284 81q8-6 16 0\"/><path class=\"ra\" d=\"M150 112h40\"/><path class=\"ra y2\" d=\"M212 104q5-9 10 0t10 0 10 0 10 0\"/><path class=\"rl\" d=\"M270 114l8-14 8 20 8-24 8 22 8-12\"/><\/svg><\/div><div class=\"hw3\"><b>How to use this page<\/b><ol><li>Choose a category and a style of management.<\/li><li>Tap a dot on the map. Further right is more return, lower down is a smoother ride.<\/li><li>Read the one-line profile of each fund below the map.<\/li><\/ol><\/div><div id=\"perF\"><\/div><div id=\"scatBox\"><\/div><h3 class=\"perH\">Profiles, fund by fund<\/h3><p class=\"lead\">Swings are compared only with other funds of the same category.<\/p><div id=\"personaBox\"><\/div><\/section>", "quart": "<section class=\"view\" id=\"v-quart\" hidden>\n    <h2 class=\"t\">SIF <span class=\"hgr\">performance<\/span> and monthly ranking<\/h2>\n    <p class=\"lead\">How every SIF has done against the others in its own category. Filter by return first, then see consistency, month by month and period ranks.<\/p>\n    <section class=\"pfx\" id=\"pfx\" aria-label=\"Filter funds by return\">\n    <h2 class=\"t\">Filter funds by <span class=\"hgr\">return<\/span><\/h2>\n    <p class=\"lead\">Combine any of the four filters. Every return period stays in view. Sort by any of them, highest or lowest first.<\/p>\n    <div class=\"s2\"><div class=\"s2h\"><b>Filters<\/b><button type=\"button\" id=\"pfReset\" hidden>Reset all<\/button><\/div>\n      <div class=\"s2g\"><label>Category<select data-pf=\"cat\"><option value=\"\">All categories<\/option><\/select><\/label><label>Style of management<select data-pf=\"sty\"><option value=\"\">All styles<\/option><\/select><\/label><label>Consistency<select data-pf=\"con\"><option value=\"\">All levels<\/option><\/select><\/label><label>Volatility<select data-pf=\"vol\"><option value=\"\">All levels<\/option><\/select><\/label><\/div><\/div>\n    <div class=\"pfb\"><span class=\"pfs\">Sort by return<\/span><div class=\"seg\" role=\"group\" aria-label=\"Sort by return period\" id=\"pfPer\"><\/div><button type=\"button\" class=\"btn pfd\" id=\"pfDir\"><\/button><\/div>\n    <p class=\"pfn\" id=\"pfSum\" aria-live=\"polite\"><\/p>\n    <div id=\"pfList\"><\/div>\n    <p class=\"note\">Returns are in %. Up to 1 year they are total returns, 2 and 3 years are yearly rates. A dash means the fund is newer than that period. The number beside each choice shows how many funds match with your other filters. Volatility is the yearly size of daily NAV moves since the fund started: low is under 5%, medium 5% to under 10%, high 10% or more. Consistency needs 3 ranked months. Past returns do not indicate future returns.<\/p>\n    <\/section>\n    <section class=\"ldr\" id=\"lead\" aria-label=\"Consistency leaderboard\"><\/section>\n    <h2 class=\"t\"><span class=\"hgr\">Ranking<\/span> month by month<\/h2>\n    <p class=\"lead\">Each cell shows the quartile for a completed calendar month (month-end NAV to previous month-end NAV). Regular and Direct Growth plans are ranked separately, each against its own plan. Click any column heading to sort. \"Top half\" counts months in Q1 or Q2.<\/p>\n    <div id=\"monthly\"><div class=\"empty\">Open this view to load monthly history.<\/div><\/div>\n    <h2 class=\"t\" style=\"margin-top:28px\"><span class=\"hgr\">Fund<\/span> ranking by period<\/h2>\n    <p class=\"lead\">Each fund is ranked against the others in its own category on its return for the period you pick. Q1 is the top 25%, Q2 the next 25%, then Q3 and Q4. A category needs at least 4 funds to be split into quartiles.<\/p>\n    <div class=\"seg\" role=\"group\" aria-label=\"Return period\" id=\"qPeriods\"><\/div>\n    <div class=\"legend\"><span class=\"qb\" data-q=\"1\">Top 25% (Q1)<\/span><span class=\"qb\" data-q=\"2\">Upper middle (Q2)<\/span><span class=\"qb\" data-q=\"3\">Lower middle (Q3)<\/span><span class=\"qb\" data-q=\"4\">Bottom 25% (Q4)<\/span><\/div>\n    <div class=\"rail\" id=\"bells\" tabindex=\"0\" aria-label=\"Categories, swipe sideways\"><\/div>\n    <div class=\"tip\" id=\"bellTip\"><\/div>\n    <h2 class=\"t\" style=\"margin-top:28px\">How the <span class=\"hgr\">ranking<\/span> and the consistency badges work<\/h2>\n    <div class=\"rat\">\n      <div class=\"card\"><h3>Monthly quartile (Q1 to Q4)<\/h3><p>Every Growth fund is compared only with funds in its own category and plan. Its return for the completed month decides the quartile: Q1 is the best 25%, Q4 the weakest 25%. Quartiles need at least 4 funds in the category. Regular and Direct are ranked separately.<\/p><\/div>\n      <div class=\"card\"><h3>Consistency: C1 to C4<\/h3><p>The C tag is the quartile a fund has been in most often across its ranked months (C1 mostly Q1 ... C4 mostly Q4). A fund needs 3 ranked months to get one. If two quartiles tie, the one closer to the fund's average is used. A 0 to 100 score sits behind it (Q1 = 4 points ... Q4 = 1) and it is weighted by record length: every fund starts with 3 neutral months, so 14 months in Q1 scores higher than 4 months in Q1.<\/p><\/div>\n      <div class=\"card\"><h3>Gold and Silver<\/h3><p>Only for funds with <b>12 or more ranked months<\/b>. <b>Gold<\/b>: in Q1 for more than 66.5% of the months. <b>Silver<\/b>: in Q1 for 33.33% to 66.5% of the months. Below 33.3%: no medal. Gold and Silver come on top of the C tag and show as a coloured border around the fund wherever it appears. Funds with less than 12 months carry only C1 to C4.<\/p><\/div>\n      <div class=\"card\"><h3>Read it carefully<\/h3><p>A quartile is relative: a Q1 fund can still have fallen. In small categories (4 to 14 funds) a quartile is a rough guide, not a statistical result. Past returns do not indicate future returns. Consult your Personal Finance Professional (PFP) before taking a decision.<\/p><\/div>\n    <\/div>\n  <\/section>", "screen": "<section class=\"view\" id=\"v-screen\" hidden>\n    <h2 class=\"t\"><span class=\"hgr\">SIF<\/span> Screener<\/h2>\n    <p class=\"lead\">Find and filter SIF strategies based on your criteria.<\/p>\n    <div id=\"sfBack\" hidden><\/div>\n    <div class=\"scs\"><label class=\"scsq\"><svg class=\"i\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M20 20l-4.8-4.8\"/><\/svg><input type=\"search\" id=\"fQ\" placeholder=\"Search a fund, fund house or stock\" aria-label=\"Search funds\"><\/label><\/div>\n    <div class=\"s2\" id=\"s2\"><div class=\"s2h\"><b>Filters<\/b><button type=\"button\" id=\"sfClear\" disabled>Reset all<\/button><\/div>\n      <div class=\"s2g\"><label>Category<select id=\"s2Cat\"><option value=\"\">All categories<\/option><\/select><\/label><label>Risk band (AMC)<select id=\"s2Band\"><option value=\"\">All risk bands<\/option><option>Level 1<\/option><option>Level 2<\/option><option>Level 3<\/option><option>Level 4<\/option><option>Level 5<\/option><\/select><\/label><label>Return period<select id=\"s2Per\"><option value=\"r2\">1 month<\/option><option value=\"r3\" selected>3 months<\/option><option value=\"r4\">6 months<\/option><option value=\"r5\">12 months<\/option><option value=\"since\">Since start<\/option><\/select><\/label><label>Fund type (style)<select id=\"s2Sty\"><option value=\"\">All types<\/option><\/select><\/label><\/div>\n      <div class=\"s2a\"><button type=\"button\" class=\"btn btn-p\" id=\"s2Go\">Apply filters<\/button><button type=\"button\" id=\"sfOpen\" aria-expanded=\"false\" aria-controls=\"sflt\"><span>More filters<\/span><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1\"/><circle cx=\"15\" cy=\"6\" r=\"2.5\"/><circle cx=\"9\" cy=\"12\" r=\"2.5\"/><circle cx=\"17\" cy=\"18\" r=\"2.5\"/><\/svg><\/button><\/div><\/div>\n    <div class=\"sflt\" id=\"sflt\" data-tab=\"all\">\n      <div class=\"sf-h\"><b>Filters<\/b><button type=\"button\" id=\"sfDone\" class=\"btn\">Done<\/button><\/div>\n      <div class=\"sfsel\">\n      <label hidden>Category<select id=\"fCat\" aria-label=\"Category\"><option value=\"\">All categories<\/option><\/select><\/label>\n      <label hidden>Style of management<select id=\"fStyle\" data-f=\"style\" aria-label=\"Style of management\"><option value=\"\">All styles<\/option><\/select><\/label>\n      <label data-p=\"hi prof\">Fund house<select id=\"fHouse\" data-f=\"house\" aria-label=\"Fund house\"><option value=\"\">All fund houses<\/option><\/select><\/label>\n      <label data-p=\"hi cons\">3M rank<select data-f=\"q\" aria-label=\"3 month rank in category\"><option value=\"\">Any<\/option><option value=\"1\">Top 25% (Q1)<\/option><option value=\"2\">Upper middle (Q2)<\/option><option value=\"3\">Lower middle (Q3)<\/option><option value=\"4\">Bottom 25% (Q4)<\/option><\/select><\/label>\n      <label data-p=\"cons\">Consistency<select data-f=\"c\" aria-label=\"Consistency\"><option value=\"\">Any<\/option><option value=\"medal\">Gold or Silver badge<\/option><option value=\"gold\">Gold badge<\/option><option value=\"silver\">Silver badge<\/option><option value=\"1\">C1<\/option><option value=\"2\">C2<\/option><option value=\"3\">C3<\/option><option value=\"4\">C4<\/option><option value=\"none\">Not rated yet<\/option><\/select><\/label>\n      <label data-p=\"prof\">Track record<select data-f=\"age\" aria-label=\"Track record\"><option value=\"\">Any<\/option><option value=\"new\">Under 3 months<\/option><option value=\"mid\">3 to 12 months<\/option><option value=\"old\">1 year or more<\/option><\/select><\/label>\n      <\/div>\n      <div class=\"sfp sfq\" data-p=\"hi\" id=\"sfQuick\"><label class=\"sfk\"><input type=\"checkbox\" data-quick=\"c:medal\">Gold or Silver badge<\/label><label class=\"sfk\"><input type=\"checkbox\" data-quick=\"q:1\">Top 25% (Q1) in 3 months<\/label><label class=\"sfk\"><input type=\"checkbox\" data-quick=\"age:old\">1 year or more of record<\/label><\/div>\n      <div class=\"sfp\" data-p=\"perf\" id=\"sfRgP\"><\/div>\n      <div class=\"sfp\" data-p=\"risk\" id=\"sfRgR\"><\/div>\n      <div class=\"sf-f\"><button type=\"button\" id=\"sfClr2\" class=\"btn\">Clear all<\/button><button type=\"button\" id=\"sfShow\" class=\"btn sfgo\">Show funds<\/button><\/div>\n    <\/div>\n    <div class=\"sctabs\" id=\"sfTabs\" role=\"tablist\" aria-label=\"Screener view\"><button type=\"button\" role=\"tab\" data-st=\"all\" aria-selected=\"true\">All funds<\/button><button type=\"button\" role=\"tab\" data-st=\"top\" aria-selected=\"false\">Top ranked<\/button><button type=\"button\" role=\"tab\" data-st=\"best\" aria-selected=\"false\">Highest returns<\/button><button type=\"button\" role=\"tab\" data-st=\"cons\" aria-selected=\"false\">Consistent<\/button><\/div>\n    <p class=\"note s2t\" id=\"s2Note\" hidden><\/p>\n    <div class=\"sfn\"><span id=\"sfCount\" aria-live=\"polite\"><\/span><label class=\"s2s\">Sort by: <select id=\"s2Sort\"><option value=\"r2\">1M return<\/option><option value=\"r3\" selected>3M return<\/option><option value=\"r4\">6M return<\/option><option value=\"r5\">12M return<\/option><option value=\"since\">Since start<\/option><option value=\"cons\">Score<\/option><option value=\"dd\">Smallest fall<\/option><option value=\"vol\">Least bumpy<\/option><option value=\"name\">Name<\/option><\/select><\/label><\/div>\n    <div class=\"scroll s2w\"><table id=\"tbl\"><\/table><\/div>\n    <div class=\"s2b\"><button type=\"button\" id=\"sfCols\" class=\"btn\">Show all columns<\/button><\/div>\n    <p class=\"note\">Score is the consistency score, 0 to 100: how steadily a fund has ranked inside its own category. It is a record of the past, not a rating or a recommendation. A dash means there is not enough history yet.<\/p>\n  <\/section>", "short": "<section class=\"view\" id=\"v-short\" hidden><h2 class=\"t\">Compare <span class=\"hgr\">funds<\/span><\/h2><p class=\"lead\">Compare up to 3 funds side by side on every parameter and take the questions to your Personal Finance Professional.<\/p><div id=\"shortBox\"><\/div><\/section>", "strats": "<section class=\"view\" id=\"v-strats\" hidden><h2 class=\"t\" id=\"gpT-strat\"><\/h2><div class=\"gpb\" id=\"gpB-strat\"><div class=\"empty\">Loading…<\/div><\/div><\/section>", "whatif": "<section class=\"view lab\" id=\"v-whatif\" hidden><div class=\"fmH lbH\"><div><h2 class=\"t\"><span>What <span class=\"hgr\">if<\/span> I had invested?<\/span><\/h2><p class=\"lead\">Pick a past start date and see what your money would be worth today, rough patches included.<\/p><\/div><svg class=\"fmA\" viewBox=\"0 0 320 170\" preserveAspectRatio=\"xMaxYMax meet\" aria-hidden=\"true\"><path class=\"s1\" d=\"M90 170c24-22 58-18 84-34 30-16 66-14 92 0 22 8 38 18 54 34z\"/><path class=\"s2\" d=\"M140 170c18-14 46-12 66-22 26-10 56-8 78 4 14 4 26 10 36 18z\"/><path class=\"ra\" d=\"M172 92a48 48 0 1 0 14-42\"/><path class=\"ra\" d=\"M184 30v22h22\"/><circle class=\"tw\" cx=\"219\" cy=\"86\" r=\"34\"/><path class=\"ik\" d=\"M219 64v22l14 9M219 57v3M219 112v3M190 86h3M245 86h3\"/><path class=\"cn\" d=\"M263 152v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"278\" cy=\"147\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M263 144v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"278\" cy=\"139\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 146v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"141\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 138v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"133\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 130v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"125\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 122v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"117\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M291 114v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"306\" cy=\"109\" rx=\"15\" ry=\"5\"/><path class=\"cn\" d=\"M135 158v-5a15 5 0 0 1 30 0v5a15 5 0 0 1-30 0z\"/><ellipse class=\"ct\" cx=\"150\" cy=\"153\" rx=\"15\" ry=\"5\"/><\/svg><\/div><div class=\"hw3\"><b>How to use this page<\/b><ol><li>Narrow the list by category and style, then choose a fund.<\/li><li>Enter an amount and when you invested.<\/li><li>Tap Show me to see the value today, the worst dip and the graph.<\/li><\/ol><\/div><div id=\"wfc\"><\/div><div id=\"wfOut\"><\/div><\/section>"},OFF={};
(function(){for(var k in VH){if(document.getElementById("v-"+k))continue;var p=document.createElement("template");p.innerHTML=VH[k];OFF[k]=p.content}})();
var $=function(i){var e=document.getElementById(i);if(e)return e;for(var k in OFF)if(e=OFF[k].getElementById(i))return e;return null};
function q1(s){var e=document.querySelector(s);if(e)return e;for(var k in OFF)if(e=OFF[k].querySelector(s))return e;return null}
function qa(s){var a=[].slice.call(document.querySelectorAll(s));for(var k in OFF)a.push.apply(a,OFF[k].querySelectorAll(s));return a}
/* steady drawing (25 Dec 2026): put() writes HTML only when it differs from what is already there, so nothing blinks. The nightly build (scripts/prerender.mjs) writes the same HTML into the page file with its hash in data-h; when it still matches, it stays untouched. */
function hs36(x){var h=5381,i=x.length;while(i)h=(h*33)^x.charCodeAt(--i);return (h>>>0).toString(36)}
function put(el,h){if(!el||el._h===h&&el.firstChild)return false;var k=el.getAttribute&&el.getAttribute("data-h");if(k){el.removeAttribute("data-h");if(k===hs36(h)){el._h=h;return false}}el.innerHTML=h;el._h=h;return true}
function capT(p,ms){return Promise.race([p,new Promise(function(f){setTimeout(f,ms)})])}
function viewIn(t){var f=OFF[t];if(!f)return;delete OFF[t];document.querySelector("main").appendChild(f)}
var BASE=/^\/sifradar(\/|$)/.test(location.pathname)?"/sifradar":"";   // lets the site also run on dp-crm.github.io/sifradar until the own domain is live
[].forEach.call(qa('img[src^="/img/"]'),function(i){i.setAttribute("src",BASE+i.getAttribute("src"))});
var DATA_URL="";   // optional live fallback: the Apps Script web app address from WebData.gs (leave empty to use only the nightly files)
var ROUTES={boards:"home",quart:"performance",screen:"screener",labs:"sif-labs",cush:"fall-cushion",pain:"pain-meter",persona:"fund-personality",find:"find-my-sif",news:"sif-news",nfo:"nfo",whatif:"what-if",short:"compare",feedback:"feedback",strats:"live-strategies",houses:"fund-houses",aum:"industry-aum"};
var SERVER="Google Sheets", TOOL="get_values";
var RET_ID="193cT1P9bg1rv70ONBxy5xRQXVB4E6WO47K_90iPUpro", NAV_ID="1A-a4U-2jkGkz401GorDFONWiBrrKMS6BGUcRSMqZVYg";
var PERIODS=[["1 Day",7],["1 Week",8],["1 Month",9],["3 Month",10],["6 Month",11],["12 Month",12],["2 Year (CAGR)",13],["3 Year (CAGR)",14],["4 Year (CAGR)",15],["5 Year (CAGR)",16]];
var QP=[1,2,3,4,5]; // period indexes offered for quartiles
var CATS=[["Ex-Top 100",/ex-top 100/i],["Equity Long-Short",/equity long-short/i],["Hybrid",/hybrid long-short/i],["Active Asset Allocator",/asset allocator/i],["Sector Rotation",/sector rotation/i]];
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var S={rows:[],risk:{},tab:"boards",short:[],rd:{},mode:"top",plan:"Regular",qp:2,loadedAt:null,mcp:null,monthly:null,monthlyBusy:false,tags:{},regByKey:{},sort:{k:"r3",d:-1},fCat:"",fQ:"",f:{},par:null,parMeta:null};

function num(v){if(v===""||v==null)return null;var n=parseFloat(String(v).replace(/[,%]/g,""));return isNaN(n)?null:n}
function pd(s){var m=/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec(String(s||"").trim());if(!m)return null;var mi=MON.findIndex(function(x){return x.toLowerCase()===m[2].toLowerCase()});return mi<0?null:new Date(Date.UTC(+m[3],mi,+m[1]))}
function fmtPct(n){return n==null?"–":(n>0?"+":"")+n.toFixed(2)+"%"}
function f2(n){return n==null?"–":n.toFixed(2)}
function cls(n){return n==null?"":n>0?"pos":n<0?"neg":""}
var DIMS={"radar-wave": [245, 300], "telescope": [180, 164], "tip": [180, 173], "magnify-card": [180, 153], "sapling-growth": [158, 160], "no-results": [132, 170], "empty-box": [170, 143], "hourglass": [150, 128], "sprout": [115, 130], "loading": [134, 150], "error": [144, 170]};
function emp(n,msg){var d=DIMS[n]||[72,72];return "<div class=\"emp\"><img src=\""+BASE+"/img/"+n+".webp\" width=\""+d[0]+"\" height=\""+d[1]+"\" alt=\"\" loading=\"lazy\" decoding=\"async\" onerror=\"this.remove()\"><div>"+msg+"</div></div>"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function catOf(c){for(var i=0;i<CATS.length;i++)if(CATS[i][1].test(c))return CATS[i][0];return null}
function planOf(n){return /direct/i.test(n)?"Direct":"Regular"}
/* Regular and Direct twins (19 Dec 2026): a fund is picked once; the plan switch decides which of its two schemes is shown. Compare and Saved never hold both plans of a fund. */
function pkOf(n){return String(n).toLowerCase().replace(/direct|regular|plan|growth|option/g,"").replace(/[^a-z0-9]+/g,"")}
function twinMap(){if(S._twR===S.rows)return S._tw;var m={},by={};S.rows.forEach(function(r){by[r.id]=r;if(!r.growth)return;var k=pkOf(r.name);(m[k]=m[k]||{})[r.plan]=r.id});S._tw={m:m,by:by};S._twR=S.rows;return S._tw}
function inPlan(id){var t=twinMap(),r=t.by[id];if(!r||!r.growth)return id;var o=t.m[pkOf(r.name)];return (o&&o[S.plan])||id}
function uniqIds(a){var o={};return a.filter(function(x){if(o[x])return false;o[x]=1;return true})}
function syncSel(){if(!S.rows||!S.rows.length)return;
  var a=uniqIds((S.short||[]).map(inPlan));if(a.join()!==(S.short||[]).join()){S.short=a;try{saveShort()}catch(e){}}
  var v=svGet(),b=uniqIds(v.map(inPlan));if(b.join()!==v.join()){svSet(b);try{svSync()}catch(e){}}
  var c=$("bnCmpN");if(c)c.textContent=S.short.length||""}
(function(){var p=null;try{var q=new URLSearchParams(location.search).get("plan");p=q?(/^d/i.test(q)?"Direct":"Regular"):localStorage.getItem("sifPlan")}catch(e){}if(p==="Direct")S.plan="Direct"})();
function isGrowth(n){return /growth/i.test(n)&&!/idcw|dividend/i.test(n)}
function shortName(n){return n.replace(/\s*-\s*(Regular|Direct) Plan\s*-\s*Growth.*/i,"").replace(/\s*-?\s*(Regular|Direct)\s*-?\s*Growth.*/i,"").replace(/\s+/g," ").trim()}
/* plain words, glossary, one-line summary, stale-NAV chip */
var QW={1:"Top 25% (Q1)",2:"Upper middle (Q2)",3:"Lower middle (Q3)",4:"Bottom 25% (Q4)"};
var GL={
 mine:["Saved fund boxes","","1D is the one-day change in NAV. Q is the latest monthly quartile: Q1 is the top 25% of its category, Q4 the bottom 25%. C is consistency: C1 means mostly Q1 over its ranked months, C4 mostly Q4. AUM is the fund's total assets; it comes from the monthly factsheet and is not loaded yet. Risk is the yearly ups and downs of the NAV (standard deviation): green is at or below the middle of its category, red is above it. It is a comparison, not a safety rating."],
 q:["Rank in its category","Quartile (Q1 to Q4)","Funds of the same kind are lined up and split into four equal groups. Top 25% means it did better than three out of every four similar funds."],
 vol:["How bumpy","Volatility","How much the daily NAV jumps around, shown per year. A bigger number means a rougher ride."],
 dd:["Worst fall","Max drawdown","The biggest drop from a high point to the lowest point after it. If it shows -3%, at some stage your money was 3% below its earlier peak."],
 best:["Best day","Best day","The biggest one-day gain so far."],
 worst:["Worst day","Worst day","The biggest one-day loss so far."],
 psd:["Ups and downs, 6M","Standard deviation","How widely the daily returns swing around their average over the last 6 months, shown per year."],
 pdd:["Fall bumpiness, 6M","Downside deviation","Like bumpiness, but it counts only the falling days."],
 pso:["Reward for fall risk, 6M","Sortino ratio","Return earned for each unit of risk on the falling days. Higher is better."],
 psh:["Reward for bumpiness, 6M","Sharpe ratio","Return earned above a bank-deposit-like rate, for each unit of bumpiness. Higher is better."],
 cons:["Steadiness","Consistency (C1 to C4)","How often the fund stays in the top group month after month. C1 means it is mostly in the top 25%."],
 since:["Since start","Since first NAV","Return from the fund's very first NAV to the latest one."]
};
function gq(k){var g=GL[k];return g?'<span class="qm" role="button" tabindex="0" data-g="'+k+'" aria-label="What does '+g[0]+' mean?">?</span>':""}
function gl(k){var g=GL[k];return g?esc(g[0])+gq(k):""}
function navT(r){var d=pd(r&&r.navDate);return d?+d:null}
function latestNavT(){var n=S.rows?S.rows.length:0;if(S._lnN===n&&S._lnT!=null)return S._lnT;var m=0;(S.rows||[]).forEach(function(r){var t=navT(r);if(t&&t>m)m=t});S._lnN=n;S._lnT=m||null;return S._lnT}
function staleChip(r){var t=navT(r),L=latestNavT();if(!t||!L||t>=L)return "";var d=new Date(t);return '<span class="stale" title="The latest NAV we have for this fund is '+esc(r.navDate)+'. A newer NAV has not been published for it yet.">NAV '+d.getDate()+' '+MON[d.getMonth()]+'</span>'}
function waFund(r){return "https://wa.me/"+WM_WA+"?text="+encodeURIComponent("Hi, I saw "+shortName(r.name)+" on SIF Radar and would like to talk to someone about it.")}
function shareBtn(r){var u=fundUrl(r);var t=shortName(r.name)+" on SIF Radar: returns, risk and rank in its category. Past returns do not guarantee future returns.\n"+u;return '<a class="btn btn-g shb" data-share="'+esc(r.id)+'" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(t)+'">Share on WhatsApp</a>'}
/* short, crisp summary for WhatsApp and email */
/* ---------- NFO (new fund offers), 17 Dec 2026: data/nfo.json is built from the factsheet master sheet (rows that have no SIF ID yet) ---------- */
async function loadNfo(){if(S.nfo)return S.nfo;try{var r=await fetch(BASE+"/data/nfo.json",{cache:"no-cache"});if(!r.ok)return null;var j=await r.json();S.nfo=j.nfos||[];S.nfoMeta=j}catch(e){}return S.nfo||null}
function nfoToday(){return new Date(Date.now()+19800000).toISOString().slice(0,10)}
var NFO_EXTRA_HOUSE="axis tata uti nuvama numa bandhan kotak mirae hdfc icici prudential edelweiss mahindra manulife sbi quant invesco franklin templeton sundaram hsbc jioblackrock alphagrep aditya birla sun life union 360 one iti wealth company";
function nfoHT(){var o={};(NFO_EXTRA_HOUSE+" "+Object.keys(HOUSES).map(function(k){return HOUSES[k][0]+" "+HOUSES[k][1]}).join(" ")).toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(w)o[w]=1});return o}
function nfoSame(a,b){var ta=skey(a).split(" "),tb=skey(b).split(" "),ht=nfoHT(),d=[];ta.forEach(function(w){if(tb.indexOf(w)<0)d.push(w)});tb.forEach(function(w){if(ta.indexOf(w)<0)d.push(w)});return ta.length>0&&d.every(function(w){return ht[w]})}
function nfoLive(n){return S.rows.find(function(r){return r.cat&&nfoSame(shortName(r.name),n.name)})||null}
/* NFOs found in the news section (category "New launches", headline like "<fund> NFO open till 18 Dec"): added automatically, marked "from news", dropped if the sheet already lists the same fund */
function nfoFromNews(){var out=[],sheet=S.nfo||[];
  (S.news||[]).forEach(function(n){if(!/launch/i.test(n.cat||""))return;
    var m=/^(.+?)\s+NFO\s+(?:open\s+till|closes?|opens?|closed)\s+(\d{1,2})\s+([A-Za-z]{3})/i.exec(n.h||"");if(!m)return;
    var nm=m[1].trim();if(!/long[\s-]*short/i.test(nm)||/[:;]/.test(nm)||nm.length>90)return;
    var mi="JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(m[3].charAt(0).toUpperCase()+m[3].slice(1).toLowerCase())/3;if(mi<0||mi%1)return;
    var base=ndate(n),y=+base.slice(0,4),cl=Date.UTC(y,mi,+m[2]);if(cl<Date.parse(base)-60*864e5)cl=Date.UTC(y+1,mi,+m[2]);
    if(sheet.some(function(x){return nfoSame(x.name,nm)}))return;
    if(out.some(function(x){return nfoSame(x.name,nm)}))return;
    var low=nm.toLowerCase(),hk=Object.keys(HOUSES).filter(function(k){var b=k.replace(/ SIF$/,"").toLowerCase();return low.indexOf(b)>=0})[0],ht=nfoHT(),wd=nm.split(/\s+/),pre=[];
    while(wd.length>2&&ht[wd[0].toLowerCase().replace(/[^a-z0-9]/g,"")]){pre.push(wd.shift())}
    var sch=wd.join(" ");if(!/\bfund\b|\bSIF\b$/i.test(sch))sch+=" Fund";
    var hse=hk?HOUSES[hk][0]:(pre.length?pre.join(" ")+(/mutual/i.test(pre.join(" "))?"":" Mutual Fund"):"");
    var cat=/active asset allocator/i.test(nm)?"Active Asset Allocator":/sector rotation/i.test(nm)?"Sector Rotation":/ex[\s-]*top[\s-]*100/i.test(nm)?"Ex-Top 100":/hybrid/i.test(nm)?"Hybrid":"Equity Long-Short";
    out.push({name:sch,brand:hk||"",house:hse,cat:cat,opens:null,closes:new Date(cl).toISOString().slice(0,10),source:"Reported in the news; confirm with the fund house",secondary:true,provisional:false,web:"",fromNews:true})});
  return out}
function nfoAll(){return (S.nfo||[]).concat(nfoFromNews())}
function nfoState(n){if(nfoLive(n))return "live";return n.closes&&n.closes>=nfoToday()?"open":"closed"}
function nfoChip(st){return st==="open"?"<span class=\"nfob\">NFO</span>":st==="live"?"<span class=\"nfoc2 lv\">Now live</span>":"<span class=\"nfoc2\">NFO closed</span>"}
function nfoWhen(n){var d=Math.round((Date.parse(n.closes)-Date.parse(nfoToday()))/864e5);return d<=0?"today":d===1?"tomorrow":"in "+d+" days"}
function nfoWeb(n){var w=n.web||"";
  if(!w){var k=n.brand||Object.keys(HOUSES).filter(function(h){return n.name.toLowerCase().indexOf(h.replace(/ SIF$/,"").toLowerCase())>=0})[0];
    if(k){var f=S.rows.filter(function(r){return r.sif===k&&fsOf(r)&&fsOf(r).web})[0];if(f)w=fsOf(f).web}}
  if(!w&&n.house){var sb=(S.nfo||[]).filter(function(x){return x.web&&x.house===n.house})[0];if(sb)w=sb.web}
  try{var u=new URL(w);if(u.protocol==="https:"&&/\/funds\//.test(u.pathname))w=u.origin}catch(e){w=""}
  return /^https:\/\//.test(w)?w:""}
function nfoLg(n){var k=n.brand&&AMCL[n.brand]?n.brand:Object.keys(AMCL).filter(function(h){return String(n.name||"").toLowerCase().indexOf(h.replace(/ SIF$/,"").toLowerCase())===0})[0];return k?lgk(k):""}
function nfoCard(n){var st=nfoState(n),lv=nfoLive(n),web=nfoWeb(n);
  var dates=(n.opens?"Opens "+fdate(n.opens)+" · ":"")+(n.closes?(st==="open"?"Closes "+fdate(n.closes)+" ("+nfoWhen(n)+")":"Closed "+fdate(n.closes)):"Dates not announced yet");
  var body="<div class=\"nfo1\">"+nfoChip(st)+"<b>"+nfoLg(n)+esc(n.name)+"</b></div><div class=\"nfo2\">"+esc((n.house||"")+(n.house&&n.cat?" · ":"")+(n.cat||""))+"</div><div class=\"nfo3\">"+esc(dates)+"</div>"
   +"<div class=\"nfo4\">"+(n.source?"Dates: "+esc(n.source)+". ":"")+(n.provisional?"Scheme name may change. ":"")+(n.fromNews?"Added automatically from the news section. ":"")+(st==="closed"?"NAV is awaited, so there are no returns yet. ":"")+"</div>"
   +(lv?"<div class=\"nfo5\">Now live. Tap to see the fund.</div>":web?"<div class=\"nfo5\">"+"Official website: "+esc(web.replace(/^https:\/\//,"").replace(/\/$/,""))+" \u2197</div>":"<div class=\"nfo5 mu\">Official page not confirmed yet</div>");
  if(st==="open"&&n.closes)return "<div class=\"nfow\">"+(web?"<a class=\"nfoc\" href=\""+esc(web)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+body+"</a>":"<div class=\"nfoc\">"+body+"</div>")+calBtn(n)+"</div>";
  if(lv)return "<button type=\"button\" class=\"nfoc\" data-id=\""+esc(lv.id)+"\">"+body+"</button>";
  if(web)return "<a class=\"nfoc\" href=\""+esc(web)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+body+"</a>";
  return "<div class=\"nfoc\">"+body+"</div>"}
function renderNfo(){var el=$("nfoList");if(!el||!S.ready)return;
  if(!S.nfo){if(!el.querySelector(".nfoc"))el.innerHTML="<div class=\"empty\">Loading…</div>";return}
  if(!S.nfo.length){el.innerHTML="<div class=\"empty\">No new fund offers are listed right now.</div>";return}
  var op=[],cl=[],lv=[];nfoAll().forEach(function(n){var st=nfoState(n);(st==="open"?op:st==="live"?lv:cl).push(n)});
  op.sort(function(a,b){return a.closes<b.closes?-1:1});cl.sort(function(a,b){return (b.closes||"")<(a.closes||"")?-1:1});
  var sec=function(t,a){return a.length?"<h3 class=\"nfoh3\">"+t+" ("+a.length+")</h3><div class=\"nfog\">"+a.map(nfoCard).join("")+"</div>":""};
  var nh=sec("Open now",op)+sec("Closed, NAV awaited",cl)+sec("Recently launched, now live",lv)+(op.length?"":"<div class=\"note\">No NFO is open at the moment.</div>");
  var seen=S.news||[],cut=new Date(Date.now()-45*864e5).toISOString().slice(0,10),nl=seen.filter(function(n){return /launch/i.test(n.cat||"")&&ndate(n)>=cut&&!/\sNFO\s+(?:open\s+till|closes?|opens?)\s+\d/i.test(n.h)});
  if(nl.length)nh+="<h3 class=\"nfoh3\">Also in the news: filings and launches ("+nl.length+")</h3><div class=\"nfol\">"+nl.map(function(n){return "<div class=\"nfoli\"><span class=\"muted\">"+esc(fdate(ndate(n)))+"</span> "+esc(n.h)+"</div>"}).join("")+"</div>";
  put(el,nh);var m=S.nfoMeta,nt=$("nfoNote");if(nt)nt.textContent="Dates come from the fund house announcement or scheme document where the card says so, and from news reports otherwise. Confirm on the fund house website before you invest. List updated "+(m&&m.builtAt?m.builtAt.slice(0,10):"")+"."}
function renderNfoHome(){var el=$("nfoHome");if(!el)return;var op=nfoAll().filter(function(n){return nfoState(n)==="open"}).sort(function(a,b){return a.closes<b.closes?-1:1});
  if(!op.length){el.hidden=true;return}
  el.innerHTML="<div class=\"nfohh\"><span class=\"nfob\">NFO</span><b>Open now</b><button type=\"button\" class=\"nfoall\" data-go=\"nfo\">All NFOs \u2192</button></div><p class=\"tlsub\">New SIF offers that are accepting investments.</p><div class=\"nfohl\">"+op.map(function(n){return "<div class=\"nfow\"><button type=\"button\" class=\"nfohi\" data-go=\"nfo\"><span class=\"fmg\">"+(nfoLg(n)||"<i class=\"lgx\">"+esc(String(n.house||n.name).charAt(0))+"</i>")+"</span><span class=\"nfn\"><b>"+esc(n.name)+"</b><span>"+esc(n.house||"")+"</span></span><span class=\"nfd\"><svg class=\"i\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg><b>Closes "+nfoWhen(n)+"</b><span>"+esc(fdate(n.closes))+"</span></span></button>"+calBtn(n)+"</div>"}).join("")+"</div>";el.hidden=false}
function nfoNav(){var on=nfoAll().some(function(n){return nfoState(n)==="open"});["nfoDot","nfoNew"].forEach(function(i){var d=$(i);if(d)d.hidden=!on})}
/* AMC factsheet facts (17 Dec 2026): data/factsheet.json is built from the SIF factsheet master sheet (Index tab) and keyed by SIF ID */
async function loadFs(){if(S.fs)return S.fs;try{var r=await fetch(BASE+"/data/factsheet.json",{cache:"default"});if(!r.ok)return null;var j=await r.json();S.fs=j.funds||{};S.fsMeta=j}catch(e){}return S.fs||null}
function fsOf(r){return (S.fs&&r&&S.fs[r.id])||null}
/* stock search (18 Dec 2026): the largest single holding of a fund whose name has every typed word. Weight = % of the fund, top 10 only, as printed in the factsheet. */
function qWords(q){return newsNorm(q).trim().split(/\s+/).filter(Boolean)}
function holdOf(r,ws){var f=fsOf(r),t=f&&f.top,b=null;if(!t||!ws||!ws.length)return null;
  t.forEach(function(x){var n=newsNorm(x[0]);if(ws.every(function(w){return n.indexOf(w)>=0})&&(!b||x[1]>b[1]))b=x});return b}
function holdTag(h,r){var f=fsOf(r),m=f&&f.month&&/^[A-Z][a-z]{2} \d{4}$/.test(f.month)?f.month:"";return '<span class="dh">Holds <b>'+esc(h[0])+'</b> \u00b7 '+Number(h[1]).toFixed(2)+'% of the fund'+(m?' ('+esc(m)+')':'')+'</span>'}
function fsAum(f){return f&&f.aumCr!=null?"Rs "+f.aumCr.toLocaleString("en-IN")+" Cr":""}
function fsShortMin(t){return String(t||"").replace(/[,;]?\s*(and\s+)?in multiples.*$/i,"").replace(/\s*\(.*$/,"").trim()}
function fsHtml(r){var f=fsOf(r);if(!f)return "";
  var row=function(k,v){return v?"<dt>"+esc(k)+"</dt><dd>"+v+"</dd>":""},lk=function(u,t){return /^https:\/\//.test(u)?"<a href=\""+esc(u)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+esc(t)+"</a>":esc(t)};
  var dc=(f.docs||[]).map(function(d){return lk(d[1],d[0])}).join(" · ");
  var h="<div class=\"cbox fsb\"><small class=\"note\">Fund facts from the AMC factsheet</small><dl class=\"fsd\">"
   +row("Benchmark (AMC)",esc(f.bm||""))+row("Started on",esc(f.start||""))+row("Minimum lump sum",esc(f.lump||""))+row("Minimum SIP",esc(f.sip||""))
   +row("Expense ratio",esc(f.er||""))+row("Fund manager(s)",esc(f.mgr||""))+row("Fund AUM",esc(f.aum||""))+row("AMC risk band",f.band?esc(f.band)+" (riskometer)":"")
   +row("Documents",dc)+row("Website",f.web?lk(f.web,f.web.replace(/^https?:\/\//,"").replace(/\/$/,"")):"")+"</dl>"
   +"<div class=\"note\">"+(f.month?"From the "+esc(f.month)+" factsheet"+(f.asOn?" (data as on "+esc(f.asOn)+")":"")+". ":"")+(f.src?lk(f.src,"AMC factsheet page")+". ":"")+"Check the scheme document before you invest. This is the AMC's own data, not our ranking.</div></div>";
  return h}
function fsPc(n){return n==null?"":(Math.round(n*100)/100)+"%"}
function fsMix(f){var a=[["Equity",f.eq],["Debt",f.debt],["Commodity",f.com],["Cash",f.cash],["Derivatives",f.der]].filter(function(x){return x[1]!=null});return a}
function fsCap(f){return [["Large cap",f.lc],["Mid cap",f.mc],["Small cap",f.sc]].filter(function(x){return x[1]!=null})}
function fsComp(r){var f=fsOf(r);if(!f)return "";var mx=fsMix(f),cp=fsCap(f),tp=f.top||[];if(!mx.length&&!cp.length&&!tp.length&&!f.chg)return "";
  var row=function(a){return a.map(function(x){return "<dt>"+esc(x[0])+"</dt><dd class=\"nm"+(x[1]<0?" neg":"")+"\">"+fsPc(x[1])+"</dd>"}).join("")};
  var h="<div class=\"cbox fsb\">";
  if(f.chg)h+="<small class=\"note\">What changed from the previous factsheet</small><div class=\"fschg\">"+esc(f.chg)+"</div>";
  if(mx.length)h+="<small class=\"note\">Where the money is (% of NAV, as the AMC printed it)</small><dl class=\"fsd\">"+row(mx)+"</dl>";
  if(cp.length)h+="<small class=\"note\">Large, mid and small cap (equity part)</small><dl class=\"fsd\">"+row(cp)+"</dl>";
  if(tp.length)h+="<small class=\"note\">Top 10 holdings</small><ol class=\"fstop\">"+tp.map(function(x){return "<li><span>"+esc(x[0])+"</span><b>"+fsPc(x[1])+"</b></li>"}).join("")+"</ol>";
  h+="<div class=\"note\">"+(f.month?"From the "+esc(f.month)+" factsheet"+(f.asOn?" (data as on "+esc(f.asOn)+")":"")+". ":"")+"A blank line means the AMC did not print that item. Negative derivatives mean short or hedge positions. Not a recommendation.</div></div>";return h}
function shareText(r){var q=latestQ(r),c=consOf(r),k=S.risk[r.id]||{},st=peerOf(r),u=fundUrl(r);var P=function(n){return n==null?"-":(n>0?"+":"")+n.toFixed(2)+"%"};
  var L=["SIF Radar | Learn. Analyse. Invest.","",shortName(r.name)+" ("+r.plan+" Growth)",(r.cat||"")+(st?" | "+st:""),"NAV "+(r.nav!=null?r.nav.toFixed(4):"-")+" ("+(r.navDate||"-")+")","Returns: 1M "+P(r.ret[2])+" | 3M "+P(r.ret[3])+" | 6M "+P(r.ret[4])+(r.ret[5]!=null?" | 12M "+P(r.ret[5]):"")+" | Since start "+P(r.since)];
  var rk=[];if(q)rk.push("Latest quartile Q"+q.q+" ("+monLabel(q.month)+")");if(c&&c.mode&&c.score!=null)rk.push("Consistency C"+c.mode);if(rk.length)L.push(rk.join(" | "));
  if(k.vol!=null)L.push("Yearly ups and downs: "+k.vol.toFixed(1)+"%");
  var fs=fsOf(r);if(fs){L.push("");if(fs.bm)L.push("Benchmark: "+fs.bm);var a=[];if(fs.start)a.push("Started "+fs.start);if(fsAum(fs))a.push("AUM "+fsAum(fs)+(fs.asOn?" ("+fs.asOn+")":""));if(fs.er)a.push("Expense ratio "+fs.er);if(a.length)L.push(a.join(" | "));var b=[];if(fs.lump)b.push("Min. lump sum "+fsShortMin(fs.lump));if(fs.band)b.push("AMC risk band "+fs.band);if(b.length)L.push(b.join(" | "))}
  L.push("","Past data only. Consult your Personal Finance Professional (PFP) before taking a decision.",u);return L.join("\n")}
function shareLink(r,kind){var t=shareText(r);return kind==="wa"?"https://wa.me/?text="+encodeURIComponent(t):"mailto:?subject="+encodeURIComponent(shortName(r.name)+" on SIF Radar")+"&body="+encodeURIComponent(t)}
function waBtn(href,label){return '<a class="btn btn-g wa" target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+(label||"Talk to a person")+'</a>'}
function summaryOf(r){
  var c=String(r.cat||""),p=[],k=S.risk[r.id]||{},q=latestQ(r),cc=consOf(r),a=ageInfo(r);
  if(/ex-top 100/i.test(c))p.push("Invests in shares outside the top 100 companies, so mostly mid-sized and smaller companies.");
  else if(/equity long-short/i.test(c))p.push("Invests mainly in shares and can also take bets that gain when some shares fall.");
  else if(/hybrid/i.test(c))p.push("Mixes shares, debt and arbitrage in one fund.");
  else if(/asset allocator|multi/i.test(c))p.push("Moves money between shares, debt and other assets as markets change.");
  else if(/sector rotation/i.test(c))p.push("Shifts money between market sectors.");
  if(k.dd!=null)p.push("Its worst fall from a peak so far is "+Math.abs(k.dd).toFixed(1)+"%.");
  if(q&&q.q)p.push("Last month it was "+["in the top 25% of its category","in the upper-middle group of its category","in the lower-middle group of its category","in the bottom 25% of its category"][q.q-1]+".");
  if(cc&&cc.score!=null)p.push(cc.mode<=2?"It has mostly stayed in the upper half of its category.":"Its monthly rank has been mixed.");
  if(a&&a.days<183)p.push("Only "+a.days+" days of history, so read these numbers lightly.");
  return p.join(" ");
}
function setStatus(msg){var e=$("status");if(!msg){e.hidden=true;return}e.hidden=false;e.textContent=msg}
function colN(s){var n=0;for(var i=0;i<s.length;i++)n=n*26+s.charCodeAt(i)-64;return n}
function sliceRange(vals,cells){var m=/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/.exec(cells);if(!m)return vals;var c1=colN(m[1])-1,r1=+m[2]-1,c2=colN(m[3]),r2=+m[4];return vals.slice(r1,r2).map(function(row){return row.slice(c1,c2)})}
function makeShim(){
  var B=null,N=null,loading=null,live={},navF={};
  async function newsArch(){
    if(!N||!N.values||!N.values.length)return;
    var seen={},d=new Date(),y=d.getFullYear(),m=d.getMonth()-1,k,rows=[];
    N.values.forEach(function(r,i){if(i&&r){seen[String(r[6]||"")||(r[0]+"|"+r[2])]=1}});
    for(k=0;k<48;k++){
      m--;if(m<0){m=11;y--}
      if(y<2026||(y===2026&&m<11))break;   /* the news feed began in December 2026 */
      var nu=BASE+"/data/news/"+y+"-"+("0"+(m+1)).slice(-2)+".json";
      /* HEAD first: a missing month would otherwise download the whole 404 page (about 160 KB) */
      var hh=await fetch(nu,{method:"HEAD",cache:"default"});if(!hh.ok)break;
      var rr=await fetch(nu,{cache:"default"});
      if(!rr.ok)break;
      var j;try{j=await rr.json()}catch(e){break}
      (j.values||[]).slice(1).forEach(function(r){var key=String(r[6]||"")||(r[0]+"|"+r[2]);if(!seen[key]){seen[key]=1;rows.push(r)}});
    }
    if(rows.length)N.values=N.values.concat(rows);
  }
  /* news is read on its own, so the daily NAV data (Home) never waits for it or for the archive months (one request after another) */
  var NP=null,NBLK=/sif\s?360|mera\s?sif|sif\s?wisor|sif\s?prime|sifradar\.com|andfintech|pms\s?sahi\s?hai/i;   /* SIF trackers and private platforms are never shown as a news source */
  function newsReady(){if(!NP)NP=(async function(){
    try{var rn=await fetch(BASE+"/data/news.json",{cache:"default"});if(rn.ok)N=await rn.json()}catch(e){}
    try{await newsArch()}catch(e){}   /* older months live in data/news/YYYY-MM.json; merged here so search covers every month */
    if(N&&N.values)N.values=N.values.filter(function(r,i){return !i||!NBLK.test((r||[]).join(" "))});
  })();return NP}
  async function bundle(){
    if(B)return B;
    if(!loading)loading=(async function(){
      /* The data is split by how often it changes: data.json (daily tabs), slow.json (monthly tabs) and one data/nav/YYYY-MM.json per NAV month (loaded only when a chart needs it). */
      var pr=Promise.all([fetch(BASE+"/data/data.json",{cache:"default"}),fetch(BASE+"/data/slow.json",{cache:"default"}).catch(function(){return null})]);
      var rs=await pr,r=rs[0];if(!r.ok)throw {code:"network"};
      B=await r.json();S.builtAt=B.meta&&B.meta.builtAt;B.sheets=B.sheets||{};
      try{if(rs[1]&&rs[1].ok){var sj=await rs[1].json();Object.keys(sj.sheets||{}).forEach(function(k){if(!B.sheets[k])B.sheets[k]=sj.sheets[k]})}}catch(e){}   /* a tab already in data.json wins, so the older single-file format still works */
      return B;
    })();
    try{return await loading}catch(e){loading=null;throw e}
  }
  async function navTab(tab){
    var m=/^NAV ([A-Z][a-z]{2})-(\d{4})$/.exec(tab),mi=m?MON.indexOf(m[1]):-1;if(mi<0)return null;
    var key=m[2]+"-"+("0"+(mi+1)).slice(-2),nm=B&&B.meta&&B.meta.navMonths;
    if(nm&&nm.indexOf(key)<0)return null;   /* the build lists the months that have a file, so no request goes out for the others */
    if(!navF[key])navF[key]=(async function(){
      var r;try{r=await fetch(BASE+"/data/nav/"+key+".json",{cache:"default"})}catch(e){delete navF[key];throw {code:"network"}}
      if(!r.ok)return null;
      try{var j=await r.json();return (j&&j.values)||null}catch(e){return null}
    })();
    return navF[key];
  }
  async function liveCall(a){
    var key=a.spreadsheetId+"|"+a.range,c=live[key];if(c&&Date.now()-c.t<300000)return c.v;
    var res;try{res=await fetch(DATA_URL+"?id="+encodeURIComponent(a.spreadsheetId)+"&range="+encodeURIComponent(a.range))}catch(e){throw {code:"network"}}
    if(!res.ok)throw {code:"network"};var j;try{j=await res.json()}catch(e){throw {code:"network"}}
    if(j.error)throw {code:"tool_error",message:j.error};
    var v={payload:{values:j.values||[]}};live[key]=({t:Date.now(),v:v});return v;
  }
  return {
    callTool:async function(s,t,a){
      var m=/^(?:'([^']+)'|([^!]+))!(.+)$/.exec(a.range);if(!m)throw {code:"tool_error"};
      var tab=m[1]||m[2],vals;
      try{
        if(a.spreadsheetId===NEWS_ID){await newsReady();vals=N&&N.values}
        else{var b=await bundle();vals=b.sheets[tab];if(!vals)vals=await navTab(tab)}
      }catch(e){
        if(e&&e.code==="network"&&DATA_URL.indexOf("https://")===0)return liveCall(a);
        throw e;
      }
      if(!vals)throw {code:"tool_error",message:"no tab"};
      return {payload:{values:sliceRange(vals,m[3])}};
    },
    invalidate:async function(){B=null;N=null;NP=null;loading=null;live={};navF={}}
  };
}
function errMsg(e){
  if(e&&e.code==="network")return "Could not load the data files. Check your connection and tap Refresh.";
  var c=e&&e.code;
  if(c==="needs_reauth")return "Google Sheets sign-in has expired. Reconnect it in claude.ai Settings, then tap Refresh now.";
  if(c==="server_not_connected"||c==="selection_required")return "Google Sheets is not connected for your account. Connect it in claude.ai Settings, then tap Refresh now.";
  if(c==="not_in_manifest"||c==="consent_required"||c==="approval_required")return "This page needs your permission to read Google Sheets. Tap Refresh now and choose Allow.";
  if(c==="blocked_by_policy")return "Reading Google Sheets is turned off for your account or organisation.";
  if(c==="not_granted"||c==="capability_disabled"||c==="held_export")return "This view cannot read Google Sheets. Open the page in claude.ai while signed in.";
  if(c==="response_too_large")return "The sheet range returned too much data.";
  return "Could not read the sheet ("+(c||"error")+"). Tap Refresh now to try again.";
}
async function getVals(id,range){
  for(var w=0;w<100&&!S.mcp;w++)await new Promise(function(f){setTimeout(f,60)});   /* a page opened directly can ask before the data link is ready */
  var r=await S.mcp.callTool(SERVER,TOOL,{spreadsheetId:id,range:range},{cache:{staleTime:300000,gcTime:3600000}});
  var p=r.payload;if(typeof p==="string"){try{p=JSON.parse(p)}catch(e){}}
  if(p&&p.values)return p.values;
  for(var i=0;i<(r.content||[]).length;i++){try{var j=JSON.parse(r.content[i].text);if(j.values)return j.values}catch(e){}}
  return [];
}

/* ---------- parse ---------- */
function parseReturns(v){
  var rows=[];
  for(var i=1;i<v.length;i++){
    var r=v[i];if(!r||!r[0])continue;
    rows.push({id:r[0],name:r[1]||"",sif:r[2]||"",cat:catOf(r[3]||""),navDate:r[4]||"",nav:num(r[5]),first:r[19]||"",since:num(r[20]),
      plan:planOf(r[1]||""),growth:isGrowth(r[1]||""),ret:PERIODS.map(function(p){return num(r[p[1]])})});
  }
  return rows;
}
function parseRisk(v){
  var o={};for(var i=1;i<v.length;i++){var r=v[i];if(r&&r[0])o[r[0]]={vol:num(r[7]),dd:num(r[8]),best:num(r[13]),worst:num(r[14])}}
  return o;
}
function peers(){return S.rows.filter(function(r){return r.growth&&r.plan===S.plan&&r.cat})}

/* ---------- quartiles ---------- */
// items: [{id,v}] -> {id:{q,rank,n}}; needs at least 4 funds. Ties share the average rank.
function quartiles(items){
  var n=items.length,out={};
  if(n<4)return {map:out,n:n,bounds:[]};
  var s=items.slice().sort(function(a,b){return b.v-a.v});
  var i=0;
  while(i<n){
    var j=i;while(j+1<n&&s[j+1].v===s[i].v)j++;
    var avg=(i+j)/2+1,pct=(avg-0.5)/n,q=Math.min(4,Math.floor(pct*4)+1);
    for(var k=i;k<=j;k++)out[s[k].id]={q:q,rank:Math.round(avg*10)/10,n:n,v:s[k].v};
    i=j+1;
  }
  var bounds=[];
  for(var q2=1;q2<=3;q2++){
    var lo=null,hi=null;
    s.forEach(function(x){var qq=out[x.id].q;if(qq===q2)lo=lo==null?x.v:Math.min(lo,x.v);if(qq===q2+1)hi=hi==null?x.v:Math.max(hi,x.v)});
    bounds.push(lo!=null&&hi!=null?(lo+hi)/2:null);
  }
  return {map:out,n:n,bounds:bounds};
}

/* ---------- boards ---------- */
var BP=[["1 Day",0],["1 Week",1],["1 Month",2],["3 Months",3],["6 Months",4],["1 Year",5]];   // index into PERIODS
function boardRow(r,i,pi,k){var q=latestQ(r);return "<div class=\"row brw "+(k||"")+"\" data-id=\""+esc(r.id)+"\"><span class=\"brk\">"+i+"</span><span class=\"fmg\">"+lg(r)+"</span><span class=\"brn\"><b>"+rwl(r,esc(gpCase(shNm(r))))+"</b><span>"+(q?"<span class=\"qb\" data-q=\""+q.q+"\" title=\"Latest monthly rank in its category ("+esc(monLabel(q.month))+")\">"+QW[q.q]+"</span>":"<span class=\"pt un\">No rank yet</span>")+staleChip(r)+"</span></span><span class=\"val "+cls(r.ret[pi])+"\">"+fmtPct(r.ret[pi])+"</span>"+starH(r.id)+"</div>"}
var CATD={"Ex-Top 100":"Mostly shares outside the 100 largest companies, long and short.","Equity Long-Short":"Mostly listed shares, with long and limited short positions.","Hybrid":"A mix of shares and debt, with limited short positions.","Active Asset Allocator":"Moves between shares, debt and other assets.","Sector Rotation":"Shares of a few chosen sectors, long and short."};
var BIX={"Ex-Top 100":["Nifty MidSmallcap 400 TRI","Nifty MidSmallcap 400 TRI"],"Equity Long-Short":["Nifty 500 TRI","Nifty 500 TRI"],"Hybrid":["Nifty 50 Hybrid Composite Debt 50:50 (derived)","Nifty 50 Hybrid 50:50*"],"Active Asset Allocator":["Equity-debt-gold-silver composite (derived)","Equity-debt-gold-silver*"],"Sector Rotation":["Nifty 500 TRI","Nifty 500 TRI"]};   // category -> [series name, label]; "*" = our own rebuilt reference, see "How we calculate" section 11
function bixRet(series,pi,endD){
  if(!series||!series.length||!endD)return null;
  var end=atOrBefore(series,endD.getTime());if(!end||end[0]!==endD.getTime())return null;   /* the index must have a value for the same day as the NAV, never an older one */
  var st;
  if(pi===0){var i=series.indexOf(end);st=i>0?series[i-1]:null}
  else{var d=new Date(endD.getTime());
    if(pi===1)d.setUTCDate(d.getUTCDate()-7);
    else{var mo=pi===2?1:pi===3?3:pi===4?6:12,day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-mo);var dim=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,dim))}
    st=atOrBefore(series,d.getTime());if(st&&series[0][0]>d.getTime())st=null}
  return st&&st[1]?(end[1]/st[1]-1)*100:null;
}
var BXI="<svg class=\"i\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>";
function fillBix(){
  var els=qa("#boards .bix[data-cat]");if(!els.length)return;
  loadBench().then(function(B){
    var rows=peers(),endD=rows.length?pd(rows[0].navDate):null;
    [].forEach.call(qa("#boards .bix[data-cat]"),function(el){
      var c=BIX[el.getAttribute("data-cat")];if(!c)return;
      var v=bixRet(B&&B[c[0]],S.bp,endD);
      if(v==null){el.hidden=false;el.innerHTML=BXI+"<span>Benchmark: <b>"+esc(c[1])+"</b> not available for this date yet</span>";return}
      if(Math.abs(v)<0.005)v=0;
      el.hidden=false;el.innerHTML=BXI+"<span>Benchmark: <b>"+esc(c[1])+"</b></span> <span class=\"val "+cls(v)+"\">"+fmtPct(v)+"</span>";
    });
  }).catch(function(){[].forEach.call(qa("#boards .bix"),function(el){el.hidden=true})});
}
function renderBoards(){
  var host=$("boards"),seg=$("bPeriods");if(!host||!seg)return;
  if(S.bp==null)S.bp=0;
  seg.innerHTML=BP.map(function(b){return "<button type=\"button\" data-bp=\""+b[1]+"\" aria-pressed=\""+(S.bp===b[1])+"\">"+esc(b[0])+"</button>"}).join("");
  var pi=S.bp,rows=peers(),nd=rows.length?rows[0].navDate:"",any=false,h="";
  CATS.forEach(function(c){
    var list=rows.filter(function(r){return r.cat===c[0]&&r.ret[pi]!=null}).sort(function(a,b){return b.ret[pi]-a.ret[pi]});
    if(!list.length)return;any=true;
    var top=list.slice(0,3),rest=list.slice(3),bot=rest.slice(-3).reverse();   // the bottom list never repeats a fund shown in the top list
    var more=list.length>6,open=more&&S.bx&&S.bx[c[0]],per=PERIODS[pi][0]+" return";
    var hd=function(t,k){return "<div class=\"bh2 "+k+"\"><b>"+t+"</b><span>"+esc(per)+"</span></div>"};
    h+="<div class=\"card bcd\"><div class=\"bct\"><h3>"+esc(c[0])+"</h3><span>"+list.length+(list.length===1?" fund":" funds")+"</span></div><p class=\"bcs\">"+esc(CATD[c[0]]||"")+"</p>"+(BIX[c[0]]?"<div class=\"bix\" data-cat=\""+esc(c[0])+"\" hidden></div>":"")
      +(open?hd("All "+list.length+" funds","up")+list.map(function(r,i){return boardRow(r,i+1,pi,"")}).join("")
       :hd("Top "+top.length,"up")+top.map(function(r,i){return boardRow(r,i+1,pi,"up")}).join("")+(bot.length?hd("Bottom "+bot.length,"dn")+bot.map(function(r,i){return boardRow(r,list.length-i,pi,"dn")}).join(""):""))
      +(more?"<button type=\"button\" class=\"bxt\" data-bx=\""+esc(c[0])+"\" aria-expanded=\""+(open?"true":"false")+"\">"+(open?"Show top 3 and bottom 3":"Show all "+list.length+" funds \u2192")+"</button>":"")+"</div>";
  });
  host.innerHTML=any?"<div class=\"bgrid\">"+h+"</div>":"<div class=\"empty\">"+(S.rows.length?"No scheme has a "+esc(PERIODS[pi][0])+" return yet.":"No data loaded yet.")+"</div>";
  var bg=host.firstElementChild;if(bg&&bg.classList.contains("bgrid")&&bg.children.length>3){bg.classList.toggle("bcollapsed",!S.bAll);host.insertAdjacentHTML("beforeend","<div class=\"cta\" style=\"margin-top:12px\"><button type=\"button\" class=\"btn\" id=\"bMore\">"+(S.bAll?"Show fewer categories":"Show all "+bg.children.length+" categories")+"</button></div>")}
  fillBix();
  var nt=$("bNote");if(nt)nt.textContent=S.rows.length?S.plan+" Growth plans, ranked inside each category on the "+PERIODS[pi][0].toLowerCase()+" return"+(nd?" up to the NAV of "+nd:"")+". Funds with less history than this period are left out. The benchmark line in each box covers the same period and ends on the same day (total-return index; * marks our own rebuilt reference, not an official index). Past returns do not indicate future returns.":"";
}

/* ---------- bell curve ---------- */
function bellSVG(items,qr){
  var W=420,H=170,L=14,R=14,T=10,B=44;
  var vs=items.map(function(x){return x.v}),n=vs.length;
  var mean=vs.reduce(function(a,b){return a+b},0)/n;
  var sd=Math.sqrt(vs.reduce(function(a,b){return a+(b-mean)*(b-mean)},0)/(n-1))||0.5;
  var h=Math.max(1.06*sd*Math.pow(n,-0.2),0.15);
  var lo=Math.min.apply(null,vs)-2*h,hi=Math.max.apply(null,vs)+2*h;
  var X=function(v){return L+(v-lo)/(hi-lo)*(W-L-R)};
  var pts=[],mx=0,N=90;
  for(var i=0;i<=N;i++){var x=lo+(hi-lo)*i/N,d=0;vs.forEach(function(v){var z=(x-v)/h;d+=Math.exp(-0.5*z*z)});pts.push([x,d]);if(d>mx)mx=d}
  var Y=function(d){return T+(1-d/mx)*(H-T-B)};
  var base=H-B;
  var cuts=[lo].concat(qr.bounds.map(function(b,i){return b==null?null:b}).filter(function(b){return b!=null})).concat([hi]);
  // band edges from low to high: Q4 | Q3 | Q2 | Q1, bounds are [Q1/Q2, Q2/Q3, Q3/Q4] so reverse
  var b=qr.bounds,edges=[lo,b[2],b[1],b[0],hi],bandQ=[4,3,2,1],g="",line="";
  var last=lo;
  var e2=[lo];[b[2],b[1],b[0]].forEach(function(x){if(x!=null)e2.push(x)});e2.push(hi);
  pts.forEach(function(p,i){line+=(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)});
  var defs="",bands="",qi=0,order=[4,3,2,1],cur=lo,bi=[b[2],b[1],b[0]];
  var qs=[];for(var k=0;k<4;k++){var a=k===0?lo:(bi[k-1]!=null?bi[k-1]:null),z=k===3?hi:(bi[k]!=null?bi[k]:null);if(a!=null&&z!=null)qs.push([order[k],a,z])}
  qs.forEach(function(s){
    var cid="c"+s[0]+Math.round(Math.random()*1e6);
    defs+="<clipPath id=\""+cid+"\"><rect x=\""+X(s[1]).toFixed(1)+"\" y=\"0\" width=\""+Math.max(0,X(s[2])-X(s[1])).toFixed(1)+"\" height=\""+H+"\"/></clipPath>";
    bands+="<path d=\""+line+"L"+X(hi).toFixed(1)+" "+base+"L"+X(lo).toFixed(1)+" "+base+"Z\" clip-path=\"url(#"+cid+")\" fill=\"var(--q"+s[0]+")\" fill-opacity=\"0.28\"/>";
  });
  var marks="";
  var lastQx=-99,stag=0;
  qs.forEach(function(s){var cx=(X(s[1])+X(s[2]))/2;stag=(cx-lastQx<30)?stag+1:0;lastQx=cx;marks+="<text x=\""+cx.toFixed(1)+"\" y=\""+(T+10+(stag%2)*13)+"\" text-anchor=\"middle\" style=\"fill:var(--q"+s[0]+");font-weight:600\">Q"+s[0]+"</text>"});
  bi.forEach(function(x){if(x!=null)marks+="<line x1=\""+X(x).toFixed(1)+"\" x2=\""+X(x).toFixed(1)+"\" y1=\""+T+"\" y2=\""+base+"\" stroke=\"var(--muted)\" stroke-dasharray=\"2 3\" stroke-width=\"1\"/>"});
  var dots="",sorted=items.slice().sort(function(a,c){return a.v-c.v}),lane=[];
  sorted.forEach(function(it){
    var x=X(it.v),row=0;
    while(lane[row]!==undefined&&x-lane[row]<11)row++;
    lane[row]=x;
    var q=qr.map[it.id].q;
    dots+="<circle data-id=\""+esc(it.id)+"\" cx=\""+x.toFixed(1)+"\" cy=\""+(base+9+row*9)+"\" r=\"4\" fill=\"var(--q"+q+")\" stroke=\"var(--surface)\" stroke-width=\"1\"><title>"+esc(it.name)+" "+fmtPct(it.v)+" Q"+q+"</title></circle>";
  });
  var ticks="",tickY=Math.max(H-2,base+9+(lane.length-1)*9+17);
  [lo+h*2,mean,hi-h*2].forEach(function(t,i){ticks+="<text x=\""+X(t).toFixed(1)+"\" y=\""+tickY+"\" text-anchor=\"middle\">"+(t>0?"+":"")+t.toFixed(1)+"%</text>"});
  return "<svg class=\"bell\" viewBox=\"0 0 "+W+" "+(tickY+6)+"\" width=\"100%\" role=\"img\" aria-label=\"Spread of returns with quartile bands\"><defs>"+defs+"</defs>"+bands+"<path d=\""+line+"\" fill=\"none\" stroke=\"var(--chart)\" stroke-width=\"1.5\"/><line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+base+"\" y2=\""+base+"\" stroke=\"var(--line)\"/>"+marks+dots+ticks+"</svg>";
}
function renderQuart(){
  var seg=$("qPeriods");
  if(!seg.children.length){
    seg.innerHTML=QP.map(function(pi){return "<button type=\"button\" data-p=\""+pi+"\" aria-pressed=\""+(pi===S.qp?"true":"false")+"\">"+esc(PERIODS[pi][0])+"</button>"}).join("");
  }
  [].forEach.call(seg.children,function(b){b.setAttribute("aria-pressed",+b.dataset.p===S.qp?"true":"false")});
  var rows=peers(),host=$("bells");host.textContent="";
  CATS.forEach(function(c){
    var items=rows.filter(function(r){return r.cat===c[0]&&r.ret[S.qp]!=null}).map(function(r){return {id:r.id,name:shortName(r.name),v:r.ret[S.qp]}});
    var card=document.createElement("div");card.className="card wide";
    var h="<h3>"+esc(c[0])+" · "+items.length+(items.length===1?" fund":" funds")+"</h3>";
    if(items.length<4){
      h+="<div class=\"empty\">"+(items.length?"Only "+items.length+" fund"+(items.length>1?"s have":" has")+" a "+esc(PERIODS[S.qp][0])+" return here. Quartiles need at least 4.":"No fund has a "+esc(PERIODS[S.qp][0])+" return yet.")+"</div>";
      items.forEach(function(it){h+="<div class=\"row\" style=\"grid-template-columns:1fr auto\"><span class=\"nm\"><b>"+esc(it.name)+"</b></span><span class=\"val "+cls(it.v)+"\">"+fmtPct(it.v)+"</span></div>"});
    }else{
      var qr=quartiles(items);
      h+=bellSVG(items,qr);
      h+="<div class=\"qlist\">";
      [1,2,3,4].forEach(function(q){
        var m=items.filter(function(x){return qr.map[x.id].q===q}).sort(function(a,b){return b.v-a.v});
        if(m.length)h+="<div><span class=\"qb\" data-q=\""+q+"\">Q"+q+"</span> "+m.map(function(x){return esc(x.name)+" "+fmtPct(x.v)}).join(" · ")+"</div>";
      });
      h+="</div>";
    }
    card.innerHTML=h;host.appendChild(card);
  });
}

/* ---------- tags: mutual fund type + latest quartile ---------- */
// Source: AssetPlus SIF Performance Report, 16-Nov-2026. Key = scheme name without plan words.
var PEER={
 "arudha hybrid":"Arbitrage",
 "magnum hybrid":"Arbitrage+/ESF","platinum hybrid":"Arbitrage+/ESF","prism hybrid":"Arbitrage+/ESF","altiva hybrid":"Arbitrage+/ESF","infinity hybrid":"Arbitrage+/ESF","apex hybrid":"Arbitrage+/ESF",
 "isif hybrid":"BAF/BAF+","qsif hybrid":"BAF/BAF+","titanium hybrid":"BAF/BAF+","dynasif aaa":"BAF/BAF+","isif aaa":"BAF/BAF+","qsif aaa":"BAF/BAF+","titanium aaa":"BAF/BAF+",
 "redhex hybrid":"Credit Risk",
 "altiva equity":"Flexi Cap","arudha equity":"Flexi Cap","arthaya equity":"Flexi Cap","apex equity":"Flexi Cap","dynasif equity":"Flexi Cap","diviniti equity":"Flexi Cap","isif equity":"Flexi Cap","sapphire equity":"Flexi Cap","summit equity":"Flexi Cap","titanium equity":"Flexi Cap","wsif equity":"Flexi Cap","qsif equity":"Flexi Cap",
 "altiva equity extop100":"Mid & Small Cap","apex equity extop100":"Mid & Small Cap","dynasif equity extop100":"Mid & Small Cap","magnum equity extop100":"Mid & Small Cap","isif equity extop100":"Mid & Small Cap","wsif equity extop100":"Mid & Small Cap","qsif equity extop100":"Mid & Small Cap"
};
function skey(name){
  return String(name||"").toLowerCase().replace(/ex[\s-]*top[\s-]*100/g,"extop100").replace(/active asset allocator/g,"aaa")
    .replace(/regularplan/g,"regular plan").replace(/long[\s-]*short/g,"").replace(/\b(fund|sif|regular|direct|plan|growth|option|idcw|payout|dividend)\b/g," ").replace(/[^a-z0-9]+/g," ").trim();
}

/* our own rebuilt composites (tab "Derived Indices", base 100 on 1 Oct 2025); column order I to M of that tab. See "How we calculate". */
var DERIVED=["Equity-debt-gold-silver composite (derived)","Altiva asset allocator composite (derived)","Equity-debt-commodity composite (derived)","Nifty 50 Hybrid Composite Debt 15:85 (derived)","Nifty 50 Hybrid Composite Debt 50:50 (derived)"];
var SBM_DEFAULT={"altiva hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "altiva equity": "Nifty 100 TRI", "altiva equity extop100": "Nifty 500 TRI", "magnum hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "magnum equity extop100": "Nifty 500 TRI", "infinity hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "infinity equity": "Nifty 100 TRI", "redhex hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "isif hybrid": "", "isif equity": "Nifty 500 TRI", "isif equity extop100": "Nifty 500 TRI", "isif aaa": "Equity-debt-gold-silver composite (derived)", "qsif equity": "Nifty 500 TRI", "qsif equity extop100": "Nifty 500 TRI", "qsif hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "qsif aaa": "Equity-debt-commodity composite (derived)", "qsif sector rotation": "Nifty 500 TRI", "titanium hybrid": "", "titanium equity": "Nifty 500 TRI", "titanium aaa": "", "arudha hybrid": "Nifty 50 Hybrid Composite Debt 15:85 (derived)", "arudha equity": "Nifty 500 TRI", "diviniti equity": "Nifty 50 TRI", "dynasif equity": "Nifty 500 TRI", "dynasif equity extop100": "Nifty 500 TRI", "dynasif aaa": "", "summit equity": "Nifty 500 TRI", "summit aaa": "", "sapphire equity": "Nifty 500 TRI", "wsif equity": "Nifty 500 TRI", "wsif equity extop100": "Nifty 500 TRI", "platinum hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "apex hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "apex equity": "Nifty 500 TRI", "apex equity extop100": "Nifty 500 TRI", "prism hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "arthaya equity": "Nifty 200 TRI", "select equity extop100": "Nifty MidSmallcap 400 TRI", "msif equity": "Nifty 500 TRI", "eminence hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "h hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "msif hybrid": "Nifty 50 Hybrid Composite Debt 50:50 (derived)", "h equity extop100": "Nifty 500 TRI"}; /* scheme -> comparison index, from the SIF schemes and benchmarks sheet of 14 Dec 2026; the Scheme Benchmarks tab overrides it */
function schemeBm(r){var k=skey(r.name);return(S.sbm&&S.sbm[k])||SBM_DEFAULT[k]||""}
/* the fund's own benchmark (AMC factsheet) when it is an index whose data we do not hold; "" otherwise */
function bmMissing(r){var f=fsOf(r),b=String(f&&f.bm||"");if(/%|\+/.test(b))return "";return /\bBSE\s*500\b/i.test(b)?"BSE 500 TRI":""}
/* the only comparison lines offered for each kind of fund (never more than 3) */
function bmOptions(r){var k=((r.cat||"")+" "+(r.name||"")).toLowerCase();
  if(/ex[\s-]*top[\s-]*100/.test(k))return["Nifty MidSmallcap 400 TRI","Nifty Total Market TRI","Nifty 500 TRI"];
  if(/sector rotation/.test(k))return["Nifty 500 TRI","Nifty Total Market TRI"];
  if(/active asset allocator|\baaa\b/.test(k))return[DERIVED[0],DERIVED[1],DERIVED[2]];
  if(/hybrid/.test(k))return[DERIVED[4],DERIVED[3]];
  if(schemeBm(r)==="Nifty 200 TRI")return["Nifty 200 TRI","Nifty 500 TRI","Nifty 100 TRI"];
  return["Nifty 500 TRI","Nifty 100 TRI","Nifty 50 TRI"]}
function parOf(r){return S.par&&r?S.par[r.id]||null:null}
function pf(r,key,unit){var p=parOf(r);return p&&p[key]!=null?(unit?p[key].toFixed(2)+"%":p[key].toFixed(2)):"–"}
function bxOf(r){var p=parOf(r);if(!p||p.beta==null)return null;var low=p.r2!=null&&p.r2<20;return {beta:p.beta.toFixed(2),alpha:low?"n/a":(p.alpha>0?"+":"")+p.alpha.toFixed(1)+"%",r2:p.r2!=null?p.r2.toFixed(0)+"%":"–",bm:p.bm||"",der:p.bmt==="Derived reference",low:low}}
var BXNOTE="Beta, Alpha and R-squared: last 6 months of daily returns against the benchmark named below. A 6-month alpha is noisy, so read it as a rough guide. When R-squared is under 20% the benchmark explains too little of the fund's moves, so alpha is not shown.";
function bxHtml(r){var b=bxOf(r);if(!b)return "";return "<div class=\"grid\"><div class=\"cell\"><small>Beta 6M</small><span class=\"val\">"+b.beta+"</span></div><div class=\"cell\"><small>Alpha 6M (yearly)</small><span class=\"val\">"+b.alpha+"</span></div><div class=\"cell\"><small>R-squared 6M</small><span class=\"val\">"+b.r2+"</span></div></div><p class=\"note\">"+BXNOTE+" Benchmark used: "+esc(b.bm)+(b.der?" (our own rebuilt reference, not the scheme's official benchmark)":"")+"."+(bmMissing(r)&&b.bm!==bmMissing(r)?" The fund's own benchmark is "+esc(bmMissing(r))+"; we do not hold its data, so this is a stand-in.":"")+"</p>"}
var PARNOTE="Last 6 months, daily NAV returns, annualised (252 days). Sharpe and Sortino use Rf = repo rate + 0.50% (as of the NAV date).";
async function loadParams(){
  try{var r=await fetch(BASE+"/data/parameters.json",{cache:"default"});if(!r.ok)return;var j=await r.json();S.par=j.funds||{};S.parMeta=j;if(!S.ready)return;
    if(S.tab==="screen")renderScreen();if(S.tab==="short")renderShort();if(S.tab==="fund")fundSoon()}catch(e){}
}
var BMK_COL=["#C2410C","#0E7490","#7C3AED","#B7791F","#BE185D","#15803D","#475569","#1D4ED8"];
var benchData=null;
var benchP=null;
function loadBench(){if(benchData)return Promise.resolve(benchData);if(!benchP)benchP=loadBenchRaw().then(function(d){benchP=null;return d},function(e){benchP=null;throw e});return benchP}
async function loadBenchRaw(){
  if(benchData)return benchData;
  var v;try{v=await getVals(RET_ID,"'Benchmark NAV'!A1:L2000")}catch(e){if(e&&e.code==="tool_error"){v=[]}else throw e}
  var out={};(v[0]||[]).forEach(function(h,i){if(i>0&&h)out[h]=[]});
  for(var i=1;i<v.length;i++){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String((v[i]||[])[0]||""));if(!m)continue;var t=Date.UTC(+m[1],+m[2]-1,+m[3]);
    (v[0]||[]).forEach(function(h,j){if(j>0&&h){var n=num(v[i][j]);if(n!=null)out[h].push([t,n])}})}
  /* indices the nightly sheet tab does not carry yet are read from data/benchmarks.json (written daily by the benchmark job) */
  try{var bj=await fetch(BASE+"/data/benchmarks.json",{cache:"no-cache"});if(bj.ok){var bs=(await bj.json()).series||{},BJ={"NIFTY 50":"Nifty 50 TRI","NIFTY MIDSMALLCAP 400":"Nifty MidSmallcap 400 TRI","NIFTY 100":"Nifty 100 TRI","NIFTY 200":"Nifty 200 TRI","NIFTY 500":"Nifty 500 TRI","NIFTY TOTAL MARKET":"Nifty Total Market TRI"};
    Object.keys(BJ).forEach(function(k){if(!bs[k])return;var old=out[BJ[k]]||[],last=old.length?old[old.length-1][0]:-1,arr=[];Object.keys(bs[k]).sort().forEach(function(d){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d),n=num(bs[k][d]);if(m&&n!=null){var bt=Date.UTC(+m[1],+m[2]-1,+m[3]);if(bt>last)arr.push([bt,n])}});if(arr.length)out[BJ[k]]=old.concat(arr)})}}catch(e){}   /* also adds days newer than the sheet tab, so an index is never a day or more behind the NAV */
  /* our own rebuilt composites. Source 1: the "Derived Indices" tab carried in the nightly data file (same path as Benchmark NAV). Source 2: data/derived.json, used only until the nightly job carries the tab. */
  DERIVED.forEach(function(n){delete out[n]});
  var drows=null;
  try{var dv=await getVals(RET_ID,"'Derived Indices'!A1:M2000");var tmp=[];
    for(var di=1;di<dv.length;di++){var q=dv[di]||[];tmp.push([q[0]].concat(DERIVED.map(function(n,k){return q[8+k]})))}
    if(tmp.length)drows=tmp}catch(e){drows=null}
  if(!drows){try{var dr=await fetch(BASE+"/data/derived.json",{cache:"no-cache"});if(dr.ok){var dj=await dr.json();if(dj&&dj.rows&&dj.rows.length)drows=dj.rows.map(function(r){return r.slice(0,6)})}}catch(e){}}
  if(drows){DERIVED.forEach(function(n){out[n]=[]});
    drows.forEach(function(q){var dm=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(q[0]||""));if(!dm)return;var dt=Date.UTC(+dm[1],+dm[2]-1,+dm[3]);
      DERIVED.forEach(function(n,k){var x=num(q[1+k]);if(x!=null)out[n].push([dt,x])})});
    DERIVED.forEach(function(n){if(!out[n].length)delete out[n]})}
  return benchData=out;
}
var HOUSES={"Altiva SIF":["Edelweiss Mutual Fund","Edelweiss MF"],"Apex SIF":["Aditya Birla Sun Life Mutual Fund","ABSL MF"],"Arthaya SIF":["Union Mutual Fund","Union MF"],"Arudha SIF":["Bandhan Mutual Fund","Bandhan MF"],"Diviniti SIF":["ITI Mutual Fund","ITI MF"],"DynaSIF SIF":["360 ONE Mutual Fund","360 ONE MF"],"Eminence SIF":["AlphaGrep Mutual Fund","AlphaGrep MF"],"H-SIF":["HDFC Mutual Fund","HDFC MF"],"Infinity SIF":["Kotak Mahindra Mutual Fund","Kotak MF"],"MSIF":["Mahindra Manulife Mutual Fund","Mahindra Manulife MF"],"Magnum SIF":["SBI Mutual Fund","SBI MF"],"Platinum SIF":["Mirae Asset Mutual Fund","Mirae Asset MF"],"Prism SIF":["JioBlackRock Mutual Fund","JioBlackRock MF"],"RedHex SIF":["HSBC Mutual Fund","HSBC MF"],"SUMMIT SIF":["Invesco Mutual Fund","Invesco MF"],"Sapphire SIF":["Franklin Templeton Mutual Fund","Franklin Templeton MF"],"Select SIF":["Sundaram Mutual Fund","Sundaram MF"],"Titanium SIF":["Tata Mutual Fund","Tata MF"],"WSIF":["The Wealth Company Mutual Fund","The Wealth Company MF"],"iSIF SIF":["ICICI Prudential Mutual Fund","ICICI Prudential MF"],"qsif SIF":["quant Mutual Fund","quant MF"]};   // fallback; the live list is the "SIF Houses" tab
var AMCL={"Altiva SIF":"edelweiss-clean-mark.webp","Apex SIF":"aditya-birla-sun-life-clean-mark.webp","Arthaya SIF":"union-clean-mark.webp","Arudha SIF":"bandhan-mark.webp","Diviniti SIF":"iti-clean-mark.webp","DynaSIF SIF":"360-one.webp","Eminence SIF":"eminence.webp","H-SIF":"hdfc.webp","Infinity SIF":"kotak.webp","MSIF":"mahindra-manulife.webp","Magnum SIF":"sbi-symbol.webp","Platinum SIF":"mirae-asset-clean-mark.webp","Prism SIF":"jio-blackrock.webp","RedHex SIF":"hsbc.webp","SUMMIT SIF":"invesco.webp","Sapphire SIF":"franklin-templeton-clean-mark.webp","Select SIF":"select-sif.webp","Titanium SIF":"tata.webp","WSIF":"wealth-company-mark.webp","iSIF SIF":"icici-prudential-mark.webp","qsif SIF":"quant-clean-mark.webp","Numa SIF":"numa.webp"};
function lgk(k){var f=AMCL[k];return f?"<img class=\"lg\" src=\""+BASE+"/img/amc/"+f+"\" alt=\"\" width=\"20\" height=\"20\" loading=\"lazy\" decoding=\"async\">":""}
function lg(r){return r?lgk(r.sif):""}
function houseOf(r){var k=r&&r.sif,h=(S.houses&&S.houses[k])||HOUSES[k];return h?{full:h[0],short:h[1]||h[0]}:null}
/* the mutual fund house behind a SIF, in brackets after the fund name in search lists */
function amcTag(r){var h=houseOf(r);return h?' <i class="amc">('+esc(h.full)+')</i>':''}
function peerOf(r){var k=skey(r.name);return S.tags[k]||PEER[k]||null}
function lastCompleteKey(){var d=new Date(),y=d.getUTCFullYear(),m=d.getUTCMonth();m--;if(m<0){m=11;y--}return y+"-"+(m<9?"0":"")+(m+1)}
function latestQ(r){
  var M=S.monthly;if(!M||!M.q)return null;
  var regId=r.id;if(!M.q[regId])return null;
  var ks=Object.keys(M.q[regId]).filter(function(k){return k<=lastCompleteKey()}).sort();
  if(!ks.length)return null;var k=ks[ks.length-1];
  return {q:M.q[regId][k],month:k,rank:M.rank&&M.rank[regId]?M.rank[regId][k]:null};
}
var CMIN=3,CK=3,CW={1:4,2:3,3:2,4:1},GOLD_MIN=12,GOLD_PCT=66.5,SILVER_PCT=100/3;   // CK: months of neutral prior, so a long Q1 record outweighs a short one
function cons(regId){
  var M=S.monthly;if(!M||!M.q||!regId||!M.q[regId])return null;
  var cur=lastCompleteKey(),ks=Object.keys(M.q[regId]).filter(function(k){return k<=cur}).sort();
  var cnt=[0,0,0,0],tot=0,sq=0;ks.forEach(function(k){var q=M.q[regId][k];if(q>=1&&q<=4){cnt[q-1]++;tot+=CW[q];sq+=q}});
  var n=cnt[0]+cnt[1]+cnt[2]+cnt[3],sc=n>=CMIN?Math.round(((tot+2.5*CK)/(n+CK)-1)/3*100):null,mode=null;
  if(n>=CMIN){
    var mean=sq/n,best=Math.max.apply(null,cnt),cand=[];
    cnt.forEach(function(c,i){if(c===best)cand.push(i+1)});
    cand.sort(function(a,b){return Math.abs(a-mean)-Math.abs(b-mean)||b-a});   // tie: the level closest to the fund's average, then the lower one
    mode=cand[0];
  }
  var q1p=n?cnt[0]/n*100:0,medal=n>=GOLD_MIN?(q1p>GOLD_PCT?'gold':q1p>=SILVER_PCT-1e-9?'silver':null):null;
  return {n:n,cnt:cnt,score:sc,mode:mode,q1p:q1p,medal:medal,key:mode?(5-mode)*1000+sc+(medal==='gold'?500:medal==='silver'?250:0):null,months:ks};
}
function cBadge(c){
  if(!c||!c.mode)return "";
  var h='<span class="ct" data-c="'+c.mode+'" title="Most months in Q'+c.mode+' ('+c.cnt[c.mode-1]+' of '+c.n+' ranked months). Consistency score '+c.score+' of 100, weighted for how many months of record the fund has.">C'+c.mode+'</span>';
  if(c.medal)h+='<span class="cm" data-m="'+c.medal+'" title="In Q1 for '+c.q1p.toFixed(1)+'% of '+c.n+' ranked months.">'+(c.medal==='gold'?'Gold':'Silver')+'</span>';
  return h;
}
function medalCls(r){var c=r&&r.id?cons(r.id):null;return c&&c.medal?" mg-"+c.medal:""}
function consOf(r){return cons(r.id)}
function consBand(x){return x>=75?"Very consistent":x>=50?"Consistent":x>=25?"Mixed":"Inconsistent"}
function tagsHtml(r){
  var h="",hs=houseOf(r),p=peerOf(r);
  if(hs)h+="<span class=\"pt hs\" title=\"Mutual fund house behind "+esc(r.sif)+": "+esc(hs.full)+"\">"+esc(hs.short)+"</span>";
  h+=p?"<span class=\"pt\" title=\"Style of management\">"+esc(p)+"</span>":"<span class=\"pt un\" title=\"Not in the reference report. Style of management not mapped yet.\">Unmapped</span>";
  var q=latestQ(r);
  if(q)h+="<span class=\"qb\" data-q=\""+q.q+"\" title=\"Latest monthly quartile ("+esc(monLabel(q.month))+(q.rank?", rank "+esc(q.rank):"")+")\">"+QW[q.q]+"</span>";
  else h+="<span class=\"qb\" data-q=\"0\" title=\"No quartile yet\" style=\"color:var(--muted);border:1px dashed var(--line)\">No rank yet</span>";
  var c=consOf(r);
  h+=cBadge(c);
  var ag=ageInfo(r);if(ag&&ag.days<91)h+="<span class=\"pt un\" title=\"Less than 3 months of NAV. Too early to judge.\">Under 3 months</span>";
  return h;
}
function rwl(r,h,c){return "<a class=\"rwl"+(c?" "+c:"")+"\" href=\""+esc(fundPath(r))+"\" data-rid=\""+esc(r.id)+"\">"+h+"</a>"}
function nameRow(r){var q=latestQ(r);return "<span class=\"nmrow"+medalCls(r)+"\"><b>"+rwl(r,lg(r)+esc(shortName(r.name)))+"</b>"+staleChip(r)+(q?"<span class=\"qb\" data-q=\""+q.q+"\" title=\"Latest monthly rank in its category ("+esc(monLabel(q.month))+")\">"+QW[q.q]+"</span>":"")+starH(r.id)+"</span>"}

/* ---------- monthly ranking ---------- */
function monthTabs(count){
  var t=[],d=new Date(),y=d.getUTCFullYear(),m=d.getUTCMonth();
  for(var i=0;i<count;i++){t.push({tab:"NAV "+MON[m]+"-"+y,key:y+"-"+(m<9?"0":"")+(m+1)});m--;if(m<0){m=11;y--}}
  return t.reverse();
}
function regRows(){return S.rows.filter(function(r){return r.growth&&r.plan==="Regular"&&r.cat})}
function planRows(){return S.rows.filter(function(r){return r.growth&&r.plan===S.plan&&r.cat})}
function allGrowthRows(){return S.rows.filter(function(r){return r.growth&&r.cat})}
async function loadMonthly(){
  if(S.monthly||S.monthlyBusy||!S.mcp||!S.rows.length)return;
  S.monthlyBusy=true;
  var box=$("monthly");
  try{
    var data={},q={},rank={},keys={},from="",vols={},mdds={},days={},dvs={},poss={};
    // 1) stored "Ranking" tab written by the Apps Script (fast)
    try{
      var st=await getVals(RET_ID,"Ranking!A1:O8000");
      for(var i=1;i<st.length;i++){
        var r=st[i];if(!r||!r[0]||!r[3])continue;
        var k=String(r[3]).trim();if(!/^\d{4}-\d{2}$/.test(k))continue;
        (data[r[0]]=data[r[0]]||{})[k]=num(r[5]);keys[k]=1;
        if(num(r[10])!=null&&num(r[13])!=null){(vols[r[0]]=vols[r[0]]||{})[k]=num(r[10]);(mdds[r[0]]=mdds[r[0]]||{})[k]=num(r[11]);(days[r[0]]=days[r[0]]||{})[k]=num(r[12]);(dvs[r[0]]=dvs[r[0]]||{})[k]=num(r[13]);(poss[r[0]]=poss[r[0]]||{})[k]=num(r[14])}
        var qq=/Q([1-4])/.exec(String(r[8]||""));
        if(qq){(q[r[0]]=q[r[0]]||{})[k]=+qq[1];(rank[r[0]]=rank[r[0]]||{})[k]=(r[6]||"")+(r[7]?" of "+r[7]:"")}
      }
      if(Object.keys(keys).length)from="stored";
    }catch(e){if(!e||e.code!=="tool_error")throw e}
    // stored tab written before Direct plans were ranked: work everything out live until the script is run again
    if(from==="stored"){var drs=allGrowthRows().filter(function(r){return r.plan==="Direct"});if(drs.length&&!drs.some(function(r){return data[r.id]}))from=""}
    // 2) otherwise work it out from the monthly NAV tabs
    if(!from){
      data={};q={};rank={};keys={};
      var tabs=monthTabs(13),prev={},done=0;
      box.innerHTML="<div class=\"empty\">Reading month-end NAVs: 0 of "+tabs.length+"…</div>";
      var got=await Promise.all(tabs.map(async function(t){
        var a=[],b=[];
        try{a=await getVals(NAV_ID,"'"+t.tab+"'!A1:A200");b=a.length?await getVals(NAV_ID,"'"+t.tab+"'!E1:AK200"):[]}
        catch(e){if(!e||e.code!=="tool_error")throw e}
        done++;box.innerHTML="<div class=\"empty\">Reading month-end NAVs: "+done+" of "+tabs.length+"…</div>";
        var ends={};
        for(var i=1;i<a.length;i++){
          var id=a[i]&&a[i][0];if(!id)continue;
          var row=b[i]||[],last=null;
          for(var j=row.length-1;j>=0;j--){var nv=num(row[j]);if(nv!=null){last=nv;break}}
          if(last!=null)ends[id]=last;
        }
        return {key:t.key,ends:ends};
      }));
      got.forEach(function(g){
        Object.keys(g.ends).forEach(function(id){
          var pv=prev[id];
          if(pv!=null){(data[id]=data[id]||{})[g.key]=(g.ends[id]/pv-1)*100;keys[g.key]=1}
          prev[id]=g.ends[id];
        });
      });
      var cur=lastCompleteKey(),reg=allGrowthRows();
      Object.keys(keys).forEach(function(k){
        if(k>cur)return;
        ["Regular","Direct"].forEach(function(pl){CATS.forEach(function(c){
          var it=reg.filter(function(r){return r.plan===pl&&r.cat===c[0]&&data[r.id]&&data[r.id][k]!=null}).map(function(r){return {id:r.id,v:data[r.id][k]}});
          var qr=quartiles(it);
          Object.keys(qr.map).forEach(function(id){(q[id]=q[id]||{})[k]=qr.map[id].q;(rank[id]=rank[id]||{})[k]=qr.map[id].rank+" of "+qr.map[id].n});
        })});
      });
      from="live";
    }
    S.monthly={data:data,q:q,rank:rank,keys:Object.keys(keys).sort(),from:from,vol:vols,mdd:mdds,days:days,dvol:dvs,pos:poss};
  }catch(e){box.innerHTML="<div class=\"empty\">"+esc(errMsg(e))+"</div>";S.monthlyBusy=false;return}
  S.monthlyBusy=false;
  renderAll();
}
function monLabel(k){var p=k.split("-");return MON[+p[1]-1]+" "+p[0].slice(2)}
/* leaderboard at the top of Ranking: every fund with a consistency rating, best first, with a bar for the 0 to 100 score */
function renderLeader(){var box=$("lead");if(!box)return;
  if(!S.monthly){box.innerHTML="<h2 class=\"t\"><span class=\"hgr\">Fund</span> consistency leaderboard</h2><div class=\"empty\" style=\"min-height:90vh\">Loading the ranking…</div>";return}
  var all=peers(),rows=all.map(function(r){return {r:r,c:consOf(r)}}).filter(function(x){return x.c&&x.c.mode});
  var md=S.ldSort||"cons",get={cons:function(x){return x.c.key},r3:function(x){return x.r.ret[3]},r5:function(x){return x.r.ret[5]}}[md];
  rows.sort(function(a,b){var p=get(a),q=get(b);if(p==null&&q==null)return 0;if(p==null)return 1;if(q==null)return -1;return q-p});
  var gold=rows.filter(function(x){return x.c.medal==="gold"}).length,silv=rows.filter(function(x){return x.c.medal==="silver"}).length,top=null;
  rows.forEach(function(x){if(!top||x.c.score>top.c.score)top=x});
  var ck=lastCompleteKey(),cards=[[rows.length+" of "+all.length,"Funds rated","need "+CMIN+" ranked months"],[gold+" · "+silv,"Gold · Silver","12 or more ranked months"],[MON[+ck.slice(5,7)-1]+" "+ck.slice(0,4),"Latest ranked month","month-end NAV to month-end NAV"],[top?String(top.c.score):"–","Highest consistency score",top?shortName(top.r.name):"out of 100"]];
  var lim=S.ldAll?rows.length:10,h="<div class=\"radh\"><h2 class=\"t\"><span class=\"hgr\">Fund</span> consistency leaderboard</h2><div class=\"seg\" role=\"group\" aria-label=\"Sort the leaderboard\">"+[["cons","Consistency"],["r3","3M return"],["r5","12M return"]].map(function(o){return "<button type=\"button\" data-ls=\""+o[0]+"\" aria-pressed=\""+(md===o[0]?"true":"false")+"\">"+o[1]+"</button>"}).join("")+"</div></div>"
   +"<div class=\"ggrid lgs\">"+cards.map(function(x){return "<div class=\"gc\"><b>"+esc(x[0])+"</b><span>"+esc(x[1])+"</span><small>"+esc(x[2])+"</small></div>"}).join("")+"</div>"
   +"<div class=\"lrows\" role=\"list\"><div class=\"lhd\" aria-hidden=\"true\"><span>#</span><span>Fund</span><span>Latest month</span><span>3M</span><span>12M</span><span>Consistency</span></div>";
  rows.slice(0,lim).forEach(function(x,i){var r=x.r,c=x.c,q=latestQ(r),hs=houseOf(r);
    h+="<button type=\"button\" class=\"lrow\" role=\"listitem\" data-open=\""+esc(r.id)+"\"><span class=\"lpos"+(c.medal?" "+c.medal:"")+"\">"+(i+1)+"</span>"
     +"<span class=\"lnm\"><b>"+lg(r)+esc(shortName(r.name))+"</b><small>"+esc(r.cat)+(hs?" · "+esc(hs.short):"")+"</small></span>"
     +"<span class=\"lq1\">"+(q?"<span class=\"qb\" data-q=\""+q.q+"\">"+QW[q.q]+"</span>":"–")+"</span>"
     +"<span class=\"lv mono "+cls(r.ret[3])+"\" data-l=\"3M\">"+fmtPct(r.ret[3])+"</span><span class=\"lv mono "+cls(r.ret[5])+"\" data-l=\"12M\">"+fmtPct(r.ret[5])+"</span>"
     +"<span class=\"lsc\">"+cBadge(c)+"<span class=\"lbar\" title=\"Consistency score "+c.score+" of 100\"><i style=\"width:"+Math.max(4,c.score)+"%\"></i></span><em>"+c.score+"</em></span></button>"});
  h+="</div>";
  if(rows.length>10)h+="<button type=\"button\" class=\"btn lmore\" data-lall=\"1\">"+(S.ldAll?"Show top 10 only":"Show all "+rows.length+" rated funds")+"</button>";
  h+="<p class=\"note\">Score is 0 to 100 and is weighted for how many months of record a fund has. A relative ranking on past data, not a prediction.</p>";
  put(box,h)}
/* Performance page: four filters that work together, one list sorted by return */
var PFV=[["low","Low, under 5%"],["mid","Medium, 5-10%"],["high","High, 10% or more"],["none","Not enough NAVs yet"]],PFC=[["medal","Gold or Silver"],["1","C1, mostly top 25%"],["2","C2, upper middle"],["3","C3, lower middle"],["4","C4, bottom 25%"],["none","Not rated yet"]];
function pfVol(r){var v=(S.risk[r.id]||{}).vol;return v==null||!isFinite(v)?"none":v<5?"low":v<10?"mid":"high"}
function pfHit(r,k,v){if(!v)return true;if(k==="cat")return r.cat===v;if(k==="sty")return (peerOf(r)||"Unmapped")===v;if(k==="vol")return pfVol(r)===v;
  var c=consOf(r),m=c&&c.mode;return v==="medal"?!!(m&&c.medal):v==="none"?!m:String(m||"")===v}
function renderPf(){var box=$("pfx");if(!box||!S.rows)return;
  var P=S.pf||(S.pf={cat:"",sty:"",con:"",vol:"",per:"r3",d:-1,all:0}),all=peers(),ks=["cat","sty","con","vol"],st={};
  all.forEach(function(r){st[peerOf(r)||"Unmapped"]=1});
  var O={cat:CATS.map(function(c){return [c[0],c[0]]}),sty:Object.keys(st).sort(function(a,b){return a==="Unmapped"?1:b==="Unmapped"?-1:a.localeCompare(b)}).map(function(k){return [k,k==="Unmapped"?"Not mapped yet":k]}),con:PFC,vol:PFV},A={cat:"All categories",sty:"All styles",con:"All levels",vol:"All levels"};
  ks.forEach(function(k){var el=q1('#pfx [data-pf="'+k+'"]'),rest=all.filter(function(r){return ks.every(function(j){return j===k||pfHit(r,j,P[j])})}),wait=k==="con"&&!S.monthly;
    var h='<option value="">'+(wait?"Loading…":A[k])+"</option>"+(wait?"":O[k].map(function(o){var n=rest.filter(function(r){return pfHit(r,k,o[0])}).length;return '<option value="'+esc(o[0])+'"'+(n||P[k]===o[0]?"":" disabled")+">"+esc(o[1])+(P[k]===o[0]?"":" ("+n+")")+"</option>"}).join(""));
    if(el._h!==h){el.innerHTML=h;el._h=h}el.disabled=wait;el.value=P[k];el.classList.toggle("on",!!P[k])});
  var PR=[["r2","1M",2,"1 month"],["r3","3M",3,"3 months"],["r4","6M",4,"6 months"],["r5","1Y",5,"1 year"],["r6","2Y",6,"2 years"],["r7","3Y",7,"3 years"]],cur=PR.filter(function(o){return o[0]===P.per})[0];
  $("pfPer").innerHTML=PR.map(function(o){var any=all.some(function(r){return r.ret[o[2]]!=null});return '<button type="button" data-pp="'+o[0]+'" aria-pressed="'+(P.per===o[0])+'"'+(any?"":' disabled title="No SIF has a record of '+o[3]+' yet"')+">"+o[1]+"</button>"}).join("");
  $("pfDir").innerHTML=P.d<0?"<span>Highest first</span> <span aria-hidden=\"true\">▼</span>":"<span>Lowest first</span> <span aria-hidden=\"true\">▲</span>";$("pfDir").setAttribute("aria-label",P.d<0?"Sorted highest return first. Press for lowest first":"Sorted lowest return first. Press for highest first");
  $("pfReset").hidden=!ks.some(function(k){return P[k]});
  var list=all.filter(function(r){return ks.every(function(k){return pfHit(r,k,P[k])})}),v=function(r){return r.ret[cur[2]]};
  list.sort(function(a,b){var x=v(a),y=v(b);if(x==null&&y==null)return shortName(a.name).localeCompare(shortName(b.name));if(x==null)return 1;if(y==null)return -1;return P.d*(x-y)});
  var w=list.map(v).filter(function(x){return x!=null}).length,cell=function(o,x,g){return '<td class="n mono pr'+(o===cur?" on":"")+(g?" ":" ")+cls(x)+'" data-l="'+o[1]+'">'+(x==null?"–":fmtPct(x).replace("%",'<i>%</i>'))+"</td>"};
  put($("pfSum"),!list.length?"No fund matches this combination.":"<b>"+list.length+" "+(list.length===1?"fund":"funds")+"</b>, sorted by "+cur[3].replace(" ","-").replace(/s$/,"")+" return"+(w<list.length?" ("+(w||"none")+" with this record)":""));
  var lim=P.all?list.length:10;
  put($("pfList"),!list.length?'<div class="empty">Try fewer filters, or press Reset all.</div>':'<table class="pft"><thead><tr><th class="n">#</th><th>Fund</th><th>Category</th><th>Style</th><th>Consistency</th><th class="n">Volatility</th>'+PR.map(function(o){var any=o===cur||all.some(function(r){return r.ret[o[2]]!=null});return '<th class="n'+(o===cur?" on":"")+'"'+(o===cur?' aria-sort="'+(P.d<0?"descending":"ascending")+'"':"")+">"+(any?'<button type="button" data-pfd="'+o[0]+'">'+o[1]+"</button>":o[1])+"</th>"}).join("")+"</tr></thead><tbody>"
   +(list.length>1?'<tr class="pfa"><td class="n"></td><td class="pfnm"><b>Average of these funds</b></td><td class="wd" colspan="4"></td>'+PR.map(function(o){var x=list.map(function(r){return r.ret[o[2]]}).filter(function(z){return z!=null});return cell(o,x.length?x.reduce(function(a,b){return a+b},0)/x.length:null,1)}).join("")+"</tr>":"")
   +list.slice(0,lim).map(function(r,i){var c=consOf(r),k=(S.risk[r.id]||{}).vol,x=v(r),cb=c&&c.mode?cBadge(c):'<span class="note">Not rated</span>',sty=peerOf(r)||"Not mapped",vt=k!=null?k.toFixed(1)+"%":"–";
     return '<tr data-id="'+esc(r.id)+'"><td class="n mono mut">'+(x==null?"–":i+1)+'</td><td class="pfnm"><b>'+rwl(r,lg(r)+esc(gpCase(shNm(r))))+'</b><small class="pfm">'+esc(r.cat)+" · "+esc(sty)+'<br>'+cb+" · Volatility "+vt+'</small></td><td class="wd">'+esc(r.cat)+'</td><td class="wd">'+esc(sty)+'</td><td class="wd">'+cb+'</td><td class="wd n mono">'+vt+'</td>'+PR.map(function(o){return cell(o,r.ret[o[2]])}).join("")+"</tr>"}).join("")+"</tbody></table>"
   +(list.length>10?'<button type="button" class="btn lmore" data-pfall="1">'+(P.all?"Show first 10 only":"Show all "+list.length+" funds")+"</button>":""))}
function renderMonthly(){
  renderPf();renderLeader();
  var box=$("monthly"),M=S.monthly;
  if(!M){loadMonthly();return}
  var cur=lastCompleteKey(),keys=M.keys.filter(function(k){return k<=cur}).slice(-12);
  if(!keys.length){box.innerHTML="<div class=\"empty\">No completed month yet with two month-end NAVs.</div>";return}
  var rows=planRows(),ms=S.mSort||(S.mSort={k:null,d:-1});
  var stat=function(r){var top=0,tot=0;keys.forEach(function(k){var qq=M.q[r.id]&&M.q[r.id][k];if(M.data[r.id][k]!=null&&qq){tot++;if(qq<=2)top++}});return {top:top,tot:tot}};
  var val=function(r){
    if(ms.k==="name")return shortName(r.name);
    if(ms.k==="top"){var t=stat(r);return t.tot?t.top/t.tot:null}
    if(ms.k==="cons"){var c=cons(r.id);return c&&c.key!=null?c.key:null}
    return M.data[r.id][ms.k];
  };
  var th=function(k,l){return "<th data-mk=\""+k+"\" aria-sort=\""+(ms.k===k?(ms.d>0?"ascending":"descending"):"none")+"\"><button type=\"button\">"+esc(l)+"</button></th>"};
  var h="<div class=\"scroll\"><table class=\"mtab\"><thead><tr>"+th("name","Scheme")+keys.map(function(k){return th(k,monLabel(k))}).join("")+th("top","Top half")+th("cons","Consistency")+"</tr></thead><tbody>";
  CATS.forEach(function(c){
    var list=rows.filter(function(r){return r.cat===c[0]&&M.data[r.id]});
    if(!list.length)return;
    if(ms.k)list.sort(function(a,b){var x=val(a),y=val(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return typeof x==="string"?ms.d*x.localeCompare(y):ms.d*(x-y)});
    h+="<tr class=\"cat\"><td colspan=\""+(keys.length+3)+"\">"+esc(c[0])+"</td></tr>";
    list.forEach(function(r){
      var st=stat(r);
      h+="<tr data-id=\""+esc(r.id)+"\"><td title=\""+esc(r.name)+"\">"+nameRow(r)+cmpBtn(r)+"</td>";
      keys.forEach(function(k){
        var v=M.data[r.id][k],qq=M.q[r.id]&&M.q[r.id][k];
        if(v==null){h+="<td>–</td>";return}
        h+="<td>"+(qq?"<span class=\"qb\" data-q=\""+qq+"\">Q"+qq+"</span> ":"")+"<span class=\"mono "+cls(v)+"\">"+fmtPct(v)+"</span></td>";
      });
      h+="<td class=\"mono\">"+(st.tot?st.top+"/"+st.tot:"–")+"</td><td>"+(function(){var c=cons(r.id);return c&&c.mode?cBadge(c):"<span class=\"note\">"+(c?c.n+"/"+CMIN:"–")+"</span>"})()+"</td></tr>";
    });
  });
  box.innerHTML=h+"</tbody></table></div><div class=\"note\">Monthly ranks come from "+(M.from==="stored"?"the stored Ranking tab.":"month-end NAVs read live from the NAV History tabs. Run the ranking script to store them in your sheets and load faster.")+"</div>";
}

/* ---------- screener ---------- */
var GK={since:"since",vol:"vol",dd:"dd",best:"best",worst:"worst",psd:"psd",pdd:"pdd",pso:"pso",psh:"psh",q3:"q",cons:"cons"};
var COLS=[
 ["name","Scheme",function(r){return shortName(r.name)}],
 ["r2","1M",function(r){return r.ret[2]}],["r3","3M",function(r){return r.ret[3]}],["r4","6M",function(r){return r.ret[4]}],["r5","12M",function(r){return r.ret[5]}],
 ["since","Since start",function(r){return r.since}],
 ["vol","How bumpy",function(r){return (S.risk[r.id]||{}).vol}],["dd","Worst fall",function(r){return (S.risk[r.id]||{}).dd}],
 ["best","Best day",function(r){return (S.risk[r.id]||{}).best}],["worst","Worst day",function(r){return (S.risk[r.id]||{}).worst}],
 ["psd","Ups and downs 6M",function(r){var p=parOf(r);return p?p.sd:null}],["pdd","Fall bumpiness 6M",function(r){var p=parOf(r);return p?p.dd:null}],["pso","Reward for fall risk 6M",function(r){var p=parOf(r);return p?p.sortino:null}],["psh","Reward for bumpiness 6M",function(r){var p=parOf(r);return p?p.sharpe:null}],
 ["q3","3M rank",null],
 ["cons","Steadiness",function(r){var c=consOf(r);return c&&c.key!=null?c.key:null}]
];
function fillScreenOpts(rows){
  var st={},ho={};
  rows.forEach(function(r){st[peerOf(r)||"Unmapped"]=1;var h=houseOf(r);ho[h?h.short:"Other"]=1});
  function fill(id,keys,all){var el=$(id);if(!el)return;var cur=(S.f||{})[el.dataset.f]||"";
    var want=Object.keys(keys).sort(function(a,b){return a==="Unmapped"||a==="Other"?1:b==="Unmapped"||b==="Other"?-1:a.localeCompare(b)});
    var sig=want.join("|");if(el.dataset.sig===sig)return;el.dataset.sig=sig;
    el.innerHTML="<option value=\"\">"+all+"</option>"+want.map(function(k){return "<option value=\""+esc(k)+"\">"+esc(k)+"</option>"}).join("");el.value=cur}
  fill("fStyle",st,"All styles");fill("fHouse",ho,"All fund houses");
}
/* Screener v3: tabs choose the columns and the filters, checkboxes switch on a range slider, a star saves a fund */
var RG={r2:["1M return",1,function(r){return r.ret[2]}],r3:["3M return",1,function(r){return r.ret[3]}],r4:["6M return",1,function(r){return r.ret[4]}],r5:["12M return",1,function(r){return r.ret[5]}],since:["Since start",1,function(r){return r.since}],
  vol:["How bumpy (yearly)",1,function(r){return (S.risk[r.id]||{}).vol}],dd:["Worst fall",1,function(r){return (S.risk[r.id]||{}).dd}],so:["Reward for fall risk 6M",0,function(r){var p=parOf(r);return p?p.sortino:null}],sh:["Reward for bumpiness 6M",0,function(r){var p=parOf(r);return p?p.sharpe:null}]};
var RGP=["r2","r3","r4","r5","since"],RGR=["vol","dd","so","sh"];
S.rg=S.rg||{};S.rgOn=S.rgOn||{};S.scTab=S.scTab||"all";
function rgExt(k){var lo=1/0,hi=-1/0;peers().forEach(function(r){var v=RG[k][2](r);if(v!=null&&isFinite(v)){if(v<lo)lo=v;if(v>hi)hi=v}});if(lo===1/0)return null;var st=(hi-lo)>30?1:.1;return {lo:Math.floor(lo/st)*st,hi:Math.ceil(hi/st)*st,st:st}}
function rgFmt(k,v,e){var d=e.st<1?1:0;return (v>0&&RG[k][1]?"+":"")+v.toFixed(d)+(RG[k][1]?"%":"")}
function rgCard(k){var e=rgExt(k);if(!e)return "";var c=S.rg[k]||[e.lo,e.hi],span=(e.hi-e.lo)||1;
  return "<div class=\"rgc\" data-k=\""+k+"\"><div class=\"rgh\"><b>"+esc(RG[k][0])+"</b><button type=\"button\" class=\"rgx\" data-rgx=\""+k+"\" aria-label=\"Remove "+esc(RG[k][0])+" filter\">×</button></div><div class=\"rgv\"><output data-o=\"0\">"+rgFmt(k,c[0],e)+"</output><output data-o=\"1\">"+rgFmt(k,c[1],e)+"</output></div>"
   +"<div class=\"rgs\"><div class=\"rgt\"><i style=\"left:"+((c[0]-e.lo)/span*100)+"%;width:"+((c[1]-c[0])/span*100)+"%\"></i></div><input type=\"range\" data-rgi=\"0\" aria-label=\""+esc(RG[k][0])+" minimum\" min=\""+e.lo+"\" max=\""+e.hi+"\" step=\""+e.st+"\" value=\""+c[0]+"\"><input type=\"range\" data-rgi=\"1\" aria-label=\""+esc(RG[k][0])+" maximum\" min=\""+e.lo+"\" max=\""+e.hi+"\" step=\""+e.st+"\" value=\""+c[1]+"\"></div></div>"}
function renderSfPanes(){[["sfRgP",RGP],["sfRgR",RGR]].forEach(function(a){var el=$(a[0]);if(!el)return;
  el.innerHTML="<div class=\"sfck\">"+a[1].map(function(k){return "<label class=\"sfk\"><input type=\"checkbox\" data-rgk=\""+k+"\""+(S.rgOn[k]?" checked":"")+">"+esc(RG[k][0])+"</label>"}).join("")+"</div><div class=\"rgcards\">"+a[1].filter(function(k){return S.rgOn[k]}).map(rgCard).join("")+"</div>"+(a[1].some(function(k){return S.rgOn[k]})?"":"<p class=\"note\" style=\"margin:8px 0 0\">Tick a measure to set a range for it.</p>")})}
function sfSyncQuick(){var F=S.f||{};[].forEach.call(qa("#sfQuick [data-quick]"),function(i){var kv=i.dataset.quick.split(":");i.checked=F[kv[0]]===kv[1]})}
function sfTab(t){S.scTab=t;[].forEach.call($("sfTabs").children,function(b){b.setAttribute("aria-selected",b.dataset.st===t?"true":"false")});if(t==="best"&&!SCP[S.sort.k])S.sort={k:"r3",d:-1};if(t==="cons")S.sort={k:"cons",d:-1};renderScreen()}
function starBtn(r){var on=svGet().indexOf(inPlan(r.id))>=0;return "<button type=\"button\" class=\"starb"+(on?" on":"")+"\" data-star=\""+esc(r.id)+"\" aria-pressed=\""+(on?"true":"false")+"\" aria-label=\"Save "+esc(shortName(r.name))+"\" title=\"Save this fund\">"+heartI()+"</button>"}
/* the simple list: scheme, category, return for the chosen period, score; wider screens add type, bumpiness, worst fall and 3M rank */
function s2Table(list,pk,q3,hmap){
  var ar=function(k){return S.sort.k===k?(S.sort.d>0?"ascending":"descending"):"none"},th=function(k,l,c){return "<th data-k=\""+k+"\" class=\""+(c||"")+"\" aria-sort=\""+ar(k)+"\"><button type=\"button\">"+l+"</button>"+(k==="vol"||k==="dd"?gq(GK[k]):"")+"</th>"};
  var lab=({r2:"1M",r3:"3M",r4:"6M",r5:"12M",since:"Total"})[pk];
  put($("tbl"),"<thead><tr>"+th("name","Scheme")+"<th>Category</th><th class=\"wd\">Type</th>"+th(pk,lab+" return","n")+th("vol","How bumpy","n wd")+th("dd","Worst fall","n wd")+"<th class=\"wd\">3M rank</th>"+th("cons","Score","n")+"</tr></thead><tbody>"+list.map(function(r){
    var k=S.risk[r.id]||{},c=consOf(r),v=scrVal(r,pk),q=q3[r.id];
    return "<tr data-id=\""+esc(r.id)+"\"><td><div class=\"s2n\"><span class=\"fmg\">"+lg(r)+"</span><div><b>"+rwl(r,esc(gpCase(shNm(r))))+"</b>"+staleChip(r)+(hmap[r.id]?"<div class=\"dhs\">"+holdTag(hmap[r.id],r)+"</div>":"")+"<span class=\"s2k\">"+cmpBtn(r)+starH(r.id)+"</span></div></div></td><td class=\"c\">"+esc(r.cat)+"</td><td class=\"wd c\">"+esc(peerOf(r)||"\u2013")+"</td><td class=\"n mono "+cls(v)+"\">"+fmtPct(v)+"</td><td class=\"n mono wd\">"+(k.vol!=null?f2(k.vol)+"%":"\u2013")+"</td><td class=\"n mono wd neg\">"+(k.dd!=null?f2(k.dd)+"%":"\u2013")+"</td><td class=\"wd\">"+(q?"<span class=\"qb\" data-q=\""+q+"\">"+QW[q]+"</span>":"\u2013")+"</td><td class=\"n mono\">"+(c&&c.score!=null?c.score:"\u2013")+"</td></tr>"}).join("")+(list.length?"":"<tr><td colspan=\"8\" class=\"empty\">No scheme matches. Try fewer filters.</td></tr>")+"</tbody>")}
function s2Sync(rows){var F=S.f||{},c=$("s2Cat"),s=$("s2Sty");
  if(c.options.length<2)CATS.forEach(function(x){c.add(new Option(x[0],x[0]))});
  var st={};rows.forEach(function(r){st[peerOf(r)||"Unmapped"]=1});var sig=Object.keys(st).sort().join("|");if(s.dataset.sig!==sig){s.dataset.sig=sig;s.length=1;sig.split("|").forEach(function(k){s.add(new Option(k==="Unmapped"?"Not mapped yet":k,k))})}
  c.value=S.fCat||"";s.value=F.style||"";$("s2Band").value=F.band||"";if(SCP[S.sort.k])$("s2Per").value=S.sort.k;$("s2Sort").value=S.sort.k;if($("s2Sort").selectedIndex<0)$("s2Sort").value="r3"}
function s2Apply(){S.f=S.f||{};S.fCat=$("s2Cat").value;$("fCat").value=S.fCat;S.f.style=$("s2Sty").value;$("fStyle").value=S.f.style;S.f.band=$("s2Band").value;S.sortPick=1;S.sort={k:$("s2Per").value,d:-1};renderScreen();
  if(document.documentElement.classList.contains("mm"))$("sfTabs").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"})}
function renderScreen(){
  var rows=peers();
  if(!S.rgInit){S.rgInit=1;renderSfPanes()}sfSyncQuick();
  var sel=$("fCat");if(sel.options.length<2)CATS.forEach(function(c){var o=document.createElement("option");o.value=c[0];o.textContent=c[0];sel.appendChild(o)});
  var q3={};CATS.forEach(function(c){var q=quartiles(rows.filter(function(r){return r.cat===c[0]&&r.ret[3]!=null}).map(function(r){return {id:r.id,v:r.ret[3]}}));Object.keys(q.map).forEach(function(id){q3[id]=q.map[id].q})});
  fillScreenOpts(rows);
  var F=S.f||{},total=rows.length,qw=S.fQ?qWords(S.fQ):[],hmap={};
  var list=rows.filter(function(r){
    if(S.fCat&&r.cat!==S.fCat)return false;
    if(S.fQ&&(r.name+" "+r.sif).toLowerCase().indexOf(S.fQ)<0){var hh=holdOf(r,qw);if(!hh)return false;hmap[r.id]=hh}
    if(F.style&&(peerOf(r)||"Unmapped")!==F.style)return false;
    if(F.band){var fb=fsOf(r);if(!fb||fb.band!==F.band)return false}
    if(F.house){var hs=houseOf(r);if((hs?hs.short:"Other")!==F.house)return false}
    if(F.q&&String(q3[r.id])!==F.q)return false;
    if(F.c){var c=consOf(r),m=c&&c.mode;
      if(F.c==="medal"){if(!c||!c.medal)return false}
      else if(F.c==="gold"||F.c==="silver"){if(!c||c.medal!==F.c)return false}
      else if(F.c==="none"){if(m)return false}
      else if(!m||String(m)!==F.c)return false}
    if(F.age){var a=ageInfo(r),d=a?a.days:null;if(d==null)return false;
      if(F.age==="new"&&d>=91)return false;if(F.age==="mid"&&(d<91||d>=365))return false;if(F.age==="old"&&d<365)return false}
    for(var rk in S.rg){var rr=S.rg[rk];if(!S.rgOn[rk]||!rr)continue;var rv=RG[rk][2](r);if(rv==null||rv<rr[0]-1e-9||rv>rr[1]+1e-9)return false}
    return true});
  var nf=(S.fCat?1:0)+(S.fQ?1:0)+Object.keys(F).filter(function(k){return F[k]!==""&&F[k]!=null}).length+Object.keys(S.rg).filter(function(k){return S.rgOn[k]&&S.rg[k]}).length;
  var nAll=list.length,tb=S.scTab||"all",pk=SCP[S.sort.k]?S.sort.k:(S.s2P||"r3");S.s2P=pk;
  /* tabs work on top of the filters: top ranked = Q1 in its category over 3 months, consistent = consistency score of 50 or more */
  if(tb==="top")list=list.filter(function(r){return q3[r.id]===1});
  else if(tb==="cons")list=list.filter(function(r){var c=consOf(r);return c&&c.score!=null&&c.score>=50});
  else if(tb==="best")list=list.filter(function(r){return scrVal(r,pk)!=null}).sort(function(a,b){return scrVal(b,pk)-scrVal(a,pk)}).slice(0,10);
  $("sfTabs").firstElementChild.textContent="All funds ("+nAll+")";
  var nn=$("s2Note");nn.hidden=tb==="all";nn.textContent=tb==="top"?"Funds in the top 25% (Q1) of their own category over 3 months.":tb==="cons"?"Funds with a consistency score of 50 or more out of 100. Needs at least "+CMIN+" ranked months.":tb==="best"?"The 10 highest returns over "+SCP[pk][0]+" among the matching funds. Categories differ in risk, so compare within a category.":"";
  $("sfCount").textContent=list.length+(list.length===1?" result":" results")+(nf?" · "+nf+(nf===1?" filter":" filters")+" on":"");
  $("sfClear").disabled=!nf&&tb==="all";s2Sync(rows);
  $("sfOpen").firstElementChild.textContent="More filters";$("sfShow").textContent="Show "+list.length+(list.length===1?" fund":" funds");
  var col=COLS.find(function(c){return c[0]===S.sort.k})||COLS[2];
  var get=function(r){return col[0]==="q3"?(q3[r.id]==null?null:q3[r.id]):col[2](r)};
  list.sort(function(a,b){
    var x=get(a),y=get(b);
    if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;
    if(typeof x==="string")return S.sort.d*x.localeCompare(y);
    // quartile: 1 is best, so descending sort puts Q1 first
    if(col[0]==="q3")return -S.sort.d*(x-y);
    return S.sort.d*(x-y);
  });
  S.scView={list:list.slice(),nf:nf,qw:qw,total:total};
  /* a stock typed in the search: largest holding first, until the person picks a column to sort by */
  if(S.fQ&&!S.sortPick){list.forEach(function(r){if(!hmap[r.id]){var hh=holdOf(r,qw);if(hh)hmap[r.id]=hh}});
    if(Object.keys(hmap).length)list.sort(function(a,b){var x=hmap[a.id],y=hmap[b.id],nx=x?0:1,ny=y?0:1;return nx-ny||(y?y[1]:0)-(x?x[1]:0)})}
  if(!S.allCols){s2Table(list,pk,q3,hmap);$("tbl").dataset.tab="s2";$("sfCols").textContent="Show all columns";return}
  var h="<thead><tr>"+COLS.map(function(c){return "<th data-k=\""+c[0]+"\" aria-sort=\""+(S.sort.k===c[0]?(S.sort.d>0?"ascending":"descending"):"none")+"\"><button type=\"button\">"+esc(c[1])+"</button>"+(GK[c[0]]?gq(GK[c[0]]):"")+"</th>"}).join("")+"</tr></thead><tbody>";
  list.forEach(function(r){
    var k=S.risk[r.id]||{},q=q3[r.id];
    h+="<tr data-id=\""+esc(r.id)+"\"><td title=\""+esc(r.name)+"\">"+nameRow(r)+"<div class=\"note\" style=\"margin:0\">"+esc(r.cat)+(houseOf(r)?" · "+esc(houseOf(r).short):"")+"</div>"+(hmap[r.id]?"<div class=\"dhs\">"+holdTag(hmap[r.id],r)+"</div>":"")+"<div class=\"rowact\">"+cmpBtn(r)+starBtn(r)+"</div></td>"
     +[r.ret[2],r.ret[3],r.ret[4],r.ret[5],r.since].map(function(v){return "<td class=\"mono "+cls(v)+"\">"+fmtPct(v)+"</td>"}).join("")
     +"<td class=\"mono\">"+(k.vol!=null?f2(k.vol)+"%":"–")+"</td><td class=\"mono neg\">"+(k.dd!=null?f2(k.dd)+"%":"–")+"</td>"
     +"<td class=\"mono pos\">"+fmtPct(k.best)+"</td><td class=\"mono neg\">"+fmtPct(k.worst)+"</td>"
     +"<td class=\"mono\">"+pf(r,"sd",1)+"</td><td class=\"mono\">"+pf(r,"dd",1)+"</td><td class=\"mono\">"+pf(r,"sortino")+"</td><td class=\"mono\">"+pf(r,"sharpe")+"</td>"
     +"<td>"+(q?"<span class=\"qb\" data-q=\""+q+"\">"+QW[q]+"</span>":"–")+"</td>"
     +"<td>"+(function(){var c=consOf(r);return c&&c.mode?cBadge(c):"<span class=\"note\" title=\"Needs "+CMIN+" ranked months\">"+(c?c.n+"/"+CMIN:"–")+"</span>"})()+"</td></tr>";
  });
  if(!list.length)h+="<tr><td colspan=\""+COLS.length+"\" class=\"empty\">No schemes match.</td></tr>";
  $("tbl").innerHTML=h+"</tbody>";$("tbl").classList.remove("scr-lite");$("tbl").dataset.tab="all";var scb=$("sfCols");if(scb)scb.textContent=S.allCols?"Show fewer columns":"Show all columns";
  var kn=Object.keys(S.risk).length;
  if(!kn&&S.rows.length)$("tbl").insertAdjacentHTML("beforebegin","");
}


/* ---------- SIF Lab ---------- */
var LABS=[["find","Find My SIF","Answer seven short questions and see which strategies match your style.","Find My <i>SIF</i>"],["whatif","What if","See what a past start date would have felt like, rough patches included.","What <i>if</i>"],["cush","Fall Cushion","How much each fund fell on the days the market fell.","Fall <i>Cushion</i>"],["pain","₹10 lakh Pain Meter","The worst dip and the recovery time on the minimum ticket.","₹10 lakh <i>Pain</i> Meter"],["persona","Fund Personality","A plain-words profile of each fund: swings, falls and market link.","Fund <i>Personality</i>"],["mixlab","MIXLAB","Mix two or three SIFs and see how the combination would have behaved.","MIX<i>LAB</i>"]];
var LABTABS=["labs","find","whatif","cush","pain","persona"];
/* SIF Lab hub: one round, gently floating lab doodle per tool (22 Dec 2026) */
var LABD={"find": "<path class=\"y\" d=\"M30 96h54q6 0 6 6v3H24v-3q0-6 6-6z\"/><path class=\"k\" d=\"M30 96h54q6 0 6 6v3H24v-3q0-6 6-6zM26 78h34M70 40q24 8 22 32-2 18-20 24M44 78q4 12 18 12 16 0 18-16 1-10-8-16\"/><g transform=\"rotate(38 58 44)\"><rect class=\"w k\" x=\"47\" y=\"20\" width=\"22\" height=\"40\" rx=\"3\"/><rect class=\"d k\" x=\"50\" y=\"8\" width=\"16\" height=\"12\" rx=\"2\"/><rect class=\"y k\" x=\"52\" y=\"60\" width=\"12\" height=\"9\" rx=\"1.5\"/></g><circle class=\"y k\" cx=\"73\" cy=\"52\" r=\"7\"/><circle class=\"w\" cx=\"73\" cy=\"52\" r=\"2.5\"/>", "whatif": "<path class=\"w\" d=\"M51 42v22L30 97q-4 9 7 9h46q11 0 7-9L69 64V42z\"/><path class=\"y\" d=\"M42 80q9-8 18-2t18-1l11 19q3 8-5 8H37q-8 0-5-8z\"/><path class=\"k\" d=\"M46 40h28M51 42v22L30 97q-4 9 7 9h46q11 0 7-9L69 64V42\"/><circle class=\"w\" cx=\"50\" cy=\"93\" r=\"4\"/><circle class=\"w\" cx=\"68\" cy=\"95\" r=\"3\"/><circle class=\"y2 b\" cx=\"66\" cy=\"24\" r=\"6\"/><circle class=\"y2 b b2\" cx=\"51\" cy=\"30\" r=\"4\"/><circle class=\"y2 b b3\" cx=\"61\" cy=\"33\" r=\"2.5\"/>", "cush": "<path class=\"y\" d=\"M24 88q8-8 22-4 14-6 28 0 14-4 22 4 6 7 0 14-36 8-72 0-6-7 0-14z\"/><path class=\"k\" d=\"M24 88q8-8 22-4 14-6 28 0 14-4 22 4 6 7 0 14-36 8-72 0-6-7 0-14zM50 94q10 4 20 0\"/><path class=\"l\" d=\"M24 74l-8-7M34 68l-5-9M88 68l6-9M97 75l8-6M42 18v22M54 12v16\"/><g class=\"fl\" transform=\"rotate(28 74 40)\"><path class=\"w\" d=\"M66 20v16L52 60q-3 7 5 7h34q8 0 5-7L82 36V20z\"/><path class=\"y\" d=\"M60 49h28l8 12q2 5-4 5H56q-6 0-4-5z\"/><path class=\"k\" d=\"M62 18h24M66 20v16L52 60q-3 7 5 7h34q8 0 5-7L82 36V20\"/></g>", "pain": "<path class=\"w\" d=\"M50 24a10 10 0 0 1 20 0v48a18 18 0 1 1-20 0z\"/><path class=\"r\" d=\"M55 46h10v30a13 13 0 1 1-10 0z\"/><path class=\"k\" d=\"M50 24a10 10 0 0 1 20 0v48a18 18 0 1 1-20 0z\"/><path class=\"l\" d=\"M80 28h12M80 40h8M80 52h12M80 64h8\"/><circle class=\"w\" cx=\"55\" cy=\"86\" r=\"2.5\"/>", "persona": "<circle class=\"y k\" cx=\"78\" cy=\"44\" r=\"25\"/><path class=\"k\" d=\"M66 37l9 4M90 37l-9 4M69 57q9-8 18 0\"/><circle class=\"kd\" cx=\"72\" cy=\"45\" r=\"2.5\"/><circle class=\"kd\" cx=\"85\" cy=\"45\" r=\"2.5\"/><circle class=\"w k\" cx=\"45\" cy=\"72\" r=\"26\"/><circle class=\"kd\" cx=\"36\" cy=\"67\" r=\"3\"/><circle class=\"kd\" cx=\"54\" cy=\"67\" r=\"3\"/><path class=\"k\" d=\"M34 78q11 11 22 0\"/><path class=\"l\" d=\"M22 38l6 9M36 26l3 11M51 25l-3 10\"/>", "mixlab": "<path class=\"w\" d=\"M34 58h52l-4 46q0 4-6 4H44q-6 0-6-4z\"/><path class=\"y\" d=\"M37 78q12-6 23 0t23 0l-2 26q0 3-5 3H44q-5 0-5-3z\"/><path class=\"k\" d=\"M30 56h60M34 58l3 44q0 6 7 6h32q7 0 7-6l3-44\"/><g transform=\"rotate(-52 34 28)\"><path class=\"w\" d=\"M27 8v34a7 7 0 0 0 14 0V8z\"/><path class=\"u\" d=\"M27 24h14v18a7 7 0 0 1-14 0z\"/><path class=\"k\" d=\"M24 8h20M27 8v34a7 7 0 0 0 14 0V8\"/></g><g transform=\"rotate(52 86 28)\"><path class=\"w\" d=\"M79 8v34a7 7 0 0 0 14 0V8z\"/><path class=\"r\" d=\"M79 24h14v18a7 7 0 0 1-14 0z\"/><path class=\"k\" d=\"M76 8h20M79 8v34a7 7 0 0 0 14 0V8\"/></g><path class=\"us\" d=\"M53 47q3 4 3 14\"/><path class=\"rs\" d=\"M67 47q-3 4-3 14\"/><circle class=\"w\" cx=\"50\" cy=\"94\" r=\"3\"/><circle class=\"w\" cx=\"68\" cy=\"90\" r=\"2.5\"/>"};
function renderLabs(){var b=$("labsBox");if(!b)return;
  put(b,"<div class=\"lbg\">"+LABS.map(function(l,i){return "<button type=\"button\" class=\"lbt\" data-go=\""+l[0]+"\"><span class=\"lbo\" style=\"animation-delay:-"+(i*1.1).toFixed(1)+"s\"><svg viewBox=\"0 0 120 120\" aria-hidden=\"true\">"+LABD[l[0]]+"</svg></span><b>"+l[3]+"</b><span class=\"lbd\">"+esc(l[2])+"</span></button>"}).join("")+"</div><p class=\"lbq\"><button type=\"button\" class=\"btn btn-g\" id=\"lbChat\">Is a SIF right for me?</button></p><p class=\"note\">Everything here is built on past data, not a prediction or a recommendation. "+esc(PFP)+"</p>");
  $("lbChat").onclick=function(){chatOpen(true)}}
function fmtD(t){var d=new Date(t);return d.getUTCDate()+" "+MON[d.getUTCMonth()]+" "+String(d.getUTCFullYear()).slice(2)}
function lakh(v){return "₹"+(v/1e5).toFixed(2)+" lakh"}
/* a Saturday, a Sunday or an NSE trading holiday (data/holidays.json). A row on such a day that only repeats the previous NAV is not a day of the fund, so the SIF Lab tools leave it out. A new NAV on such a day (31 March 2026) is kept. */
var HOLS=null;function loadHols(){if(!HOLS)HOLS=fetch(BASE+"/data/holidays.json",{cache:"default"}).then(function(r){return r.ok?r.json():{}}).then(function(j){S.hol=j.days||[]}).catch(function(){HOLS=null});return HOLS}
function offDay(t){var d=new Date(t),w=d.getUTCDay();return w===0||w===6||(S.hol||[]).indexOf(d.toISOString().slice(0,10))>=0}
function cleanPts(pts){var o=[];pts.forEach(function(p){if(o.length&&p[1]===o[o.length-1][1]&&offDay(p[0]))return;o.push(p)});return o}
function alignBench(pts,b){var out=[],j=0;pts.forEach(function(p){while(j+1<b.length&&b[j+1][0]<=p[0])j++;out.push(b.length&&b[0][0]<=p[0]?b[j][1]:null)});return out}
function mean(a){var s=0;a.forEach(function(x){s+=x});return a.length?s/a.length:null}
function labCalc(pts,b){
  pts=cleanPts(pts);var o={n:0};if(pts.length<3)return o;
  var fr=[],br=[],bv=b&&b.length?alignBench(pts,b):null;
  for(var i=1;i<pts.length;i++){fr.push(pts[i][1]/pts[i-1][1]-1);br.push(bv&&bv[i]!=null&&bv[i-1]!=null?bv[i]/bv[i-1]-1:null)}
  o.n=fr.length;o.first=pts[0][0];o.last=pts[pts.length-1][0];
  var m=mean(fr),ss=0;fr.forEach(function(x){ss+=(x-m)*(x-m)});o.sd=o.n>2?Math.sqrt(ss/(o.n-1))*Math.sqrt(252)*100:null;
  var dn=[],dnb=[],up=[],upb=[],px=[],py=[];
  fr.forEach(function(f,i){var x=br[i];if(x==null)return;px.push(f);py.push(x);if(x<0){dn.push(f);dnb.push(x)}else if(x>0){up.push(f);upb.push(x)}});
  o.dn=dn.length;o.up=up.length;
  if(dn.length>=10&&o.n>=60){o.dc=mean(dn)/mean(dnb)*100;o.score=Math.max(0,Math.min(100,Math.round(100-o.dc)))}
  if(up.length>=10&&o.n>=60)o.rs=mean(up)/mean(upb)*100;
  if(px.length>=30){var mx=mean(px),my=mean(py),sxy=0,sxx=0,syy=0;px.forEach(function(x,i){sxy+=(x-mx)*(py[i]-my);sxx+=(x-mx)*(x-mx);syy+=(py[i]-my)*(py[i]-my)});o.cor=sxx&&syy?sxy/Math.sqrt(sxx*syy):null}
  // pain meter on a Rs 10 lakh start at the first NAV
  var v0=pts[0][1],peak=v0,peakT=pts[0][0],bst=null;
  pts.forEach(function(q){if(q[1]>peak){peak=q[1];peakT=q[0]}else{var d=(peak-q[1])/peak;if(d>0&&(!bst||d>bst.pct))bst={pct:d,peak:peak,peakT:peakT,low:q[1],lowT:q[0]}}});
  var K=1e6/v0;o.cur=pts[pts.length-1][1]*K;
  if(bst){o.dip={pct:bst.pct*100,peakV:bst.peak*K,lowV:bst.low*K,loss:(bst.peak-bst.low)*K,peakT:bst.peakT,lowT:bst.lowT,recT:null};
    for(var k=0;k<pts.length;k++){if(pts[k][0]>bst.lowT&&pts[k][1]>=bst.peak){o.dip.recT=pts[k][0];break}}
    o.dip.days=Math.round(((o.dip.recT||o.last)-bst.lowT)/86400000)}
  return o;
}
function tertile(arr,v){var s=arr.slice().sort(function(a,b){return a-b}),i=s.indexOf(v),n=s.length;return i<n/3?0:i<2*n/3?1:2}
async function labStats(){
  var key=S.plan+"|"+peers().length;
  if(S.labP&&S.labP.key===key)return S.labP.p;
  var p=(async function(){
    var bd=null;try{bd=await loadBench()}catch(e){bd=null}
    var b=bd&&bd["Nifty 500 TRI"],out={},rows=peers();
    async function one(r){var pts=[];try{pts=await navSeries(r.id,800,18)}catch(e){pts=[]}out[r.id]=labCalc(pts,b)}
    if(rows.length)await one(rows[0]);
    await Promise.all(rows.slice(1).map(one));
    var grp={};rows.forEach(function(r){if(out[r.id]&&out[r.id].sd!=null&&out[r.id].n>=60)(grp[r.cat]=grp[r.cat]||[]).push(r.id)});
    var all=[];Object.keys(grp).forEach(function(c){grp[c].forEach(function(id){all.push(out[id].sd)})});
    rows.forEach(function(r){var o=out[r.id];if(!o||o.sd==null||o.n<60)return;var g=grp[r.cat].length>=4?grp[r.cat].map(function(id){return out[id].sd}):all;o.swing=tertile(g,o.sd)});
    if(!b)S.labP=null;   // market series not ready: do not keep these partial results
    return out})();
  S.labP={key:key,p:p};return p;
}
/* Return vs risk map (Fund Personality): every scheme as a dot. x = return over the chosen period, y = yearly standard deviation of daily NAV moves over the same period. */
var SC_P=[["3M",92,3,"3 months"],["6M",183,4,"6 months"],["1Y",365,5,"1 year"],["2Y",730,6,"2 years"],["3Y",1095,7,"3 years"],["5Y",1826,9,"5 years"]];
var SC_C={gl:"#3fcf8e",ho:"#f0a03c",yl:"#e8cf3d",rd:"#f0675e"};
async function scLoad(list){S.scNav=S.scNav||{};var rows=(list||peers()).filter(function(r){return !S.scNav[r.id]});
  await Promise.all(rows.map(async function(r){try{S.scNav[r.id]=cleanPts(await navSeries(r.id,3650,60))}catch(e){}}))}   /* a failed load is not remembered, so the next look tries again */
function scPt1(r,pts,per){var x=r.ret[per[2]];if(x==null||pts.length<10)return null;
  var end=pts[pts.length-1][0],from=end-per[1]*864e5,w=pts.filter(function(p){return p[0]>=from}),rs=[];
  for(var i=1;i<w.length;i++)rs.push((w[i][1]/w[i-1][1]-1)*100);if(rs.length<12)return null;
  var m=rs.reduce(function(a,b){return a+b},0)/rs.length,sd=Math.sqrt(rs.reduce(function(a,b){return a+(b-m)*(b-m)},0)/(rs.length-1))*Math.sqrt(252);
  return {r:r,x:x,y:sd}}
function scPtsOf(list,pi){var per=SC_P[pi],out=[];if(!per)return out;list.forEach(function(r){var q=scPt1(r,(S.scNav||{})[r.id]||[],per);if(q)out.push(q)});return out}
function scPts(pi){return scPtsOf(peers(),pi)}
function scMed(a){var s=a.slice().sort(function(p,q){return p-q}),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
async function renderScatter(){
  var box=$("scatBox");if(!box)return;
  if(!box.dataset.init){box.dataset.init=1;box.innerHTML="<h3 class=\"nwd\">Return vs risk map</h3><p class=\"lead\">Each dot is one SIF. Across is the return over the period you pick. Up is the yearly standard deviation, which is how much the daily NAV jumps around. Further right and lower down is a better mix of return and ride.</p><div class=\"seg\" role=\"group\" aria-label=\"Period\" id=\"scSeg\"></div><div id=\"scOut\"></div><div id=\"scRd\" class=\"scrd\"></div><details class=\"how\"><summary>How the map is made</summary><ul><li><b>Return:</b> the fund's return over the period, exactly as shown in the Screener (absolute up to 1 year, yearly CAGR for 2 years and more).</li><li><b>Standard deviation:</b> standard deviation of daily NAV changes over the same days, multiplied by the square root of 252 to show it per year.</li><li><b>Lines and colours:</b> the lines are the median of the funds plotted. Green: higher return, lower risk. Orange: higher return, higher risk. Yellow: lower return, lower risk. Red: lower return, higher risk. The colours compare funds with each other on this chart only. They are not a rating.</li><li><b>Which funds:</b> only funds with NAV for the whole period, and at least 12 daily changes. Funds of different categories are plotted together, so a hybrid fund will naturally sit lower than an equity fund.</li></ul><p class=\"note\">Past data, not a forecast.</p></details>";
    box.onclick=function(ev){var b=ev.target.closest("[data-scp]");if(b&&!b.disabled){S.scP=+b.dataset.scp;scDraw()}};}
  var out=$("scOut");if(out&&!out.dataset.done)out.innerHTML="<div class=\"note\">Working it out from daily NAVs…</div>";
  await scLoad();if(S.tab!=="persona")return;
  if(S.scP==null){S.scP=0;for(var i=SC_P.length-1;i>=0;i--){if(scPts(i).length>=8){S.scP=i;break}}}
  scDraw()}
function scDraw(){
  var out=$("scOut"),seg=$("scSeg");if(!out)return;out.dataset.done=1;var pi=S.scP,per=SC_P[pi];
  seg.innerHTML=SC_P.map(function(p,i){var n=scPts(i).length;return "<button type=\"button\" data-scp=\""+i+"\" aria-pressed=\""+(i===pi?"true":"false")+"\""+(n?"":" disabled")+" title=\""+n+" funds have "+p[3]+" of NAV\">"+p[0]+"</button>"}).join("");
  var all=scPts(pi),pts=all.filter(function(p){return labPass(p.r)}),total=peers().filter(labPass).length;
  if(all.length<3){out.innerHTML="<div class=\"empty\">Not enough funds have "+per[3]+" of NAV yet. Try a shorter period.</div>";$("scRd").innerHTML="";return}
  var NR=window.innerWidth<560,W=NR?380:640,H=NR?420:430,L=NR?44:56,R=12,T=14,B=46,xs=all.map(function(p){return p.x}),ys=all.map(function(p){return p.y}),
    xl=Math.min.apply(null,xs),xh=Math.max.apply(null,xs),yl=Math.min.apply(null,ys),yh=Math.max.apply(null,ys),px=(xh-xl)*.08||1,py=(yh-yl)*.1||1;
  xl-=px;xh+=px;yl=Math.max(0,yl-py);yh+=py;
  var xt=niceTicks(xl,xh,6),yt=niceTicks(yl,yh,5);xl=Math.min(xl,xt[0]);xh=Math.max(xh,xt[xt.length-1]);yl=Math.min(yl,yt[0]);yh=Math.max(yh,yt[yt.length-1]);
  var X=function(v){return L+(v-xl)/(xh-xl)*(W-L-R)},Y=function(v){return H-B-(v-yl)/(yh-yl)*(H-B-T)},mx=scMed(xs),my=scMed(ys);
  var QL=NR?["Low return, high risk","High return, high risk","Low return, low risk","High return, low risk"]:["Lower return, higher risk","Higher return, higher risk","Lower return, lower risk","Higher return, lower risk"];
  var f1=function(v,st){return v.toFixed(st<1?1:0)};
  var g="";
  xt.forEach(function(v){var x=X(v);g+="<line x1=\""+x.toFixed(1)+"\" x2=\""+x.toFixed(1)+"\" y1=\""+T+"\" y2=\""+(H-B)+"\" stroke=\"var(--line)\" stroke-dasharray=\"2 4\"/><text x=\""+x.toFixed(1)+"\" y=\""+(H-B+15)+"\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--muted)\">"+f1(v,xt[1]-xt[0])+"%</text>"});
  yt.forEach(function(v){var y=Y(v);g+="<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+y.toFixed(1)+"\" y2=\""+y.toFixed(1)+"\" stroke=\"var(--line)\" stroke-dasharray=\"2 4\"/><text x=\""+(L-7)+"\" y=\""+(y+3.5).toFixed(1)+"\" text-anchor=\"end\" font-size=\"10.5\" fill=\"var(--muted)\">"+f1(v,yt[1]-yt[0])+"%</text>"});
  g+="<line x1=\""+X(mx).toFixed(1)+"\" x2=\""+X(mx).toFixed(1)+"\" y1=\""+T+"\" y2=\""+(H-B)+"\" stroke=\"var(--muted)\" stroke-width=\"1.2\"/><line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+Y(my).toFixed(1)+"\" y2=\""+Y(my).toFixed(1)+"\" stroke=\"var(--muted)\" stroke-width=\"1.2\"/>";
  g+="<text x=\""+(X(mx)+4).toFixed(1)+"\" y=\""+(H-B-5)+"\" font-size=\"10\" fill=\"var(--muted)\">median "+mx.toFixed(1)+"%</text><text x=\""+(W-R-4)+"\" y=\""+(Y(my)-5).toFixed(1)+"\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--muted)\">median "+my.toFixed(1)+"%</text>";
  g+="<text x=\""+(L+8)+"\" y=\""+(T+14)+"\" font-size=\""+(NR?9.5:11)+"\" fill=\"var(--muted)\">"+QL[0]+"</text><text x=\""+(W-R-8)+"\" y=\""+(T+14)+"\" text-anchor=\"end\" font-size=\""+(NR?9.5:11)+"\" fill=\"var(--muted)\">"+QL[1]+"</text><text x=\""+(L+8)+"\" y=\""+(H-B-22)+"\" font-size=\""+(NR?9.5:11)+"\" fill=\"var(--muted)\">"+QL[2]+"</text><text x=\""+(W-R-8)+"\" y=\""+(H-B-22)+"\" text-anchor=\"end\" font-size=\""+(NR?9.5:11)+"\" fill=\"var(--muted)\">"+QL[3]+"</text>";
  g+="<text x=\""+((L+W-R)/2)+"\" y=\""+(H-6)+"\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"var(--font-ui)\" fill=\"var(--ink)\">Return over "+esc(per[3])+(pi>=3?" (yearly CAGR)":"")+"</text><text transform=\"translate(13 "+((T+H-B)/2)+") rotate(-90)\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"var(--font-ui)\" fill=\"var(--ink)\">Standard deviation, yearly</text>";
  var sv=svGet(),sel=S.scSel;
  pts.slice().sort(function(a,b){return (a.r.id===sel)-(b.r.id===sel)}).forEach(function(p){var hi=p.x>=mx,lo=p.y<=my,c=hi&&lo?SC_C.gl:hi?SC_C.ho:lo?SC_C.yl:SC_C.rd,on=p.r.id===sel;
    g+="<circle class=\"scd"+(on?" on":"")+"\" data-id=\""+esc(p.r.id)+"\" cx=\""+X(p.x).toFixed(1)+"\" cy=\""+Y(p.y).toFixed(1)+"\" r=\""+(on?9:7)+"\" fill=\""+c+"\" fill-opacity=\""+(on?.85:.32)+"\" stroke=\""+c+"\" stroke-width=\""+(on?2.4:1.3)+"\"/>"+(sv.indexOf(p.r.id)>=0?"<circle cx=\""+X(p.x).toFixed(1)+"\" cy=\""+Y(p.y).toFixed(1)+"\" r=\"2.2\" fill=\"var(--ink)\" pointer-events=\"none\"/>":"")});
  out.innerHTML="<div class=\"scwrap\"><svg id=\"scSvg\" viewBox=\"0 0 "+W+" "+H+"\" width=\"100%\" role=\"img\" aria-label=\"Return against standard deviation for "+pts.length+" SIFs over "+esc(per[3])+"\">"+g+"</svg></div><div class=\"note\">"+pts.length+" of "+total+(S.labCat||S.labSty?" funds in this selection":" funds")+" have "+esc(per[3])+" of NAV. The two lines are the medians of all funds. Dots with a small centre are your saved funds.</div>";
  var svg=$("scSvg");
  svg.onclick=function(ev){var bb=svg.getBoundingClientRect(),k=W/bb.width,mxp=(ev.clientX-bb.left)*k,myp=(ev.clientY-bb.top)*k,best=null,bd=1e9;
    pts.forEach(function(p){var d=Math.hypot(X(p.x)-mxp,Y(p.y)-myp);if(d<bd){bd=d;best=p}});if(best&&bd<22){S.scSel=best.r.id;scDraw()}};
  var rd=$("scRd"),p=pts.filter(function(q){return q.r.id===sel})[0];
  rd.innerHTML=p?"<div class=\"scrdc\"><div class=\"nmrow\"><button type=\"button\" class=\"nmlnk\" data-open=\""+esc(p.r.id)+"\">"+lg(p.r)+esc(shortName(p.r.name))+"</button></div><div class=\"note\" style=\"margin:2px 0 6px\">"+esc(p.r.cat||"")+"</div><div class=\"grid\"><div class=\"cell\"><small>Return, "+esc(per[3])+"</small><span class=\"val "+cls(p.x)+"\">"+fmtPct(p.x)+"</span></div><div class=\"cell\"><small>Standard deviation</small><span class=\"val\">"+p.y.toFixed(2)+"%</span></div></div></div>":"<div class=\"note\">Tap a dot to see the fund's return and standard deviation.</div>"}
/* one filter for every SIF Lab tool: category and style of management. The choice stays while you move between the tools. */
function labPass(r){return (!S.labCat||r.cat===S.labCat)&&(!S.labSty||(peerOf(r)||"Not mapped yet")===S.labSty)}
function labFlt(){var ps=peers(),st={},n=ps.filter(labPass).length;ps.forEach(function(r){if(!S.labCat||r.cat===S.labCat)st[peerOf(r)||"Not mapped yet"]=1});if(S.labSty)st[S.labSty]=1;
  return "<div class=\"lbf\"><label>Category<select data-labcat><option value=\"\">All categories</option>"+CATS.map(function(c){return "<option"+(S.labCat===c[0]?" selected":"")+">"+esc(c[0])+"</option>"}).join("")+"</select></label><label>Style of management<select data-labsty><option value=\"\">All styles</option>"+Object.keys(st).sort().map(function(k){return "<option"+(S.labSty===k?" selected":"")+">"+esc(k)+"</option>"}).join("")+"</select></label><span class=\"lbn\" aria-live=\"polite\">"+(ps.length?n+" of "+ps.length+" funds":"")+(S.labCat||S.labSty?"<button type=\"button\" data-labrst>Clear</button>":"")+"</span></div>"}
function labRedraw(){if(S.tab==="cush")renderCush();else if(S.tab==="pain")renderPain();else if(S.tab==="persona"){renderPersona();if($("scOut")&&$("scOut").dataset.done)scDraw()}else if(S.tab==="whatif"){var c=$("wfc");c.dataset.built="";$("wfOut").innerHTML="";renderWhatIf()}else if(S.tab==="find")renderFind()}
function labNm(r){return "<button type=\"button\" class=\"nmlnk\" data-open=\""+esc(r.id)+"\">"+lg(r)+esc(shortName(r.name))+"</button>"+staleChip(r)}
var LABNONE="<div class=\"empty\">No fund has this category and style together. Try another style.</div>";
function labGroups(cb){var rows=peers().filter(labPass);if(!rows.length)return "";return CATS.map(function(c){var l=rows.filter(function(r){return r.cat===c[0]});return l.length?cb(c[0],l):""}).join("")}
function thin(o,need){return "<span class=\"note\" title=\"Needs more daily NAVs\">Needs more data ("+(o?o.n:0)+"/"+need+" days)</span>"}
function cushLabel(sc){return sc>=70?["Strong","good"]:sc>=40?["Moderate","mid"]:["Weak","weak"]}
async function renderCush(){
  var b=$("cushBox");if(!b)return;b.innerHTML=labFlt()+"<div class=\"note\">Working it out from daily NAVs…</div>";
  var st=await labStats();if(S.tab!=="cush")return;
  var h=labFlt()+"<div class=\"scroll\"><table><thead><tr><th>Scheme</th><th>Cushion score</th><th>When the market fell 1, it fell</th><th>When the market rose 1, it rose</th><th>Down days</th></tr></thead><tbody>"+
  labGroups(function(c,l){l.sort(function(a,b2){var x=st[a.id]&&st[a.id].score,y=st[b2.id]&&st[b2.id].score;if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return y-x});
    return "<tr class=\"cat\"><td colspan=\"5\">"+esc(c)+"</td></tr>"+l.map(function(r){var o=st[r.id]||{n:0};
      if(o.score==null)return "<tr><td>"+labNm(r)+cmpBtn(r)+"</td><td colspan=\"4\">"+thin(o,60)+"</td></tr>";
      var lb=cushLabel(o.score),dcT=o.dc<0?"It rose on average":(o.dc/100).toFixed(2);
      return "<tr><td>"+labNm(r)+cmpBtn(r)+"</td><td><span class=\"cus "+lb[1]+"\"><i style=\"width:"+o.score+"%\"></i></span><b class=\"mono\">"+o.score+"</b> <span class=\"chip "+lb[1]+"\">"+lb[0]+"</span></td><td class=\"mono\">"+dcT+"</td><td class=\"mono\">"+(o.rs!=null?(o.rs/100).toFixed(2):"–")+"</td><td class=\"mono\">"+o.dn+"</td></tr>"}).join("")})+"</tbody></table></div>"+
  "<details class=\"how\"><summary>How the cushion score works</summary><ul><li>We take every day on which the Nifty 500 TRI fell and look at what the fund did on those same days.</li><li>The average fund move divided by the average market move gives the fall ratio. 0.40 means the fund fell 0.40 for every 1 the market fell.</li><li>Cushion score = 100 minus the fall ratio in percent, kept between 0 and 100. Strong is 70 or more, Moderate 40 to 69, Weak below 40.</li><li>A fund needs at least 60 daily NAVs and 10 market-down days. Most SIFs are new, so the score can change a lot as history builds.</li><li>For Hybrid and Active Asset Allocator funds, a low ratio partly reflects their debt or gold, not only skill. Compare within the same category. Past data, not a prediction.</li></ul></details><p class=\"note\">"+esc(PFP)+"</p>";
  b.innerHTML=h}
async function renderPain(){
  var b=$("painBox");if(!b)return;b.innerHTML=labFlt()+"<div class=\"note\">Working it out from daily NAVs…</div>";
  var st=await labStats();if(S.tab!=="pain")return;
  var h=labFlt()+"<div class=\"scroll\"><table><thead><tr><th>Scheme</th><th>₹10 lakh since first NAV is now</th><th>Worst dip</th><th>Low point</th><th>Back to the old high</th></tr></thead><tbody>"+
  labGroups(function(c,l){l.sort(function(a,b2){var x=st[a.id]&&st[a.id].n>=20?(st[a.id].dip?st[a.id].dip.pct:0):null,y=st[b2.id]&&st[b2.id].n>=20?(st[b2.id].dip?st[b2.id].dip.pct:0):null;if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return x-y});
    return "<tr class=\"cat\"><td colspan=\"5\">"+esc(c)+"</td></tr>"+l.map(function(r){var o=st[r.id]||{n:0};
      if(o.n<20)return "<tr><td>"+labNm(r)+cmpBtn(r)+"</td><td colspan=\"4\">"+thin(o,20)+"</td></tr>";
      var d=o.dip,since="<div class=\"note\" style=\"margin:0\">Since "+fmtD(o.first)+"</div>";
      if(!d)return "<tr><td>"+labNm(r)+cmpBtn(r)+since+"</td><td class=\"mono\">"+lakh(o.cur)+"</td><td colspan=\"3\"><span class=\"chip good\">No dip below an earlier high</span></td></tr>";
      return "<tr><td>"+labNm(r)+cmpBtn(r)+since+"</td><td class=\"mono\">"+lakh(o.cur)+"</td><td class=\"mono neg\">−"+lakh(d.loss).replace("₹","₹")+"<div class=\"note\" style=\"margin:0\">"+d.pct.toFixed(2)+"% from the high</div></td><td class=\"mono\">"+lakh(d.lowV)+"<div class=\"note\" style=\"margin:0\">on "+fmtD(d.lowT)+"</div></td><td>"+(d.recT?"<b>"+d.days+" days</b><div class=\"note\" style=\"margin:0\">back on "+fmtD(d.recT)+"</div>":"<span class=\"chip weak\">Not yet</span><div class=\"note\" style=\"margin:0\">"+d.days+" days since the low</div>")+"</td></tr>"}).join("")})+"</tbody></table></div>"+
  "<details class=\"how\"><summary>How the pain meter works</summary><ul><li>We assume ₹10 lakh goes in at the fund's first NAV and follow the daily NAV.</li><li>Worst dip is the biggest fall from a previous high to a later low, shown in rupees on that ₹10 lakh and as a percentage.</li><li>Days to recover count from the low point to the first day the NAV is back at or above that earlier high. Funds are sorted from the smallest dip.</li><li>Funds started on different dates, so a young fund has had less time to face a bad patch. Taxes, exit load and plan charges are not included. Past data, not a prediction.</li></ul></details><p class=\"note\">"+esc(PFP)+"</p>";
  b.innerHTML=h}
function personaOf(o){
  if(!o||o.swing==null)return null;
  var nm=["Steady walker","Steady jogger","Sprinter"][o.swing],sw=["small day-to-day swings","average swings for its category","bigger swings than most in its category"][o.swing];
  var cu=o.score==null?null:o.score>=70?"cushions market falls well":o.score>=40?"cushions market falls partly":"falls almost as much as the market";
  var lk=o.cor==null?null:o.cor>=0.7?"moves closely with the market":o.cor>=0.35?"partly follows the market":"mostly does its own thing";
  return {nm:nm,line:nm+": "+[sw,cu,lk].filter(Boolean).join(", ")+".",chips:[["Swings",["Calm","Moderate","Bumpy"][o.swing]],cu?["Falls",cushLabel(o.score)[0]+" cushion"]:null,lk?["Market link",o.cor>=0.7?"Close":o.cor>=0.35?"Partial":"Independent"]:null].filter(Boolean)}
}
async function renderPersona(){
  var b=$("personaBox");if(!b)return;$("perF").innerHTML=labFlt();b.innerHTML="<div class=\"note\">Working it out from daily NAVs…</div>";
  var st=await labStats();if(S.tab!=="persona")return;
  var h=labGroups(function(c,l){return "<h3 class=\"nwd\">"+esc(c)+"</h3><div class=\"pgrid\">"+l.map(function(r){var o=st[r.id]||{n:0},pr=personaOf(o);
    return "<div class=\"pcard\"><div>"+labNm(r)+"</div>"+(pr?"<div class=\"pl\"><b>"+esc(pr.nm)+"</b>"+esc(pr.line.slice(pr.nm.length))+"</div><div class=\"pchips\">"+pr.chips.map(function(c2){return "<span class=\"chip\"><small>"+esc(c2[0])+"</small> "+esc(c2[1])+"</span>"}).join("")+"</div><div class=\"note\" style=\"margin:0\">From "+o.n+" daily NAVs since "+fmtD(o.first)+"</div>":"<div class=\"pl\">Too new to profile.</div><div class=\"note\" style=\"margin:0\">Needs 60 daily NAVs"+(o.n?", has "+o.n:"")+".</div>")+cmpBtn(r)+"</div>"}).join("")+"</div>"})+
  "<details class=\"how\"><summary>How the personality line is made</summary><ul><li><b>Swings:</b> yearly-scaled standard deviation of daily NAV moves. The calmest third of a category is Calm, the middle third Moderate, the bumpiest third Bumpy (categories with fewer than 4 funds are compared with all funds).</li><li><b>Falls:</b> the cushion score from the Fall Cushion lab.</li><li><b>Market link:</b> correlation with Nifty 500 TRI daily moves. 0.70 or more is Close, 0.35 to 0.70 Partial, below 0.35 Independent.</li><li>It is a description of past behaviour, not a rating or a suggestion. Consult your Personal Finance Professional (PFP) before taking a decision.</li></ul></details>";
  b.innerHTML=h||LABNONE}

/* ---------- fund of the month ---------- */
var MEDAL='<svg class="medal" viewBox="0 0 54 54" aria-hidden="true"><path d="M17 3h8l5 14h-8z" fill="#B4483C"/><path d="M37 3h-8l-5 14h8z" fill="#8F2F27"/><circle cx="27" cy="33" r="16" fill="#D9B53F" stroke="#A8820F" stroke-width="2"/><circle cx="27" cy="33" r="11" fill="none" stroke="#FFF3C4" stroke-width="1.5"/><path d="M27 25l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.7-4.8 2.7 1-5.4-4-3.7 5.4-.7z" fill="#FFF3C4"/></svg>';
var FOM_MIN_DAYS=15;
function dayStats(row,dates){
  var ser=[];
  for(var i=4;i<dates.length;i++){var d=dates[i],n=num(row[i]);if(!d||n==null)continue;if(ser.length&&n===ser[ser.length-1]&&offDay(d.getTime()))continue;ser.push(n)}
  if(ser.length<2)return null;
  var rets=[],peak=ser[0],mdd=0,pos=0,dsq=0;
  for(var k=1;k<ser.length;k++){var rr=(ser[k]/ser[k-1]-1)*100;rets.push(rr);if(rr>0)pos++;if(rr<0)dsq+=rr*rr;if(ser[k]>peak)peak=ser[k];else mdd=Math.min(mdd,(ser[k]/peak-1)*100)}
  var mean=rets.reduce(function(a,b){return a+b},0)/rets.length;
  var sd=rets.length>1?Math.sqrt(rets.reduce(function(a,b){return a+(b-mean)*(b-mean)},0)/(rets.length-1)):0;
  return {vol:sd*Math.sqrt(252),mdd:mdd,days:ser.length,dvol:Math.sqrt(dsq/rets.length)*Math.sqrt(252),pos:pos/rets.length*100};
}
function zcap(x,mean,sd,sign){if(!sd)return 50;var z=Math.max(-2,Math.min(2,sign*(x-mean)/sd));return (z+2)/4*100}
function meanSd(a){var m=a.reduce(function(x,y){return x+y},0)/a.length,v=a.length>1?a.reduce(function(x,y){return x+(y-m)*(y-m)},0)/(a.length-1):0;return [m,Math.sqrt(v)]}
async function fomCompute(){
  var M=S.monthly;if(!M)return null;
  var cur=lastCompleteKey(),keys=M.keys.filter(function(k){return k<=cur});if(!keys.length)return {key:null,cats:[]};
  var k=keys[keys.length-1],reg=planRows(),need=reg.filter(function(r){return !(M.vol&&M.vol[r.id]&&M.vol[r.id][k]!=null)});
  var live={};
  if(need.length){
    var y=+k.slice(0,4),mo=+k.slice(5,7),t=await loadTab("NAV "+MON[mo-1]+"-"+y);
    need.forEach(function(r){var row=t.byId[r.id];if(row){var st=dayStats(row,t.dates);if(st)live[r.id]=st}});
  }
  function get(id){
    if(M.vol&&M.vol[id]&&M.vol[id][k]!=null)return {vol:M.vol[id][k],mdd:M.mdd[id][k],days:M.days[id][k],dvol:M.dvol[id][k],pos:M.pos[id][k]};
    return live[id]||null;
  }
  var out=[];
  CATS.forEach(function(c){
    var list=reg.filter(function(r){return r.cat===c[0]&&M.data[r.id]&&M.data[r.id][k]!=null&&M.q[r.id]&&M.q[r.id][k]});
    var all=reg.filter(function(r){return r.cat===c[0]&&M.data[r.id]&&M.data[r.id][k]!=null});
    if(!all.length)return;
    var el=list.map(function(r){var g=get(r.id);return g&&g.days>=FOM_MIN_DAYS?{r:r,ret:M.data[r.id][k],vol:g.vol,mdd:g.mdd,days:g.days,dvol:g.dvol,pos:g.pos}:null}).filter(Boolean);
    if(list.length<4||el.length<4){out.push({cat:c[0],n:all.length,none:true,why:list.length<4?all.length+" fund"+(all.length===1?"":"s")+" so far. Ranking starts at 4.":"Fewer than 4 funds have a full month of NAVs."});return}
    // weights: return 80%, then 5% each: volatility, downside volatility, worst fall in the month, share of positive days
    var F=[["ret",1,0.80],["vol",-1,0.05],["dvol",-1,0.05],["mdd",1,0.05],["pos",1,0.05]];
    F.forEach(function(f){f.ms=meanSd(el.map(function(x){return x[f[0]]}))});
    el.forEach(function(x){x.score=0;F.forEach(function(f){x["s_"+f[0]]=zcap(x[f[0]],f.ms[0],f.ms[1],f[1]);x.score+=f[2]*x["s_"+f[0]]})});
    function rk(key,asc){var a=el.slice().sort(function(p,q){return asc?p[key]-q[key]:q[key]-p[key]});el.forEach(function(x){x["r_"+key]=a.indexOf(x)+1})}
    rk("ret",false);rk("vol",true);rk("dvol",true);rk("mdd",false);rk("pos",false);
    el.forEach(function(x){x.rr=x.r_ret;x.vr=x.r_vol});
    el.sort(function(a,b){return b.score-a.score||b.ret-a.ret});
    out.push({cat:c[0],n:el.length,win:el[0],nxt:el[1],excl:list.length-el.length,loss:el[0].ret<=0});
  });
  return {key:k,cats:out};
}
function renderTopLand(){
  var b=$("topland");if(!b)return;
  var head="<div class=\"radh\"><h2 class=\"t\"><span class=\"hgr\">Fund</span> of the month"+(S.fom&&S.fom.key?" · "+esc(monLabel(S.fom.key)):"")+"</h2><span class=\"tlsub\">Highest score in each category, on return and four risk checks.</span><button type=\"button\" class=\"radmore\" data-go=\"quart\">Full ranking →</button></div>";
  if(!S.rows.length){b.innerHTML="";return}
  if(!S.fom){b.innerHTML="<div class=\"radar tl\">"+head+"<p class=\"lead\" style=\"margin:8px 0 0\">Working out last month's ranks…</p></div>";return}
  var w=S.fom.cats.filter(function(c){return !c.none&&!c.loss});
  if(!w.length){b.innerHTML="<div class=\"radar tl\">"+head+"<p class=\"lead\" style=\"margin:8px 0 0\">No completed month with ranks yet.</p></div>";return}
  var off=S.fom.cats.filter(function(c){return c.none||c.loss});
  b.innerHTML="<div class=\"radar tl\">"+head+"<div class=\"fmh\"><span>Fund (strategy)</span><span>Return<small>"+esc(monLabel(S.fom.key))+"</small></span><span>Score<small>/100</small></span></div><div class=\"fml\">"+w.map(function(c){
    var x=c.win,r=x.r,hs=houseOf(r),q=latestQ(r),co=cBadge(consOf(r)),ag=ageInfo(r);
    return "<div class=\"fmr row\" data-id=\""+esc(r.id)+"\"><span class=\"fmg\">"+lg(r)+"</span><span class=\"fmt\"><small>"+esc(c.cat)+"</small><b>"+rwl(r,esc(gpCase(shNm(r))))+"</b><span class=\"fms\">"+(hs?esc(hs.short):esc(r.sif||""))+(peerOf(r)?"<i></i>"+esc(peerOf(r)):"")+"</span><span class=\"fmb\">"+(q?"<span class=\"qb\" data-q=\""+q.q+"\">"+QW[q.q]+"</span>":"")+(co||(ag&&ag.days<91?"<span class=\"pt un\">Under 3 months</span>":""))+staleChip(r)+"</span></span><span class=\"fmv val "+cls(x.ret)+"\">"+fmtPct(x.ret)+"</span><span class=\"fmc\">"+Math.round(x.score)+"</span><span class=\"fma\" aria-hidden=\"true\"></span></div>"}).join("")+"</div>"
   +(off.length?"<p class=\"note\" style=\"margin:8px 0 0\">"+off.map(function(c){return "<b>"+esc(c.cat)+":</b> "+(c.loss?"no fund shown, because even the highest-scoring fund ended the month down.":esc(c.why))}).join(" ")+"</p>":"")
   +fomHow(w)+"</div>";
}
function renderFom(){
  renderTopLand();if(!S.rows.length||S.fom)return;
  if(S.monthly&&!S.fomBusy){S.fomBusy=true;fomCompute().then(function(d){S.fom=d||{key:null,cats:[]};S.fomBusy=false;renderTopLand()}).catch(function(e){S.fomBusy=false;S.fom={key:null,cats:[]};renderTopLand()})}
}
function fomHow(w){
  return '<details class="how"><summary>How the winner is chosen</summary><ul>'
   +'<li>Only '+S.plan+' Growth funds that have a quartile for the month and a full month of NAVs (at least '+FOM_MIN_DAYS+' days) compete.</li>'
   +'<li>Score out of 100: return 80%, then 5% each for lower volatility, lower downside volatility (only the falling days), a smaller worst fall inside the month, and more positive days.</li>'
   +'<li>Each fund is compared with its category average on every factor, so the size of the gap counts, not just the order. Extreme outliers are capped so one odd fund cannot distort the rest.</li>'
   +'<li>A fund that ended the month down cannot win, however calm it was.</li>'
   +'<li>It is a one-month picture. A fund can win a month by luck, so check the C badge before reading anything into it.</li></ul>'+(w||[]).map(function(c){var x=c.win;return '<p class="note"><b>'+esc(shortName(x.r.name))+':</b> return #'+x.r_ret+' of '+c.n+', volatility '+f2(x.vol)+'% (#'+x.r_vol+'), downside '+f2(x.dvol)+'% (#'+x.r_dvol+'), worst fall '+f2(x.mdd)+'% (#'+x.r_mdd+'), up on '+Math.round(x.pos)+'% of days (#'+x.r_pos+').'+(c.nxt?' Next: '+esc(shortName(c.nxt.r.name))+' ('+Math.round(c.nxt.score)+').':'')+'</p>'}).join('')+'</details>';
}

/* ---------- Find My SIF ---------- */
/* Guided questions (22 Dec 2026). Category codes: X Ex-Top 100, E Equity Long-Short, H Hybrid, A Active Asset Allocator, S Sector Rotation. Style codes: F Flexi Cap, M Mid & Small Cap, B BAF/BAF+, P Arbitrage+/ESF, R Arbitrage, T Thematic, C Credit Risk. w.c and w.s give 0 to 3 points, w.v is the most yearly up and down (volatility, %) the answer allows. The full method is in "How we calculate", section 10. */
var FQ=[{"h": ["What do you want this investment to", "achieve", "?"], "d": "Choose what matters most to you.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "Grow my wealth over the long term", "d": "Build capital with a multi-year view.", "w": {"c": {"E": 3, "X": 3, "S": 2, "A": 1}, "s": {"F": 3, "M": 3, "T": 2, "B": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z\"/></svg>", "t": "Generate returns even when markets are uncertain", "d": "Look at strategies built for different market conditions.", "w": {"c": {"H": 3, "A": 3, "E": 1, "S": 1}, "s": {"P": 3, "B": 3, "R": 2, "F": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/></svg>", "t": "Reduce dependence on conventional equity", "d": "Add strategies with a different risk and return pattern.", "w": {"c": {"H": 3, "A": 3}, "s": {"P": 3, "R": 3, "C": 2, "B": 2}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "Generate relatively regular income", "d": "Look at steadier, income-oriented strategies.", "w": {"c": {"H": 3, "A": 2}, "s": {"R": 3, "P": 3, "C": 3, "B": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M20 20l-4.8-4.8\"/></svg>", "t": "Explore different market segments", "d": "Sectors, themes or smaller companies.", "w": {"c": {"S": 3, "X": 2, "E": 2, "A": 2, "H": 1}, "s": {"T": 3, "M": 3, "F": 2, "B": 1}}}]}, {"h": ["What kind of market", "opportunity", " interests you most?"], "d": "This tells us which strategy types to look at.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "Taking part in equity market growth", "d": "", "w": {"c": {"E": 3, "X": 3, "S": 2}, "s": {"F": 3, "M": 3, "T": 2, "B": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z\"/></svg>", "t": "Using both rising and falling stocks", "d": "", "w": {"c": {"E": 3, "X": 2, "S": 2, "H": 2, "A": 1}, "s": {"F": 3, "M": 2, "B": 2, "T": 1, "P": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1\"/></svg>", "t": "Moving between sectors", "d": "", "w": {"c": {"S": 3, "E": 1, "A": 1}, "s": {"T": 3, "F": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/></svg>", "t": "Combining equity, debt and other assets", "d": "", "w": {"c": {"A": 3, "H": 3}, "s": {"B": 3, "P": 2, "C": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M20 20l-4.8-4.8\"/></svg>", "t": "Earning from price differences", "d": "Arbitrage and market inefficiencies.", "w": {"c": {"H": 3, "A": 1, "E": 1}, "s": {"R": 3, "P": 3, "C": 1}}}]}, {"h": ["Imagine your investment", "falls", " 10% for a while. What would you most likely do?"], "d": "Be honest. This sets how much up and down we allow.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4L2.5 20h19zM12 10v5M12 17.5v.1\"/></svg>", "t": "I would be uncomfortable and may exit", "d": "", "w": {"v": 5}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "t": "I would wait for it to recover", "d": "", "w": {"v": 9}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z\"/></svg>", "t": "I would stay if the strategy is still sound", "d": "", "w": {"v": 15}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "I may invest more", "d": "", "w": {"v": 25}}]}, {"h": ["What kind of", "return", " experience would you prefer?"], "d": "", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6z\"/></svg>", "t": "More consistent returns, even if moderate", "d": "", "w": {"v": 7, "s": {"R": 3, "P": 3, "B": 2, "C": 2}, "c": {"H": 3, "A": 2}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "Higher potential returns with larger swings", "d": "", "w": {"v": 25, "s": {"M": 3, "F": 3, "T": 3, "B": 1}, "c": {"X": 3, "E": 3, "S": 3, "A": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z\"/></svg>", "t": "A balance of return and downside control", "d": "", "w": {"v": 12, "s": {"B": 3, "F": 2, "P": 2}, "c": {"H": 3, "A": 3, "E": 2, "X": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/></svg>", "t": "Returns that depend less on the market", "d": "", "w": {"v": 12, "s": {"R": 3, "P": 3, "B": 2, "C": 2}, "c": {"H": 3, "A": 2}}}]}, {"h": ["How does this fit into your", "portfolio", "?"], "d": "", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7\"/></svg>", "t": "It will be my main market-linked investment", "d": "", "w": {"v": 12, "s": {"B": 3, "P": 3, "F": 1, "R": 2}, "c": {"H": 3, "A": 3, "E": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "I have mutual funds and want another growth option", "d": "", "w": {"s": {"F": 3, "M": 3, "T": 2, "B": 1}, "c": {"E": 3, "X": 3, "S": 2, "A": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5\"/></svg>", "t": "I want to diversify my equity portfolio", "d": "", "w": {"s": {"P": 3, "R": 3, "B": 3, "C": 2}, "c": {"H": 3, "A": 3}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M7.5 14h9\"/></svg>", "t": "I want a part in alternative strategies", "d": "", "w": {"s": {"T": 2, "B": 2, "F": 2, "P": 2, "M": 2, "R": 2, "C": 2}, "c": {"S": 3, "E": 3, "A": 3, "X": 2, "H": 2}}}]}, {"h": ["How comfortable are you with complex", "strategies", "?"], "d": "Every SIF can use derivatives. Some use them more.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14\"/></svg>", "t": "I prefer straightforward approaches", "d": "", "w": {"v": 10, "s": {"R": 3, "P": 3, "B": 2, "F": 1}, "c": {"H": 3, "A": 2, "E": 1}, "n": "You prefer simple approaches. All SIFs can use derivatives and short positions, so a regular mutual fund may be simpler to follow."}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z\"/></svg>", "t": "Comfortable with hedging and long-short", "d": "", "w": {"s": {"P": 2, "B": 3, "F": 3, "M": 2, "R": 2, "T": 1}, "c": {"E": 3, "H": 3, "X": 2, "A": 2, "S": 1}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3.2\"/><path d=\"M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1\"/></svg>", "t": "I understand derivatives and tactical trading", "d": "", "w": {"s": {"F": 3, "M": 3, "T": 2, "B": 3, "P": 2, "R": 1}, "c": {"E": 3, "X": 3, "S": 2, "A": 3, "H": 2}}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M7.5 14h9\"/></svg>", "t": "Comfortable with complex, active strategies", "d": "", "w": {"s": {"T": 3, "M": 3, "F": 3, "B": 2, "C": 2, "P": 1}, "c": {"S": 3, "X": 3, "E": 3, "A": 3, "H": 1}}}]}, {"h": ["When might you need this", "money", "?"], "d": "", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4L2.5 20h19zM12 10v5M12 17.5v.1\"/></svg>", "t": "Within 3 years", "d": "", "w": {"v": 5, "n": "You may need the money within 3 years. Most SIFs are new and may not have time to recover from a bad patch."}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "t": "3 to 5 years", "d": "", "w": {"v": 10}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "t": "5 to 7 years", "d": "", "w": {"v": 18}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "t": "More than 7 years", "d": "", "w": {"v": 30}}]}, {"h": ["Do you expect to need", "income", " from this investment?"], "d": "Optional question.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20v-6M10 20V9M16 20v-9M22 20V4\"/></svg>", "t": "No, I want to reinvest and grow", "d": ""}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "Yes, periodic income would be useful", "d": "", "w": {"s": {"R": 3, "P": 3, "C": 3, "B": 1}, "c": {"H": 3, "A": 2}, "n": "The funds listed are Growth options, which pay no periodic income. Payout options depend on the scheme and are never assured."}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7\"/></svg>", "t": "Not sure yet", "d": ""}]}, {"h": ["What is your approximate", "amount", "?"], "d": "Optional question. The minimum is ₹10 lakh per PAN in a SIF.", "o": [{"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "₹10 to 25 lakh", "d": "", "w": {"n": "At this amount, a part redemption can take you below the ₹10 lakh minimum, so check the redemption rules first."}}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "₹25 to 50 lakh", "d": ""}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "₹50 lakh to ₹1 crore", "d": ""}, {"i": "<svg class=\"i\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"9\" cy=\"6\" rx=\"6\" ry=\"2.5\"/><path d=\"M3 6v9c0 1.4 2.7 2.5 6 2.5M15 6v4M3 10.5C3 11.9 5.7 13 9 13\"/><ellipse cx=\"16\" cy=\"13\" rx=\"5\" ry=\"2.2\"/><path d=\"M11 13v5.5c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V13\"/></svg>", "t": "Above ₹1 crore", "d": ""}]}];
var FCC={"Ex-Top 100":"X","Equity Long-Short":"E","Hybrid":"H","Active Asset Allocator":"A","Sector Rotation":"S"},FSC={"Flexi Cap":"F","Mid & Small Cap":"M","BAF/BAF+":"B","Arbitrage+/ESF":"P","Arbitrage":"R","Thematic":"T","Credit Risk":"C"};
S.fa=[];S.fi=0;
function findMatch(){
  var ans=S.fa.map(function(v,i){return v==null?null:FQ[i].o[v].w||{}}),cap=99,notes=[];
  ans.forEach(function(w){if(!w)return;if(w.v)cap=Math.min(cap,w.v);if(w.n)notes.push(w.n)});
  var fit=function(k,code){var got=0,max=0;ans.forEach(function(w){if(w&&w[k]){max+=3;got+=(code&&w[k][code])||0}});return max?got/max:.5};
  var list=peers().map(function(r){var vol=(S.risk[r.id]||{}).vol,co=consOf(r),st=peerOf(r),c=fit("c",FCC[r.cat]),s=st?fit("s",FSC[st]):0,v=vol==null?.4:vol<=cap?1:Math.max(0,1-(vol-cap)/cap),k=co&&co.score!=null?co.score/100:.4;
    return {r:r,st:st,vol:vol,co:co,c:c,s:s,v:v,k:k,m:Math.round(35*c+30*s+25*v+10*k)}});
  list.sort(function(a,b){return b.m-a.m||b.k-a.k||String(a.r.name).localeCompare(b.r.name)});
  return {list:list,cap:cap,notes:notes}}
function renderFind(){
  var q=$("fndq"),out=$("fndr"),n=7,i=S.fi,N=FQ.length;if(!q)return;
  var foc=function(){if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#v-find")){var h=q.querySelector("h3")||out.querySelector("h3");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}var y=$("v-find").querySelector(".fmH").getBoundingClientRect().top;if(y<-60)$("fndq").scrollIntoView({block:"center"})};
  if(i>=N){q.innerHTML="";q.hidden=true;return findResult(out,foc)}
  q.hidden=false;out.innerHTML="";var Q=FQ[i],opt=i>=n,cur=S.fa[i];
  var steps="";for(var k=0;k<n;k++)steps+="<i class=\""+(k<i||opt?"dn":k===i?"on":"")+"\">"+(k+1)+"</i>";
  q.innerHTML="<div class=\"fmS\"><span class=\"fmP\" aria-hidden=\"true\">"+steps+"</span><b>"+(opt?"Optional "+(i-n+1)+" of "+(N-n):(i+1)+" of "+n)+"</b></div><div class=\"fmC\"><h3>"+esc(Q.h[0])+" <span class=\"hgr\">"+esc(Q.h[1])+"</span>"+esc(Q.h[2])+"</h3>"+(Q.d?"<p>"+esc(Q.d)+"</p>":"")+"<div role=\"radiogroup\" aria-label=\""+esc(Q.h.join(" "))+"\">"+Q.o.map(function(o,j){return "<button type=\"button\" role=\"radio\" aria-checked=\""+(cur===j?"true":"false")+"\" class=\"fmO\" data-fo=\""+j+"\"><span class=\"fmI\">"+o.i+"</span><span class=\"fmT\"><b>"+esc(o.t)+"</b>"+(o.d?"<small>"+esc(o.d)+"</small>":"")+"</span><span class=\"fmR\" aria-hidden=\"true\"></span></button>"}).join("")+"</div></div><div class=\"fmN\"><button type=\"button\" class=\"btn btn-g\" data-fb"+(i?"":" disabled")+">\u2190 Back</button>"+(i>=n-1?"<button type=\"button\" class=\"btn "+(opt?"btn-g":"btn-p")+"\" data-fd"+(S.fa[n-1]==null?" disabled":"")+">"+(opt?"Skip, show matches":"Show my matches")+"</button>":"")+(i===n-1?"<button type=\"button\" class=\"btn btn-g\" data-fn"+(cur==null?" disabled":"")+">2 more questions \u2192</button>":"<button type=\"button\" class=\"btn btn-p\" data-fn"+(cur==null?" disabled":"")+">"+(i===N-1?"Show my matches":"Next question")+" \u2192</button>")+"</div><p class=\"note\">Nothing you pick is saved or sent.</p>";
  q.onclick=function(ev){var b=ev.target.closest("button");if(!b)return;
    if(b.dataset.fo!=null){S.fa[i]=+b.dataset.fo;renderFind();var s=q.querySelector("[data-fo=\""+b.dataset.fo+"\"]");if(s)s.focus({preventScroll:true});return}
    if(b.dataset.fb!=null){S.fi--;renderFind();foc()}else if(b.dataset.fd!=null){S.fi=N;renderFind()}else if(b.dataset.fn!=null){S.fi++;renderFind();foc()}}}
function findResult(out,foc){
  if(!S.rows.length){out.innerHTML=emp("loading","Data is still loading.");return}
  var M=findMatch(),ML=M.list.filter(function(x){return labPass(x.r)}),sh=S.fAll?8:4,bar=function(l,v){return "<span class=\"fmb1\"><small>"+l+"</small><i><em style=\"width:"+Math.round(v*100)+"%\"></em></i></span>"};
  out.innerHTML="<h3 class=\"fmHd\">Funds that <span class=\"hgr\">match</span> your answers</h3><p class=\"lead\">Closest to your answers first, out of "+M.list.length+" live strategies. Match looks at category (35), style of management (30), yearly ups and downs up to "+(M.cap===99?"any level":M.cap+"%")+" (25) and consistency (10).</p>"+M.notes.map(function(n){return "<p class=\"fmW\">"+esc(n)+"</p>"}).join("")
   +labFlt()+"<div class=\"fmL\">"+(ML.length?"":LABNONE)+ML.slice(0,sh).map(function(x){var r=x.r,hs=houseOf(r);return "<div class=\"fmX row\" data-id=\""+esc(r.id)+"\"><span class=\"fmg\">"+lg(r)+"</span><div class=\"fmY\"><b>"+rwl(r,esc(gpCase(shNm(r))))+"</b><span class=\"fms\">"+esc(r.cat)+"<i></i>"+esc(x.st||"Style not mapped")+(hs?"<i></i>"+esc(hs.short):"")+"</span><span class=\"fmbs\">"+bar("Category",x.c)+bar("Style",x.s)+bar("Ups and downs",x.v)+"</span><span class=\"fms\">"+(x.vol!=null?"Bumpiness "+f2(x.vol)+"% a year":"Bumpiness not available yet")+(x.vol!=null&&x.vol>M.cap?", above your level of "+M.cap+"%":"")+". "+(x.co&&x.co.score!=null?"Consistency score "+x.co.score+" of 100.":"Too new for a consistency score.")+"</span></div><span class=\"fmM\"><b>"+x.m+"</b><small>match<br>out of 100</small></span></div>"}).join("")+"</div>"
   +"<div class=\"cta\"><button type=\"button\" class=\"btn\" data-fmore"+(ML.length>4?"":" hidden")+">"+(S.fAll?"Show fewer":"Show more")+"</button><button type=\"button\" class=\"btn\" data-fre>Change my answers</button></div><p class=\"note\">This is a sorting aid built on your answers and past data. It is not a recommendation, and a high match does not mean a fund will do well. Check the scheme document. "+esc(PFP)+"</p>";
  out.onclick=function(ev){if(ev.target.closest("[data-fmore]")){S.fAll=!S.fAll;findResult(out,foc);return}if(ev.target.closest("[data-fre]")){S.fi=0;S.fAll=0;renderFind();foc();return}var b=ev.target.closest(".fmX");if(b)openDetail(b.dataset.id)};foc()}

/* ---------- views ---------- */

/* ---------- phase 1 tools: news, readiness, what-if, track record, shortlist ---------- */
var NEWS_ID="1zC13fwyVzBaw8Fx-07_TnW8DzC7PHI7QwE7vWpa4Mos",WM_WA="919943697216",PFP="Consult your Personal Finance Professional (PFP) before taking a decision.";
function safeUrl(s){var m=/https:\/\/[^\s"'<>]+/.exec(String(s||""));return m?m[0]:""}
function inr(v){return "₹"+Math.round(v).toLocaleString("en-IN")}
function dFmt(t){var d=new Date(t);return d.getUTCDate()+" "+MON[d.getUTCMonth()]+" "+d.getUTCFullYear()}
function waLink(text){return "https://wa.me/"+WM_WA+"?text="+encodeURIComponent(text)}
/* news */
async function loadNews(){
  if(S.news||S.newsBusy||!S.mcp)return;
  S.newsBusy=true;
  try{
    var v=await getVals(NEWS_ID,"Sheet1!A1:H20000"),out=[];
    for(var i=1;i<v.length;i++){var r=v[i];if(!r||!/^\d{4}-\d{2}-\d{2}/.test(String(r[0]||"")))continue;
      out.push({d:String(r[0]).slice(0,10),rank:num(r[1])||99,h:r[2]||"",cat:r[3]||"",w:r[4]||"",src:r[5]||"",url:safeUrl(r[6]),idate:String(r[7]||"")})}
    out.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:a.rank-b.rank});S.news=out;
  }catch(e){if(!e||e.code!=="tool_error"){S.newsBusy=false;throw e}S.news=[];S.newsErr=true}
  S.newsBusy=false;renderNewsHome();if(S.tab==="news")renderNews();nfoNav();renderNfoHome();if(S.tab==="nfo")renderNfo();
}
/* share one news item as a SIF Radar picture (22 Dec 2026) */
function nshBtn(n,dup){return "<button type=\"button\" class=\"nsh fib\" data-nsh=\""+S.news.indexOf(n)+"\" aria-label=\"Share the top 5 latest news as a picture\" title=\"Share the top 5 latest news as a picture\""+(dup?" tabindex=\"-1\"":"")+"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M8.6 13.5l6.8 4M15.4 6.5l-6.8 4\"/></svg></button>"}
function shDrawNews(c,W,H,n){
  var X=90,TW=W-180,px=72,L,B,bp=33,host="";try{host=new URL(n.url).hostname.replace(/^www\./,"")}catch(e){}
  for(;px>=44;px-=2){c.font=shH(px);L=shWrap(c,n.h,TW);if(L.length<=(px>60?3:5))break}
  for(;bp>=22;bp--){c.font=shF(500,bp);B=shWrap(c,n.w,TW);if(L.length*px*1.200+B.length*bp*1.550<=790)break}
  var full=120+L.length*px*1.200+44+B.length*bp*1.550,y=232+Math.max(0,(960-full)*.35);
  var tag=(n.cat||"SIF news").toUpperCase();c.font=shF(700,22);var tw=c.measureText(tag).width+36;c.fillStyle="#e4f1ef";shRR(c,X,y,tw,46,23);c.fill();shT(c,tag,X+18,y+12,shF(700,22),SH.TEAL);shT(c,fdate(ndate(n)),X+tw+20,y+11,shF(500,24),SH.MUT);y+=84;
  L.forEach(function(l){shT(c,l,X,y,shH(px),SH.NAVY);y+=px*1.200});y+=16;c.fillStyle=SH.TEAL;c.fillRect(X,y,120,6);y+=38;
  B.forEach(function(l){shT(c,l,X,y,shF(500,bp),"#33435a");y+=bp*1.550});
  shSources(c,X,1290,[["Source",(n.src||host||"\u2013")+(host&&String(n.src).indexOf(host)<0?" ("+host+")":"")],["Picture made on",shStamp()]],TW,"Where this news comes from")}
/* the share button on the news page makes ONE picture of the 5 latest news (26 Dec 2026). Styles: num, lead, cards, list. Fixed font sizes for all items of a kind. */
function shSrc(n){return (n.src||"").replace(/,\s*\d{1,2} [A-Z][a-z]{2} \d{4}$/,"")}
function shLines(c,t,px,w,max,wt){c.font=shF(wt||500,px);var L=shWrap(c,String(t||"").replace(/\s+/g," ").trim(),w);if(L.length<=max)return L;L=L.slice(0,max);var l=L[max-1];while(l.length>1&&c.measureText(l+"\u2026").width>w)l=l.replace(/\s*\S+$/,"");L[max-1]=l.replace(/[,;:.\-\s]+$/,"")+"\u2026";return L}
function shChip(c,n,x,y){var tag=(n.cat||"SIF news").toUpperCase();c.font=shF(700,19);var tw=c.measureText(tag).width+30;c.fillStyle="#e4f1ef";shRR(c,x,y,tw,34,17);c.fill();shT(c,tag,x+15,y+7,shF(700,19),SH.TEAL);return tw}
function shDrawTop5(c,W,H,list,st){
  var X=90,TW=W-180,top=214,bot=1560,N=list.length,k,y,hp,L;st=st||"ghost";
  var cap=function(){shT(c,"Source named with each headline. Picture made on "+shStamp(),X,1580,shF(500,20),SH.MUT)};
  if(st==="dark"||st==="line"||st==="ghost"){/* three more headlines-only looks (26 Dec 2026) */
    var dk=st==="dark",ry2=top+(st==="ghost"?0:150),rh2=(bot-ry2)/N,NX2=st==="line"?X+210:(st==="ghost"?X+170:X+100),PW2=X+TW-NX2-(dk?20:0);
    if(dk){c.fillStyle=SH.NAVY;shRR(c,X-30,top-30,TW+60,bot-top+78,30);c.fill()}
    if(st!=="ghost"){shT(c,"Top 5 SIF news",X+(dk?10:0),top-6,shH(60),dk?"#ffffff":SH.NAVY);shT(c,"Latest headlines as on "+fdate(ndate(list[0])),X+(dk?10:0),top+66,shF(500,24),dk?"#9fb3c8":SH.MUT);c.fillStyle=dk?"#46c9bd":SH.TEAL;c.fillRect(X+(dk?10:0),top+110,120,6)}
    for(hp=44;hp>=30;hp-=2){L=list.map(function(n){return shLines(c,n.h,hp,PW2,3,700)});if(L.every(function(l){return l.length*hp*1.24+12+34+30<=rh2}))break}
    if(st==="line"){c.fillStyle=SH.LINE;c.fillRect(X+176,ry2+14,4,rh2*N-40)}
    list.forEach(function(n,i){var cy=ry2+i*rh2,th=L[i].length*hp*1.24+12+34,yy=cy+(rh2-th)/2;
      if(dk){shT(c,"0"+(i+1),X+10,yy-4,"700 56px "+SH.FONT,"#46c9bd")}
      if(st==="ghost"){c.font="700 190px "+SH.FONT;c.fillStyle="#e4f1ef";c.textAlign="left";c.textBaseline="top";c.fillText(String(i+1),X-6,cy+(rh2-190*1.0)/2-6)}
      if(st==="line"){var dd=fdate(ndate(n)).split(" ");shT(c,dd[0],X,yy-2,"700 58px "+SH.FONT,SH.NAVY);shT(c,dd[1].toUpperCase()+" "+dd[2],X,yy+62,shF(700,21),SH.TEAL);
        c.fillStyle="#fff";c.strokeStyle=SH.TEAL;c.lineWidth=6;c.beginPath();c.arc(X+178,yy+30,15,0,6.2832);c.fill();c.stroke();c.fillStyle=SH.TEAL;c.beginPath();c.arc(X+178,yy+30,6,0,6.2832);c.fill()}
      L[i].forEach(function(l){shT(c,l,NX2,yy,shF(700,hp),dk?"#ffffff":SH.NAVY);yy+=hp*1.24});yy+=12;
      if(dk){var tg=(n.cat||"SIF news").toUpperCase();c.font=shF(700,19);var w2=c.measureText(tg).width+30;c.fillStyle="#1d3a52";shRR(c,NX2,yy,w2,34,17);c.fill();shT(c,tg,NX2+15,yy+7,shF(700,19),"#46c9bd");shT(c,fdate(ndate(n))+"  \u00b7  "+shSrc(n),NX2+w2+16,yy+6,shF(500,21),"#9fb3c8")}
      else{var tw3=shChip(c,n,NX2,yy);shT(c,(st==="line"?"":fdate(ndate(n))+"  \u00b7  ")+shSrc(n),NX2+tw3+16,yy+6,shF(500,21),SH.MUT)}
      if(i<N-1&&st!=="line"){c.strokeStyle=dk?"rgba(255,255,255,.14)":SH.LINE;c.lineWidth=2;c.beginPath();c.moveTo(dk?X+10:X,cy+rh2);c.lineTo(X+TW-(dk?10:0),cy+rh2);c.stroke()}});
    shT(c,"Source named with each headline. Picture made on "+shStamp(),X+(dk?10:0),bot+(dk?8:18),shF(500,20),dk?"#9fb3c8":SH.MUT);return}
  if(st==="pro"){/* headlines only, polished: title block, teal number badges, even rows (26 Dec 2026) */
    shT(c,"Top 5 SIF news",X,top-6,shH(60),SH.NAVY);shT(c,"Latest headlines as on "+fdate(ndate(list[0])),X,top+66,shF(500,24),SH.MUT);
    c.fillStyle=SH.TEAL;c.fillRect(X,top+110,120,6);
    var ry=top+150,gp2=14,rh=(bot-ry-(N-1)*gp2)/N,bd=84,PX=X+30+bd+26,PW=X+TW-30-PX;
    for(hp=42;hp>=30;hp-=2){L=list.map(function(n){return shLines(c,n.h,hp,PW,3,700)});if(L.every(function(l){return 24+l.length*hp*1.24+12+34+24<=rh}))break}
    list.forEach(function(n,i){var cy=ry+i*(rh+gp2);c.fillStyle=SH.SOFT;shRR(c,X,cy,TW,rh,24);c.fill();c.strokeStyle=SH.LINE;c.lineWidth=2;shRR(c,X,cy,TW,rh,24);c.stroke();
      c.fillStyle=SH.TEAL;shRR(c,X+30,cy+(rh-bd)/2,bd,bd,22);c.fill();shT(c,String(i+1),X+30+bd/2,cy+(rh-bd)/2+bd/2-27,"700 54px "+SH.FONT,"#ffffff","center");
      var th=L[i].length*hp*1.24+12+34,yy=cy+(rh-th)/2;
      L[i].forEach(function(l){shT(c,l,PX,yy,shF(700,hp),SH.NAVY);yy+=hp*1.24});yy+=12;
      var tw=shChip(c,n,PX,yy);shT(c,fdate(ndate(n))+"  \u00b7  "+shSrc(n),PX+tw+16,yy+6,shF(500,21),SH.MUT)});
    shT(c,"Source named with each headline. Picture made on "+shStamp(),X,bot+18,shF(500,20),SH.MUT);return}
  if(st==="num"){/* big numbers, headline only: the cleanest */
    var NX=X+110,NW=TW-110;
    for(hp=44;hp>=30;hp-=2){var tot=0;L=list.map(function(n){return shLines(c,n.h,hp,NW,3,700)});L.forEach(function(l){tot+=l.length*hp*1.25+44+54});if(tot<=bot-top)break}
    var gp=(bot-top-L.reduce(function(a,l){return a+l.length*hp*1.25+44},0))/N;y=top+10;
    list.forEach(function(n,i){shT(c,String(i+1),X,y-6,"700 84px "+SH.FONT,SH.TEAL);
      var yy=y;L[i].forEach(function(l){shT(c,l,NX,yy,shF(700,hp),SH.NAVY);yy+=hp*1.25});yy+=10;
      shT(c,fdate(ndate(n))+"  \u00b7  "+shSrc(n),NX,yy,shF(500,22),SH.MUT);y=yy+34+Math.max(26,gp-34);
      if(i<N-1){c.strokeStyle=SH.LINE;c.lineWidth=2;c.beginPath();c.moveTo(X,y-gp/2+10);c.lineTo(X+TW,y-gp/2+10);c.stroke()}});
    cap();return}
  if(st==="lead"){/* one big story, four headlines */
    var n0=list[0];y=top;var tw=shChip(c,n0,X,y);shT(c,fdate(ndate(n0))+" \u00b7 "+shSrc(n0),X+tw+16,y+6,shF(500,22),SH.MUT);y+=58;
    L=shLines(c,n0.h,58,TW,4,700);L.forEach(function(l){shT(c,l,X,y,shF(700,58),SH.NAVY);y+=58*1.22});y+=12;
    shLines(c,n0.w,28,TW,5).forEach(function(l){shT(c,l,X,y,shF(500,28),"#33435a");y+=28*1.5});y+=26;
    c.fillStyle=SH.TEAL;c.fillRect(X,y,120,6);y+=34;shT(c,"ALSO IN THE NEWS",X,y,shF(700,21),SH.MUT);y+=44;
    var rest=list.slice(1),room=bot-y,each=room/rest.length;
    rest.forEach(function(n,i){var yy=y+i*each;shT(c,fdate(ndate(n))+"  \u00b7  "+shSrc(n),X,yy,shF(500,21),SH.TEAL);yy+=34;
      shLines(c,n.h,36,TW,2,700).forEach(function(l){shT(c,l,X,yy,shF(700,36),SH.NAVY);yy+=36*1.25});
      if(i<rest.length-1){c.strokeStyle=SH.LINE;c.lineWidth=2;c.beginPath();c.moveTo(X,y+(i+1)*each-12);c.lineTo(X+TW,y+(i+1)*each-12);c.stroke()}});
    cap();return}
  if(st==="cards"){/* soft cards, headline and a two-line takeaway */
    var ch=(bot-top-4*18)/N,PX=X+34,PW=TW-68;
    list.forEach(function(n,i){var cy=top+i*(ch+18);c.fillStyle=SH.SOFT;shRR(c,X,cy,TW,ch,22);c.fill();c.fillStyle=SH.TEAL;shRR(c,X,cy,10,ch,5);c.fill();
      var yy=cy+22;shT(c,(n.cat||"SIF news").toUpperCase()+"  \u00b7  "+fdate(ndate(n))+"  \u00b7  "+shSrc(n),PX,yy,shF(700,19),SH.TEAL);yy+=34;
      var hl=shLines(c,n.h,34,PW,2,700);hl.forEach(function(l){shT(c,l,PX,yy,shF(700,34),SH.NAVY);yy+=34*1.24});yy+=6;
      shLines(c,n.w,22,PW,2).forEach(function(l){shT(c,l,PX,yy,shF(500,22),"#33435a");yy+=22*1.42})});
    cap();return}
  /* list: headline, summary (3 lines), divider */
  var hp2=36,sp=24,hl,sl,tot2,gap=30;
  for(;hp2>=26;hp2-=2,sp=Math.max(19,sp-1)){hl=list.map(function(n){return shLines(c,n.h,hp2,TW,3,700)});sl=list.map(function(n){return shLines(c,n.w,sp,TW,3)});
    tot2=0;for(k=0;k<N;k++)tot2+=34+8+hl[k].length*hp2*1.26+8+sl[k].length*sp*1.45+gap;if(tot2-gap<=1500-top)break}
  y=top+Math.max(0,(1500-top-(tot2-gap))/4);
  list.forEach(function(n,i){var tw=shChip(c,n,X,y);shT(c,fdate(ndate(n))+" \u00b7 "+shSrc(n),X+tw+16,y+6,shF(500,21),SH.MUT);y+=42;
    hl[i].forEach(function(l){shT(c,l,X,y,shF(700,hp2),SH.NAVY);y+=hp2*1.26});y+=8;sl[i].forEach(function(l){shT(c,l,X,y,shF(500,sp),"#33435a");y+=sp*1.45});y+=gap-12;
    if(i<N-1){c.strokeStyle=SH.LINE;c.lineWidth=2;c.beginPath();c.moveTo(X,y);c.lineTo(X+TW,y);c.stroke()}y+=12});
  shT(c,"Source named under each headline. Picture made on "+shStamp(),X,Math.min(y+6,1528),shF(500,20),SH.MUT)}
function newsCap(L){return "Top 5 latest SIF news ("+fdate(ndate(L[0]))+")\n"+L.map(function(n,k){return (k+1)+". "+n.h+(n.src?" ("+n.src+")":"")}).join("\n")+"\nRead all SIF news with sources: "+SH.URL+"/news\nFor education only, not a recommendation. Consult your Personal Finance Professional (PFP) before taking a decision."}
/* the share icon at the top right of the news page makes the same Top 5 picture (26 Dec 2026) */
function ptNewsDef(){var L=S.news&&newsByDate().slice(0,5);if(!L||!L.length)return null;
  return {file:"SIF-Radar-top-5-SIF-news-"+ndate(L[0]),noPlan:1,img:1,cap:newsCap(L),draw:function(R,G,c){R.frameTop(G,"SIF News","Top 5 latest news");c.save();c.translate(0,-28);shDrawTop5(c,1240,1754,L,"ghost");c.restore();R.frameEnd(G,"Latest SIF news, with the source, every day at","/news")}}}
function newsShare(btn){var L=S.news&&newsByDate().slice(0,5);if(!L||!L.length)return;
  shareCard([],btn,{path:"/news",h1:"SIF News",h2:"Top 5 latest news",verb:"Latest SIF news, with the source, every day at",file:"SIF-Radar-top-5-SIF-news-"+ndate(L[0]),
    cap:newsCap(L),
    draw:function(c,W,H){shDrawTop5(c,W,H,L,"ghost")}})}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-nsh]");if(b){e.preventDefault();e.stopPropagation();newsShare(b)}});
function newsItem(n){
  var host="";try{host=new URL(n.url).hostname.replace(/^www\./,"")}catch(e){}
  return "<div class=\"nwrow\">"+nshBtn(n)+"<details class=\"nws\"><summary><div class=\"nwt\"><h3>"+esc(n.h)+"</h3> <span class=\"nwdt\" title=\"Date of the news\">"+esc(fdate(ndate(n)))+"</span></div></summary><div class=\"nwb\"><div class=\"nwh\"><span class=\"pt\">"+esc(n.cat||"News")+"</span><span class=\"muted\">Listed "+esc(fdate(n.d))+"</span></div><p>"+esc(n.w)+"</p><div class=\"nwf\"><span class=\"muted\">"+esc(n.src)+"</span>"+(n.url?"<a href=\""+esc(n.url)+"\" target=\"_blank\" rel=\"noopener noreferrer\">Open the reference"+(host?" · "+esc(host):"")+" ↗</a>":"")+"</div></div></details></div>";
}
function fdate(d){var t=new Date(d+"T00:00:00Z");return t.getUTCDate()+" "+MON[t.getUTCMonth()]+" "+t.getUTCFullYear()}
/* the date the news itself happened (item date); falls back to the day we listed it */
function ndate(n){var i=String(n.idate||"").slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(i)?i:n.d}
/* newest news first, by the date shown next to the headline (the news date; the listed day when there is none) */
function newsByDate(){var a=S.news.slice();a.sort(function(x,y){var dx=ndate(x),dy=ndate(y);return dx<dy?1:dx>dy?-1:(x.d<y.d?1:x.d>y.d?-1:x.rank-y.rank)});return a}
function renderNewsHome(){
  var b=$("newsHome");if(!b)return;
  if(S.news==null){b.innerHTML="";return}
  var head="<div class=\"radh\"><h2 class=\"t\"><span class=\"hgr\">SIF</span> News</h2><button type=\"button\" class=\"radmore\" data-go=\"news\">All news →</button></div>";
  if(!S.news.length){b.innerHTML="<div class=\"radar nws\">"+head+"<p class=\"lead\" style=\"margin:8px 0 0\">"+(S.newsErr?"The SIF News sheet could not be read.":"No news yet. The top 5 are added each morning.")+"</p></div>";return}
  var items=newsByDate().slice(0,document.documentElement.classList.contains("mm")?4:5);
  b.innerHTML="<div class=\"radar nws\">"+head+"<p class=\"tlsub\">Latest developments on SIFs, regulations and fund launches.</p><ol class=\"ntl\">"+items.map(function(n){var d=fdate(ndate(n)).split(" ");
    return "<li><span class=\"ntd\"><b>"+d[0]+" "+d[1]+"</b>"+d[2]+"</span><span class=\"nth\">"+(n.url?"<a href=\""+esc(n.url)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+esc(n.h)+"</a>":"<button type=\"button\" data-go=\"news\">"+esc(n.h)+"</button>")+"</span>"+nshBtn(n)+"</li>"}).join("")+"</ol></div>";
}
var NEWS_MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
function newsHay(n){return n._t||(n._t=newsNorm((n.h||"")+" "+(n.w||"")+" "+(n.cat||"")+" "+(n.src||"")))}
function newsNorm(t){var x=String(t||"").toLowerCase();try{x=x.normalize("NFKD").replace(/[\u0300-\u036f]/g,"")}catch(e){}return x}
function renderNews(){
  var b=$("newsAll");if(!b)return;
  if(S.news==null){if(!b.querySelector(".nws")&&!b.getAttribute("data-h"))b.innerHTML="<div class=\"empty\">Loading news…</div>";loadNews();return}
  if(!S.news.length){b.innerHTML=""+(S.newsErr?emp("error","The SIF News sheet could not be read."):emp("empty-box","No news yet."));return}
  var yrs={},ms={};S.news.forEach(function(n){var y=n.d.slice(0,4);yrs[y]=1;(ms[y]=ms[y]||{})[n.d.slice(5,7)]=1});
  var yl=Object.keys(yrs).sort().reverse(),nf=S.nf=S.nf||{};
  if(!nf.y||!yrs[nf.y])nf.y=yl[0];
  var mk=Object.keys(ms[nf.y]).sort().reverse();
  if(nf.m==null||(nf.m!==""&&!ms[nf.y][nf.m]))nf.m="";
  var MONF=NEWS_MON;
  var h="<div class=\"wfg\" style=\"max-width:520px\"><label>Year<select id=\"nfY\">"+yl.map(function(y){return "<option value=\""+y+"\""+(y===nf.y?" selected":"")+">"+y+"</option>"}).join("")+"</select></label><label>Month<select id=\"nfM\"><option value=\"\""+(nf.m===""?" selected":"")+">Latest 10 news</option>"+mk.map(function(m){return "<option value=\""+m+"\""+(m===nf.m?" selected":"")+">"+MONF[+m-1]+"</option>"}).join("")+"</select></label></div>";
  h="<h3 class=\"nwd\" style=\"margin-top:0\">Latest news</h3><div id=\"nfTop\"></div><p class=\"npick\">For older news, choose the year and the month.</p>"+h;
  var pt=newsParts();h=h.replace("<div id=\"nfTop\"></div>",function(){return "<div id=\"nfTop\">"+pt[1]+"</div>"});
  h+="<div id=\"nfChip\">"+pt[0]+"</div><div id=\"nfOut\" aria-live=\"polite\">"+pt[2]+"</div>";
  var pre=!!b.getAttribute("data-h");if(put(b,h)||pre)["nfChip","nfTop","nfOut"].forEach(function(k,i){$(k)._h=pt[i]});
  fillNews();
}
/* the list under the selectors. A typed search looks through the whole history and ignores year and month. Only the first 50 are drawn, "Show more" adds 50. */
function fillNews(){var b=$("newsAll");if(!$("nfOut")||!S.news)return;var pt=newsParts();b.classList.toggle("searching",pt[3]);["nfChip","nfTop","nfOut"].forEach(function(k,i){var e=$(k);if(e&&e._h!==pt[i]){e.innerHTML=pt[i];e._h=pt[i]}})}
function newsParts(){
  var nf=S.nf||{},q=newsNorm(nf.q||"").trim(),list,note,MONF=NEWS_MON,srch=q.length>=2;
  if(srch){
    var words=q.split(/\s+/);
    if(!S.newsIdx||S.newsIdx.n!==S.news.length)S.newsIdx={n:S.news.length,a:S.news.map(newsHay)};
    list=S.news.filter(function(n,i){var t=S.newsIdx.a[i];for(var k=0;k<words.length;k++)if(t.indexOf(words[k])<0)return false;return true});
    var oldest=S.news.length?S.news[S.news.length-1].d:"";
    note=list.length+" headline"+(list.length===1?"":"s")+" match \u201c"+esc((nf.q||"").trim())+"\u201d in all news"+(oldest?" since "+esc(fdate(oldest)):"");
  }else{
    list=nf.m===""?[]:S.news.filter(function(n){return n.d.slice(0,4)===nf.y&&n.d.slice(5,7)===nf.m});
    note=nf.m===""?"":list.length+" item"+(list.length===1?"":"s")+" \u00b7 "+MONF[+nf.m-1]+" "+nf.y;
  }
  var lim=nf.lim||50,shown=list.slice(0,lim);
  var ch=srch?"<div class=\"nchip\"><span>Searching all news for \u201c"+esc((nf.q||"").trim())+"\u201d</span><button type=\"button\" id=\"nfClr\" aria-label=\"Clear news search\">Clear \u00d7</button></div>":"";
  var top=srch?"":"<div class=\"nbox\"><div class=\"nwl\">"+newsByDate().slice(0,10).map(newsItem).join("")+"</div></div>";
  var h=note?"<p class=\"note\">"+note+"</p>":"";
  if(!list.length&&srch)h+="<div class=\"empty\">No headline has all of these words. Try fewer or shorter words.</div>";
  var cur="",grp="";
  shown.forEach(function(n){var m=n.d.slice(0,7);if(m!==cur){if(grp)h+="</div>";cur=m;h+="<h3 class=\"nwd nwm\">"+MONF[+m.slice(5,7)-1]+" "+m.slice(0,4)+"</h3><div class=\"nwl\">";grp=1}h+=newsItem(n)});
  if(grp)h+="</div>";
  if(list.length>shown.length)h+="<button type=\"button\" class=\"btn\" id=\"nfMore\" style=\"margin:10px 0\">Show "+Math.min(50,list.length-shown.length)+" more ("+(list.length-shown.length)+" left)</button>";
  return [ch,top,h,srch]
}
/* Learn section: topic chips and Expand all */
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest("[data-lt]");
  if(c){[].forEach.call(c.parentNode.children,function(b){b.setAttribute("aria-pressed",b===c?"true":"false")});[].forEach.call(qa("#faqL [data-lq]"),function(d){d.hidden=d.dataset.lq!==c.dataset.lt;d.querySelector("details").open=false});$("faqAll").textContent="Expand all";return}
  if(e.target.id==="faqAll"){var o=e.target.textContent==="Expand all";[].forEach.call(qa("#faqL [data-lq]:not([hidden]) details"),function(d){d.open=o});e.target.textContent=o?"Close all":"Expand all"}});
/* readiness check */
var RD_Q=[
  ["amt","How much could you put into SIFs in total, under one PAN?",[["lt10","Under ₹10 lakh"],["10to25","₹10 to 25 lakh"],["gt25","Over ₹25 lakh"],["acc","I am an accredited investor"]]],
  ["liq","Could you need this money back within a year?",[["likely","Quite likely"],["maybe","Maybe"],["no","No"]]],
  ["hor","For how long can it stay invested?",[["lt3","Under 3 years"],["3to5","3 to 5 years"],["gt5","Over 5 years"]]],
  ["cmf","How do you feel about funds that use derivatives and short positions, and can fall?",[["no","Uneasy"],["some","Okay if I understand them"],["yes","Comfortable"]]]
];
function renderReadyResult(){
  var a=S.rd||{},o=$("chatRes");if(!o)return;
  var block=a.amt==="lt10",soft=0,why=[];
  if(a.amt==="lt10")why.push(["bad","SIFs need at least ₹10 lakh in total per PAN, counted across all SIF strategies. Regular mutual fund holdings do not count. Only accredited investors are exempt (SEBI SIF FAQ)."]);
  if(a.amt==="10to25")why.push(["warn","At this size a partial redemption can take you under ₹10 lakh. You then get 30 days to top up, or the remaining units are redeemed. If the NAV alone pushes you under, you may stay invested, but later you can redeem only the whole amount, not a part (SEBI SIF FAQ)."]);
  if(a.amt==="gt25"||a.amt==="acc")why.push(["ok","Your amount leaves room above the ₹10 lakh minimum."]);
  if(a.liq==="likely"){soft++;why.push(["bad","Redemption can be daily, twice a week or weekly depending on the strategy, and a notice period of up to 15 working days may apply. Money you may need soon should not be here."])}
  if(a.liq==="maybe"){why.push(["warn","Keep emergency money outside SIFs. Check each fund's redemption frequency, notice period and exit load in its offer document."])}
  if(a.liq==="no")why.push(["ok","You do not expect to need this money soon, which suits the redemption rules."]);
  if(a.hor==="lt3"){soft++;why.push(["bad","Long-short strategies are new and most have not seen a full market cycle. Under 3 years leaves little time to recover from a bad patch."])}
  if(a.hor==="3to5")why.push(["warn","3 to 5 years can work for hybrid strategies. Equity long-short and ex-top-100 strategies usually need the longer end."]);
  if(a.hor==="gt5")why.push(["ok","A long horizon gives room to ride out weak spells."]);
  if(a.cmf==="no"){soft++;why.push(["bad","These funds can use derivatives and a limited amount of unhedged short exposure, and their NAV can fall. If that worries you, a plain mutual fund is the simpler route."])}
  if(a.cmf==="some")why.push(["warn","Read each fund's strategy note first. Our Track record meter shows how a fund has behaved in falls so far."]);
  if(a.cmf==="yes")why.push(["ok","You are comfortable with the way these strategies work."]);
  var v,t;
  if(block){v="Not eligible yet";t="bad"}else if(soft>=2){v="Probably not the right fit right now";t="bad"}else if(soft===1){v="Possible, with care";t="warn"}else{v="Worth a closer look";t="ok"}
  var summary="SIF readiness check on SIF Radar: "+v+". Answers: amount "+a.amt+", may need money within a year "+a.liq+", horizon "+a.hor+", comfort with derivatives "+a.cmf+".";
  o.innerHTML="<div class=\"rdv "+t+"\"><small>Result</small><div class=\"big\">"+esc(v)+"</div></div><ul class=\"rdl\">"+why.map(function(w){return "<li class=\""+w[0]+"\">"+esc(w[1])+"</li>"}).join("")+"</ul>"+
   "<div class=\"cta\" style=\"margin-top:12px\">"+(block?"":"<button type=\"button\" class=\"btn btn-p\" data-go=\"find\">Find My SIF</button>")+"<a class=\"btn btn-g\" href=\""+esc(waLink("Hi, "+summary+" I would like to talk it through."))+"\" target=\"_blank\" rel=\"noopener noreferrer\">Talk to a PFP on WhatsApp</a></div><p class=\"note\">"+esc(PFP)+" This is a screening aid built on SEBI's published SIF rules. It is not a recommendation.</p>";
}


/* ---------- footer legal pages ---------- */
var LEGAL=null,LEGALP=null;function legalLoad(){if(LEGAL)return Promise.resolve(LEGAL);if(!LEGALP)LEGALP=fetch(BASE+"/data/legal.json",{cache:"default"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){LEGAL=j;return j}).catch(function(){LEGALP=null;return null});return LEGALP}
function housesDoc(){var hs={},k;for(k in HOUSES)hs[k]=HOUSES[k];if(S.houses)for(k in S.houses)hs[k]=S.houses[k];var ks=Object.keys(hs).sort(function(a,b){return hs[a][0].localeCompare(hs[b][0])});return {t:"SIF brands and fund houses",h:"<p>A SIF has its own brand name, but it is run by an ordinary mutual fund house. This is who is behind each brand.</p><div class=\"scroll\"><table><thead><tr><th>SIF brand</th><th>Mutual fund house</th></tr></thead><tbody>"+ks.map(function(b){return "<tr><td><b>"+esc(b)+"</b></td><td>"+esc(hs[b][0])+"</td></tr>"}).join("")+"</tbody></table></div><p class=\"note\">Sources: fund house announcements and industry reports (Cafemutual, Value Research, SIF insight, OverlapIQ). The list updates as new SIFs launch.</p>"}}
async function legalOpen(k){if(k!=="houses"&&!LEGAL){$("legalT").textContent="Loading…";$("legalB").textContent="";$("legal").hidden=false;await legalLoad()}var d=k==="houses"?housesDoc():(LEGAL&&LEGAL[k]);if(!d){$("legal").hidden=true;return}$("legalT").textContent=d.t;$("legalB").innerHTML=d.h;$("legal").hidden=false;document.body.style.overflow="hidden";$("legalB").scrollTop=0;$("legalX").focus()}
function legalClose(){$("legal").hidden=true;document.body.style.overflow=""}
document.addEventListener("click",function(ev){var l=ev.target.closest("[data-legal]");if(l){legalOpen(l.dataset.legal);return}if(ev.target.id==="legalX"||ev.target.id==="legal")legalClose()});
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&!$("legal").hidden)legalClose()});
/* ---------- "Is a SIF right for me?" chat on the home page ---------- */
var RULES_UL='<ul class="rdl"><li>The minimum is ₹10 lakh per PAN across all SIF strategies. Regular mutual fund holdings do not count. Accredited investors are exempt.</li><li>If you drop below ₹10 lakh by your own redemption, you get 30 days to top up or the rest is redeemed. If only the NAV falls, you may stay, but later you can redeem only the whole amount.</li><li>Redemption timing depends on the strategy: equity may be daily, hybrid at least twice a week, debt at least weekly. A notice period of up to 15 working days can apply.</li><li>Portfolios are disclosed every alternate month, and each SIF carries one of 5 risk-o-meter levels.</li><li>Exit load and lock-in differ by fund. They are in each fund\'s offer document.</li></ul>';
/* a real conversation: SIF Radar "types", asks one question at a time, and the result is its last message. Answers live only in memory and are cleared on Restart and on Close. */
function chatRender(){
  var log=$("chatLog"),opts=$("chatOpts");if(!log)return;S.rd={};var run=S.chRun=(S.chRun||0)+1;log.innerHTML="";opts.innerHTML="";
  var still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,end=function(){log.scrollTop=log.scrollHeight};
  var say=function(h,ms,then,cls){var d=document.createElement("div");d.className="cb bot typing";d.innerHTML='<i></i><i></i><i></i><span class="sr">SIF Radar is typing</span>';log.appendChild(d);end();
    setTimeout(function(){if(S.chRun!==run)return;d.className="cb bot"+(cls?" "+cls:"");d.innerHTML=h;end();if(then)then(d)},still?0:ms)};
  var ask=function(i){if(i>=RD_Q.length){say("Thanks. Here is what your answers point to.",600,function(){say('<div id="chatRes"></div>',1000,function(d){renderReadyResult();
        $("chatRes").insertAdjacentHTML("beforeend","<details class=\"cr\"><summary>Five rules worth knowing</summary>"+RULES_UL+"<p class=\"note\">Source: <a href=\"https://www.sebi.gov.in/sebi_data/faqfiles/sep-2026/1790074512985.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">SEBI SIF FAQ</a></p></details>");
        log.scrollTop=Math.max(0,d.offsetTop-log.offsetTop-10)},"res")});return}
    var q=RD_Q[i];say("<small>Question "+(i+1)+" of "+RD_Q.length+"</small>"+esc(q[1]),700,function(){
      opts.innerHTML=q[2].map(function(o){return "<button type=\"button\" data-v=\""+o[0]+"\">"+esc(o[1])+"</button>"}).join("");end();
      opts.onclick=function(ev){var b=ev.target.closest("[data-v]");if(!b)return;opts.onclick=null;S.rd[q[0]]=b.dataset.v;opts.innerHTML="";var m=document.createElement("div");m.className="cb me";m.textContent=b.textContent;log.appendChild(m);end();ask(i+1)}})};
  say("Hi, I will ask four short questions and check your answers against SEBI's published SIF rules. Nothing you pick is saved or sent.",500,function(){ask(0)});
}
function chatOpen(o){
  var pn=$("chatPanel"),fb=$("chatFab");if(!pn)return;
  pn.hidden=!o;fb.setAttribute("aria-expanded",o?"true":"false");fb.hidden=!!o;var dk=$("chatDock");if(dk)dk.classList.toggle("on",!!o);
  if(o)chatRender();else{S.rd={};S.chRun=(S.chRun||0)+1;$("chatLog").innerHTML="";$("chatOpts").innerHTML=""}
}
function chatInit(){
  var fb=$("chatFab");if(!fb)return;
  fb.onclick=function(){chatOpen(true)};
  $("chatClose").onclick=function(){chatOpen(false)};
  $("chatReset").onclick=chatRender;
  /* only the red X closes the window; going on to Find My SIF from the result also puts it away */
  $("chatLog").addEventListener("click",function(ev){if(ev.target.closest("[data-go]"))chatOpen(false)});
  document.addEventListener("click",function(ev){if(ev.target.closest&&ev.target.closest("[data-chat]"))chatOpen(true)});
}
/* track record meter, diversifier */
function ageInfo(r){
  var f=pd(r.first),e=pd(r.navDate);if(!f||!e)return null;
  var d=Math.round((e-f)/864e5),lv=d<91?"Too early":d<183?"Early":d<365?"Building":"A year or more";
  return {days:d,lv:lv,months:Math.max(0,Math.floor(d/30.4))};
}
function ddOf(pts){var pk=-Infinity,m=0;pts.forEach(function(p){if(p[1]>pk)pk=p[1];var d=(p[1]/pk-1)*100;if(d<m)m=d});return m}
function pearson(x,y){
  var n=x.length;if(n<2)return null;var mx=0,my=0,i;for(i=0;i<n;i++){mx+=x[i];my+=y[i]}mx/=n;my/=n;
  var sxy=0,sxx=0,syy=0;for(i=0;i<n;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)*(x[i]-mx);syy+=(y[i]-my)*(y[i]-my)}
  return sxx>0&&syy>0?sxy/Math.sqrt(sxx*syy):null;
}
function corrWith(fpts,bpts){
  var bm={};bpts.forEach(function(p){bm[p[0]]=p[1]});var xs=[],ys=[];
  for(var i=1;i<fpts.length;i++){var a=bm[fpts[i-1][0]],b=bm[fpts[i][0]];if(a==null||b==null)continue;xs.push(fpts[i][1]/fpts[i-1][1]-1);ys.push(b/a-1)}
  return xs.length>=20?{c:pearson(xs,ys),n:xs.length}:{c:null,n:xs.length};
}
function corrWord(c){return c>=0.7?"moves mostly with the market":c>=0.4?"moves partly with the market":c>=0.1?"moves mostly on its own":"moves almost independently of the market"}
async function evidenceFor(r){
  if(S.evid&&S.evid[r.id])return S.evid[r.id];
  var a=ageInfo(r),bd=null,out={age:a,test:null,cor:[]};
  try{bd=await loadBench()}catch(e){bd=null}
  var nifty=bd&&bd["Nifty 500 TRI"];
  if(a&&nifty&&nifty.length){var f=pd(r.first),e=pd(r.navDate),sub=nifty.filter(function(p){return p[0]>=f&&p[0]<=e});if(sub.length>=5)out.test={dd:ddOf(sub)}}
  if(bd){
    var pts=[];try{pts=cleanPts(await navSeries(r.id,500,16))}catch(e){pts=[]}
    var names=["Nifty 500 TRI"],tb=schemeBm(r);if(tb&&names.indexOf(tb)<0)names.push(tb);
    names.forEach(function(n){if(bd[n]&&pts.length>2){var cr=corrWith(pts,bd[n]);out.cor.push({n:n,c:cr.c,k:cr.n})}});
  }
  S.evid=S.evid||{};
  if(bd)S.evid[r.id]=out;
  return out;
}
function evidenceHtml(r,ev){
  var a=ev.age,h="<small class=\"note\">Track record</small>";
  if(!a)return h+"<div>First NAV date is not available.</div>";
  h+="<div class=\"evh\"><span class=\"big\">"+esc(a.lv)+"</span><span>"+a.days+" days of NAV (about "+a.months+" months), first NAV "+esc(r.first)+"</span></div>";
  if(a.days<91)h+=emp('sprout','Too early to judge. A few weeks of return say very little about how a fund will behave.');
  if(ev.test)h+="<div>Nifty 500 TRI fell "+Math.abs(ev.test.dd).toFixed(1)+"% from its peak during this fund's life. "+(ev.test.dd<=-5?"The fund has been through a real market dip (our yardstick: 5% or more).":"That is a mild phase, so the fund's behaviour in a real fall (5% or more) is still untested.")+"</div>";
  else h+="<div class=\"note\">Market test not shown yet: the benchmark data is not loaded.</div>";
  var cs=ev.cor.filter(function(c){return c.c!=null});
  if(cs.length)h+="<div style=\"margin-top:8px\"><b>Diversifier check</b> (daily moves, "+cs[0].k+" days)<ul class=\"rdl\" style=\"margin:4px 0 0\">"+cs.map(function(c){return "<li class=\"ok\">With "+esc(c.n)+": correlation "+c.c.toFixed(2)+", "+esc(corrWord(c.c))+".</li>"}).join("")+"</ul></div>";
  else if(ev.cor.length)h+="<div class=\"note\">Diversifier check needs about 20 trading days of overlap with the index.</div>";
  return h+"<div class=\"note\">Correlation runs from -1 to +1. Near 1 means it rises and falls with the index. Past data only.</div>";
}
async function detailExtras(r){
  var sb=$("saveFund");
  if(sb){var us=function(){var on=svGet().indexOf(inPlan(r.id))>=0;sb.setAttribute("aria-pressed",on?"true":"false");sb.title=on?"Saved. Tap to remove":"Save this fund";sb.setAttribute("aria-label",sb.title)};us();sb.onclick=function(){svToggle(r.id);us()}}
  var ab=$("addShort");
  if(ab){
    var upd=function(){var on=S.short.indexOf(inPlan(r.id))>=0;ab.innerHTML=icoB(on?"<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>":"<path d=\"M12 5v14M5 12h14\"/>","<span>"+(on?"Added":"Compare")+"</span>");ab.setAttribute("aria-pressed",on?"true":"false");ab.title=on?"Remove from compare":"Add to compare";ab.setAttribute("aria-label",ab.title)};
    upd();ab.onclick=function(){cmpToggle(r.id);upd()};
  }
  var box=$("evid");if(!box)return;
  try{var ev=await evidenceFor(r);if($("evid")===box)box.innerHTML=evidenceHtml(r,ev)}catch(e){box.innerHTML="<small class=\"note\">Track record</small><div class=\"note\">Could not be worked out right now.</div>"}
}
/* what-if */
function renderWhatIf(){
  var c=$("wfc");if(!c||c.dataset.built===S.plan)return;
  var rows=planRows().filter(labPass).sort(function(a,b){return a.name.localeCompare(b.name)});
  if(!rows.length&&S.rows.length){c.dataset.built=S.plan;c.innerHTML=labFlt()+LABNONE;return}
  if(!rows.length){c.innerHTML="<div class=\"empty\">Funds appear once the Returns sheet loads.</div>";return}
  c.dataset.built=S.plan;
  c.innerHTML=labFlt()+"<div class=\"wfg\"><label>Fund<select id=\"wfFund\">"+rows.map(function(r){return "<option value=\""+esc(r.id)+"\">"+esc(shortName(r.name))+"</option>"}).join("")+"</select></label>"+
   "<label>Amount in ₹<input id=\"wfAmt\" type=\"number\" inputmode=\"numeric\" min=\"1000\" step=\"10000\" value=\"1000000\"></label>"+
   "<label>You invested<select id=\"wfStart\"><option value=\"first\">On the fund's first NAV day</option><option value=\"6m\">6 months ago</option><option value=\"3m\">3 months ago</option><option value=\"2m\">2 months ago</option><option value=\"1m\">1 month ago</option></select></label>"+
   "<button type=\"button\" class=\"btn btn-p\" id=\"wfRun\">Show me</button></div>";
  $("wfRun").onclick=runWhatIf;
}
async function runWhatIf(){
  var id=$("wfFund").value,amt=Math.max(1000,+$("wfAmt").value||1000000),st=$("wfStart").value,out=$("wfOut"),r=S.rows.find(function(x){return x.id===id});
  S.wfR=null;out.innerHTML="<div class=\"empty\">Reading NAV history…</div>";
  try{
    var pts=cleanPts(await navSeries(id,500,16));
    if(pts.length<5){out.innerHTML="<div class=\"empty\">"+esc(insufficientMsg(r))+"</div>";return}
    var last=pts[pts.length-1][0],days={"6m":182,"3m":91,"2m":61,"1m":30},target=st==="first"?pts[0][0]:last-days[st]*864e5,si=0;
    while(si<pts.length&&pts[si][0]<target)si++;
    if(si>pts.length-3){out.innerHTML="<div class=\"empty\">"+esc(insufficientMsg(r))+"</div>";return}
    var seg=pts.slice(si),units=amt/seg[0][1],path=seg.map(function(p){return [p[0],units*p[1]]});
    var fin=path[path.length-1][1],lo=path[0],pk=-Infinity,mdd=0,mddRs=0,below=0,run=0,longest=0,runStart=null;
    path.forEach(function(p,i){
      if(p[1]<lo[1])lo=p;
      if(p[1]>pk)pk=p[1];var d=(p[1]/pk-1)*100;if(d<mdd){mdd=d;mddRs=pk-p[1]}
      if(p[1]<amt){below++;if(runStart==null)runStart=p[0];run=(p[0]-runStart)/864e5;if(run>longest)longest=run}else runStart=null;
    });
    var n1=0,t1=0,n3=0,t3=0;
    for(var i=0;i<pts.length;i++){if(i+21<pts.length){t1++;if(pts[i+21][1]>pts[i][1])n1++}if(i+63<pts.length){t3++;if(pts[i+63][1]>pts[i][1])n3++}}
    var bd=null,bn=schemeBm(r),bser=null,bfin=null;
    try{bd=await loadBench()}catch(e){bd=null}
    if(bd&&(!bn||!bd[bn]))bn="Nifty 500 TRI";
    if(bd&&bn&&bd[bn]){var sub=bd[bn].filter(function(p){return p[0]>=seg[0][0]}),b0=atOrBefore(bd[bn],seg[0][0])||sub[0];if(sub.length>=2&&b0){bser=sub.map(function(p){return [p[0],p[1]/b0[1]*100]});bfin=amt*sub[sub.length-1][1]/b0[1]}}
    var series=[{pts:seg.map(function(p){return [p[0],p[1]/seg[0][1]*100]}),color:"var(--chart)",main:true,label:"This fund"}];
    if(bser)series.push({pts:bser,color:BMK_COL[0],label:bn});
    series.forEach(function(x){x.pts=lttb(x.pts,60)});var cm=chartTrend(series),chg=(fin/amt-1)*100;
    S.wfR={id:id,name:gpCase(shNm(r)),plan:r.plan,amt:inr(amt),from:dFmt(seg[0][0]),to:dFmt(last),navDate:dFmt(last),val:inr(fin),chg:shP(+chg.toFixed(2)),chgC:chg>0?"#0f7a49":chg<0?"#b3382c":"#14282a",k:[["Lowest value",inr(lo[1]),dFmt(lo[0])],["Biggest fall from a peak",mdd<0?inr(mddRs):"No fall",mdd<0?mdd.toFixed(1)+"%":"so far",mdd<0?"#b3382c":null],["Days below the starting value",below+" of "+path.length,longest>0?"longest spell "+Math.round(longest)+" days":"never below"]],
      line:seg.map(function(p){return [p[0],(p[1]/seg[0][1]-1)*100]}),bline:bser?bser.map(function(p){return [p[0],p[1]-100]}):null,bm:bn,bval:bfin!=null?inr(bfin):"",end:(pts.length<120?"This fund has only "+pts.length+" days of NAV, so treat this as a first look. ":"")+(r.plan||"Regular")+" plan, Growth. Past NAV only, before tax and exit load. It is not a forecast."};
    out.innerHTML="<h3 class=\"nwd\">If you had put "+esc(inr(amt))+" in "+esc(shortName(r.name))+" on "+esc(dFmt(seg[0][0]))+"</h3>"+
     "<div class=\"grid\" style=\"grid-template-columns:repeat(auto-fit,minmax(150px,1fr))\"><div class=\"cell\"><small>Value on "+esc(dFmt(last))+"</small><span class=\"val "+cls(chg)+"\">"+esc(inr(fin))+" ("+fmtPct(+chg.toFixed(2))+")</span></div>"+
     "<div class=\"cell\"><small>Lowest value, "+esc(dFmt(lo[0]))+"</small><span class=\"val\">"+esc(inr(lo[1]))+"</span></div>"+
     "<div class=\"cell\"><small>Biggest fall from a peak</small><span class=\"val neg\">"+(mdd<0?esc(inr(mddRs))+" ("+mdd.toFixed(1)+"%)":"No fall")+"</span></div>"+
     "<div class=\"cell\"><small>Days below your starting value</small><span class=\"val\">"+below+" of "+path.length+(longest>0?" · longest spell "+Math.round(longest)+" days":"")+"</span></div>"+
     (bfin!=null?"<div class=\"cell\"><small>"+esc(bn)+" over the same dates</small><span class=\"val\">"+esc(inr(bfin))+"</span></div>":"")+"</div>"+
     cm.svg+"<div class=\"note\" style=\"margin:4px 0 0\">"+series.map(function(x,i){return "<span style=\"color:"+x.color+"\">"+(i?"- - ":"— ")+esc(x.label)+"</span>"}).join(" &nbsp; ")+" (both start at 100)</div>"+
     "<div class=\"note\">"+(t1>=10?"Across every possible start day in this fund's history, you would have been ahead after about 1 month on "+n1+" of "+t1+" days"+(t3>=10?" and after about 3 months on "+n3+" of "+t3+" days":"")+". ":"Not enough history yet to say how often a start day worked out. ")+(pts.length<120?"This fund has only "+pts.length+" days of NAV, so treat all of this as a first look. ":"")+"Past NAV only. Not a forecast. "+esc(PFP)+"</div>";
  }catch(e){out.innerHTML="<div class=\"empty\">"+esc(errMsg(e))+"</div>"}
}
function insufficientMsg(r){return "Insufficient data, since "+shortName(r.name)+" has started on "+(r.first||"a recent date")+"."}
/* shortlist and brief */
var CMPMAX=3;
function saveShort(){try{localStorage.setItem("sifshort",JSON.stringify(S.short))}catch(e){}var bc=$("bnCmpN");if(bc)bc.textContent=S.short.length||"";var b=$("shortBtn");if(b)b.textContent="Compare ("+S.short.length+")";cmpSync()}
function cmpBtn(r){var on=S.short.indexOf(inPlan(r.id))>=0;return "<button type=\"button\" class=\"cmpb"+(on?" on":"")+"\" data-cmp=\""+esc(r.id)+"\" aria-pressed=\""+(on?"true":"false")+"\">"+(on?"Added to compare":"Add to compare")+"</button>"}
function cmpSync(){[].forEach.call(qa("[data-cmp]"),function(b){var on=S.short.indexOf(inPlan(b.dataset.cmp))>=0;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"Added to compare":"Add to compare"})}
function cmpToast(m,ms,undo){var t=$("cmpToast");if(!t)return;t.textContent=m;if(undo){var u=document.createElement("button");u.type="button";u.className="tu";u.textContent="Undo";u.onclick=function(){undo();t.hidden=true};t.appendChild(u)}t.hidden=false;clearTimeout(cmpToast.h);cmpToast.h=setTimeout(function(){t.hidden=true},ms||3200)}
function cmpToggle(id){id=inPlan(id);var i=S.short.indexOf(id);if(i>=0){S.short.splice(i,1);saveShort();return "removed"}
  if(S.short.length>=CMPMAX){cmpToast("Compare is full ("+CMPMAX+" funds). Remove one first.");return "full"}
  S.short.push(id);saveShort();track("cmp",id);var r=S.rows.find(function(x){return x.id===id});cmpToast((r?shortName(r.name):"Fund")+" added. "+S.short.length+" of "+CMPMAX+" in Compare.");return "added"}
var ASK=["Redemption: how often can I sell, and is there a notice period (up to 15 working days is allowed)?","Exit load and any lock-in: what exactly applies to my amount and my holding period?","Derivatives and short positions: how much unhedged short exposure does this strategy allow?","Minimum: will a redemption take me below ₹10 lakh at my PAN level, and what happens then?","Cost: expense ratio of the Regular plan against the Direct plan.","Disclosure: portfolio and derivative positions are published every alternate month. Where do I see them?","Distributor: does my distributor hold the SIF-specific certification?"];
function briefText(rows){
  var L=["SIF comparison from SIF Radar ("+new Date().toLocaleDateString("en-IN")+")",""];
  rows.forEach(function(r,i){
    var rk=S.risk[r.id]||{},q=latestQ(r),c=consOf(r),a=ageInfo(r);
    L.push((i+1)+". "+shortName(r.name)+" | "+(peerOf(r)||"style n/a")+" | "+(q?"Q"+q.q:"no quartile")+(c&&c.score!=null?" | C"+c.mode:"")+" | track record: "+(a?a.lv+" ("+a.days+" days)":"n/a"));
    L.push("   1M "+fmtPct(r.ret[2])+", 3M "+fmtPct(r.ret[3])+", 6M "+fmtPct(r.ret[4])+", 12M "+fmtPct(r.ret[5])+", since first NAV "+fmtPct(r.since)+(rk.vol!=null?"; volatility "+rk.vol.toFixed(1)+"%, max drawdown "+(rk.dd!=null?rk.dd.toFixed(1):"–")+"%":""));
  });
  var rpi=cmpRkBest(rows);if(rpi>=0){L.push("","Return vs risk over "+SC_P[rpi][3]+(rpi>=3?" (yearly CAGR)":"")+", standard deviation is the yearly ups and downs:");scPtsOf(rows,rpi).forEach(function(p){L.push("   "+shortName(p.r.name)+": return "+fmtPct(p.x)+", standard deviation "+p.y.toFixed(1)+"%")})}
  L.push("","Questions I want answered before investing:");ASK.forEach(function(x,i){L.push((i+1)+". "+x)});
  L.push("","Past data only. "+PFP);return L.join("\n");
}
function addBar(){var full=S.short.length>=CMPMAX;
  return "<div class=\"cmpadd\"><button type=\"button\" class=\"btn btn-p\" id=\"cmpAddBtn\""+(full?" disabled":"")+" aria-expanded=\""+(S.addOpen&&!full?"true":"false")+"\">+ Add fund</button><span class=\"note\">"+S.short.length+" of "+CMPMAX+" added"+(full?". Remove one to add another.":"")+"</span>"
   +"<div id=\"cmpPanel\" class=\"cmppanel\" "+(S.addOpen&&!full?"":"hidden")+"><input id=\"cmpQ\" type=\"search\" placeholder=\"Search scheme or fund house\" aria-label=\"Search schemes to add\" autocomplete=\"off\"><div id=\"cmpList\" class=\"cmplist\"></div></div></div>"}
function addFill(){var l=$("cmpList");if(!l)return;var ws=newsNorm(S.addQ||"").trim().split(/\s+/).filter(Boolean);
  var list=peers().filter(function(r){if(S.short.indexOf(r.id)>=0)return false;var h=houseOf(r),t=newsNorm(r.name+" "+shortName(r.name)+" "+r.sif+" "+r.cat+" "+(h?h.full+" "+h.short:""));return ws.every(function(w){return t.indexOf(w)>=0})});
  l.innerHTML=list.length?list.map(function(r){return "<button type=\"button\" class=\"cmpitem\" data-add=\""+esc(r.id)+"\"><b>"+lg(r)+esc(gpCase(shNm(r)))+amcTag(r)+"</b>"+staleChip(r)+"<span class=\"note\">"+esc(r.cat)+"</span></button>"}).join(""):"<div class=\"note\" style=\"padding:8px\">No schemes found.</div>"}
function addInit(){var q=$("cmpQ");if(!q)return;q.value=S.addQ||"";addFill();if(S.addOpen&&S.short.length<CMPMAX&&S.addFocus){q.focus();S.addFocus=false}}
/* Return vs risk for the selected funds only (same method as the Fund Personality map): across = return over the period, up = yearly standard deviation of daily NAV moves */
function cmpRkBest(rows){var best=-1,n=rows.length;for(var i=SC_P.length-1;i>=0;i--){var c=scPtsOf(rows,i).length;if(c===n)return i;if(best<0&&c>=2)best=i}return best}
function cmpRkSvg(pts,rows,pi){
  var per=SC_P[pi],NR=window.innerWidth<560,W=NR?380:640,H=NR?340:380,L=NR?44:56,R=NR?16:18,T=14,B=44,
    xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y}),xl=Math.min.apply(null,xs),xh=Math.max.apply(null,xs),yl=Math.min.apply(null,ys),yh=Math.max.apply(null,ys),
    px=(xh-xl)*.18||1,py=(yh-yl)*.2||1;
  xl-=px;xh+=px;yl=Math.max(0,yl-py);yh+=py;
  var xt=niceTicks(xl,xh,6),yt=niceTicks(yl,yh,5);xl=Math.min(xl,xt[0]);xh=Math.max(xh,xt[xt.length-1]);yl=Math.min(yl,yt[0]);yh=Math.max(yh,yt[yt.length-1]);
  var X=function(v){return L+(v-xl)/(xh-xl)*(W-L-R)},Y=function(v){return H-B-(v-yl)/(yh-yl)*(H-B-T)},f1=function(v,st){return v.toFixed(st<1?1:0)},g="";
  xt.forEach(function(v){var x=X(v);g+="<line x1=\""+x.toFixed(1)+"\" x2=\""+x.toFixed(1)+"\" y1=\""+T+"\" y2=\""+(H-B)+"\" stroke=\"var(--line)\" stroke-dasharray=\"2 4\"/><text x=\""+x.toFixed(1)+"\" y=\""+(H-B+15)+"\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"var(--muted)\">"+f1(v,xt[1]-xt[0])+"%</text>"});
  yt.forEach(function(v){var y=Y(v);g+="<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+y.toFixed(1)+"\" y2=\""+y.toFixed(1)+"\" stroke=\"var(--line)\" stroke-dasharray=\"2 4\"/><text x=\""+(L-7)+"\" y=\""+(y+3.5).toFixed(1)+"\" text-anchor=\"end\" font-size=\"10.5\" fill=\"var(--muted)\">"+f1(v,yt[1]-yt[0])+"%</text>"});
  g+="<text x=\""+((L+W-R)/2)+"\" y=\""+(H-6)+"\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"var(--font-ui)\" fill=\"var(--ink)\">Return over "+esc(per[3])+(pi>=3?" (yearly CAGR)":"")+"</text><text transform=\"translate(13 "+((T+H-B)/2)+") rotate(-90)\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"var(--font-ui)\" fill=\"var(--ink)\">Standard deviation, yearly</text>";
  var lastY=-99;
  pts.slice().sort(function(a,b){return Y(a.y)-Y(b.y)}).forEach(function(p){var i=rows.indexOf(p.r),c=BMK_COL[i%BMK_COL.length],cx=X(p.x),cy=Y(p.y),nm=shortName(p.r.name),lb=nm.length>(NR?22:30)?nm.slice(0,NR?21:29)+"\u2026":nm,ly=cy+4;
    if(ly-lastY<13)ly=lastY+13;lastY=ly;var left=cx>W-L-(NR?120:170);
    g+="<circle cx=\""+cx.toFixed(1)+"\" cy=\""+cy.toFixed(1)+"\" r=\"8\" fill=\""+c+"\" fill-opacity=\".4\" stroke=\""+c+"\" stroke-width=\"2\"/><text x=\""+(left?cx-13:cx+13).toFixed(1)+"\" y=\""+ly.toFixed(1)+"\" text-anchor=\""+(left?"end":"start")+"\" font-size=\"11\" font-weight=\"600\" fill=\"var(--ink)\">"+esc(lb)+"</text>"});
  return "<svg viewBox=\"0 0 "+W+" "+H+"\" width=\"100%\" role=\"img\" aria-label=\"Return against standard deviation for the selected funds over "+esc(per[3])+"\">"+g+"</svg>"}
async function cmpRiskDraw(rows){
  var tok=S.cmpRkTok=(S.cmpRkTok||0)+1,out=$("cmpRkOut");if(!out)return;
  await scLoad(rows);if(tok!==S.cmpRkTok||!$("cmpRkOut"))return;
  var key=rows.map(function(r){return r.id}).join("|");
  if(S.cmpRkKey!==key||S.cmpRP==null||scPtsOf(rows,S.cmpRP).length<2){S.cmpRkKey=key;S.cmpRP=cmpRkBest(rows)}
  var pi=S.cmpRP,seg=$("cmpRkP");
  if(pi<0){out.innerHTML="<div class=\"empty\">These funds do not yet have enough NAV history (about 3 months) for this graph.</div>";if(seg)seg.innerHTML="";$("cmpRkLeg").innerHTML="";$("cmpRkNote").textContent="";return}
  seg.innerHTML=SC_P.map(function(q,i){var n=scPtsOf(rows,i).length;return "<button type=\"button\" data-rkp=\""+i+"\" aria-pressed=\""+(i===pi?"true":"false")+"\""+(n>=2?"":" disabled")+" title=\""+n+" of "+rows.length+" funds have "+q[3]+" of NAV\">"+q[0]+"</button>"}).join("");
  seg.onclick=function(ev){var b=ev.target.closest("button[data-rkp]");if(!b||b.disabled)return;S.cmpRP=+b.dataset.rkp;cmpRiskDraw(rows)};
  var pts=scPtsOf(rows,pi),per=SC_P[pi];
  out.innerHTML="<div class=\"scwrap\">"+cmpRkSvg(pts,rows,pi)+"</div>";
  $("cmpRkLeg").innerHTML=rows.map(function(r,i){var p=pts.filter(function(q){return q.r===r})[0],c=BMK_COL[i%BMK_COL.length];return "<span class=\"cmpli\"><i style=\"background:"+c+"\"></i>"+esc(shortName(r.name))+" "+(p?"<span style=\"white-space:nowrap\"><b class=\""+cls(p.x)+"\">"+fmtPct(p.x,1)+"</b> \u00b7 SD "+p.y.toFixed(1)+"%</span>":"<b>not enough NAV for "+esc(per[3])+"</b>")+"</span>"}).join("");
  $("cmpRkNote").textContent="Across is the return over "+per[3]+(pi>=3?" (yearly CAGR)":"")+". Up is the yearly standard deviation, how much the daily NAV jumps around. Further right and lower down is a better mix of return and ride. Only the selected funds are shown. Past data only.";
  var txt=briefText(rows),ta=$("briefTxt");if(ta)ta.value=txt;var wa=q1("#shortBox .cta a.btn-p");if(wa)wa.href=waLink(txt)}
/* compare graph: every selected fund rebased to 0% on the first date all of them have a NAV, so the lines start together */
async function cmpDraw(rows){
  var tok=S.cmpTok=(S.cmpTok||0)+1,box=$("cmpGraph");if(!box)return;
  var days=S.cmpDays||365,all=await Promise.all(rows.map(function(r){return navSeries(r.id,days,days>400?60:14).catch(function(){return[]})}));
  if(tok!==S.cmpTok||!$("cmpGraph"))return;
  var ok=all.every(function(a){return a&&a.length>1});
  if(!ok){box.innerHTML="<div class=\"empty\">One or more of these funds has too little NAV history for this range.</div>";$("cmpLeg").innerHTML="";return}
  var t0=Math.max.apply(null,all.map(function(a){return a[0][0]})),series=[];
  all.forEach(function(a,i){var b=a.filter(function(p){return p[0]>=t0});if(b.length<2)return;var base=b[0][1];series.push({pts:b.map(function(p){return[p[0],(p[1]/base-1)*100]}),color:BMK_COL[i%BMK_COL.length],dash:CMP_DASH[i>3?i%CMP_DASH.length:0]||"",main:i===0,label:shortName(rows[i].name)})});
  if(series.length<2){box.innerHTML="<div class=\"empty\">These funds do not yet share enough common NAV dates to draw a graph.</div>";$("cmpLeg").innerHTML="";return}
  var cm=chartMulti(series,null,true);
  box.innerHTML="<div class=\"chartbox\">"+cm.svg.replace(/id="(svg|cur|hd\d+)"/g,'id="c$1"')+"</div>";
  $("cmpLeg").innerHTML=series.map(function(x){var e=x.pts[x.pts.length-1][1];return "<span class=\"cmpli\"><i style=\"background:"+x.color+"\"></i>"+esc(x.label)+" <b class=\""+cls(e)+"\">"+fmtPct(e,1)+"</b></span>"}).join("");
  $("cmpNote").textContent="Each line shows the percentage change since "+new Date(t0).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})+", the first date when every selected fund has a NAV. Past data only. Move the mouse or drag a finger over the graph to see each fund's NAV and change on that day.";
  /* hover / touch pop-up: date, then each fund's NAV and % change since the start (compare graph only) */
  var cb=box.querySelector(".chartbox"),sv=$("csvg"),cu=$("ccur");if(!cb||!sv||!cu)return;
  cb.style.position="relative";var tp=document.createElement("div");tp.className="cmptip";tp.hidden=true;cb.appendChild(tp);
  var navs=all.map(function(a){return a.filter(function(p){return p[0]>=t0})});
  function hide(){tp.hidden=true;cu.setAttribute("visibility","hidden");series.forEach(function(x,i){var d=$("chd"+i);if(d)d.setAttribute("visibility","hidden")})}
  function mv(ev){
    var b=sv.getBoundingClientRect(),px=(ev.clientX-b.left)/b.width*cm.W,t=cm.x0+(px-cm.L)/(cm.W-cm.L-cm.R)*(cm.x1-cm.x0);t=Math.max(cm.x0,Math.min(cm.x1,t));
    var fp=atOrBefore(series[0].pts,t)||series[0].pts[0];t=fp[0];var X=cm.X(t);
    cu.setAttribute("x1",X);cu.setAttribute("x2",X);cu.setAttribute("visibility","visible");
    var rowsT=[];series.forEach(function(x,i){var q=atOrBefore(x.pts,t),d=$("chd"+i);if(q&&d){d.setAttribute("cx",cm.X(q[0]).toFixed(1));d.setAttribute("cy",cm.Y(q[1]).toFixed(1));d.setAttribute("visibility","visible")}
      var nv=atOrBefore(navs[i],t);rowsT.push({c:x.color,n:shNm(rows[i]).replace(/\s+Long[\s-]*Short(\s+(Fund|SIF))?$/i,""),p:q?q[1]:null,v:nv?nv[1]:null})});
    rowsT.sort(function(a,b2){return (b2.p==null?-1e9:b2.p)-(a.p==null?-1e9:a.p)});
    var dt=new Date(t);
    tp.innerHTML="<div class=\"cmptd\">"+dt.getUTCDate()+" "+MON[dt.getUTCMonth()]+" "+dt.getUTCFullYear()+"</div>"+rowsT.map(function(r){return "<div class=\"cmptr\"><i style=\"background:"+r.c+"\"></i><span class=\"cmptn\">"+esc(r.n)+"</span><b>"+(r.v!=null?"\u20b9"+r.v.toFixed(2):"\u2013")+"</b><em class=\""+cls(r.p)+"\">"+(r.p!=null?fmtPct(r.p):"\u2013")+"</em></div>"}).join("");
    tp.hidden=false;var cr=cb.getBoundingClientRect(),cx=b.left-cr.left+X/cm.W*b.width,w=tp.offsetWidth,left=cx+14;if(left+w>cr.width-6)left=cx-14-w;left=Math.max(6,left);
    tp.style.left=left+"px";tp.style.top=(b.top-cr.top+10)+"px"}
  sv.addEventListener("pointermove",mv);sv.addEventListener("pointerdown",mv);
  sv.addEventListener("pointerleave",function(ev){if(ev.pointerType==="mouse")hide()});
  document.addEventListener("pointerdown",function f(ev){if(!document.body.contains(cb)){document.removeEventListener("pointerdown",f);return}if(!cb.contains(ev.target))hide()});
}
function renderShort(){
  var b=$("shortBox");if(!b)return;
  var rows=S.short.map(function(id){return S.rows.find(function(x){return x.id===id})}).filter(Boolean);
  var bar=addBar();
  if(!rows.length){put(b,bar+"<div class=\"empty\">Nothing to compare yet. Tap Add to compare on a fund in the Screener or Performance page, or open any fund and add it there. You can compare up to 3 funds.</div>");addInit();return}
  var lines=[["Category",function(r){return esc(r.cat||"–")}],["Style of management",function(r){return esc(peerOf(r)||"–")}],["Fund house",function(r){var h=houseOf(r);return esc(h?h.short:"–")}],["Latest rank in category",function(r){var q=latestQ(r);return q?QW[q.q]:"–"}],["Steadiness",function(r){var c=consOf(r);return c&&c.score!=null?"C"+c.mode+" · "+c.score+"/100":"–"}],
    ["Track record",function(r){var a=ageInfo(r);return a?esc(a.lv)+" · "+a.days+" days":"–"}],
    ["1 month",function(r){return fmtPct(r.ret[2])},function(r){return r.ret[2]},1],["3 months",function(r){return fmtPct(r.ret[3])},function(r){return r.ret[3]},1],["6 months",function(r){return fmtPct(r.ret[4])},function(r){return r.ret[4]},1],["12 months",function(r){return fmtPct(r.ret[5])},function(r){return r.ret[5]},1],["Since first NAV",function(r){return fmtPct(r.since)},function(r){return r.since},1],
    ["How bumpy",function(r){var k=S.risk[r.id]||{};return k.vol!=null?k.vol.toFixed(2)+"%":"–"},function(r){return (S.risk[r.id]||{}).vol},-1],["Worst fall",function(r){var k=S.risk[r.id]||{};return k.dd!=null?k.dd.toFixed(2)+"%":"–"},function(r){return (S.risk[r.id]||{}).dd},1],["Best day",function(r){return fmtPct((S.risk[r.id]||{}).best)},function(r){return (S.risk[r.id]||{}).best},1],["Worst day",function(r){return fmtPct((S.risk[r.id]||{}).worst)},function(r){return (S.risk[r.id]||{}).worst},1],
    ["Ups and downs, 6M",function(r){return pf(r,"sd",1)},function(r){return (parOf(r)||{}).sd},-1],["Fall bumpiness, 6M",function(r){return pf(r,"dd",1)},function(r){return (parOf(r)||{}).dd},-1],["Reward for fall risk, 6M",function(r){return pf(r,"sortino")},function(r){return (parOf(r)||{}).sortino},1],["Reward for bumpiness, 6M",function(r){return pf(r,"sharpe")},function(r){return (parOf(r)||{}).sharpe},1]];
  var best=lines.map(function(l){if(!l[2])return null;var v=rows.map(function(r){var x=l[2](r);return x==null||isNaN(x)?null:x}),ok=v.filter(function(x){return x!=null});if(ok.length<2)return null;var m=l[3]>0?Math.max.apply(null,ok):Math.min.apply(null,ok);return ok.every(function(x){return x===m})?null:v.map(function(x){return x===m})});
  var t=bar+(rows.length>=2?"<div class=\"cbox cmpch\"><div class=\"cmpch-h\"><b>All selected funds on one graph</b><div class=\"seg\" role=\"group\" aria-label=\"Chart range\" id=\"cmpRanges\"><button type=\"button\" data-d=\"90\" aria-pressed=\"false\">90D</button><button type=\"button\" data-d=\"180\" aria-pressed=\"false\">180D</button><button type=\"button\" data-d=\"365\" aria-pressed=\"true\">365D</button><button type=\"button\" data-d=\"3650\" aria-pressed=\"false\">Max</button></div></div><div id=\"cmpLeg\" class=\"cmpleg\"></div><div id=\"cmpGraph\"><div class=\"empty\">Drawing the graph…</div></div><p class=\"note\" id=\"cmpNote\"></p></div><div class=\"cbox cmpch cmprk\"><div class=\"cmpch-h\"><b>Return vs risk, selected funds</b><div class=\"seg\" role=\"group\" aria-label=\"Period\" id=\"cmpRkP\"></div></div><div id=\"cmpRkLeg\" class=\"cmpleg\"></div><div id=\"cmpRkOut\"><div class=\"empty\">Working it out from daily NAVs\u2026</div></div><p class=\"note\" id=\"cmpRkNote\"></p></div>":"")+"<p class=\"note cmphint\">Swipe sideways to see every fund. The best value in each row is marked \u2713.</p><div class=\"scroll cmpw\"><table class=\"cmpt\"><thead><tr><th></th>"+rows.map(function(r){return "<th class=\"cmph\"><div class=\"nmrow"+medalCls(r)+"\"><button type=\"button\" class=\"nmlnk\" data-open=\""+esc(r.id)+"\" title=\"Open fund details\">"+lg(r)+esc(shortName(r.name))+"</button>"+staleChip(r)+"</div><div class=\"cmpact\"><button type=\"button\" class=\"cmprm\" data-sv=\""+esc(r.id)+"\" aria-pressed=\""+(svGet().indexOf(r.id)>=0?"true":"false")+"\">"+heartI()+" <span>"+(svGet().indexOf(r.id)>=0?"Saved":"Save")+"</span>"+"</button><button type=\"button\" class=\"cmprm\" data-rm=\""+esc(r.id)+"\">Remove</button></div></th>"}).join("")+"</tr></thead><tbody>"+
    lines.map(function(l,li){return "<tr><td>"+l[0]+"</td>"+rows.map(function(r,ri){var bst=best[li]&&best[li][ri];return "<td class=\""+(bst?"cbest":"")+"\" style=\"text-align:left\">"+l[1](r)+(bst?" <span class=\"cok\" aria-label=\"best in this row\">\u2713</span>":"")+"</td>"}).join("")+"</tr>"}).join("")+
    "<tr><td>Moves with Nifty 500</td>"+rows.map(function(r){return "<td style=\"text-align:left\" data-cor=\""+esc(r.id)+"\">…</td>"}).join("")+"</tr></tbody></table></div>";
  var txt=briefText(rows);
  b._h=null;b.removeAttribute("data-h");b.innerHTML=t+"<h3 class=\"nwd\">Questions to ask before you invest</h3><ol class=\"rdl\" style=\"list-style:decimal;padding-left:20px\">"+ASK.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ol>"+
    "<div class=\"cta\"><a class=\"btn btn-p\" target=\"_blank\" rel=\"noopener noreferrer\" href=\""+esc(waLink(txt))+"\">Send this brief on WhatsApp</a><button type=\"button\" class=\"btn\" id=\"copyBrief\">Copy the brief</button>"+"</div>"+
    "<details class=\"how\"><summary>See the brief text</summary><textarea id=\"briefTxt\" readonly rows=\"12\" style=\"width:100%;margin-top:6px\">"+esc(txt)+"</textarea></details><p class=\"note\">"+esc(PFP)+" Past data only. This comparison is a summary of published figures, not a recommendation.</p>";
  addInit();shPrep();
  if(rows.length>=2){S.cmpDays=S.cmpDays||365;var rg=$("cmpRanges");if(rg)rg.onclick=function(ev){var bt=ev.target.closest("button[data-d]");if(!bt)return;S.cmpDays=+bt.dataset.d;[].forEach.call(rg.children,function(x){x.setAttribute("aria-pressed",x===bt?"true":"false")});cmpDraw(rows)};[].forEach.call((rg||{children:[]}).children,function(x){x.setAttribute("aria-pressed",+x.dataset.d===S.cmpDays?"true":"false")});cmpDraw(rows);cmpRiskDraw(rows)}
  rows.forEach(function(r){evidenceFor(r).then(function(ev){var c=ev.cor[0],el=q1("[data-cor=\""+r.id+"\"]");if(el)el.textContent=c&&c.c!=null?c.c.toFixed(2)+" ("+corrWord(c.c)+")":"needs more data"}).catch(function(){})});
}
var bound1=false;
function bindX(){
  if(bound1)return;bound1=true;
  try{var a=JSON.parse(localStorage.getItem("sifshort")||"[]");S.short=Array.isArray(a)?a.slice(0,CMPMAX):[]}catch(e){S.short=[]}
  saveShort();syncSel();
  document.addEventListener("keydown",function(ev){if((ev.key==="Enter"||ev.key===" ")&&ev.target.classList&&ev.target.classList.contains("radar")){ev.preventDefault();setTab("news")}});
  $("v-news").addEventListener("change",function(ev){var t=ev.target;if(t.id==="nfY"){S.nf={y:t.value,m:null,q:(S.nf||{}).q};renderNews()}else if(t.id==="nfM"){S.nf.m=t.value;S.nf.lim=50;renderNews()}});
  var nT=null;$("v-news").addEventListener("input",function(ev){if(ev.target.id!=="nfQ")return;var v=ev.target.value;clearTimeout(nT);nT=setTimeout(function(){S.nf=S.nf||{};S.nf.q=v;S.nf.lim=50;fillNews()},150)});
  $("v-news").addEventListener("click",function(ev){if(ev.target.id==="nfMore"){S.nf.lim=(S.nf.lim||50)+50;fillNews()}else if(ev.target.id==="nfClr"){S.nf.q="";S.nf.lim=50;renderNews()}});
  document.addEventListener("change",function(ev){var t=ev.target;if(!t||!t.hasAttribute)return;var a=t.hasAttribute("data-labcat"),b=t.hasAttribute("data-labsty");if(!a&&!b)return;if(a){S.labCat=t.value;S.labSty=""}else S.labSty=t.value;labRedraw();var f=q1("#v-"+S.tab+(a?" [data-labcat]":" [data-labsty]"));if(f)f.focus({preventScroll:true})});
  document.addEventListener("click",function(ev){if(ev.target.closest&&ev.target.closest("[data-labrst]")){S.labCat="";S.labSty="";labRedraw()}});
  ["v-cush","v-pain","v-persona"].forEach(function(id){$(id).addEventListener("click",function(ev){var cb=ev.target.closest("[data-cmp]");if(cb){cmpToggle(cb.dataset.cmp);return}var op=ev.target.closest("[data-open]");if(op)openDetail(op.dataset.open)})});
  $("v-short").addEventListener("input",function(ev){if(ev.target.id==="cmpQ"){S.addQ=ev.target.value;addFill()}});
  $("v-short").addEventListener("click",function(ev){
    if(ev.target.closest("#cmpAddBtn")){S.addOpen=!S.addOpen;S.addFocus=true;renderShort();return}
    var ad=ev.target.closest("[data-add]");if(ad){cmpToggle(ad.dataset.add);S.addFocus=true;if(S.short.length>=CMPMAX)S.addOpen=false;renderShort();return}
    var sv=ev.target.closest("[data-sv]");if(sv){var on=svToggle(sv.dataset.sv);sv.setAttribute("aria-pressed",on?"true":"false");return}
    var rm=ev.target.closest("[data-rm]");if(rm){S.short=S.short.filter(function(x){return x!==rm.dataset.rm});saveShort();renderShort();return}
    var op=ev.target.closest("[data-open]");if(op){openDetail(op.dataset.open);return}
    if(ev.target.id==="copyBrief"){var t=$("briefTxt").value,done=function(){ev.target.textContent="Copied"};
      try{navigator.clipboard.writeText(t).then(done,function(){$("briefTxt").select();$("briefTxt").closest("details").open=true})}catch(e){$("briefTxt").closest("details").open=true;$("briefTxt").select()}}
  });
}

/* ---------- industry AUM and schemes (Industry tab, written by Industry.gs) ---------- */
function crFmt(v){return v>=100000?"₹"+(v/100000).toFixed(2)+" lakh Cr":"₹"+Math.round(v).toLocaleString("en-IN")+" Cr"}
async function loadIndustry(){
  if(S.ind||S.indBusy||!S.mcp)return;
  S.indBusy=true;
  try{
    var v=await getVals(RET_ID,"Industry!A1:F200"),out=[];
    for(var i=1;i<v.length;i++){var r=v[i];if(!r||!/^\d{4}-\d{2}/.test(String(r[0]||"")))continue;
      out.push({k:String(r[0]).slice(0,7),aum:num(r[1]),flow:num(r[2]),sch:num(r[3]),src:r[4]||"",fo:num(r[5])})}
    out.sort(function(a,b){return a.k<b.k?-1:1});S.ind=out;
  }catch(e){if(!e||e.code!=="tool_error")throw e;S.ind=[];S.indMissing=true}
  S.indBusy=false;renderInd();if(S.tab==="boards")renderGlance();if(S.tab==="aum")renderAum();
}
function ind12(){
  var d=S.ind||[],withA=d.filter(function(x){return x.aum!=null});
  if(!d.length)return [];
  var end=(withA.length?withA[withA.length-1]:d[d.length-1]).k,y=+end.slice(0,4),m=+end.slice(5,7),keys=[],map={};
  d.forEach(function(x){map[x.k]=x});
  var floor=withA.length&&withA[0].k>"2025-11"?withA[0].k:"2025-11";   // start at Nov 2025, or the first month AMFI AUM is available
  for(var i=0;i<60;i++){var kk=y+"-"+(m<10?"0":"")+m;if(kk<floor)break;keys.unshift(kk);m--;if(m<1){m=12;y--}}   // industry data starts Nov 2025
  return keys.map(function(k){return map[k]||{k:k,aum:null,flow:null,sch:null,src:""}});
}
function renderInd(){drawInd("ind","ind",false)}
var _cmp=window.innerWidth>=1100;window.addEventListener("resize",function(){var c=window.innerWidth>=1100;if(c!==_cmp){_cmp=c;if(S.tab==="boards"){renderInd();renderGlance()}}});
function drawInd(boxId,pre,bare){
  var box=$(boxId);if(!box)return;
  if(S.ind==null){box.innerHTML="";return}
  var d=ind12(),hasA=d.some(function(x){return x.aum!=null}),hasS=d.some(function(x){return x.sch!=null});
  var head=bare?"":"<img class=\"dd dr s\" src=\""+BASE+"/img/sapling-growth.webp\" width=\"158\" height=\"160\" alt=\"\" loading=\"lazy\" decoding=\"async\" onerror=\"this.remove()\"><h2 class=\"t\"><span class=\"hgr\">SIF</span> industry: AUM and number of schemes<span class=\"asof2\">"+(function(){var q=null;d.forEach(function(x){if(x.aum!=null)q=x});return q?" · as of "+monLabel(q.k):""})()+"</span></h2>";
  if(!d.length||(!hasA&&!hasS)){
    box.innerHTML=head+"<p class=\"lead\">"+(S.indMissing?"The Industry tab is not in the SIF Returns sheet yet. Add Industry.gs to Apps Script and run runIndustryNow once; the chart fills in after that.":"No industry data yet.")+"</p>";return}
  var lastA=null,prevA=null,lastS=null;
  d.forEach(function(x){if(x.aum!=null){prevA=lastA;lastA=x}if(x.sch!=null)lastS=x});
  var mom=lastA&&prevA&&prevA.aum>0?(lastA.aum/prevA.aum-1)*100:null;
  var cmp=(boxId==="ind"&&window.innerWidth>=1100),n=d.length,W=cmp?760:640,H=cmp?(window.innerHeight>=900?215:175):250,L=58,R=40,T=14,B=30,pw=W-L-R,ph=H-T-B;
  var maxA=Math.max.apply(null,d.map(function(x){return x.aum||0}).concat([1])),maxS=Math.max.apply(null,d.map(function(x){return x.sch||0}).concat([1]));
  function nice(m){var p=Math.pow(10,Math.floor(Math.log10(m))),f=m/p;return (f<=1?1:f<=2?2:f<=5?5:10)*p}
  var yA=nice(maxA),yS=Math.max(4,Math.ceil(maxS/5)*5);
  var bw=Math.min(46,pw/n*.62),X=function(i){return L+pw*(i+.5)/n};
  var svg="<svg id=\""+pre+"svg\" viewBox=\"0 0 "+W+" "+H+"\" role=\"img\" aria-label=\"Chart of monthly SIF industry AUM (bars) and number of schemes (line)\" style=\"width:100%;height:auto;display:block\">";
  for(var g=0;g<=4;g++){var y=T+ph*(1-g/4);
    svg+="<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+y+"\" y2=\""+y+"\" stroke=\"var(--line)\"/>"+
      "<text x=\""+(L-6)+"\" y=\""+(y+3)+"\" text-anchor=\"end\">"+(yA*g/4>=1000?+(yA*g/4/1000).toFixed(1)+"k":Math.round(yA*g/4))+"</text>"+
      "<text x=\""+(W-R+6)+"\" y=\""+(y+3)+"\">"+Math.round(yS*g/4)+"</text>"}
  var line=[];
  d.forEach(function(x,i){
    if(x.aum!=null){var h=ph*x.aum/yA;svg+="<rect x=\""+(X(i)-bw/2)+"\" y=\""+(T+ph-h)+"\" width=\""+bw+"\" height=\""+h+"\" rx=\"3\" fill=\"var(--accent)\" opacity=\".85\"/>"}
    if(x.sch!=null)line.push([X(i),T+ph*(1-x.sch/yS)]);
    if(n<=14||i%Math.ceil(n/12)===0)svg+="<text x=\""+X(i)+"\" y=\""+(H-10)+"\" text-anchor=\"middle\">"+monLabel(x.k)+"</text>";
  });
  if(line.length){svg+="<polyline points=\""+line.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+"\" fill=\"none\" stroke=\"var(--q3)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>";
    line.forEach(function(p){svg+="<circle cx=\""+p[0].toFixed(1)+"\" cy=\""+p[1].toFixed(1)+"\" r=\"3.5\" fill=\"var(--surface)\" stroke=\"var(--q3)\" stroke-width=\"2\"/>"})}
  d.forEach(function(x,i){svg+="<rect class=\"indhit\" data-i=\""+i+"\" x=\""+(L+pw*i/n)+"\" y=\""+T+"\" width=\""+(pw/n)+"\" height=\""+ph+"\" fill=\"transparent\" style=\"cursor:pointer\"/>"});
  svg+="<text x=\""+L+"\" y=\"9\" style=\"font-size:10px\">AUM, ₹ Cr (bars)</text><text x=\""+(W-R)+"\" y=\"9\" text-anchor=\"end\" style=\"font-size:10px\">Schemes (line)</text></svg>";
  var A=d.filter(function(x){return x.aum!=null}),first=A.length?A[0]:null,fl=d.filter(function(x){return x.flow!=null}),avgFl=fl.length?fl.slice(-3).reduce(function(t,x){return t+x.flow},0)/fl.slice(-3).length:null;
  var grow=lastA&&first&&first!==lastA&&first.aum>0?(lastA.aum/first.aum-1)*100:null;
  var reg=S.rows.filter(function(r){return r.growth&&r.plan==="Regular"&&r.cat}),houses={};reg.forEach(function(r){houses[r.sif]=1});
  var pc=function(v){return v==null?"–":(v>=0?"+":"")+v.toFixed(1)+"%"},cl=function(v){return v==null?"":v>=0?"pos":"neg"};
  var cell=function(l,v,c){return "<div class=\"cell\"><small>"+l+"</small><span class=\"val "+(c||"")+"\">"+v+"</span></div>"};
  var cellb=function(l,v,k,al){return "<button type=\"button\" class=\"cell celb\" data-gp=\""+k+"\" aria-label=\""+al+"\"><small>"+l+"</small><span class=\"val\">"+v+"</span><em>View list \u203a</em></button>"};
  var nS=reg.length?String(reg.length):"–",nH=reg.length?String(Object.keys(houses).length):"–";
  var m="<div class=\"grid indcells\">"+
    cellb("Industry AUM",lastA?crFmt(lastA.aum):"–","aum","Industry AUM, open the fund house split").replace("View list","View details")+
    cellb("Live strategies",nS,"strat",nS+" live strategies, open the list")+
    cellb("Fund houses",nH,"house",nH+" fund houses, open the list")+
    cell("AMFI count"+(lastA?" · "+monLabel(lastA.k):""),lastA&&lastA.sch!=null?String(lastA.sch):"–")+
    cell("Month change",pc(mom),cl(mom))+
    cell("Since "+(first&&first!==lastA?monLabel(first.k):"start"),pc(grow),cl(grow))+
    cell("Net inflow",lastA&&lastA.flow!=null?crFmt(lastA.flow):"–")+
    cell("Avg inflow, 3M",avgFl==null?"–":crFmt(avgFl))+"</div>";
  box.innerHTML=head+(bare?"":"<p class=\"lead\">"+(function(){var a=ind12().filter(function(x){return x.aum!=null});return a.length?"From "+monLabel(a[0].k)+". ":""})()+"Month-end industry AUM as published by AMFI, and the number of strategies with a Growth NAV in our data (each has a Regular and a Direct plan). Tap a month for its figures.</p>"+m)+
    "<div class=\"chartbox\">"+svg+"<div class=\"tip\" id=\""+pre+"tip\">Tap a month to see its figures.</div></div>"+
    "<p class=\"note\">AUM and net inflow come from the AMFI SIF Monthly Report. A month with no bar has no AUM entered yet. Live strategies is the number of strategies with a Growth NAV (Regular or Direct) on the latest NAV date. AMFI count is the number of operating strategies in AMFI’s monthly report for that month; new launches after that month appear only in the first number.</p>";
  var sv=$(pre+"svg");
  if(sv)sv.onclick=function(ev){var t=ev.target;if(!t||!t.classList||!t.classList.contains("indhit"))return;
    var x=d[+t.getAttribute("data-i")];
    $(pre+"tip").textContent=monLabel(x.k)+" · AUM "+(x.aum!=null?crFmt(x.aum):"not entered")+" · Net inflow "+(x.flow!=null?crFmt(x.flow):"–")+" · Schemes tracked "+(x.sch!=null?x.sch:"–")};
}
/* ---------- repeat visits: saved funds, what moved since the last NAV you saw, a daily fact (all from public data, kept on this device) ---------- */
var SV_KEY="sifSaved";
/* 5 funds at most (Arjun, 23 Dec 2026). Lists of 6 to 10 saved before that day are kept; nothing can be added until fewer than 5 are left. */
var SV_MAX=5;
function svGet(){try{var a=JSON.parse(localStorage.getItem(SV_KEY)||"[]");return Array.isArray(a)?a.filter(function(x){return typeof x==="string"}).slice(0,10):[]}catch(e){return []}}
var SVC=null;
function svSet(a){SVC=null;try{localStorage.setItem(SV_KEY,JSON.stringify(a.slice(0,10)))}catch(e){}alSync()}
function svIs(id){if(!SVC){SVC={};svGet().forEach(function(x){SVC[x]=1})}return !!SVC[inPlan(id)]}
function starH(id){var on=svIs(id);return "<span class=\"fstar\" role=\"button\" tabindex=\"0\" data-sv=\""+esc(id)+"\" aria-pressed=\""+(on?"true":"false")+"\" aria-label=\""+(on?"Remove from saved funds":"Save this fund")+"\" title=\""+(on?"Saved. Tap to remove":"Save this fund")+"\">"+heartI()+"</span>"}
function svSync(){
  [].forEach.call(qa("[data-sv]"),function(e){var on=svIs(e.dataset.sv);e.setAttribute("aria-pressed",on?"true":"false");var tx=e.querySelector("span");if(tx)tx.textContent=on?"Saved":"Save";e.title=on?"Saved. Tap to remove":"Save this fund";e.setAttribute("aria-label",on?"Remove from saved funds":"Save this fund")});
  var n=svGet().length,c=$("svChip"),nn=$("svT");if(nn)nn.textContent=n||"";if(c){c.hidden=n===0;c.setAttribute("aria-label","Your saved funds: "+n)}var hb=$("hdrBar");if(hb)hb.classList.toggle("hs",n>0);if(window.metaSoon)metaSoon();
}
function svToggle(id){id=inPlan(id);var a=svGet(),i=a.indexOf(id);
  if(i>=0)a.splice(i,1);else{if(a.length>=SV_MAX){cmpToast("You can save up to "+SV_MAX+" funds. Remove one first.");return false}a.unshift(id)}
  svSet(a);renderMine();svSync();
  if(i<0){
    var told=false;try{told=!!localStorage.getItem("sifSvTold")}catch(e){}
    var ph=document.documentElement.classList.contains("mm");
    cmpToast(told?"Saved. Find it on Home under Your saved funds.":"Saved on this "+(ph?"phone":"device")+" only. If you clear browser data, it will be erased.",5000,function(){var b=svGet(),k=b.indexOf(id);if(k>=0){b.splice(k,1);svSet(b);renderMine();svSync()}});
    if(a.length===1){var ch=$("svChip");if(ch){ch.classList.remove("pulse");void ch.offsetWidth;ch.classList.add("pulse")}}
    if(!told){try{localStorage.setItem("sifSvTold","1")}catch(e){}}
  }
  return i<0}
/* ---------- since your last visit (23 Dec 2026): a small box on Home for returning visitors. At each visit the phone keeps the NAVs shown and the changes already listed; the next visit (30 minutes or more later) compares with them. Nothing is sent anywhere. ---------- */
var LV_KEY="sifLV",LV_NOW="sifLVnow",LV={p:null,ev:null,off:false,busy:false};
try{localStorage.removeItem("sifSeen")}catch(e){}
function lvRead(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function lvStart(isNew){   /* called once per page load; a new visit moves the last snapshot into place for comparing */
  /* phones keep a tab open for days: a new visit in the same tab starts fresh */
  if(isNew)["sifLVx","sifCard","sifOpened"].forEach(function(k){try{sessionStorage.removeItem(k)}catch(e){}});
  try{if(isNew){var a=lvRead(LV_KEY);if(a&&a.t&&a.n)localStorage.setItem(LV_NOW,JSON.stringify(a));else localStorage.removeItem(LV_NOW)}LV.p=lvRead(LV_NOW)}catch(e){}
}
function lvBest(){var b=null;S.rows.forEach(function(r){var t=pd(r.navDate);if(t&&(!b||+t>b.t))b={t:+t,d:r.navDate}});return b}
function lvKeep(){try{var b=lvBest();if(!b||!LV.ev)return;var n={},l={};S.rows.forEach(function(r){if(!r.growth||r.nav==null)return;n[r.id]=r.nav;if(r.navDate!==b.d)l[r.id]=r.navDate});
  var w="";(S.news||[]).forEach(function(x){if(x.d>w)w=x.d});if(!w)w=(lvRead(LV_KEY)||{}).w||"";
  localStorage.setItem(LV_KEY,JSON.stringify({t:Date.now(),d:b.d,bt:b.t,n:n,l:l,e:LV.ev.map(function(x){return x.id}).slice(0,150),w:w}))}catch(e){}}
function lvEvents(){if(LV.ev)return Promise.resolve(LV.ev);return fetch(BASE+"/data/alerts.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():{events:[]}}).then(function(j){return LV.ev=Array.isArray(j.events)?j.events:[]})}
function lvDay(t){return t?t.getUTCDate()+" "+MON[t.getUTCMonth()]:""}
function lvRows(){
  var p=LV.p,b=lvBest(),out=[],sv=svGet(),by={},mine={};if(!p||!b)return out;
  S.rows.forEach(function(r){by[r.id]=r});
  sv.forEach(function(id){mine[id]=1});
  if(b.t>p.bt){
    var mv=function(r){var o=p.n[r.id];return o&&r.nav!=null&&+pd(r.navDate)>+(pd((p.l||{})[r.id])||p.bt)?(r.nav/o-1)*100:null};
    var list=sv.map(function(id){var r=by[id],m=r?mv(r):null;return m==null?null:{r:r,m:m}}).filter(Boolean);
    list.slice(0,3).forEach(function(x){var lag=(p.l||{})[x.r.id];out.push({k:"nav",h:fundPath(x.r)+(x.r.plan==="Direct"?"?plan=direct":""),t:gpCase(shNm(x.r)),s:"NAV since "+lvDay(pd(lag||p.d)),v:fmtPct(x.m),c:cls(x.m)})});
    if(!list.length){var up=0,dn=0,eq=0;peers().forEach(function(r){var m=mv(r);if(m==null)return;if(m>0)up++;else if(m<0)dn++;else eq++});
      if(up+dn+eq>3)out.push({k:"nav",h:BASE+"/performance/",t:up+" SIFs are up, "+dn+" are down",s:"NAV of "+lvDay(pd(b.d))+" against "+lvDay(pd(p.d)),v:""})}
  }
  var had={};(p.e||[]).forEach(function(i){had[i]=1});
  (LV.ev||[]).forEach(function(e){
    if(had[e.id])return;
    if(e.k==="fact"){if((e.s||[]).some(function(i){return mine[i]}))out.push({k:"fact",h:BASE+e.u,t:e.t,s:e.b||"",v:""});return}
    if(e.k==="rank"){var hit=sv.filter(function(i){return e.q&&e.q[i]});
      if(hit.length)hit.slice(0,3).forEach(function(i){var c=e.q[i],r=by[i];if(r)out.push({k:"rank",h:fundPath(r),t:gpCase(shNm(r)),s:"Monthly quartile, "+MON[+e.m.slice(5)-1]+" "+e.m.slice(0,4)+" (was "+c[0]+")",v:c[1],q:c[1].slice(1)})});
      else out.push({k:"rank",h:BASE+e.u,t:e.t,s:"Monthly quartile ranking",v:""});return}
    if(e.k==="nfo"){if(e.c&&e.c<gpToday())return;out.push({k:"nfo",h:BASE+e.u,t:e.t,s:"New fund offer",v:""});return}
    if(e.k==="new")out.push({k:"new",h:BASE+e.u,t:e.t.replace(/^New SIF: /,""),s:"New SIF, first NAV is out",v:"",nw:1});
  });
  if(p.w&&S.news){var fresh=S.news.filter(function(x){return x.d>p.w});if(fresh.length)out.push({k:"news",h:BASE+"/sif-news/",t:fresh.length===1?fresh[0].h:fresh.length+" new SIF news items",s:fresh.length===1?"SIF news":"Latest: "+fresh[0].h,v:""})}
  return out;
}
function alLink(){return AL.on&&!$("alBell").classList.contains("on")?"<button type=\"button\" class=\"lvm\" data-al=\"open\">Get alerts for these changes</button>":""}
function lvDraw(){
  var b=$("slv");if(!b)return;var R=LV.off?[]:lvRows(),p=LV.p;
  if(!R.length){b.hidden=true;b.innerHTML="";return}
  var d=new Date(p.t),hr=d.getHours(),when=d.getDate()+" "+MON[d.getMonth()]+", "+(hr%12||12)+":"+("0"+d.getMinutes()).slice(-2)+(hr<12?" am":" pm"),all=LV.all;
  b.innerHTML="<div class=\"lvh\"><div><h2 class=\"t\">Since your last <span class=\"hgr\">visit</span></h2><span>"+esc(when)+"</span></div><button type=\"button\" class=\"lvx\" data-lv=\"x\" aria-label=\"Close\">\u2715</button></div><ul>"+
    R.slice(0,all?20:5).map(function(x){return "<li><a href=\""+esc(x.h)+"\"><span class=\"lvt\"><b>"+esc(x.t)+(x.nw?" "+NEWB:"")+"</b><small>"+esc(x.s)+"</small></span>"+(x.q?"<span class=\"qb\" data-q=\""+esc(x.q)+"\">"+esc(x.v)+"</span>":x.v?"<span class=\"lvv "+(x.c||"")+"\">"+esc(x.v)+"</span>":"<span class=\"lvg\" aria-hidden=\"true\">\u203a</span>")+"</a></li>"}).join("")+"</ul>"+
    (R.length>5&&!all?"<button type=\"button\" class=\"lvm\" data-lv=\"all\">Show all "+R.length+" changes</button>":"")+alLink();
  b.hidden=false;
}
/* ---------- phone alerts (23 Dec 2026). Shown when the bell (#alBell) in the top bar is not hidden. The phone's push address and the saved fund IDs go to our Google Sheet; no name, mobile number or email. ---------- */
var AL={on:!!$("alBell")&&!$("alBell").hidden,sub:null,busy:false,msg:"",x:[],z:"",v:0};
/* tick boxes and the pause need version 14 of the sender (11_Analytics.gs). Until it answers with that number they stay hidden, so nobody unticks something that is still sent. */
function alVer(){return fbUrl().then(function(u){if(!u)throw 0;return fetch(u+"?a=alkey")}).then(function(r){return r.json()}).then(function(k){return +k.v||0})}
/* the kinds a person can untick, and the pause: x = kinds switched off, z = first day alerts start again (24 Dec 2026) */
var ALK=[["news","News on the fund or its brand"],["nav","NAV move of 2% or more in a day"],["rank","Monthly rank and first full year"],["fact","Risk band, benchmark, manager or cost change"],["report","Our monthly report"]];
function alPaused(){return AL.z&&AL.z>gpToday()?AL.z:""}
function alSay(t){var e=$("alS");if(e)e.textContent=t}
/* the bell is yellow while alerts are on; the last known state is kept so it has the right colour at once */
function alBell(on){var b=$("alBell");if(!b)return;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Alerts are on. Tap to change or switch off":"Alerts are off. Tap to switch on");b.title=on?"Alerts are on":"Alerts are off";try{if(on)localStorage.setItem("sifAlOn","1");else localStorage.removeItem("sifAlOn")}catch(e){}}
try{alBell(localStorage.getItem("sifAlOn")==="1")}catch(e){}
if(AL.on)setTimeout(function(){alGet().then(function(x){alBell(!!x&&Notification.permission==="granted")})},1500);
function alPrefs(v){return caches.open("sif-alerts").then(function(c){var k=new URL(BASE+"/__alerts",location.href).href;if(v)return c.put(k,new Response(JSON.stringify(v))).then(function(){return v});return c.match(k).then(function(r){return r?r.json():{}})})}
function alPost(o){return fbUrl().then(function(u){if(!u)throw 0;return fetch(u,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(Object.assign({sifAlert:1},o))})}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw 0;return j})}
function alCan(){return "serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window}
function alGet(){return alCan()?navigator.serviceWorker.getRegistration(BASE+"/").then(function(r){return r?r.pushManager.getSubscription():null}).then(function(x){AL.sub=x;return x}).catch(function(){return null}):Promise.resolve(null)}
function alWait(p,ms){return Promise.race([p,new Promise(function(a,b){setTimeout(b,ms)})])}
async function alSwitchOn(){
  var g=$("alG")&&!$("alG").checked?0:1,sub=null;AL.z="";AL.busy=true;AL.msg="";alDraw();
  try{
    var pm=await Notification.requestPermission();if(pm!=="granted"){AL.busy=false;alDraw();return}
    var reg=await alWait(navigator.serviceWorker.ready,8000),u=await fbUrl(),k=await alWait(fetch(u+"?a=alkey").then(function(r){return r.json()}),20000);if(!k.ok||!k.k)throw 0;
    var raw=atob(k.k.replace(/-/g,"+").replace(/_/g,"/")),key=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)key[i]=raw.charCodeAt(i);
    var old=await reg.pushManager.getSubscription();if(old)await old.unsubscribe();
    sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    await alPrefs({s:svGet(),g:g,x:AL.x,z:"",v:AL.v,on:gpToday(),hello:1,had:[]});
    await alWait(alPost({a:"on",u:sub.endpoint,s:svGet(),g:g,x:AL.x,z:""}),25000);
    AL.sub=sub;AL.msg="Alerts are on. A first message should reach this device in a minute.";
  }catch(e){if(sub)try{await sub.unsubscribe()}catch(x){}AL.sub=null;AL.msg="Alerts could not be switched on just now. Please try again in some time."}
  AL.busy=false;alDraw();
}
async function alSwitchOff(){AL.busy=true;alDraw();var s=AL.sub;try{if(s){var u=s.endpoint;await s.unsubscribe();alPost({a:"off",u:u}).catch(function(){})}}catch(e){}AL.sub=null;AL.busy=false;AL.msg="Alerts are off on this device.";alDraw()}
/* saved funds or the choice changed: tell the sheet, a few seconds later so several taps make one message */
function alSync(g){if(!AL.on)return;clearTimeout(alSync.t);alSync.t=setTimeout(function(){alGet().then(function(x){if(!x)return;return alPrefs().then(function(p){p.s=svGet();if(g===0||g===1){p.g=g;p.x=AL.x;p.z=AL.z}return alPrefs(p)}).then(function(p){return alPost({a:"on",u:x.endpoint,s:p.s,g:p.g===0?0:1,x:p.x||[],z:p.z||""})}).then(function(){alSay("Saved.")})}).catch(function(){alSay("Could not be saved just now. Please check your internet and tap again.")})},g===undefined?2500:900)}
function lsGetInst(){try{return localStorage.getItem("sifInstOk")==="1"}catch(e){return false}}
function alDraw(){
  if(!AL.busy)alBell(!!AL.sub);
  var o=$("alBox");if(!o)return;var ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),app=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true,n=svGet().length,h="";
  if(ios&&!app)h="<p>On an iPhone, alerts work only after SIF Radar is on your home screen.</p><ol><li>In Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.</li><li>Open SIF Radar from the new icon.</li><li>Open this box again and switch alerts on.</li></ol>";
  else if(!alCan())h="<p>This browser cannot show alerts. On Android, please open www.sifradar.in in Chrome.</p>";
  else if(Notification.permission==="denied")h="<p>Notifications from SIF Radar are blocked on this device. Allow them in the browser's site settings, then open this box again.</p>";
  else h="<p>A short message when something important changes. <b>At most 2 a week.</b> Small daily ups and downs are left out.</p>"+
    "<ul class=\"alw\"><li><b>Your saved funds</b><span>"+(n?n+" saved. ":"None saved yet. Tap the heart on a fund to add it. ")+(AL.v>=14?"Untick what you do not want.":"News on the fund or its SIF brand, a NAV move of 2% or more in a day, monthly rank, its first full year, and risk band, benchmark, manager or cost changes. Also when our monthly report is out.")+"</span></li></ul>"+
    (AL.v<14?"":ALK.map(function(k){return "<label class=\"alc\"><input type=\"checkbox\" data-alk=\""+k[0]+"\""+(AL.x.indexOf(k[0])<0?" checked":"")+"><span>"+k[1]+"</span></label>"}).join(""))+
    "<ul class=\"alw alw2\"><li><b>All SIFs</b></li></ul>"+
    "<label class=\"alc\"><input type=\"checkbox\" id=\"alG\""+(AL.g===0?"":" checked")+"><span>New SIFs and NFO closing dates</span></label>"+
    (AL.sub&&AL.v>=14?"<label class=\"alc alz\"><input type=\"checkbox\" id=\"alZ\""+(alPaused()?" checked":"")+"><span><b>Pause all alerts for 7 days</b><small id=\"alZt\">"+alZtxt()+"</small></span></label><p class=\"alm\" id=\"alS\" role=\"status\"></p>":"")+
    "<button type=\"button\" class=\"btn "+(AL.sub?"":"btn-p")+"\" data-al=\""+(AL.sub?"off":"on")+"\""+(AL.busy?" disabled":"")+">"+(AL.busy?"Please wait\u2026":AL.sub?"Switch off alerts":"Switch on alerts")+"</button>"+
    "<p class=\"aln\">We keep an anonymous alert address and your saved fund list. No name, mobile number or email.</p>"+
    (!ios&&!app&&document.documentElement.classList.contains("mm")&&!lsGetInst()?"<p class=\"ali\"><span>Use all features like an app: add SIF Radar to your home screen.</span><button type=\"button\" class=\"btn\" data-inst>Install</button></p>":"");
  o.querySelector(".alb").innerHTML=h+(AL.msg?"<p class=\"alm\" role=\"status\">"+esc(AL.msg)+"</p>":"");
}
function alZtxt(){var z=alPaused();return z?"Paused. They start again on "+(+z.slice(8))+" "+MON[+z.slice(5,7)-1]+".":"They start again by themselves."}
function alClose(){var o=$("alBox"),v=$("alVeil");if(o)o.remove();if(v)v.remove()}
function alOpen(){alClose();AL.msg="";var v=document.createElement("div");v.id="alVeil";v.setAttribute("data-al","x");document.body.appendChild(v);
  var o=document.createElement("div");o.id="alBox";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","alT");
  o.innerHTML="<div class=\"alh\"><h2 class=\"t\" id=\"alT\">SIF Radar <span class=\"hgr\">alerts</span></h2><button type=\"button\" class=\"lvx\" data-al=\"x\" aria-label=\"Close\">\u2715</button></div><div class=\"alb\"></div>";
  document.body.appendChild(o);AL.busy=true;alDraw();o.querySelector(".lvx").focus();
  Promise.all([alGet(),alCan()?alPrefs().catch(function(){return {}}):{}]).then(function(a){AL.g=a[1]&&a[1].g;AL.x=(a[1]&&a[1].x)||[];AL.z=(a[1]&&a[1].z)||"";AL.v=Math.max(AL.v,+(a[1]&&a[1].v)||0);AL.busy=false;alDraw();
    if(AL.v<14&&alCan())alVer().then(function(v){if(v<14)return;AL.v=v;if($("alBox")&&!AL.busy)alDraw();if(AL.sub)alPrefs().then(function(p){p.v=v;return alPrefs(p)}).catch(function(){})}).catch(function(){})})}
/* the buttons on an Android alert can open this box: www.sifradar.in/?alerts=1 */
try{if(AL.on&&new URLSearchParams(location.search).get("alerts")==="1"){setTimeout(alOpen,600);history.replaceState(history.state,"",location.pathname+location.hash)}}catch(e){}
document.addEventListener("click",function(ev){var x=ev.target.closest&&ev.target.closest("[data-al]");if(!x)return;var k=x.dataset.al;if(k==="open"){ev.preventDefault();alOpen()}else if(k==="x")alClose();else if(k==="on")alSwitchOn();else if(k==="off")alSwitchOff()});
document.addEventListener("change",function(ev){var t=ev.target,k=t.dataset&&t.dataset.alk;if(t.id==="alG")AL.g=t.checked?1:0;
  else if(k)AL.x=AL.x.filter(function(y){return y!==k}).concat(t.checked?[]:[k]);
  else if(t.id==="alZ"){AL.z=t.checked?new Date(Date.parse(gpToday()+"T00:00:00Z")+7*864e5).toISOString().slice(0,10):"";$("alZt").textContent=alZtxt()}
  else return;
  if(AL.sub){alSay("Saving\u2026");alSync(AL.g===0?0:1)}});
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&$("alBox"))alClose()});
/* waits for the news and the change list, so the box appears once and does not grow while someone is reading */
function lvRun(n){
  if(S.tab!=="boards"||!S.rows.length)return;
  if(LV.done){lvDraw();lvKeep();return}
  if(LV.busy&&!n)return;LV.busy=true;
  Promise.all([lvEvents().catch(function(){return null}),fbUrl()]).then(function(){
    if(S.news==null&&(n||0)<8){setTimeout(function(){lvRun((n||0)+1)},250);return}
    LV.busy=false;LV.done=true;try{LV.off=!!sessionStorage.getItem("sifLVx")}catch(e){}lvDraw();lvKeep()})
}
document.addEventListener("click",function(ev){var x=ev.target.closest&&ev.target.closest("[data-lv]");if(!x)return;
  if(x.dataset.lv==="all")LV.all=true;else{LV.off=true;try{sessionStorage.setItem("sifLVx","1")}catch(e){}}lvDraw()});
/* middle (median) yearly volatility of the funds in one category, same plan type; used only to colour the Risk number green or red */
function volMed(cat){var a=peers().filter(function(r){return r.cat===cat}).map(function(r){return (S.risk[r.id]||{}).vol}).filter(function(v){return v!=null}).sort(function(x,y){return x-y});if(a.length<3)return null;var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2}
function renderMine(){
  ptBar();
  var b=$("mine");if(!b)return;
  if(!S.rows.length){b.hidden=true;return}
  var sv=svGet(),h="<h2 class=\"t\">For you</h2>";
  var byId={};S.rows.forEach(function(r){byId[r.id]=r});
  var mine=sv.map(function(id){return byId[id]}).filter(Boolean);
  if(!mine.length){b.hidden=true;svSync();renderTick();return}
  h=h.replace("For you","Your saved funds");
  /* saved funds come first on Home, above the headline; with none saved the block stays below it */
  var host=$("v-boards"),land=host&&host.querySelector(".land");
  if(host&&land){if(mine.length){var lv0=$("slv");if(b.previousElementSibling!==lv0)lv0.after(b)}else if(b.previousElementSibling!==land)land.after(b)}
  b.classList.toggle("top",mine.length>0);
  if(mine.length){
    var shown=S.mineAll?mine:mine.slice(0,5);
    h=h.replace("</h2>",gq("mine")+"</h2>");
    h+="<div class=\"mgrid\">"+shown.map(function(r){
      var full=shortName(r.name),q=latestQ(r),c=consOf(r),k=S.risk[r.id]||{},vm=volMed(r.cat),d1=r.ret&&r.ret[0];
      var qh=q?"<span class=\"qb\" data-q=\""+q.q+"\" title=\"Latest monthly quartile ("+esc(monLabel(q.month))+")\">Q"+q.q+"</span>":"<span class=\"mlb\">Q <b>\u2013</b></span>";
      var ch=cBadge(c)||"<span class=\"mlb\">C <b>\u2013</b></span>";
      var rk=k.vol!=null?"<span class=\"mlb\">Risk: <b class=\"mrk "+(vm==null?"":k.vol>vm?"neg":"pos")+"\" title=\"Yearly ups and downs "+k.vol.toFixed(2)+"%. Category middle "+(vm!=null?vm.toFixed(2)+"%":"n/a")+"\">"+k.vol.toFixed(1)+"%</b></span>":"<span class=\"mlb\">Risk: <b>\u2013</b></span>";
      return "<div class=\"mchip\" data-id=\""+esc(r.id)+"\" title=\""+esc(full)+"\"><div class=\"mr1\"><span class=\"mn\">"+lg(r)+""+rwl(r,esc(full),"mnt")+"<span class=\"mpl\">"+(r.plan==="Direct"?"Dir":"Reg")+"</span>"+staleChip(r)+"</span><span class=\"mv mnv\">"+(r.nav!=null?r.nav.toFixed(4):"\u2013")+"</span></div><div class=\"mr2\"><span class=\"mlb\">1D <b class=\"val "+cls(d1)+"\">"+(d1!=null?fmtPct(d1):"\u2013")+"</b></span>"+qh+ch+""+aumBox(r)+""+rk+"</div><span class=\"mx\" data-rm=\""+esc(r.id)+"\" role=\"button\" tabindex=\"0\" aria-label=\"Remove from saved\">\u00d7</span></div>"}).join("")+"</div>";
    if(mine.length>5)h+="<button type=\"button\" class=\"mmore\" data-mm=\"1\" aria-expanded=\""+(S.mineAll?"true":"false")+"\">"+(S.mineAll?"Show fewer":"Show all "+mine.length+" saved funds")+"</button>";
  }
  b.innerHTML=h;b.hidden=false;fitSaved();svSync();renderTick();
}
/* scrolling line below the search bar: "What happened yesterday" = the latest NAV day, in one short crisp message */
var TKV=0;
async function renderTick(){var t=$("tick");if(!t)return;var my=++TKV;
  if(!S.rows.length){t.hidden=true;return}
  var ps=peers(),d=S.rows[0].navDate,esc2=function(x){return esc(String(x))},ab=function(n){return Math.abs(n).toFixed(2)+"%"};
  var dm=/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec(String(d||"")),dt=dm?Date.UTC(+dm[3],"JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(dm[2].charAt(0).toUpperCase()+dm[2].slice(1).toLowerCase())/3,+dm[1]):null;
  var n0=new Date(Date.now()+19800000),yest=Date.UTC(n0.getUTCFullYear(),n0.getUTCMonth(),n0.getUTCDate())-864e5;
  var label=dt!=null&&dt===yest?"What happened yesterday:":"What happened on "+(dm?dm[1]+" "+dm[2]:String(d||"the last NAV day"))+":";
  var dy=ps.filter(function(r){return r.navDate===d&&r.ret&&r.ret[0]!=null});
  if(dy.length<4){t.hidden=true;return}
  var parts=[];
  try{var bd=await loadBench();if(my!==TKV)return;var ix=[];
    [["Nifty 50 TRI","Nifty 50"],["Nifty MidSmallcap 400 TRI","Nifty MidSmallcap 400"]].forEach(function(b){var a=bd&&bd[b[0]];if(!a||dt==null)return;var k=-1;for(var i=a.length-1;i>0;i--){if(a[i][0]===dt){k=i;break}}if(k<1)return;var c=(a[k][1]/a[k-1][1]-1)*100;ix.push(b[1]+(c<0?" fell ":" rose ")+ab(c))});
    if(ix.length)parts.push(ix.join(" and ")+".")}catch(e){}
  var u=dy.filter(function(r){return r.ret[0]>0}).length,w=dy.filter(function(r){return r.ret[0]<0}).length;
  parts.push(w>=u?w+" of "+dy.length+" SIFs fell and "+u+" rose.":u+" of "+dy.length+" SIFs rose and "+w+" fell.");
  var av=function(a){return a.length?a.reduce(function(x,r){return x+r.ret[0]},0)/a.length:null},hy=/hybrid|asset alloc/i,
      ea=av(dy.filter(function(r){return !hy.test(r.cat||"")})),ha=av(dy.filter(function(r){return hy.test(r.cat||"")})),sg=function(n){return (n<0?"\u2212":"+")+ab(n)};
  if(ea!=null&&ha!=null)parts.push("On average, equity-style SIFs "+sg(ea)+" and hybrid-style SIFs "+sg(ha)+".");
  dy.sort(function(a,b){return b.ret[0]-a.ret[0]});var cs=function(t){return String(t||"").replace(/\b([A-Z]{5,}|[a-z]{3,})\b/g,function(w){return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()})},nm=function(r){return (r.sif?cs(r.sif)+" ":"")+(r.cat||shortName(r.name))},lo=dy[dy.length-1];
  parts.push("Highest: "+nm(dy[0])+" ("+sg(dy[0].ret[0])+"). "+(lo.ret[0]<0?"Lowest: ":"Smallest gain: ")+nm(lo)+" ("+sg(lo.ret[0])+").");
  var html="<span class=\"tks\"><b class=\"tkq\">"+esc2(label)+"</b></span>"+parts.map(function(x){return "<span class=\"tks\">"+esc2(x)+"</span>"}).join("");
  put($("tk1"),html);put($("tk2"),html);t.hidden=false;
  var w1=$("tk1").offsetWidth||900,tk=t.querySelector(".tk");if(tk)tk.style.animationDuration=Math.max(16,w1/70)+"s"}
/* saved-fund names stay on one line: the type shrinks a little (down to 9.5px) until the name fits the row, on any screen width */
function aumBox(r){var f=fsOf(r),a=f&&f.aumCr!=null?"\u20b9"+f.aumCr.toLocaleString("en-IN",{maximumFractionDigits:0})+" Cr":"";return "<span class=\"mlb\" title=\""+(a?esc("Fund AUM from the AMC factsheet"+(f.asOn?", as on "+f.asOn:"")):"Fund AUM is not available for this fund yet")+"\">AUM: <b>"+(a||"\u2013")+"</b></span>"}
function fitSaved(){[].forEach.call(qa(".mine.top .mnt"),function(e){e.style.fontSize="";var fs=parseFloat(getComputedStyle(e).fontSize)||13.5;while(e.scrollWidth>e.clientWidth+0.5&&fs>9.5){fs-=0.5;e.style.fontSize=fs+"px"}})}
(function(){var t;window.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(fitSaved,150)});window.addEventListener("orientationchange",function(){setTimeout(fitSaved,300)})})();
function renderGlance(){var el=$("glance");if(!el)return;
  var land=q1(".land"),hd=land&&land.querySelector(".lq-head");   /* under 1100px the cards sit right below the headline; on a laptop the dashboard fills the first screen, so they follow it */
  if(land&&hd){if(window.innerWidth<1100){if(el.parentNode!==land){land.insertBefore(el,hd.nextSibling)}}else if(el.parentNode===land){land.parentNode.insertBefore(el,land.nextSibling)}}
  var rows=peers(),hs={};rows.forEach(function(r){var h=houseOf(r);hs[h?h.short:(r.sif||"?")]=1});
  var d=S.rows.length&&S.rows[0].navDate;loadIndustry();
  var ia=(S.ind||[]).filter(function(x){return x.aum!=null}),la=ia.length?ia[ia.length-1]:null,nh=Object.keys(hs).length;
  var c=[[rows.length?String(rows.length):"–","Live strategies","Growth plans, "+S.plan],[nh?String(nh):"–","Fund houses","with a live SIF"],[la?crFmt(la.aum):"–","Total SIF AUM",la?(MON[+la.k.slice(5,7)-1]+" "+la.k.slice(0,4))+" · AMFI":"AMFI figure not loaded yet"],[d||"–","Latest NAV update","Daily, from AMFI"]];
  el.innerHTML="<h2 class=\"t\">SIF market at a glance</h2><div class=\"ggrid\">"+c.map(function(x,i){var k=i===0?"strat":i===1?"house":i===2?"aum":"";return k?"<button type=\"button\" class=\"gc gcb\" data-gp=\""+k+"\"><b>"+esc(x[0])+"</b><span>"+esc(x[1])+"</span><small>"+esc(x[2])+"</small><em>"+(k==="aum"?"View details":"View list")+" \u203a</em></button>":"<div class=\"gc\"><b>"+esc(x[0])+"</b><span>"+esc(x[1])+"</span><small>"+esc(x[2])+"</small></div>"}).join("")+"</div>"}
function renderAll(){
  ptBar();
  if(!S.ready){   /* first load: everything is drawn once, when the data is in. Only pages without fund data are drawn before that. */
    if(S.tab==="feedback")renderFeedback();if(S.tab==="labs")renderLabs();return}
  var d=S.rows.length&&S.rows[0].navDate;
  renderTick();
  $("stN").textContent=S.rows.length?String(peers().length):"–";$("stD").textContent=S.rows.length&&d?d:"–";$("stL").textContent=S.loadedAt?S.loadedAt:"–";(function(){var ps=peers(),n=ps.filter(function(r){return r.navDate===d}).length;$("stU").textContent=ps.length&&d?n+"/"+ps.length:"–"})();
  if(S.tab==="news"){loadIndustry();renderNews()}
  nfoNav();renderNfoHome();if(S.tab==="nfo")renderNfo();
  if(S.tab==="whatif")renderWhatIf();
  if(S.tab==="short")renderShort();
  if(S.tab==="feedback")renderFeedback();
  renderNewsHome();
  if(S.tab==="boards"){lvRun();renderMine();renderGlance();renderInd();renderFom();renderBoards()}
  if(S.tab==="aum")renderAum();
  if(S.tab==="find")renderFind();
  if(S.tab==="labs")renderLabs();if(S.tab==="cush")renderCush();if(S.tab==="pain")renderPain();if(S.tab==="persona"){renderScatter();renderPersona()}
  if(S.tab==="quart"){renderQuart();renderMonthly()}
  if(S.tab==="screen")renderScreen();
  if(S.tab==="strats"||S.tab==="houses")gpRender();
}

/* ---------- feedback: sends one email to the owner through an Apps Script web app (address kept in /feedback-config.json) ---------- */
var FB_CFG=BASE+"/feedback-config.json",FB_URL=null,FB_LAST=0,FB_TRACK=false,TK_LAST="";
/* anonymous visit counts: a random id kept on the device, the page, an event name, phone or computer, and the referring website. No name, phone, email or IP is sent. Off unless feedback-config.json has "track": true. */
var TK_Q=[],TK_T=null,TK_VID="",TK_HOOK=false;
function tkFlush(){
  try{
    if(TK_T){clearTimeout(TK_T);TK_T=null}
    if(!TK_Q.length||!FB_URL||!FB_TRACK)return;
    var evs=TK_Q.splice(0,20);
    var ref="";try{if(document.referrer){var h=new URL(document.referrer).hostname;if(h&&h!==location.hostname)ref=h}}catch(e){}
    var body=JSON.stringify({sifTrack:1,evs:evs,v:TK_VID,m:(window.matchMedia&&matchMedia("(max-width:700px)").matches)?"m":"d",r:ref});
    if(navigator.sendBeacon)navigator.sendBeacon(FB_URL,new Blob([body],{type:"text/plain;charset=UTF-8"}));
    else fetch(FB_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:body,keepalive:true}).catch(function(){});
    if(TK_Q.length)TK_T=setTimeout(tkFlush,2000);
  }catch(e){}
}
function track(ev,d){
  try{
    if(/^(localhost|127\.|\[::1\])/.test(location.hostname)&&!localStorage.getItem("sifTrackTest"))return;
    try{if(localStorage.getItem("sifOwner")==="1")return}catch(e){}
    if(navigator.doNotTrack==="1"||navigator.webdriver||/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent))return;
    fbUrl().then(function(u){
      if(!u||!FB_TRACK)return;
      var k=ev+"|"+(d||"");if(k===TK_LAST)return;TK_LAST=k;
      if(!TK_VID){try{TK_VID=localStorage.getItem("sifVid");if(!TK_VID){TK_VID=Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10);localStorage.setItem("sifVid",TK_VID)}}catch(e){TK_VID="x"+Math.random().toString(36).slice(2,8)}}
      TK_Q.push({e:ev,d:String(d||"").slice(0,60)});
      if(!TK_HOOK){TK_HOOK=true;document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")tkFlush()});window.addEventListener("pagehide",tkFlush)}
      if(TK_Q.length>=10)tkFlush();else if(!TK_T)TK_T=setTimeout(tkFlush,15000);
    });
  }catch(e){}
}
/* front-end health beacons, sent through the same anonymous channel: a short note when a script error happens (at most 3 per page load), and the page's speed numbers once per page load */
(function(){
  var seen={},n=0,lcp=0,cls=0;
  function pg(){try{return String(S.tab||"home").replace(/[^\w-]/g,"").slice(0,12)}catch(e){return "home"}}
  function err(msg,line,file){
    try{
      if(file&&file.indexOf(location.host)<0)return;
      var m=String(msg||"error");if(m==="Script error."||/Object Not Found Matching Id/i.test(m))return;   /* the second one comes from Outlook's link scanner, not from a visitor */
      m=m.replace(/^Uncaught\s+/,"").replace(/[^\w\-.: ]/g," ").replace(/\s+/g," ").trim().slice(0,20);
      var d=pg()+" "+m+(line?" :"+line:"");
      if(seen[d]||n>=3)return;seen[d]=1;n++;track("err",d);
    }catch(e){}
  }
  window.addEventListener("error",function(e){err(e.message,e.lineno,e.filename)});
  window.addEventListener("unhandledrejection",function(e){var r=e.reason;err("promise "+(r&&r.message||r||""),0,"")});
  try{new PerformanceObserver(function(l){var e=l.getEntries();if(e.length)lcp=e[e.length-1].startTime}).observe({type:"largest-contentful-paint",buffered:true})}catch(e){}
  try{new PerformanceObserver(function(l){l.getEntries().forEach(function(x){if(!x.hadRecentInput)cls+=x.value})}).observe({type:"layout-shift",buffered:true})}catch(e){}
  setTimeout(function(){try{if(!lcp||document.visibilityState!=="visible")return;track("perf",pg()+" L"+(lcp/1000).toFixed(2)+" C"+cls.toFixed(3))}catch(e){}},6000);
})();
function fbUrl(){
  if(FB_URL!==null)return Promise.resolve(FB_URL);
  return fetch(FB_CFG,{cache:"no-cache"}).then(function(r){return r.ok?r.json():{}}).then(function(j){FB_URL=(j&&typeof j.url==="string"&&j.url.indexOf("https://")===0)?j.url:"";FB_TRACK=!!(j&&j.track);return FB_URL}).catch(function(){FB_URL="";return ""});
}
function renderFeedback(){
  var b=$("fbBox");if(!b||b.dataset.built)return;b.dataset.built="1";
  b.innerHTML='<form class="fbf" id="fbForm" novalidate>'+
    '<label>What is this about?<select id="fbType"><option>Suggestion</option><option>Something looks wrong</option><option>Numbers or data look wrong</option><option>Hard to use or confusing</option><option>Other</option></select></label>'+
    '<label>Which page?<select id="fbPage"><option value="">Not sure</option><option>Home</option><option>Performance</option><option>Screener</option><option>SIF Lab</option><option>Find My SIF</option><option>SIF News</option><option>Is SIF for me?</option><option>What if</option><option>Compare</option></select></label>'+
    '<label>Your message<textarea id="fbMsg" maxlength="1500" placeholder="Tell us what you saw or what you would like. If a number looks wrong, name the fund and the number."></textarea></label>'+
    '<div class="hp" aria-hidden="true"><label>Leave this empty<input id="fbHp" tabindex="-1" autocomplete="off"></label></div>'+
    '<p class="fbn">Please do not write PAN, Aadhaar, bank, folio or policy numbers, or your name, email or mobile here. This form is for opinions about the website only.</p>'+
    '<div><button class="btn primary" id="fbSend" type="submit">Send feedback</button></div>'+
    '<div class="fbs" id="fbStat" role="status" hidden></div></form>';
  var pg={boards:"Home",quart:"Performance",screen:"Screener",labs:"SIF Lab",cush:"Fall Cushion",pain:"Pain Meter",persona:"Fund Personality",find:"Find My SIF",news:"SIF News",ready:"Is SIF for me?",whatif:"What if",short:"Compare"};
  if(S.prevTab&&pg[S.prevTab])$("fbPage").value=pg[S.prevTab];
  $("fbForm").addEventListener("submit",function(e){e.preventDefault();fbSubmit()});
}
function fbStat(t,bad){var e=$("fbStat");e.hidden=false;e.textContent=t;e.style.borderColor=bad?"var(--bad,#b3382c)":"var(--accent)"}
function fbSubmit(){
  var m=$("fbMsg").value.replace(/\s+/g," ").trim();
  if($("fbHp").value)return fbStat("Thank you. Your feedback has been sent.");
  if(m.length<10)return fbStat("Please write a few words so we can understand it (at least 10 characters).",true);
  if(Date.now()-FB_LAST<30000)return fbStat("Please wait a few seconds before sending another message.",true);
  var btn=$("fbSend");btn.disabled=true;fbStat("Sending…");
  fbUrl().then(function(u){
    if(!u){btn.disabled=false;return fbStat("Feedback is not switched on for this copy of the page. Please use www.sifradar.in.",true)}
    var body=JSON.stringify({type:$("fbType").value,page:$("fbPage").value,message:$("fbMsg").value.trim().slice(0,1500),plan:S.plan,url:location.href.slice(0,200),ua:navigator.userAgent.slice(0,120),t:new Date().toISOString()});
    return fetch(u,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:body}).then(function(){
      FB_LAST=Date.now();$("fbMsg").value="";btn.disabled=false;fbStat("Thank you. Your feedback has been sent to us.");
    });
  }).catch(function(){btn.disabled=false;fbStat("Could not send. Please check your connection and try again.",true)});
}
function routeTab(){var seg=location.pathname.replace(/\/+$/,"").split("/").pop();if(seg==="is-sif-for-me"){return "fund"}if(seg==="shortlist")return "short";if(seg==="ranking")return "quart";if(/\/(fund\/[^\/]+|funds|learn(?:\/[^\/]+)?|about|mixlab|how-we-calculate|privacy|is-sif-for-me|sif-expense-ratio|sif-glossary)$/.test(location.pathname.replace(/\/+$/,"")))return "fund";for(var k in ROUTES)if(ROUTES[k]===seg)return k;return null}
/* phones: put Menu, logo, plan switch, theme button (and the menu list) into the sticky bar; restore on bigger screens */
var HP={on:false,items:[]};
function metaFit(){
  var m=q1(".hdr-meta"),p=q1(".plan"),t=$("themeBtn");
  if(!m||!p||!t)return;
  if(!document.documentElement.classList.contains("mm")){m.style.width="";m.style.minWidth="";m.style.marginRight="";m.style.marginLeft="";m.style.fontSize="";return}
  m.style.width="0";m.style.minWidth="100%";m.style.marginRight="0";m.style.marginLeft="0";m.style.fontSize="";
  /* the line starts exactly under the Regular button and ends under the day/night button; the text shrinks only if that is not enough */
  var pr=p.getBoundingClientRect(),R=t.getBoundingClientRect().right,w=R-pr.left;if(w<60||pr.width<40)return;
  var max=w,fs=parseFloat(getComputedStyle(m).fontSize)||9;
  m.style.minWidth="0";m.style.width=w+"px";
  while(m.scrollWidth>max+0.5&&fs>6){fs-=0.25;m.style.fontSize=fs+"px"}
  var use=Math.max(w,Math.min(max,m.scrollWidth+1));m.style.width=use+"px";m.style.marginLeft=-(use-w)+"px";m.style.marginRight=-(w-pr.width)+"px";
}
var MF=0;function metaSoon(){cancelAnimationFrame(MF);MF=requestAnimationFrame(metaFit)}
function hdrPlace(){
  var bar=$("hdrBar");if(!bar)return;
  var ph=document.documentElement.classList.contains("mm");
  if(!HP.items.length&&window.__hpEarly){HP.pc=window.__hpEarly.pc;HP.items=window.__hpEarly.items;HP.on=true;window.__hpEarly=null}
  if(!HP.items.length){
    HP.pc=document.createElement("div");HP.pc.className="hdr-pc";HP.pc.id="hdrPc";
    [[$("menuBtn"),bar],[$("logo"),bar],[HP.pc,bar,1],[q1(".plan"),HP.pc],[q1(".hdr-meta"),HP.pc],[$("themeBtn"),bar],[$("svChip"),bar],[$("alBell"),bar],[$("tabs"),bar]].forEach(function(a){
      var el=a[0];if(!el)return;var o={el:el,to:a[1]};
      if(!a[2]){var c=document.createComment("hp");el.parentNode.insertBefore(c,el);o.c=c}
      HP.items.push(o)})}
  if(ph===HP.on)return;HP.on=ph;
  HP.items.forEach(function(o){if(ph)o.to.appendChild(o.el);else if(o.c)o.c.parentNode.insertBefore(o.el,o.c.nextSibling);else o.el.remove()});
  if(!ph){menuOpen(false);sfSheet(false)}
  svSync();metaSoon();
}
/* headings with a long intro: heading only, arrow opens the explanation */
function foldLeads(ids){ids.forEach(function(id){var v=$(id);if(!v)return;[].slice.call(v.querySelectorAll(":is(h1,h2).t")).forEach(function(h){
  var n=h.nextElementSibling;if(!n||!n.classList.contains("lead"))return;
  var d=document.createElement("details");d.className="hd";var sm=document.createElement("summary");h.parentNode.insertBefore(d,h);sm.appendChild(h);d.appendChild(sm);d.appendChild(n);
  })})}
document.addEventListener("click",function(ev){var m=ev.target.closest&&ev.target.closest("details.hd>summary");if(m)m.parentNode.dataset.u="1"});
function leadSync(){var big=!document.documentElement.classList.contains("mm")&&window.innerWidth>=1100;[].forEach.call(qa("details.hd"),function(d){if(!d.dataset.u)d.open=big})}
function sfSheet(on){var f=$("sflt"),bk=$("sfBack"),o=$("sfOpen");if(!f||!bk)return;on=!!on&&document.documentElement.classList.contains("mm");f.classList.toggle("on",on);bk.hidden=!on;document.documentElement.classList.toggle("sfo-lock",on);if(o)o.setAttribute("aria-expanded",on?"true":"false");
  if(on){f.setAttribute("role","dialog");f.setAttribute("aria-modal","true");f.setAttribute("aria-label","Filters");var d=$("sfDone");if(d)d.focus()}else{f.removeAttribute("role");f.removeAttribute("aria-modal")}}
function menuOpen(on){var n=$("tabs"),b=$("menuBtn");if(!n||!b)return;if(on)ngClose();n.classList.toggle("open",!!on);b.setAttribute("aria-expanded",on?"true":"false");b.setAttribute("aria-label",on?"Close menu":"Open menu")}
/* grouped menu: a dropdown is fixed to the screen so a scrolling header never clips it; on phones the groups are always open inside the menu */
function ngClose(){[].forEach.call(qa("#tabs .ng.open"),function(g){g.classList.remove("open");var b=g.querySelector(".ngb");if(b)b.setAttribute("aria-expanded","false")})}
function ngOpen(g){ngClose();var b=g.querySelector(".ngb"),p=g.querySelector(".ngp"),r=b.getBoundingClientRect();g.classList.add("open");b.setAttribute("aria-expanded","true");
  if(document.documentElement.classList.contains("mm"))return;   /* phones: the group simply expands inside the menu */
  p.style.top=Math.round(r.bottom)+"px";var w=p.offsetWidth||240,l=Math.min(Math.max(8,r.left-10),window.innerWidth-w-8);p.style.left=Math.round(l)+"px"}
function ngToggle(g){if(g.classList.contains("open")&&g.dataset.click==="1"){ngClose();g.dataset.click=""}else{ngOpen(g);g.dataset.click="1"}}
function goTo(t,id){ngClose();menuOpen(false);
  var go=function(){var e=$(id);if(e){e.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"})}};
  if(S.tab!==t){setTab(t);setTimeout(go,120)}else go()}
/* page titles for the browser tab and Google; scripts/sync_routes.py copies the same titles into each page file */
var PTT={"boards": "SIF Radar | Specialised Investment Funds: NAV, returns, ranking", "quart": "SIF funds returns in India: performance and ranking | SIF Radar", "screen": "SIF screener: filter every SIF by category, return and risk | SIF Radar", "labs": "SIF Lab: simple tools to understand SIFs | SIF Radar", "cush": "Fall Cushion: how much SIFs fall when markets fall | SIF Radar", "pain": "₹10 lakh Pain Meter: the worst dip of every SIF | SIF Radar", "persona": "Fund Personality: return and risk of every SIF | SIF Radar", "find": "Find My SIF: see which SIF strategies fit your style | SIF Radar", "news": "SIF news today: SEBI, AMFI and fund house updates | SIF Radar", "nfo": "SIF NFO list: new SIF funds open now, with dates | SIF Radar", "whatif": "What if I had invested in a SIF? Past value calculator | SIF Radar", "short": "SIF funds comparison: returns, risk and rank | SIF Radar", "feedback": "Feedback and suggestions | SIF Radar", "strats": "Live SIF strategies in India: full list | SIF Radar", "houses": "SIF brands list: Altiva, iSIF, qsif, Magnum and more | SIF Radar", "aum": "SIF industry AUM: monthly size, inflow and fund houses | SIF Radar"};if(/\/industry-aum\/?$/.test(location.pathname)&&/^SIF AUM /.test(document.title))PTT.aum=document.title;   /* build_fund_pages.py puts the latest AMFI month in the title */
var PGT={quart:"SIF Performance: monthly ranking",screen:"SIF Screener",labs:"SIF Lab",cush:"Fall Cushion",pain:"\u20b910 lakh Pain Meter",persona:"Fund Personality",find:"Find My SIF",news:"SIF News",nfo:"SIF NFOs",whatif:"What if I had invested?",short:"Compare SIFs",feedback:"Feedback",strats:"Live SIF strategies",houses:"SIF fund houses",aum:"SIF industry AUM"};
function setTab(t,noPush){
  document.documentElement.removeAttribute("data-rt");
  if(t==="mixlab"){track("view","mixlab");location.href=BASE+"/mixlab/";return}
  menuOpen(false);ngClose();;sfSheet(false);S.prevTab=S.tab;S.tab=t;track("view",t);
  if(!noPush){try{var u=BASE+(t==="boards"?"/":"/"+ROUTES[t]+"/");if(location.pathname!==u){keepY();history.pushState({t:t},"",u);window.scrollTo(0,0)}}catch(e){}}
  if(t!=="boards")chatOpen(false);
  ptBar();
  if(ROUTES[t])setMeta(PTT[t],t==="boards"?"/":"/"+ROUTES[t]+"/");
  [].forEach.call($("tabs").querySelectorAll("[data-t]"),function(b){b.setAttribute("aria-pressed",(b.dataset.t===t&&!b.dataset.jump)?"true":"false")});[].forEach.call(qa("#bnav [data-t]"),function(b){b.setAttribute("aria-pressed",(b.dataset.t===t||(b.dataset.t==="labs"&&/^(find|whatif|cush|pain|persona)$/.test(t)))?"true":"false")});[].forEach.call($("tabs").querySelectorAll(".ng"),function(g){g.classList.toggle("on",!!g.querySelector("[aria-pressed=true]"))});
  viewIn(t);
  ["boards","fund","quart","screen","labs","find","whatif","cush","pain","persona","news","nfo","short","feedback","strats","houses","aum"].forEach(function(v){$("v-"+v).hidden=(v!==t)});if(t==="nfo")loadNfo().then(renderNfo);if(t==="houses")loadNfo().then(function(){if(S.tab==="houses")gpRender()});
  [].forEach.call(qa("#tabs [data-href]"),function(b){b.setAttribute("aria-pressed",t==="fund"&&location.pathname.replace(/\/*$/,"/")===BASE+b.dataset.href?"true":"false")});
  if(t==="fund"&&/\/mixlab\/?$/.test(location.pathname)){var lb=q1("#bnav [data-t=labs]");if(lb)lb.setAttribute("aria-pressed","true")}
  renderAll();
}

/* ---------- detail + chart ---------- */
function lttb(pts,n){
  if(pts.length<=n)return pts;
  var out=[pts[0]],every=(pts.length-2)/(n-2),a=0;
  for(var i=0;i<n-2;i++){
    var s=Math.floor((i+1)*every)+1,e=Math.min(Math.floor((i+2)*every)+1,pts.length),ax=0,ay=0,len=e-s;
    for(var j=s;j<e;j++){ax+=pts[j][0];ay+=pts[j][1]}ax/=len;ay/=len;
    var rs=Math.floor(i*every)+1,re=Math.floor((i+1)*every)+1,mx=-1,pick=rs;
    for(var k=rs;k<re;k++){var ar=Math.abs((pts[a][0]-ax)*(pts[k][1]-pts[a][1])-(pts[a][0]-pts[k][0])*(ay-pts[a][1]));if(ar>mx){mx=ar;pick=k}}
    out.push(pts[pick]);a=pick;
  }
  out.push(pts[pts.length-1]);return out;
}
var navCache={};
async function loadTab(t){
  if(navCache[t])return navCache[t];
  await loadHols();var v;try{v=await getVals(NAV_ID,"'"+t+"'!A1:AK200")}catch(e){if(e&&e.code==="tool_error"){v=[]}else throw e}
  var dates=(v[0]||[]).map(function(h,i){return i>=4?pd(h):null}),by={};
  for(var i=1;i<v.length;i++)if(v[i]&&v[i][0])by[v[i][0]]=v[i];
  return navCache[t]={dates:dates,byId:by};
}
async function navSeries(id,days,cap){
  var tabs=monthTabs(Math.min(Math.ceil(days/30)+1,cap||14)).map(function(x){return x.tab}),pts=[];
  var res=await Promise.all(tabs.map(loadTab));
  res.forEach(function(t){var row=t.byId[id];if(!row)return;t.dates.forEach(function(d,i){var n=num(row[i]);if(d&&n!=null)pts.push([d.getTime(),n])})});
  pts.sort(function(a,b){return a[0]-b[0]});
  var seen={},u=[];pts.forEach(function(p){if(!seen[p[0]]){seen[p[0]]=1;u.push(p)}});
  if(!u.length)return u;
  var from=u[u.length-1][0]-days*86400000;return u.filter(function(p){return p[0]>=from});
}
/* comparison chart: every line is "% change since the common start date" (0% at the start). Series pts are [time, pct]. */
var CMP_DASH=["","7 3","2 3","8 3 2 3","1 4","10 4","4 2"];
function fmtPct(v,d){if(v==null||isNaN(v))return "–";return (v>0?"+":v<0?"−":"")+Math.abs(v).toFixed(d==null?2:d)+"%"}
function fmtPp(v){if(v==null||isNaN(v))return "–";return (v>0?"+":v<0?"−":"")+Math.abs(v).toFixed(2)+" pp"}
function niceTicks(lo,hi,n){var span=(hi-lo)||1,raw=span/n,mag=Math.pow(10,Math.floor(Math.log(raw)/Math.LN10)),f=raw/mag,st=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*mag,a=Math.floor(lo/st)*st,o=[];for(var v=a;v<=hi+st*0.001;v+=st)o.push(Math.round(v/st)*st);return o}
function seriesStats(pts){var hi=pts[0],lo=pts[0],pk=100+pts[0][1],mdd=0;pts.forEach(function(p){if(p[1]>hi[1])hi=p;if(p[1]<lo[1])lo=p;var lv=100+p[1];if(lv>pk)pk=lv;var dd=(lv/pk-1)*100;if(dd<mdd)mdd=dd});return{end:pts[pts.length-1][1],hi:hi,lo:lo,mdd:mdd}}
function chartMulti(series,gap,plain){
  var W=640,H=280,L=48,R=62,T=16,B=26,all=[];series.forEach(function(x){all=all.concat(x.pts)});
  var xs=all.map(function(p){return p[0]}),ys=all.map(function(p){return p[1]}).concat([0]);
  var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),lo=Math.min.apply(null,ys),hi=Math.max.apply(null,ys),pd=(hi-lo)*0.1||0.5;lo-=pd;hi+=pd;
  var tk=niceTicks(lo,hi,5);lo=Math.min(lo,tk[0]);hi=Math.max(hi,tk[tk.length-1]);
  var X=function(x){return L+(x-x0)/((x1-x0)||1)*(W-L-R)},Y=function(y){return T+(1-(y-lo)/(hi-lo))*(H-T-B)},g="";
  tk.forEach(function(v){var yy=Y(v),z=Math.abs(v)<1e-9;g+="<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+yy.toFixed(1)+"\" y2=\""+yy.toFixed(1)+"\" stroke=\""+(z?"var(--muted)":"var(--line)")+"\""+(z?" stroke-dasharray=\"3 3\" stroke-width=\"1.2\"":"")+"/><text x=\""+(L-6)+"\" y=\""+(yy+3).toFixed(1)+"\" text-anchor=\"end\""+(z?" style=\"font-weight:700\"":"")+">"+(z?"0%":fmtPct(v,Math.abs(tk[1]-tk[0])<1?1:0))+"</text>"});
  for(var k=0;k<=4;k++){var t=x0+(x1-x0)*k/4,dt=new Date(t);g+="<line x1=\""+X(t).toFixed(1)+"\" x2=\""+X(t).toFixed(1)+"\" y1=\""+(H-B)+"\" y2=\""+(H-B+3)+"\" stroke=\"var(--muted)\"/><text x=\""+X(t).toFixed(1)+"\" y=\""+(H-8)+"\" text-anchor=\""+(k==0?"start":k==4?"end":"middle")+"\">"+dt.getUTCDate()+" "+MON[dt.getUTCMonth()]+" "+String(dt.getUTCFullYear()).slice(2)+"</text>"}
  var mainS=series[0],pth=function(pts){return pts.map(function(p,i){return(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)}).join("")};
  if(!plain)g+="<path d=\""+pth(mainS.pts)+"L"+X(mainS.pts[mainS.pts.length-1][0]).toFixed(1)+" "+Y(0).toFixed(1)+"L"+X(mainS.pts[0][0]).toFixed(1)+" "+Y(0).toFixed(1)+"Z\" fill=\"var(--chart)\" opacity=\".08\"/>";
  for(var si=series.length-1;si>=0;si--){var x=series[si];g+="<path d=\""+pth(x.pts)+"\" fill=\"none\" stroke=\""+x.color+"\" stroke-width=\""+(plain?1.2:(x.main?2.6:1.9))+"\" stroke-linejoin=\"round\" stroke-linecap=\"round\""+(x.dash?" stroke-dasharray=\""+x.dash+"\"":"")+"/>"}
  /* end labels, nudged apart so they never overlap */
  var ends=series.map(function(x,i){var p=x.pts[x.pts.length-1];return{i:i,y:Y(p[1]),x:X(p[0]),v:p[1]}}).sort(function(a,b){return a.y-b.y});
  for(var e=1;e<ends.length;e++)if(ends[e].y-ends[e-1].y<12)ends[e].y=ends[e-1].y+12;
  ends.forEach(function(q){var x=series[q.i];g+="<circle cx=\""+q.x.toFixed(1)+"\" cy=\""+Y(x.pts[x.pts.length-1][1]).toFixed(1)+"\" r=\""+(plain?2.6:3.6)+"\" fill=\""+x.color+"\" stroke=\"var(--bg,#fff)\" stroke-width=\"1.2\"/><text x=\""+(q.x+7).toFixed(1)+"\" y=\""+(q.y+3).toFixed(1)+"\" style=\"fill:"+x.color+";font-weight:700\">"+fmtPct(q.v,1)+"</text>"});
  /* highest and lowest point of the fund */
  var st=seriesStats(mainS.pts);(plain?[]:[["hi",st.hi,-8],["lo",st.lo,15]]).forEach(function(m){var p=m[1];if(m[0]=="lo"&&p[1]===st.hi[1])return;if(p[0]===mainS.pts[0][0])return;if(p[0]===mainS.pts[mainS.pts.length-1][0])return;var cx=Math.max(L+22,Math.min(W-R-22,X(p[0])));g+="<circle cx=\""+X(p[0]).toFixed(1)+"\" cy=\""+Y(p[1]).toFixed(1)+"\" r=\"3\" fill=\"var(--bg,#fff)\" stroke=\""+mainS.color+"\" stroke-width=\"1.6\"/><text x=\""+cx.toFixed(1)+"\" y=\""+(Y(p[1])+m[2]).toFixed(1)+"\" text-anchor=\"middle\" style=\"fill:"+mainS.color+"\">"+(m[0]=="hi"?"High ":"Low ")+fmtPct(p[1],1)+"</text>"});
  series.forEach(function(x,i){g+="<circle id=\"hd"+i+"\" r=\"4.2\" fill=\""+x.color+"\" stroke=\"var(--bg,#fff)\" stroke-width=\"1.4\" visibility=\"hidden\"/>"});
  var svg="<svg viewBox=\"0 0 "+W+" "+H+"\" width=\"100%\" role=\"img\" aria-label=\"Percentage change since the common start date, fund and comparison lines\" id=\"svg\" style=\"touch-action:pan-y;display:block\">"+g+"<line id=\"cur\" y1=\""+T+"\" y2=\""+(H-B)+"\" stroke=\"var(--gold)\" stroke-dasharray=\"2 2\" visibility=\"hidden\"/></svg>";
  var gsvg="";
  if(gap&&gap.pts.length>1){
    var GH=96,gT=10,gB=16,m=0;gap.pts.forEach(function(p){m=Math.max(m,Math.abs(p[1]))});m=(m||0.5)*1.15;
    var GY=function(v){return gT+(1-(v+m)/(2*m))*(GH-gT-gB)},gd=gap.pts.map(function(p,i){return(i?"L":"M")+X(p[0]).toFixed(1)+" "+GY(p[1]).toFixed(1)}).join(""),z=GY(0).toFixed(1),f0=X(gap.pts[0][0]).toFixed(1),fl=X(gap.pts[gap.pts.length-1][0]).toFixed(1);
    gsvg="<svg viewBox=\"0 0 "+W+" "+GH+"\" width=\"100%\" role=\"img\" aria-label=\"Fund minus "+esc(gap.label)+" in percentage points\" id=\"gsvg\" style=\"touch-action:pan-y;display:block\"><defs><clipPath id=\"gcu\"><rect x=\"0\" y=\"0\" width=\""+W+"\" height=\""+z+"\"/></clipPath><clipPath id=\"gcd\"><rect x=\"0\" y=\""+z+"\" width=\""+W+"\" height=\""+GH+"\"/></clipPath></defs>"
     +"<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+z+"\" y2=\""+z+"\" stroke=\"var(--muted)\" stroke-dasharray=\"3 3\"/><text x=\""+(L-6)+"\" y=\""+(+z+3)+"\" text-anchor=\"end\">0</text><text x=\""+(L-6)+"\" y=\""+(gT+3)+"\" text-anchor=\"end\">+"+m.toFixed(1)+"</text><text x=\""+(L-6)+"\" y=\""+(GH-gB+3)+"\" text-anchor=\"end\">−"+m.toFixed(1)+"</text>"
     +"<path d=\""+gd+"L"+fl+" "+z+"L"+f0+" "+z+"Z\" fill=\"var(--good)\" opacity=\".28\" clip-path=\"url(#gcu)\"/><path d=\""+gd+"L"+fl+" "+z+"L"+f0+" "+z+"Z\" fill=\"var(--bad)\" opacity=\".28\" clip-path=\"url(#gcd)\"/><path d=\""+gd+"\" fill=\"none\" stroke=\""+series[0].color+"\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>"
     +"<circle id=\"gd\" r=\"3.6\" fill=\""+series[0].color+"\" stroke=\"var(--bg,#fff)\" stroke-width=\"1.2\" visibility=\"hidden\"/><line id=\"gcur\" y1=\""+gT+"\" y2=\""+(GH-gB)+"\" stroke=\"var(--gold)\" stroke-dasharray=\"2 2\" visibility=\"hidden\"/></svg>";
  }
  return {svg:svg,gsvg:gsvg,x0:x0,x1:x1,X:X,Y:Y,L:L,R:R,W:W,T:T,H:H,B:B,GY:GY,gap:gap,stats:series.map(function(x){return seriesStats(x.pts)})};
}
/* simple rough-trend chart for pages other than a fund's own page: lines rebased to 100 */
function chartTrend(series){
  var W=640,H=260,L=44,R=12,T=12,B=26,all=[];series.forEach(function(x){all=all.concat(x.pts)});
  var xs=all.map(function(p){return p[0]}),ys=all.map(function(p){return p[1]});
  var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys),pad=(y1-y0)*0.08||0.5;y0-=pad;y1+=pad;
  var X=function(x){return L+(x-x0)/((x1-x0)||1)*(W-L-R)},Y=function(y){return T+(1-(y-y0)/(y1-y0))*(H-T-B)},g="";
  for(var i=0;i<=4;i++){var v=y0+(y1-y0)*i/4,yy=Y(v);g+="<line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+yy+"\" y2=\""+yy+"\" stroke=\"var(--line)\"/><text x=\""+(L-6)+"\" y=\""+(yy+3)+"\" text-anchor=\"end\">"+v.toFixed(1)+"</text>"}
  for(var k=0;k<=3;k++){var t=x0+(x1-x0)*k/3,dt=new Date(t);g+="<text x=\""+X(t)+"\" y=\""+(H-8)+"\" text-anchor=\""+(k==0?"start":k==3?"end":"middle")+"\">"+dt.getUTCDate()+" "+MON[dt.getUTCMonth()]+" "+String(dt.getUTCFullYear()).slice(2)+"</text>"}
  series.forEach(function(x){g+="<path d=\""+x.pts.map(function(p,i){return(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)}).join("")+"\" fill=\"none\" stroke=\""+x.color+"\" stroke-width=\""+(x.main?2:1.5)+"\""+(x.main?"":" stroke-dasharray=\"5 3\"")+"/>"});
  return {svg:"<svg viewBox=\"0 0 "+W+" "+H+"\" width=\"100%\" role=\"img\" aria-label=\"NAV against benchmark, rebased to 100\" id=\"svg\">"+g+"<line id=\"cur\" y1=\""+T+"\" y2=\""+(H-B)+"\" stroke=\"var(--gold)\" visibility=\"hidden\"/></svg>",x0:x0,x1:x1};
}
function atOrBefore(pts,t){var best=null;for(var i=0;i<pts.length;i++){if(pts[i][0]<=t)best=pts[i];else break}return best}
/* monthly quartile boxes for one fund: the last 12 ranked months, or every month since its first ranking if it is newer than that */
async function fillMq(r){var box=$("mq12");if(!box)return;
  if(!S.monthly){box.innerHTML="<div class=\"note\">Loading monthly ranks…</div>";loadMonthly();for(var i=0;i<30&&!S.monthly;i++)await new Promise(function(f){setTimeout(f,300)});}
  box=$("mq12");if(!box)return;
  var M=S.monthly,q=M&&M.q&&M.q[r.id];
  if(!q){box.innerHTML="";return}
  var cur=lastCompleteKey(),ks=Object.keys(q).filter(function(k){return k<=cur&&q[k]>=1&&q[k]<=4}).sort();
  if(!ks.length){box.innerHTML="<div class=\"mqh\"><b>Monthly quartile</b></div><div class=\"note\">No completed month with a rank yet.</div>";return}
  var all=ks.length,show=ks.slice(-12),n=show.length,low=show.filter(function(k){return q[k]>=4}).length,top=show.filter(function(k){return q[k]===1}).length;
  box.innerHTML="<div class=\"mqh\"><b>Monthly quartile · "+(all>12?"last 12 months":"since first ranked month ("+n+(n===1?" month":" months")+")")+"</b><small>Q1 in "+top+" of "+n+" · Q4 (bottom quarter) in "+low+"</small></div><div class=\"mqg\">"
   +show.map(function(k){var v=q[k],rk=M.rank&&M.rank[r.id]?M.rank[r.id][k]:null;return "<div class=\"mqb"+(v>=4?" low":"")+"\" data-q=\""+v+"\" title=\""+esc(QW[v])+(rk?", rank "+esc(rk):"")+"\"><small>"+esc(monLabel(k))+"</small><b>Q"+v+"</b>"+(rk?"<em>#"+esc(rk)+"</em>":"")+"</div>"}).join("")+"</div><div class=\"note\">Q1 is the top 25% of the fund's category that month, Q4 the bottom 25%. A relative ranking on past data.</div>"}
/* rolling 3-month return for one fund, from its daily NAVs; needs at least 6 months of NAV */
async function fillRoll(r){var box=$("rl3");if(!box)return;
  box.innerHTML="<div class=\"mqh\"><b>Rolling 3-month return</b></div><div class=\"note\">Working it out…</div>";
  var pts=[];try{pts=cleanPts(await navSeries(r.id,1500,50))}catch(e){pts=[]}
  box=$("rl3");if(!box)return;
  var T0=pts.length?pts[0][0]:0,TN=pts.length?pts[pts.length-1][0]:0,d6=new Date(T0);d6.setUTCMonth(d6.getUTCMonth()+6);
  if(pts.length<20||TN<d6.getTime()){box.innerHTML="<div class=\"mqh\"><b>Rolling 3-month return</b></div><div class=\"note\">Shown once a fund has at least 6 months of daily NAV. This one has "+(pts.length?Math.round((TN-T0)/2592000000*10)/10:0)+" months so far.</div>";return}
  var out=[],j=0;
  pts.forEach(function(p){var d=new Date(p[0]);d.setUTCMonth(d.getUTCMonth()-3);var t=d.getTime();if(t<T0)return;while(j+1<pts.length&&pts[j+1][0]<=t)j++;if(pts[j][0]>t)return;out.push([p[0],(p[1]/pts[j][1]-1)*100])});
  if(out.length<20){box.innerHTML="";return}
  var v=out.map(function(o){return o[1]}),sv=v.slice().sort(function(a,b){return a-b}),n=v.length,med=n%2?sv[(n-1)/2]:(sv[n/2-1]+sv[n/2])/2,pos=v.filter(function(x){return x>0}).length,last=v[n-1];
  var W=320,H=110,L=6,R=6,Tt=8,B=8,lo=Math.min(sv[0],0),hi=Math.max(sv[n-1],0),X=function(t){return L+(t-out[0][0])/((out[n-1][0]-out[0][0])||1)*(W-L-R)},Y=function(y){return Tt+(1-(y-lo)/((hi-lo)||1))*(H-Tt-B)};
  var d=out.map(function(o,i){return (i?"L":"M")+X(o[0]).toFixed(1)+" "+Y(o[1]).toFixed(1)}).join("");
  var svg="<svg viewBox=\"0 0 "+W+" "+H+"\" width=\"100%\" role=\"img\" aria-label=\"Rolling 3-month return of "+esc(shortName(r.name))+"\"><line x1=\""+L+"\" x2=\""+(W-R)+"\" y1=\""+Y(0).toFixed(1)+"\" y2=\""+Y(0).toFixed(1)+"\" stroke=\"var(--line2,#c9d6d3)\" stroke-width=\"1\"/><path d=\""+d+"\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\""+X(out[n-1][0]).toFixed(1)+"\" cy=\""+Y(last).toFixed(1)+"\" r=\"3\" fill=\"var(--accent)\"/></svg>";
  box.innerHTML="<div class=\"mqh\"><b>Rolling 3-month return</b><small>"+n+" daily windows, "+fmtD(out[0][0])+" to "+fmtD(out[n-1][0])+"</small></div><div class=\"grid\"><div class=\"cell\"><small>Latest</small><span class=\"val "+cls(last)+"\">"+fmtPct(last)+"</span></div><div class=\"cell\"><small>Median</small><span class=\"val "+cls(med)+"\">"+fmtPct(med)+"</span></div><div class=\"cell\"><small>Best</small><span class=\"val pos\">"+fmtPct(sv[n-1])+"</span></div><div class=\"cell\"><small>Worst</small><span class=\"val "+cls(sv[0])+"\">"+fmtPct(sv[0])+"</span></div><div class=\"cell\"><small>Positive in</small><span class=\"val\">"+Math.round(pos/n*100)+"% of windows</span></div></div>"+svg+"<div class=\"note\">Each point is the return over the 3 months ending that day. Windows overlap, so they are not independent. This is past data, not a forecast.</div>"}
/* ---------- Regular vs Direct side by side, only on a fund's own sheet (19 Dec 2026) ---------- */
function twinOf(r){var t=twinMap(),o=t.m[pkOf(r.name)];if(!o||!r.growth)return null;var oid=o[r.plan==="Direct"?"Regular":"Direct"];return oid&&t.by[oid]||null}
function planCmp(r){var tw=twinOf(r);if(!tw)return "";
  var R=r.plan==="Direct"?tw:r,D=r.plan==="Direct"?r:tw;
  var f2=function(v,u){return v==null||isNaN(v)?"–":v.toFixed(2)+(u||"")};
  var pp=function(a,b){return a==null||b==null?"–":(b-a>0?"+":"")+(b-a).toFixed(2)};
  var rows=[["NAV",R.nav!=null?R.nav.toFixed(4):"–",D.nav!=null?D.nav.toFixed(4):"–",""],];if(R.navDate!==D.navDate)rows.push(["NAV date",esc(R.navDate||"–"),esc(D.navDate||"–"),"differs"]);
  var hid=0;PERIODS.forEach(function(p,i){if(R.ret[i]==null&&D.ret[i]==null){hid++;return}rows.push([esc(p[0]),fmtPct(R.ret[i]),fmtPct(D.ret[i]),pp(R.ret[i],D.ret[i])])});
  rows.push(["Since first NAV",fmtPct(R.since),fmtPct(D.since),pp(R.since,D.since)]);
  var fr=fsOf(R),fd=fsOf(D);
  rows.push(["Expense ratio",fr&&fr.er?esc(fr.er):"–",fd&&fd.er?esc(fd.er):"–",""]);
  rows.push([gl("psd"),pf(R,"sd",1),pf(D,"sd",1),""],[gl("pdd"),pf(R,"dd",1),pf(D,"dd",1),""],[gl("pso"),pf(R,"sortino"),pf(D,"sortino"),""],[gl("psh"),pf(R,"sharpe"),pf(D,"sharpe"),""]);
  rows.push(["Quartile, last month","<span id=\"pcqR\">…</span>","<span id=\"pcqD\">…</span>",""]);
  return "<details class=\"more\" id=\"pcmp\"><summary>Regular and Direct plan side by side</summary><div class=\"rdscroll\" tabindex=\"0\" role=\"region\" aria-label=\"Table, scrolls sideways\"><table class=\"rdt\" style=\"width:100%;table-layout:fixed\"><colgroup><col style=\"width:31%\"><col style=\"width:23%\"><col style=\"width:23%\"><col style=\"width:23%\"></colgroup><thead><tr><th></th><th>Regular</th><th>Direct</th><th>Gap</th></tr></thead><tbody>"
   +rows.map(function(x){return "<tr><td>"+x[0]+"</td><td>"+x[1]+"</td><td>"+x[2]+"</td><td>"+x[3]+"</td></tr>"}).join("")+"</tbody></table></div><div class=\"note\">Both plans hold the same portfolio. The gap in returns is mostly the lower expense ratio of the Direct plan. Direct plans are ranked among Direct plans only. Gap = Direct minus Regular, in % points for returns. "+(hid?"Periods with no data yet are left out. ":"")+"NAV date: "+esc(R.navDate||"–")+". This is the one place both plans show together. "+(fr&&fd?"":"A factsheet row is not loaded yet for one of the plans, so its expense ratio shows a dash. ")+"</div></details>"}
async function fillPlanQ(r){var tw=twinOf(r);if(!tw)return;
  if(!S.monthly){loadMonthly();for(var i=0;i<30&&!S.monthly;i++)await new Promise(function(f){setTimeout(f,300)})}
  var M=S.monthly,cur=lastCompleteKey(),R=r.plan==="Direct"?tw:r,D=r.plan==="Direct"?r:tw;
  function lq(x){var q=M&&M.q&&M.q[x.id];if(!q)return "–";var ks=Object.keys(q).filter(function(k){return k<=cur&&q[k]>=1&&q[k]<=4}).sort();return ks.length?"Q"+q[ks[ks.length-1]]:"–"}
  var a=$("pcqR"),b=$("pcqD");if(a)a.textContent=lq(R).replace(/&amp;/g,"&");if(b)b.textContent=lq(D).replace(/&amp;/g,"&")}
/* ---------- one real page per fund: /fund/<name>/ (22 Dec 2026). No pop-up window any more. ---------- */
/* same naming rule as scripts/build_fund_pages.py, so the app and the generated pages share one address */
function fundTitle(n,house){
  var letters=n.replace(/\b(regular|direct|growth|option|plan)\b/gi,"").replace(/[^A-Za-z]/g,"");
  if(letters&&letters===letters.toUpperCase()){
    n=n.split(" ").map(function(w){return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()}).join(" ").replace(/long-short/i,"Long-Short");
    var f=String(house||"").replace(" SIF","").trim();if(f&&n.toLowerCase().indexOf(f.toLowerCase())===0)n=f+n.slice(f.length)}
  n=n.replace(/[\s\-]*\b(regular|direct)\s*plan\b/gi,"").replace(/[\s\-]*\b(regular|direct)\b/gi,"").replace(/[\s\-]*\bgrowth\b(\s+option)?/gi,"").replace(/[\s\-]*\boption\b/gi,"").replace(/[\s\-]*\bplan\b/gi,"")
   .replace(/\bex-\s+top/gi,"Ex-Top").replace(/long\s*-\s*short/gi,"Long-Short").replace(/\s+/g," ").replace(/^[ -]+|[ -]+$/g,"");
  return n.replace(/\bex-top\b/gi,"Ex-Top")}
function regRow(r){return r.plan==="Direct"?(twinOf(r)||r):r}
function fundNm(r){var g=regRow(r);return fundTitle(g.name,g.sif)}
function fundPath(r){return BASE+"/fund/"+fundNm(r).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")+"/"}
function fundUrl(r){return location.origin+fundPath(r)+(r.plan==="Direct"?"?plan=direct":"")}
function fundByPath(p){p=p.replace(/\/*$/,"/");var l=S.rows.filter(function(x){return x.growth&&x.plan===S.plan});for(var i=0;i<l.length;i++)if(fundPath(l[i])===p)return l[i];return null}
function isFundPath(p){return /\/fund\/[^\/]+\/?$/.test(p||location.pathname)}
function tabTitle(n){var T=[" NAV today, returns and AUM | SIF Radar"," NAV, returns and AUM | SIF Radar"," NAV and returns | SIF Radar"];for(var i=0;i<3;i++)if((n+T[i]).length<=70)return n+T[i];return n+" NAV | SIF Radar"}   /* same rule as fund_title() in scripts/build_fund_pages.py */
function setMeta(title,path){document.title=title;var c=q1('link[rel="canonical"]');if(c)c.href="https://www.sifradar.in"+path}
function greenNm(n){var m=/\b(Hybrid|Equity|Sector|Asset|Debt)\b/i.exec(n);return m?esc(n.slice(0,m.index))+"<span class=\"hgr\">"+esc(m[0])+"</span>"+esc(n.slice(m.index+m[0].length)):esc(n)}
function keepY(){try{history.replaceState(Object.assign({},history.state||{},{y:window.scrollY||0}),"")}catch(e){}}
/* every tap on a fund comes here: go to the fund's own page */
function openDetail(id,noPush,replace){
  var r=S.rows.find(function(x){return x.id===id});if(!r)return;var u=fundPath(r);
  if(!noPush){try{if(replace)history.replaceState({t:"fund"},"",u);else if(location.pathname!==u){keepY();history.pushState({t:"fund"},"",u)}}catch(e){}}
  setTab("fund",true);if(!noPush)window.scrollTo(0,0);
  setMeta(tabTitle(fundNm(r)),u);S.vf=u;renderFund(id)}
/* first load on a fund address, and again when risk or factsheet data arrives */
function fundBoot(){if(S.tab!=="fund"||!isFundPath())return;var r=fundByPath(location.pathname);if(r){S.vf=fundPath(r);renderFund(r.id)}}
var FBT=0;function fundSoon(){clearTimeout(FBT);FBT=setTimeout(function(){if(S.tab==="fund"&&S.detId)renderFund(S.detId)},120)}
var FSEC=["facts","perf","rank","risk","cons","track"];
S.fsel={facts:1,perf:1,rank:1,risk:1,cons:1,track:1};S.fopen={};
function heartI(){return '<svg class="hrt" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2s-8-4.9-8-10.7A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8 2.8c0 5.8-8 10.7-8 10.7z"/></svg>'}   /* saved = red heart (Arjun, 23 Dec 2026) */
var HEARTP="<path d=\"M12 20.2s-8-4.9-8-10.7A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8 2.8c0 5.8-8 10.7-8 10.7z\"/>";
function icoB(p,x){return "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">"+p+"</svg>"+(x||"")}
function fsecH(k,t,hint,body){var o=!!S.fopen[k];return "<section class=\"fsec\" data-k=\""+k+"\"><div class=\"fsec-h\"><label class=\"fck\" title=\"Include in the PDF\"><input type=\"checkbox\" data-fk=\""+k+"\""+(S.fsel[k]?" checked":"")+" aria-label=\"Include "+t+" in the PDF\"></label><button type=\"button\" class=\"fsec-b\" aria-expanded=\""+o+"\" aria-controls=\"fs-"+k+"\"><h2>"+t+"</h2><span class=\"fhint\">"+(hint||"")+"</span><i class=\"fchv\" aria-hidden=\"true\"></i></button></div><div class=\"fsec-c\" id=\"fs-"+k+"\""+(o?"":" hidden")+">"+body+"</div></section>"}
async function renderFund(id){
  var r=S.rows.find(function(x){return x.id===id});if(!r)return;if(S.detId!==id)track("open",id);S.detId=id;if(S.cmpTip)S.cmpTip(r);
  await loadFs();if(S.detId!==id||S.tab!=="fund")return;
  var rk=S.risk[id]||{};
  var hs=houseOf(r),cc=cons(r.id),lq=latestQ(r),ag=ageInfo(r);
  var h="<div class=\"fpg\"><header class=\"fph\"><div class=\"fph-t\"><h1>"+lg(r)+greenNm(fundNm(r))+staleChip(r)+"</h1></div>"
   +"<div class=\"nmrow"+medalCls(r)+"\">"+tagsHtml(r)+"</div>"
   +"<p class=\"fdet\">"+esc(r.sif)+(hs?" ("+esc(hs.full)+")":"")+" · "+esc(r.cat||"")+" · "+esc(r.plan)+" Growth · "+esc(r.id)+" · NAV <b>"+(r.nav!=null?r.nav.toFixed(4):"–")+"</b> on "+esc(r.navDate)+(staleChip(r)?". A newer NAV has not been published for this fund yet.":"")+"</p></header>";
  var sm=summaryOf(r);if(sm)h+="<p class=\"sumln\">"+esc(sm)+"</p>";
  h+="<div class=\"fbar\"><span>Tap a section to open it. Ticked sections go into the PDF.</span><button type=\"button\" class=\"fall\" id=\"fAll\">"+(FSEC.every(function(k){return S.fopen[k]})?"Close all":"Open all")+"</button></div>";
  /* fund facts */
  var ff=fsOf(r),fb=fsHtml(r)+fsComp(r);
  h+=fsecH("facts","Fund facts",ff&&ff.month?esc(ff.month)+" factsheet":"AMC factsheet",fb||"<div class=\"note\">No AMC factsheet has been loaded for this fund yet. A new fund publishes its first one after its first full month.</div>");
  /* performance */
  var g="<div class=\"grid\">";
  PERIODS.forEach(function(p,i){g+="<div class=\"cell\"><small>"+esc(p[0])+"</small><span class=\"val "+cls(r.ret[i])+"\">"+fmtPct(r.ret[i])+"</span></div>"});
  g+="<div class=\"cell\"><small>Since first NAV</small><span class=\"val "+cls(r.since)+"\">"+fmtPct(r.since)+"</span></div></div>";
  if(r.ret.some(function(x){return x==null}))g+="<div class=\"note\">Insufficient data for the blank periods, since "+esc(fundNm(r))+" has started on "+esc(r.first||"a recent date")+".</div>";
  g+=planCmp(r).replace("id=\"pcmp\"","id=\"pcmp\" open");
  g+="<h3 class=\"fh3\">Growth compared with an index</h3><div class=\"seg\" role=\"group\" aria-label=\"Chart range\" id=\"ranges\"><button type=\"button\" data-d=\"30\" aria-pressed=\"true\">30D</button><button type=\"button\" data-d=\"90\" aria-pressed=\"false\">90D</button><button type=\"button\" data-d=\"180\" aria-pressed=\"false\">180D</button><button type=\"button\" data-d=\"365\" aria-pressed=\"false\">365D</button></div><div id=\"bm\" class=\"note\" style=\"margin-top:8px\"></div><div class=\"chartbox\" id=\"chart\"><div class=\"empty\">Loading NAV history…</div></div><div class=\"tip\" id=\"tip\"></div><div class=\"mq\" id=\"rl3\"></div>";
  h+=fsecH("perf","Performance","1M "+fmtPct(r.ret[2])+" · 3M "+fmtPct(r.ret[3]),g);
  h+=fsecH("rank","Monthly quartile ranking",lq?"Q"+lq.q+" in "+esc(monLabel(lq.month)):"No ranked month yet","<div class=\"mq\" id=\"mq12\"></div>");
  var rg="";
  if(rk.vol!=null||rk.dd!=null)rg+="<div class=\"grid\"><div class=\"cell\"><small>"+gl("vol")+"</small><span class=\"val\">"+(rk.vol!=null?rk.vol.toFixed(2)+"%":"–")+"</span></div><div class=\"cell\"><small>"+gl("dd")+"</small><span class=\"val neg\">"+(rk.dd!=null?rk.dd.toFixed(2)+"%":"–")+"</span></div><div class=\"cell\"><small>"+gl("best")+"</small><span class=\"val pos\">"+fmtPct(rk.best)+"</span></div><div class=\"cell\"><small>"+gl("worst")+"</small><span class=\"val neg\">"+fmtPct(rk.worst)+"</span></div></div>";
  if(parOf(r))rg+="<div class=\"grid\"><div class=\"cell\"><small>"+gl("psd")+"</small><span class=\"val\">"+pf(r,"sd",1)+"</span></div><div class=\"cell\"><small>"+gl("pdd")+"</small><span class=\"val\">"+pf(r,"dd",1)+"</span></div><div class=\"cell\"><small>"+gl("pso")+"</small><span class=\"val\">"+pf(r,"sortino")+"</span></div><div class=\"cell\"><small>"+gl("psh")+"</small><span class=\"val\">"+pf(r,"sharpe")+"</span></div></div><p class=\"note\">"+PARNOTE+"</p>";
  if(bxOf(r))rg+=bxHtml(r);
  h+=fsecH("risk","Risk",rk.dd!=null?"Worst fall "+rk.dd.toFixed(1)+"%":"",rg||"<div class=\"note\">Risk numbers need more daily NAVs. They appear once the fund has enough history.</div>");
  var rid=r.id,mh="";
  if(false&&S.monthly&&rid&&S.monthly.q[rid]){Object.keys(S.monthly.q[rid]).sort().forEach(function(k){if(k<=lastCompleteKey())mh+="<span class=\"cell\" style=\"display:inline-block;margin:0 6px 6px 0\"><small>"+esc(monLabel(k))+"</small><span class=\"qb\" data-q=\""+S.monthly.q[rid][k]+"\">Q"+S.monthly.q[rid][k]+"</span></span>"})}
  var hM=h.length;
  if(cc){
    h+='<div class="cbox"><small class="note">Steadiness score (consistency)</small>';
    if(cc.score!=null){
      h+='<div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><span class="big">C'+cc.mode+'</span><span>Most months in Q'+cc.mode+' ('+cc.cnt[cc.mode-1]+' of '+cc.n+') · score '+cc.score+' of 100, '+esc(consBand(cc.score).toLowerCase())+'</span>'+(cc.medal?'<span class="cm" data-m="'+cc.medal+'">'+(cc.medal==='gold'?'Gold':'Silver')+'</span>':'')+'</div><div class="note">'+(cc.n>=GOLD_MIN?'In Q1 for '+cc.q1p.toFixed(1)+'% of '+cc.n+' ranked months.':'Gold and Silver need '+GOLD_MIN+' ranked months. This fund has '+cc.n+'.')+'</div>';
    }else h+='<div>Needs '+CMIN+' ranked months. This fund has '+cc.n+' so far.</div>';
    if(cc.n){h+='<div class="cbar" role="img" aria-label="Months in each quartile">'+cc.cnt.map(function(c,i){return c?'<span data-q="'+(i+1)+'" style="width:'+(c/cc.n*100)+'%"></span>':''}).join('')+'</div><div class="note">'+cc.cnt.map(function(c,i){return 'Q'+(i+1)+': '+c}).join(' · ')+' ('+cc.n+' ranked months)</div>'}
    h+='<div class="note">The C badge is the quartile the fund sits in most often: C1 mostly Q1, C2 mostly Q2, and so on. The score adds detail: Q1 counts 4 points, Q2 3, Q3 2, Q4 1, averaged to 0 to 100.</div></div>';
  }
  var cbx=h.slice(hM);h=h.slice(0,hM);
  h+=fsecH("cons","Consistency",cc&&cc.score!=null?"C"+cc.mode+" · score "+cc.score:"Needs "+CMIN+" ranked months",cbx||"<div class=\"note\">Needs "+CMIN+" ranked months. This fund does not have them yet.</div>");
  h+=fsecH("track","Track record",ag?"About "+ag.months+" months of NAV":"","<div class=\"cbox\" id=\"evid\"><small class=\"note\">Track record</small><div class=\"note\">Working it out…</div></div>");
  h+="<p class=\"note\">Past data only. Not a recommendation. Consult your Personal Finance Professional (PFP) before taking a decision.</p></div>";shPrep();
  var fm=$("fpMore");if(fm)S.fpMore=fm;if(put($("v-fund"),h)&&S.fpMore&&S.fpMore.dataset.p===location.pathname){var fw=document.createElement("div");fw.className="fp fpm";fw.appendChild(S.fpMore);$("v-fund").appendChild(fw)}   /* keep the page's own links to related funds */
  $("v-fund").onclick=function(ev){
    var b=ev.target.closest(".fsec-b");if(b){fOpen(b.closest(".fsec").dataset.k);return}
    if(ev.target.closest("#fAll")){var all=FSEC.every(function(k){return S.fopen[k]});FSEC.forEach(function(k){fOpen(k,!all)})}};
  $("v-fund").onchange=function(ev){var k=ev.target.dataset&&ev.target.dataset.fk;if(k)S.fsel[k]=ev.target.checked?1:0};
  var drawn=false;function fOpen(k,on){var c=$("fs-"+k);if(!c)return;if(on==null)on=c.hidden;c.hidden=!on;S.fopen[k]=on;c.parentNode.querySelector(".fsec-b").setAttribute("aria-expanded",on?"true":"false");
    var fa=$("fAll");if(fa)fa.textContent=FSEC.every(function(x){return S.fopen[x]})?"Close all":"Open all";if(k==="perf"&&on&&!drawn){drawn=true;draw(curDays)}}
  fillMq(r);fillPlanQ(r);fillRoll(r);
  var bmNames=bmOptions(r),ownBm=schemeBm(r),bmMiss=bmMissing(r),bmOn={};
  if(bmNames.indexOf(ownBm)<0)ownBm=null;
  if(ownBm)bmOn[ownBm]=true;
  function bmChips(){
    var el=$("bm");
    el.innerHTML=(bmMiss?"Fund's benchmark: "+esc(bmMiss)+". We do not hold that index's data"+(ownBm?", so "+esc(ownBm)+" is shown as a stand-in":"")+". ":ownBm?(/\(derived\)/.test(ownBm)?"Comparison line: ":"Scheme benchmark: ")+esc(ownBm)+". ":"Pick a line to compare with. ")+"Compare with (up to "+bmNames.length+" lines, shown as % change): "+bmNames.map(function(n,i){return "<button type=\"button\" class=\"btn\" data-n=\""+esc(n)+"\" aria-pressed=\""+(bmOn[n]?"true":"false")+"\" style=\"margin:2px 4px 2px 0;"+(bmOn[n]?"border-color:"+BMK_COL[i%3]+";":"")+"\">"+esc(n)+(n===ownBm&&!/\(derived\)/.test(n)?(bmMiss?" (stand-in)":" (scheme)"):"")+"</button>"}).join("")+"<div class=\"note\" style=\"margin-top:4px\">Indices are shown for comparison. The official benchmark is in each scheme's ISID.</div>";
    el.onclick=function(ev){var b=ev.target.closest("button");if(!b)return;var n=b.dataset.n;bmOn[n]=!bmOn[n];bmChips();draw(curDays)};
  }
  var curDays=30,gapN=null;
  async function draw(days){
    curDays=days;
    var box=$("chart");box.innerHTML="<div class=\"empty\">Loading NAV history…</div>";
    try{
      var pts=await navSeries(id,days);
      if(pts.length<2){box.innerHTML="<div class=\"empty\">No NAV history for this range yet"+(r.first?" (first NAV "+esc(r.first)+")":"")+".</div>";return}
      var ds=lttb(pts,140),tip=$("tip");tip.style.color="";var on=bmNames.filter(function(n){return bmOn[n]}),bd=null,msg="";
      if(on.length){try{bd=await loadBench()}catch(e){bd=null}}
      var series=[],miss=[];
      if(on.length&&bd){
        var avail=[],start=ds[0][0];
        on.forEach(function(n){
          var all=bd[n]||[],inr=all.filter(function(p){return p[0]>=ds[0][0]});
          if(!all.length){miss.push(n+" (no data stored yet)");return}
          if(inr.length<2){miss.push(n+" (not enough history in this range)");return}
          avail.push({n:n,all:all});if(inr[0][0]>start)start=inr[0][0];
        });
        var fd=pts.filter(function(p){return p[0]>=start});
        if(avail.length&&fd.length>=2){
          var fb=fd[0][1];
          series.push({pts:fd.map(function(p){return[p[0],(p[1]/fb-1)*100]}),color:"var(--chart)",main:true,label:"This fund (NAV)"});
          avail.forEach(function(a){
            var endT=fd[fd.length-1][0],sub=a.all.filter(function(p){return p[0]>start&&p[0]<=endT}),b0=atOrBefore(a.all,start)||a.all.filter(function(p){return p[0]>=start})[0];
            var ci=bmNames.indexOf(a.n);
            series.push({pts:[[start,0]].concat(sub.map(function(p){return[p[0],(p[1]/b0[1]-1)*100]})),color:BMK_COL[ci%BMK_COL.length],dash:CMP_DASH[1+ci%(CMP_DASH.length-1)],label:a.n,name:a.n});
          });
        }
      }else if(on.length)miss=on.map(function(n){return n+" (benchmark data not loaded)"});
      if(miss.length)msg=" No line for: "+miss.join("; ")+".";
      if(!series.length){var f0=pts[0][1];series.push({pts:pts.map(function(p){return[p[0],(p[1]/f0-1)*100]}),color:"var(--chart)",main:true,label:"This fund (NAV)",raw:pts})}
      else series[0].raw=pts;
      if(series.length>=1){
        var gi=series.length>1?1:0;if(gapN){for(var q=1;q<series.length;q++)if(series[q].name===gapN)gi=q}
        var gp=gi?series[0].pts.map(function(p){var o=atOrBefore(series[gi].pts,p[0]);return o?[p[0],p[1]-o[1]]:null}).filter(Boolean):[];
        var cm=chartMulti(series,gi?{pts:gp,label:series[gi].label}:null);
        var rowsH=function(){return ""};
        box.innerHTML=cm.svg+(cm.gsvg?"<div class=\"gaph\"><b>Fund minus "+esc(series[gi].label)+"</b> in % points. Green: fund ahead. Red: fund behind.</div>"+cm.gsvg:"")
         +"<div class=\"rdscroll\" tabindex=\"0\" role=\"region\" aria-label=\"Table, scrolls sideways\"><div id=\"rd\" class=\"rdout\"></div></div><div class=\"rdh\">Period statistics</div><div class=\"rdscroll\" tabindex=\"0\" role=\"region\" aria-label=\"Table, scrolls sideways\"><table class=\"rdt\"><thead><tr><th>Line</th><th title=\"Last day's % change since the start\">Change</th><th title=\"Best % change on any day\">High</th><th title=\"Worst % change on any day\">Low</th><th title=\"Biggest drop from an earlier high, as % of that high\">Max fall</th></tr></thead><tbody>"
         +series.map(function(x,i){var t=cm.stats[i];return "<tr><td><span class=\"sw\" style=\"background:"+x.color+"\"></span>"+esc(x.label)+"</td><td>"+fmtPct(t.end)+"</td><td>"+fmtPct(t.hi[1])+"</td><td>"+fmtPct(t.lo[1])+"</td><td>"+fmtPct(t.mdd)+"</td></tr>"}).join("")+"</tbody></table></div>";
        var svg=$("svg"),gsv=$("gsvg"),cur=$("cur"),gcur=$("gcur"),rd=$("rd");
        function readout(t,pin){var dt=new Date(t),h="<div class=\"rdh\">"+(pin?"On ":"Latest: ")+dt.getUTCDate()+" "+MON[dt.getUTCMonth()]+" "+dt.getUTCFullYear()+"</div><table class=\"rdt\"><thead><tr><th>Line</th><th>Since start</th><th>Fund − line</th></tr></thead><tbody>";
          var fv=atOrBefore(series[0].pts,t);
          series.forEach(function(x,i){var q=atOrBefore(x.pts,t);h+="<tr"+(i&&x.name?" class=\"rdsel"+(i===gi?" on":"")+"\" data-n=\""+esc(x.name)+"\" title=\"Tap to show this line in the strip below the chart\"":"")+"><td><span class=\"sw\" style=\"background:"+x.color+"\"></span>"+esc(x.label)+"</td><td>"+(q?fmtPct(q[1]):"–")+"</td><td>"+(i&&q&&fv?fmtPp(fv[1]-q[1]):"")+"</td></tr>"});
          rd.innerHTML=h+"</tbody></table>"+(series.length>1?"<div class=\"note\" style=\"margin:2px 0 0\">Tap a comparison line to choose it for the strip. pp = % points.</div>":"")+""}
        var lastT=series[0].pts[series[0].pts.length-1][0];readout(lastT,false);
        rd.onclick=function(ev){var tr=ev.target.closest("tr[data-n]");if(tr){gapN=tr.dataset.n;draw(curDays)}};
        var mv=function(ev){var el=ev.currentTarget,b=el.getBoundingClientRect(),px=(ev.clientX-b.left)/b.width*cm.W,t=cm.x0+(px-cm.L)/(cm.W-cm.L-cm.R)*(cm.x1-cm.x0);t=Math.max(cm.x0,Math.min(cm.x1,t));
          var fp=atOrBefore(series[0].pts,t)||series[0].pts[0];t=fp[0];var X=cm.X(t);
          cur.setAttribute("x1",X);cur.setAttribute("x2",X);cur.setAttribute("visibility","visible");
          series.forEach(function(x,i){var q=atOrBefore(x.pts,t),c=$("hd"+i);if(q&&c){c.setAttribute("cx",cm.X(q[0]).toFixed(1));c.setAttribute("cy",cm.Y(q[1]).toFixed(1));c.setAttribute("visibility","visible")}});
          if(gcur){gcur.setAttribute("x1",X);gcur.setAttribute("x2",X);gcur.setAttribute("visibility","visible");var gq=atOrBefore(cm.gap.pts,t),gd=$("gd");if(gq&&gd){gd.setAttribute("cx",X);gd.setAttribute("cy",cm.GY(gq[1]).toFixed(1));gd.setAttribute("visibility","visible")}}
          readout(t,true)};
        [svg,gsv].forEach(function(el){if(el){el.addEventListener("pointermove",mv);el.addEventListener("pointerdown",mv)}});
        var sd0=new Date(series[0].pts[0][0]);tip.textContent=series.length===1?"Fund NAV, % change since "+sd0.getUTCDate()+" "+MON[sd0.getUTCMonth()]+" "+sd0.getUTCFullYear()+" ("+pts.length+" daily NAVs, every one plotted). Choose a comparison line above to compare it with an index."+msg:"All lines start at 0% on "+sd0.getUTCDate()+" "+MON[sd0.getUTCMonth()]+" "+sd0.getUTCFullYear()+" (the first day every selected line has data) and end on the fund's latest NAV date. Fund = Growth NAV. Indices = Total Return Index. See How we calculate, section 7A."+msg;tip.style.color=msg?"var(--bad)":"";
        return;
      }
    }catch(e){box.innerHTML="<div class=\"empty\">"+esc(errMsg(e))+"</div>"}
  }
  detailExtras(r);
  bmChips();
  $("ranges").onclick=function(ev){var b=ev.target.closest("button");if(!b)return;[].forEach.call($("ranges").children,function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});draw(+b.dataset.d)};
  if(S.fopen.perf){drawn=true;draw(30)}
}
/* PDF of one fund: jsPDF is self-hosted (vendor/) and loaded only when the PDF button is pressed. Latin-1 text only, so no rupee sign or special minus. */
function loadJsPdf(){return new Promise(function(ok,no){if(window.jspdf)return ok(window.jspdf);var sc=document.createElement("script");sc.src=BASE+"/vendor/jspdf.umd.min.js";sc.onload=function(){window.jspdf?ok(window.jspdf):no(new Error("pdf"))};sc.onerror=function(){no(new Error("pdf"))};document.head.appendChild(sc)})}
/* the site's three fonts for PDFs. "helvetica" in the drawing code means Inter, "serif" means Source Serif 4; plain numbers go to IBM Plex Mono. If a font file cannot be loaded, the built-in PDF font is used. */
var PDFF=null;
function pdfFontFiles(){if(!PDFF)PDFF=Promise.all([["Inter","normal","pdf-inter-400.ttf"],["Inter","bold","pdf-inter-700.ttf"],["SSerif","bold","pdf-serif-600.ttf"],["PMono","normal","pdf-mono-500.ttf"]].map(function(f){
  return fetch(BASE+"/fonts/"+f[2]).then(function(q){if(!q.ok)throw 0;return q.arrayBuffer()}).then(function(b){var u=new Uint8Array(b),s="";for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return [f[0],f[1],f[2],btoa(s)]})})).catch(function(e){PDFF=null;throw e});return PDFF}
async function pdfFonts(doc){
  var ok=false,sf=doc.setFont,tx=doc.text,on=null;
  try{(await pdfFontFiles()).forEach(function(f){doc.addFileToVFS(f[2],f[3]);doc.addFont(f[2],f[0],f[1])});ok=true}catch(e){}
  doc.setFont=function(f,s){if(!ok)return sf.call(doc,f==="serif"?"helvetica":f,s);
    if(f==="serif")return on=null,sf.call(doc,"SSerif","bold");if(f==="courier")return on=null,sf.call(doc,"PMono","normal");on=s==="bold"?"bold":"normal";return sf.call(doc,"Inter",on)};
  doc.text=function(t){var a=arguments;if(ok&&on&&typeof t==="string"&&NUMRE.test(t)){sf.call(doc,"PMono","normal");var o=tx.apply(doc,a);sf.call(doc,"Inter",on);return o}return tx.apply(doc,a)};
}
window.sifPdfFonts=pdfFonts;
window.sifStyle=function(id){var x=S.rows.find(function(q){return q.id===id});return x?peerOf(x)||"":""};   /* MIXLAB asks for the style of a scheme */
/* report kit (22 Dec 2026): vendor/report.js draws the fund PDF, the comparison picture and the Screener picture. It loads only when asked for. */
function loadRep(){return new Promise(function(ok,no){if(window.SIFREP)return ok(window.SIFREP);var sc=document.createElement("script");sc.src=BASE+"/vendor/report.js?v=12";sc.onload=function(){window.SIFREP?ok(window.SIFREP):no(new Error("rep"))};sc.onerror=function(){no(new Error("rep"))};document.head.appendChild(sc)})}
function fundHref(r){return fundPath(r).replace(BASE,"").replace(/\/$/,"")}
function repDate(s){return String(s||"\u2013").replace(/-/g," ")}
function repBm(n){return String(n||"").replace("Hybrid Composite Debt","Hybrid").replace(/ \(derived\)$/," (rebuilt)")}
/* what the factsheet does not split out is shown as "Not listed", so the ring always adds up to 100% */
function repMix(f){if(!f)return [];var a=fsMix(f),s=a.reduce(function(x,q){return x+q[1]},0);if(a.length&&s<99&&a.every(function(q){return q[1]>=0}))a.push(["Not listed",Math.round((100-s)*100)/100,1]);return a}
function rollOf(pts){var cp=cleanPts(pts||[]);if(cp.length<20)return null;var T0=cp[0][0],d6=new Date(T0);d6.setUTCMonth(d6.getUTCMonth()+6);if(cp[cp.length-1][0]<d6.getTime())return null;var out=[],jj=0;
  cp.forEach(function(p){var d=new Date(p[0]);d.setUTCMonth(d.getUTCMonth()-3);var t=d.getTime();if(t<T0)return;while(jj+1<cp.length&&cp[jj+1][0]<=t)jj++;if(cp[jj][0]>t)return;out.push([p[0],(p[1]/cp[jj][1]-1)*100])});
  if(out.length<20)return null;var v=out.map(function(o){return o[1]}),sv=v.slice().sort(function(a,b){return a-b}),n=v.length;
  return {p:out,last:v[n-1],med:n%2?sv[(n-1)/2]:(sv[n/2-1]+sv[n/2])/2,best:sv[n-1],worst:sv[0],pos:Math.round(v.filter(function(x){return x>0}).length/n*100)}}
/* every fact used by the fund PDF and by the fund picture; both show the same numbers */
async function fundFacts(r,ON,pic){
  var pts=[],bmN=bmOptions(r)[0],bpts=[],ev=null;
  await loadFs();try{pts=await navSeries(r.id,3650,60)}catch(e){}
  try{var bd=await loadBench();bpts=(bd&&bd[bmN])||[]}catch(e){}
  try{ev=await evidenceFor(r)}catch(e){}
  if(!S.monthly){loadMonthly();for(var wi=0;wi<20&&!S.monthly;wi++)await new Promise(function(f){setTimeout(f,300)})}
  var hs=houseOf(r),ff=fsOf(r),cc=consOf(r),rk=S.risk[r.id]||{},ag=ageInfo(r),bx=bxOf(r),lines=[],bSince=null;
  if(pts.length>2){var t0=pts[0][0],t1=pts[pts.length-1][0];lines.push(pts.map(function(p){return [p[0],(p[1]/pts[0][1]-1)*100]}));
    if(bpts.length>1){var b0=null;bpts.forEach(function(p){if(p[0]<=t0)b0=p});if(!b0)b0=bpts.find(function(p){return p[0]>=t0});var bb=bpts.filter(function(p){return p[0]>=t0&&p[0]<=t1});if(b0&&bb.length>1){lines.push(bb.map(function(p){return [p[0],(p[1]/b0[1]-1)*100]}));if(bb[bb.length-1][0]===t1)bSince=lines[1][lines[1].length-1][1]}}}
  var eD=pd(r.navDate),rets=PERIODS.map(function(p,i){return [i<6?p[0]:p[0],r.ret[i],i<6&&r.ret[i]!=null?bixRet(bpts,i,eD):null]}).filter(function(q,i){return i<6||q[1]!=null}).slice(0,8);rets.push(["Since first NAV",r.since,bSince]);
  var mq=S.monthly&&S.monthly.q&&S.monthly.q[r.id]||{},mrk=S.monthly&&S.monthly.rank&&S.monthly.rank[r.id]||{};
  var ranks=Object.keys(mq).filter(function(k){return k<=lastCompleteKey()&&mq[k]>=1&&mq[k]<=4}).sort().slice(-8).map(function(k){return [monLabel(k),mq[k],String(mrk[k]||"").replace(" of ","/")]});
  var gl=[["Fund ID",r.id],["First NAV date",repDate(r.first)],["Investment style",peerOf(r)||"Not mapped yet"],["Benchmark in graph",repBm(bmN)],["Consistency",cc&&cc.score!=null?"C"+cc.mode+" (score "+cc.score+" / 100)":"Not enough months yet"]];
  if((ON.facts||pic)&&ff){if(ff.er)gl.push(["Expense ratio",ff.er]);if(ff.band)gl.push(["Risk band (AMC)",ff.band+" of 5"])}
  var take=summaryOf(r).split(/(?<=[a-z%]\.)\s+/).filter(Boolean);if(bSince!=null&&r.since!=null)take.push("Since the first NAV the fund is "+(r.since>0?"up ":"down ")+Math.abs(r.since).toFixed(2)+"% and the benchmark is "+(bSince>0?"up ":"down ")+Math.abs(bSince).toFixed(2)+"%.");
  var chk=[];if(ev&&ev.test)chk.push(["Market test (Nifty 500 TRI)",ev.test.dd.toFixed(1)+"%",ev.test.dd<=-5?"Index fall from its peak in this fund's life. A real dip (5% or more).":"Index fall from its peak in this fund's life. No real dip yet.","#b3382c"]);
  if(ev)ev.cor.filter(function(c){return c.c!=null}).slice(0,2).forEach(function(c){var w=corrWord(c.c);chk.push(["Correlation ("+repBm(c.n)+")",c.c.toFixed(2),w.charAt(0).toUpperCase()+w.slice(1)+"."])});
  var ctx=[];if(ff&&ff.chg)ctx.push(ff.chg.replace(/->/g,"to").replace(/\s*\(effective ([^,)]*)[^)]*\)/,", effective $1")+".");if(ff&&ff.bm&&ff.bm!==bmN)ctx.push("The AMC's own benchmark is "+ff.bm+".");if(ag&&ag.days<365)ctx.push("Under a year of record, so read these numbers lightly.");ctx.push("Returns up to 12 months are absolute. 2 years and above are yearly (CAGR).");
  var d={on:ON,name:gpCase(shNm(r)),house:hs?hs.full:"",cat:r.cat||"",plan:(r.plan||"Regular")+" Plan, Growth",navDate:repDate(r.navDate),nav:r.nav!=null?"\u20b9"+r.nav.toFixed(4):"\u2013",fs:ff,fsMonth:ff&&ff.month,aum:ff&&ff.aumCr!=null?"\u20b9"+ff.aumCr.toLocaleString("en-IN",{maximumFractionDigits:0})+" Cr":"",aumOn:ff&&(ff.asOn||ff.month)||"",since:r.since,dd:rk.dd,vol:rk.vol,first:repDate(r.first),url:SH.URL+fundHref(r),
    view:({"Too early":"Too early to judge","Early":"Early track record","Building":"Building track record","A year or more":"A year or more of record"})[ag&&ag.lv]||"Track record not available",
    glance:gl,take:take,lines:lines,bm:repBm(bmN),rets:rets,risk:[["Volatility (std deviation)",pf(r,"sd",1)],["Downside deviation",pf(r,"dd",1)],["Sharpe ratio",pf(r,"sharpe")],["Sortino ratio",pf(r,"sortino")],["Beta",bx?bx.beta:"\u2013"],["Alpha",bx?bx.alpha:"\u2013",bx&&/^[+-]/.test(bx.alpha)?(bx.alpha[0]==="+"?"#0f7a49":"#b3382c"):null],["R-squared",bx?bx.r2:"\u2013"]],
    mix:repMix(ff),cap:ff?fsCap(ff):[],top:ff&&ff.top?ff.top.slice(0,10):[],roll:rollOf(pts),ranks:ranks,cons:cc&&cc.n?cc:null,lv:ag?["Too early","Early","Building","A year or more"].indexOf(ag.lv):-1,days:ag&&ag.days,checks:chk,ctx:ctx,
    docs:ff?(ff.docs||[]).concat(ff.src?[["Factsheet",ff.src]]:[]).filter(function(q){return /^https:\/\//.test(q[1])}).slice(0,3):[],stamp:shStamp()};
  return d}
async function fundPdf(r,btn){
  var ON=Object.assign({},S.fsel||{}),none=!FSEC.some(function(k){return ON[k]});if(none)ON.facts=1;   /* nothing ticked: identity, summary and factsheet facts only */btn.disabled=true;btn.style.opacity=".5";
  try{
    var J=await loadJsPdf(),R=await loadRep(),d=await fundFacts(r,ON);
    var doc=new J.jsPDF({unit:"mm",format:"a4",compress:true});await pdfFonts(doc);var G=R.pdf(doc),n=R.fund(G,d,function(){doc.addPage()});
    for(var i=1;i<=n;i++){doc.setPage(i);R.foot(G,i,n)}
    doc.setProperties({title:d.name+" - SIF Radar research report",author:"SIF Radar (Deep Pocket Fintech Pvt Ltd)"});
    pdfOut(doc,"SIF-Radar-"+d.name.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)+"-"+(r.plan||"")+"-plan.pdf");
  }catch(e){console.log(e);btn.style.outline="2px solid var(--bad)";setTimeout(function(){btn.style.outline=""},2500)}
  btn.disabled=false;btn.style.opacity="";
}
/* facts for the comparison picture. A higher-or-lower remark is written only when every fund is in the same category. */
function repCmp(rows){
  var cats=[];rows.forEach(function(r){if(cats.indexOf(r.cat)<0)cats.push(r.cat)});var same=cats.length===1,AB="ABC",two=rows.length===2;
  var fi=Math.max.apply(null,rows.map(function(r){var p=(S.scNav||{})[r.id]||[];return p.length?p[0][0]:0}));
  var F=rows.map(function(r){var ff=fsOf(r),p=((S.scNav||{})[r.id]||[]).filter(function(q){return q[0]>=fi});return {name:gpCase(shNm(r)),cat:r.cat||"\u2013",style:peerOf(r)||"Not mapped yet",nav:r.nav!=null?"\u20b9"+r.nav.toFixed(4):"\u2013",first:repDate(r.first),ret:r.ret,since:r.since,mix:repMix(ff),fsm:ff&&ff.month,line:p.map(function(q){return [q[0],(q[1]/p[0][1]-1)*100]})}});
  var say=function(vs,dir,unit,d,hi,lo){var ok=vs.filter(function(v){return v!=null&&!isNaN(v)});if(!same)return "Not comparable";if(ok.length<2)return ok.length?"Only Fund "+AB[vs.findIndex(function(v){return v!=null&&!isNaN(v)})]+" has this number yet":"Not available yet";
    var b=dir>0?Math.max.apply(null,ok):Math.min.apply(null,ok),w=vs.map(function(v,i){return v===b?AB[i]:""}).filter(Boolean);if(w.length===ok.length)return "Same for all";var o=ok.filter(function(v){return v!==b}),nx=dir>0?Math.max.apply(null,o):Math.min.apply(null,o);return (w.length>1?"Funds "+w.join(" and "):"Fund "+w[0])+" "+(dir>0?hi:lo)+(unit==null?"":" by "+Math.abs(b-nx).toFixed(d)+unit)};
  var row=function(l,vs,f,dir,unit,d,hi,lo,col){return {l:l,v:vs.map(function(v){return [v==null||isNaN(v)?"\u2013":f(v),col&&v!=null?col(v):null]}),s:say(vs,dir,unit,d,hi,lo)}};
  var P=function(k){return rows.map(function(r){var p=parOf(r);return p&&p[k]!=null?p[k]:null})},pc=function(v){return v.toFixed(2)+"%"},n2=function(v){return v.toFixed(2)};
  var R=rows.map(function(r){return S.risk[r.id]||{}}),er=rows.map(function(r){var f=fsOf(r),m=f&&/([\d.]+)\s*%/.exec(f.er||"");return m?+m[1]:null}),am=rows.map(function(r){var f=fsOf(r);return f&&f.aumCr!=null?f.aumCr:null}),q=rows.map(function(r){return latestQ(r)}),cs=rows.map(function(r){var c=consOf(r);return c&&c.score!=null?c.score:null}),ag=rows.map(function(r){var a=ageInfo(r);return a?a.days:null});
  var qm=q.find(Boolean),vol=R.map(function(k){return k.vol}),dd=R.map(function(k){return k.dd});
  var tb=[{l:"Category rank"+(qm?", "+monLabel(qm.month):""),v:q.map(function(x){return [x?"Q"+x.q+(x.rank?" ("+x.rank+")":""):"\u2013"]}),s:same?say(q.map(function(x){return x?x.q:null}),-1,null,0,"","in the better quartile"):"Within its own category"},
    row("Consistency score",cs,function(v){return v+" / 100"},1," points",0,"higher","lower"),row("How bumpy, yearly",vol,pc,-1," points",2,"","less bumpy"),row("Worst fall",dd,pc,1," points",2,"fell less","",function(){return "#b3382c"}),
    row("Sharpe ratio, 6M",P("sharpe"),n2,1,"",2,"higher",""),row("Sortino ratio, 6M",P("sortino"),n2,1,"",2,"higher",""),row("Beta, 6M",P("beta"),n2,-1,"",2,"","lower"),row("Expense ratio",er,pc,-1," points",2,"","lower"),
    row("Fund AUM",am,function(v){return "\u20b9"+v.toLocaleString("en-IN",{maximumFractionDigits:0})+" Cr"},1,null,0,"larger",""),row("Track record",ag,function(v){return v+" days"},1," days",0,"longer","")];
  tb[6].s=same&&P("beta").every(function(v){return v!=null})?"Each against its own benchmark":tb[6].s;
  var kk=[4,3,2].find(function(i){return rows.every(function(r){return r.ret[i]!=null})}),end=[],pn=["","","1 month","3 months","6 months"];
  var lead=function(vs,dir){var b=dir>0?Math.max.apply(null,vs):Math.min.apply(null,vs);return [vs.indexOf(b),b]};
  if(!same){end.push("These funds are in different categories, so this picture does not say which one is better.");end.push("Compare each fund with others of its own category. The rank row shows where each one stood among its own peers.")}
  else{if(kk){var a=lead(rows.map(function(r){return r.ret[kk]}),1);end.push("Over "+pn[kk]+", Fund "+AB[a[0]]+" has the "+(two?"higher":"highest")+" return ("+shP(a[1])+").")}
    if(vol.every(function(v){return v!=null})&&dd.every(function(v){return v!=null})){var b=lead(vol,-1),c=lead(dd,1);end.push(b[0]===c[0]?"Fund "+AB[b[0]]+" was the "+(two?"less":"least")+" bumpy ("+b[1].toFixed(2)+"% a year), with the "+(two?"smaller":"smallest")+" worst fall ("+c[1].toFixed(2)+"%).":"Fund "+AB[b[0]]+" was the "+(two?"less":"least")+" bumpy ("+b[1].toFixed(2)+"% a year) and Fund "+AB[c[0]]+" had the "+(two?"smaller":"smallest")+" worst fall ("+c[1].toFixed(2)+"%).")}
    var sty=[];rows.forEach(function(r){var s=peerOf(r);if(s&&sty.indexOf(s)<0)sty.push(s)});if(sty.length>1)end.push("Same category, but the styles differ ("+sty.join(", ")+"), so expect them to behave differently.");
    if(ag.every(function(v){return v!=null})&&Math.max.apply(null,ag)-Math.min.apply(null,ag)>20)end.push("Their start dates differ, so the numbers since first NAV cover different periods.")}
  end.push("Past data only. It does not tell which fund will do better.");
  var rkD=S.cmpRkData;
  return {same:same,catText:cats.join(" and "),navDate:repDate(rows[0].navDate),from:new Date(fi).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),f:F,rows:tb,end:end,sc:rkD&&rkD.pts.length>1?rkD.pts.map(function(p){return {x:p.x,y:p.y,i:rows.indexOf(p.r)}}):null,scPer:rkD?SC_P[rkD.pi][3]:""}}
/* facts for the Screener picture */
function repScr(list,key){
  var perL=SCP[key][0],perS=({r2:"1M",r3:"3M",r4:"6M",r5:"12M",since:"Since start"})[key],val=function(r){var v=scrVal(r,key);return v==null||isNaN(v)?null:v},av=function(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:null};
  var w=list.filter(function(r){return val(r)!=null}).sort(function(a,b){return val(b)-val(a)}),top=w.slice(0,10),ks=["r2","r3","r4"],hd=["1M","3M","6M"];if(key==="r5"){ks.push("r5");hd.push("12M")}if(key==="since"){ks.push("since");hd.push("Total")}
  var crit=[["Category",S.fCat||"All categories"],["Return period",perL.charAt(0).toUpperCase()+perL.slice(1)]],F=S.f||{};if(F.band)crit.push(["Risk band (AMC)",F.band]);if(S.scTab&&S.scTab!=="all")crit.push(["View",({top:"Top ranked (Q1, 3M)",best:"10 highest returns",cons:"Consistent (score 50+)"})[S.scTab]]);
  [["style","Style"],["house","Fund house"],["q","3M rank"],["c","Consistency"],["age","Track record"]].forEach(function(k){if(!F[k[0]])return;var s=q1("#sflt select[data-f="+k[0]+"]"),o=s&&s.selectedOptions[0];crit.push([k[1],o&&o.value?o.textContent:k[0]==="c"?"Gold or Silver":F[k[0]]])});
  Object.keys(S.rg||{}).forEach(function(k){var e=rgExt(k);if(e)crit.push([RG[k][0],rgFmt(k,S.rg[k][0],e)+" to "+rgFmt(k,S.rg[k][1],e)])});if(S.fQ)crit.push(["Search",S.fQ]);
  if(crit.length>6){var ex=crit.length-5;crit=crit.slice(0,5);crit.push(["More filters",ex+" more applied"])}crit.push(["Plan / option",(S.plan||"Regular")+", Growth"]);
  var au=list.map(function(r){var f=fsOf(r);return f&&f.aumCr!=null?[f.aumCr,f.month]:null}).filter(Boolean),ms=[];au.forEach(function(a){if(a[1]&&ms.indexOf(a[1])<0)ms.push(a[1])});var a1=av(w.map(val)),a2=av(au.map(function(a){return a[0]}));
  var by={},cn={};w.forEach(function(r){cn[r.cat]=1});var one=Object.keys(cn).length===1;w.forEach(function(r){var k=one?(peerOf(r)||"Not mapped"):r.cat;(by[k]=by[k]||[]).push(val(r))});var cats=Object.keys(by).map(function(c){return [c,av(by[c]),by[c].length]}).sort(function(a,b){return b[1]-a[1]});
  var vv=w.filter(function(r){return (S.risk[r.id]||{}).vol!=null}),end="The "+w.length+" matching "+(w.length===1?"fund":"funds")+" with enough history averaged "+shP(a1)+" over "+perL.replace("since start","their life so far")+". "
    +(one?"All are "+w[0].cat+" funds. "+(cats.length>1?"By style, "+cats[0][0]+" averaged the most ("+shP(cats[0][1])+") and "+cats[cats.length-1][0]+" the least ("+shP(cats[cats.length-1][1])+"). Styles behave differently, so check the style too. ":""):cats.length>1?cats[0][0]+" had the highest category average ("+shP(cats[0][1])+") and "+cats[cats.length-1][0]+" the lowest ("+shP(cats[cats.length-1][1])+"). Categories carry different risks, so compare funds within one category. ":"")+"Past data only.";
  return {sub:S.f&&Object.keys(S.f).some(function(k){return S.f[k]})||S.fCat||S.fQ||Object.keys(S.rg||{}).length?"Funds that match your chosen filters":"All live SIF strategies, no filter applied",stamp:shStamp(),crit:crit,perL:perL,perS:perS,pers:hd,hi:ks.indexOf(key),
    sum:[[String(list.length),"Funds matched",list.length>w.length?(list.length-w.length)+" too new for "+perS:""],[shP(a1),"Average "+perS+" return","NAV "+repDate((list[0]||{}).navDate),shCol(a1)],[a2==null?"\u2013":"\u20b9"+Math.round(a2).toLocaleString("en-IN")+" Cr","Average AUM",au.length?au.length+" funds, "+ms.map(function(m){return m.split(" ")[0]}).join(" and ")+" factsheets":""]],
    rows:top.map(function(r){var f=fsOf(r),k=S.risk[r.id]||{};return {n:gpCase(shNm(r)),cat:String(r.cat||"").replace("Equity Long-Short","Equity L/S").replace("Active Asset Allocator","Asset Allocator"),aum:f&&f.aumCr!=null?Math.round(f.aumCr).toLocaleString("en-IN"):"\u2013",v:ks.map(function(x){return scrVal(r,x)}),vol:k.vol==null?null:k.vol,dd:k.dd==null?null:k.dd}}),
    pts:vv.map(function(r){return {x:S.risk[r.id].vol,y:val(r),k:top.indexOf(r)+1}}),cats:cats,catT:one?"Style Performance":"Category Performance",end:end}}
/* page 2 of the comparison PDF: facts that do not fit on the picture page */
async function repCmp2(rows,d){
  var evs=await Promise.all(rows.map(function(r){return evidenceFor(r).catch(function(){return null})})),ff=rows.map(function(r){return fsOf(r)||{}}),rk=rows.map(function(r){return S.risk[r.id]||{}}),all=function(f){return rows.map(f)},M=S.monthly||{},ks={};
  var pc=function(v){return v==null?null:(v>0?"+":"")+v.toFixed(2)+"%"},sh=function(x){return String(x||"").replace(/^INR\s*/i,"\u20b9").replace(/^Rs\.?\s*/i,"\u20b9").split(/[(;]| and in | thereafter/i)[0].trim()};
  d.more=[["Fund house",all(function(r){var h=houseOf(r);return h?h.short:null})],["Plan",all(function(r){return (r.plan||"Regular")+", Growth"})],["Benchmark (AMC)",ff.map(function(f){return f.bm&&String(f.bm).replace(/NIFTY/g,"Nifty").replace(/\s+Index$/i,"")})],["Risk band (AMC)",ff.map(function(f){return f.band?f.band+" of 5":null})],["Minimum lump sum",ff.map(function(f){return sh(f.lump)})],
    ["Large / mid / small cap",ff.map(function(f){return f.lc!=null||f.mc!=null||f.sc!=null?[f.lc,f.mc,f.sc].map(function(x){return x==null?"\u2013":Math.round(x)+"%"}).join(" / "):null})],["Best day",rk.map(function(k){return pc(k.best)})],["Worst day",rk.map(function(k){return pc(k.worst)})],
    ["\u20b910 lakh at its lowest",rk.map(function(k){return k.dd!=null?"\u20b9"+(10*(1+k.dd/100)).toFixed(2)+" lakh":null})],["Correlation, Nifty 500 TRI",evs.map(function(e){var c=e&&e.cor[0];return c&&c.c!=null?c.c.toFixed(2)+" ("+corrWord(c.c).replace("moves ","")+")":null})],["Length of record",all(function(r){var a=ageInfo(r);return a?a.lv+", "+a.days+" days":null})]];
  var ms=[];ff.forEach(function(f){if(f.month&&ms.indexOf(f.month)<0)ms.push(f.month)});d.fsNote=ms.length?"(factsheet: "+ms.join(", ")+")":"";
  rows.forEach(function(r){var q=M.q&&M.q[r.id]||{};Object.keys(q).forEach(function(k){if(k<=lastCompleteKey()&&q[k]>=1&&q[k]<=4)ks[k]=1})});var kl=Object.keys(ks).sort().slice(-8);d.months=kl.map(monLabel);
  rows.forEach(function(r,i){var q=M.q&&M.q[r.id]||{},n=M.rank&&M.rank[r.id]||{};d.f[i].rk=kl.map(function(k){return q[k]?[q[k],String(n[k]||"").replace(" of ","/")]:null});d.f[i].top=(ff[i].top||[]).slice(0,10)});
  var key=function(x){return String(x[0]).toLowerCase().replace(/\b(ltd|limited)\b\.?/g,"").replace(/[^a-z0-9]/g,"")},have=d.f.every(function(f){return f.top.length});
  var com=have?d.f[0].top.filter(function(x){return d.f.slice(1).every(function(f){return f.top.some(function(z){return key(z)===key(x)})})}).map(function(x){return x[0]}):[];
  d.common=!have?"Common stocks cannot be checked until every fund prints its holdings.":com.length?"In the top 10 of every fund: "+com.join(", ")+".":"No stock is in the top 10 of every fund here.";
  var yg=rows.map(function(r,i){var a=ageInfo(r);return a&&a.days<183?"Fund "+"ABC"[i]:null}).filter(Boolean),care=[];if(!d.same)care.push("The funds are in different categories. They follow different rules and carry different risks, so naming a better one makes no sense.");
  if(yg.length)care.push(yg.join(" and ")+(yg.length>1?" have":" has")+" under 6 months of NAV, so the numbers may not show how "+(yg.length>1?"they behave":"it behaves")+" in a bad patch.");
  care.push("\u20b910 lakh at its lowest applies the worst fall so far to \u20b910 lakh. It is past data, not a limit on how far a fund can fall.");care.push("Look at the fall you can sit through as well as the return. Methods: www.sifradar.in/how-we-calculate");d.care=care;return d}
async function comparePdf(rows,btn){
  btn.disabled=true;btn.style.opacity=".5";
  try{
    var J=await loadJsPdf(),R=await loadRep();await Promise.all([loadQr(),loadFs(),scLoad(rows)]);
    if(!S.monthly){loadMonthly();for(var wi=0;wi<20&&!S.monthly;wi++)await new Promise(function(f){setTimeout(f,300)})}
    var pi=(S.cmpRP!=null&&scPtsOf(rows,S.cmpRP).length>=2)?S.cmpRP:cmpRkBest(rows);S.cmpRkData=pi>=0?{pi:pi,pts:scPtsOf(rows,pi)}:null;
    var d=await repCmp2(rows,repCmp(rows));S.cmpRkData=null;
    var doc=new J.jsPDF({unit:"mm",format:"a4",compress:true});await pdfFonts(doc);var G=R.pdf(doc);R.compare(G,d);R.pageNo(G,1,2);doc.addPage();R.compare2(G,d);R.pageNo(G,2,2);
    doc.setProperties({title:"SIF strategy comparison - SIF Radar",author:"SIF Radar (Deep Pocket Fintech Pvt Ltd)"});
    pdfOut(doc,"SIF-Radar-Compare-"+rows.map(function(r){return shNm(r).replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,24)}).join("-vs-")+"-"+((rows[0]&&rows[0].plan)||S.plan)+"-plan.pdf");
  }catch(e){S.cmpRkData=null;console.log(e);btn.style.outline="2px solid var(--bad)";setTimeout(function(){btn.style.outline=""},2500)}
  btn.disabled=false;btn.style.opacity="";
}
/* ---------- share as a picture (18 Dec 2026): one A4-shaped JPG, drawn in the browser, with the logo, source, dates, disclaimer and QR codes ---------- */
function loadQr(){return new Promise(function(ok,no){if(window.qrcode)return ok(window.qrcode);var sc=document.createElement("script");sc.src=BASE+"/vendor/qrcode.min.js";sc.onload=function(){window.qrcode?ok(window.qrcode):no(new Error("qr"))};sc.onerror=function(){no(new Error("qr"))};document.head.appendChild(sc)})}
var SH={NAVY:"#122642",TEAL:"#0f6b63",MUT:"#69707c",LINE:"#d6dae0",GOOD:"#107a4a",BAD:"#b0302a",HEAD:"#eef2f6",SOFT:"#f5f8fa",URL:"https://www.sifradar.in",
  FONT:'Inter,"Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif',FL:["700 40px Inter","500 24px Inter","600 40px 'Source Serif 4'","500 24px 'IBM Plex Mono'"]};
function shFonts(){return Promise.all(SH.FL.map(function(f){return document.fonts.load(f,"A1\u20b9\u2212")})).catch(function(){})}
function shPrep(){if(S.shPrep)return;S.shPrep=1;try{loadQr().catch(function(){});shFonts()}catch(e){}}
function shF(w,px){return Math.min(w,700)+" "+px+"px "+SH.FONT}
function shH(px){return "600 "+px+"px 'Source Serif 4',Georgia,serif"}
/* plain numbers (returns, NAV, percentages) are always set in IBM Plex Mono, in pictures and in PDFs */
var NUMRE=/^(\u20b9\s?|Rs\.? ?)?[+\-\u2212]?\d[\d,]*(\.\d+)?%?$/;
function shT(c,t,x,y,font,col,al){c.font=NUMRE.test(t)?font.replace(/\d+ ([\d.]+px) .*$/,"500 $1 'IBM Plex Mono',ui-monospace,monospace"):font;c.fillStyle=col;c.textAlign=al||"left";c.textBaseline="top";c.fillText(t,x,y)}
function shWrap(c,t,maxW){var ws=String(t).split(/\s+/),L=[],cur="";ws.forEach(function(w){var n=cur?cur+" "+w:w;if(cur&&c.measureText(n).width>maxW){L.push(cur);cur=w}else cur=n});if(cur)L.push(cur);return L}
function shRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function shP(v){return v==null||isNaN(v)?"\u2013":(v>0?"+":"")+v.toFixed(2)+"%"}
function shCol(v){return v==null||isNaN(v)?SH.MUT:v>0?SH.GOOD:v<0?SH.BAD:SH.NAVY}
function shNm(r){return shortName(r.name).replace(/\s*[-\u2013]\s*(Growth|Regular|Direct)\b.*$/i,"").replace(/\s+(Regular|Direct) Plan.*$/i,"").replace(/\s+/g," ").replace(/Ex-\s+Top/,"Ex-Top").replace(/Long\s+-\s+Short/,"Long-Short").trim()}
function shND(r){return String(r.navDate||"").replace(/-/g," ")}
function shRank(r){var q=latestQ(r);return q?"Q"+q.q+" \u00b7 "+({1:"Top 25%",2:"Upper middle",3:"Lower middle",4:"Bottom 25%"})[q.q]:"\u2013"}
function shStamp(){return new Date().toLocaleString("en-GB",{timeZone:"Asia/Kolkata",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false})+" IST"}
function shSources(c,x,y,items,w,hd){shT(c,hd||"Where these numbers come from",x,y,shH(29),SH.TEAL);c.strokeStyle=SH.LINE;c.lineWidth=2;c.beginPath();c.moveTo(x,y+44);c.lineTo(x+w,y+44);c.stroke();y+=60;
  items.forEach(function(it){shT(c,it[0],x,y,shF(700,21),SH.NAVY);c.font=shF(500,21);var L=shWrap(c,it[1],w-250);L.forEach(function(l,k){shT(c,l,x+250,y+k*29,shF(500,21),SH.MUT)});y+=Math.max(1,L.length)*29+10});return y}
var SCP={r2:["1 month",2],r3:["3 months",3],r4:["6 months",4],r5:["12 months",5],since:["since start",-1]};
function scrVal(r,k){return k==="since"?r.since:r.ret[SCP[k][1]]}
function shrQ(r){var q=latestQ(r);return q?"Q"+q.q:"\u2013"}
function shrFit(c,t,w,w8,px,mn){c.font=shF(w8,px);while(c.measureText(t).width>w&&px>mn){px--;c.font=shF(w8,px)}if(c.measureText(t).width>w){while(t.length>4&&c.measureText(t+"\u2026").width>w)t=t.slice(0,-1);t=t.replace(/\s+$/,"")+"\u2026"}return [t,px]}
function shUni(c,ts,w,w8,px,mn){while(px>mn){c.font=shF(w8,px);if(ts.every(function(t){return c.measureText(t).width<=w}))break;px--}return px}
/* facts for the watchlist picture and the picture of funds holding a stock */
function repList(rows,o){
  var P2=function(v){return v==null||isNaN(v)?null:{t:shP(v),c:shCol(v)}},q=function(r){var x=latestQ(r);return x?{q:x.q}:null},rk=function(r){return S.risk[r.id]||{}},nm=function(r){return gpCase(shNm(r))},cn={};rows.forEach(function(r){cn[r.cat]=(cn[r.cat]||0)+1});
  var lq=rows.map(latestQ).find(Boolean),qh="Rank"+(lq?" "+monLabel(lq.month):""),wt=o.hmap,day=rows.map(function(r){return r.ret[0]}).filter(function(v){return v!=null}),yg=rows.filter(function(r){var a=ageInfo(r);return a&&a.days<183}).length;
  var pk=rows.filter(function(r){return r.ret[3]!=null&&rk(r).vol!=null}).length>1?3:-1,pts=rows.map(function(r,i){var y=pk===3?r.ret[3]:r.since,x=rk(r).vol;return x!=null&&y!=null?{x:x,y:y,k:i+1}:null}).filter(Boolean);
  var d={navDate:repDate(rows[0].navDate),pts:pts,ptl:pk===3?"3M return":"Return since first NAV",cats:Object.keys(cn).map(function(k){return [k,cn[k]]}).sort(function(a,b){return b[1]-a[1]}),catT:"Funds by Category",
    rows:rows.map(function(r){var hs=houseOf(r),s=(wt?[wt[r.id][0],hs&&hs.short,r.cat]:[r.cat,peerOf(r),hs&&hs.short]).filter(Boolean).join("  \u00b7  ");
      return {n:nm(r),s:s,v:wt?[{bar:wt[r.id][1]/Math.max.apply(null,rows.map(function(z){return wt[z.id][1]})),t:wt[r.id][1].toFixed(2)+"%"},{t:(fsOf(r)||{}).month||"\u2013"},P2(r.ret[2]),P2(r.ret[3]),P2(r.since),q(r)]:[r.nav!=null?{t:"\u20b9"+r.nav.toFixed(4)}:null,P2(r.ret[2]),P2(r.ret[3]),P2(r.ret[4]),P2(r.since),rk(r).dd!=null?{t:rk(r).dd.toFixed(2)+"%",c:SH.BAD}:null,q(r)]}})};
  if(wt){var ws=rows.map(function(r){return wt[r.id][1]}),ms=[];rows.forEach(function(r){var m=(fsOf(r)||{}).month;if(m&&ms.indexOf(m)<0)ms.push(m)});
    d.h1="Who Holds It?";d.h2="Stock search across SIF factsheets";d.title="Funds holding \u201c"+S.fQ+"\u201d";d.sub="Largest weight first, from AMC factsheets";d.path="/screener";
    d.cols=[["Weight in the fund",246],["Factsheet",96],["1M",92],["3M",92],["Total",92],[qh,118]];
    d.sum=[[String(o.all),o.all===1?"fund lists it":"funds list it"],[Math.max.apply(null,ws).toFixed(2)+"%","highest weight"],[(ws.reduce(function(a,b){return a+b},0)/ws.length).toFixed(2)+"%","simple average weight"],[ms.map(function(m){return m.split(" ")[0]}).join(", ")||"\u2013","factsheet month"+(ms.length>1?"s":"")]];
    d.end="Only the top holdings printed in each factsheet are searched, so a fund missing here may still hold a small amount."+(o.all>rows.length?" The "+rows.length+" largest of "+o.all+" are shown.":"")+" Holdings may have changed after the factsheet date. Total is the change since each fund's own first NAV. This is not a view on the stock or the funds."}
  else{var up=day.filter(function(v){return v>0}).length,dn=day.filter(function(v){return v<0}).length;
    d.h1="My SIF Watchlist";d.h2="Funds I am tracking";d.title="My SIF watchlist";d.sub=(S.plan||"Regular")+" Plan, Growth. In the order I saved them";
    d.cols=[["NAV",116],["1M",92],["3M",92],["6M",92],["Total",92],["Worst fall",106],[qh,118]];
    d.sum=[[String(rows.length),rows.length===1?"fund saved":"funds saved"],[String(d.cats.length),d.cats.length===1?"category":"categories"],[up+" up, "+dn+" down","last NAV day"],[String(yg),"under 6 months old"]];
    d.end="Total is the change since each fund's own first NAV, so it covers different periods."+(d.cats.length>1?" These funds are in "+d.cats.length+" categories that carry different risks. Compare a fund only with others of its own category.":"")+" Past data, not a recommendation."}
  return d}
function mineDef(){
  var by={};S.rows.forEach(function(r){by[r.id]=r});var rows=svGet().map(function(id){return by[id]}).filter(Boolean);
  if(!rows.length)return null;
  return {file:"SIF-Radar-My-watchlist",draw:function(R,G){R.listPic(G,repList(rows,{}))},short:function(){var d=repList(rows,{});return {t:d.title,s:d.sub,k:d.sum}}}}
/* a plain tap on a fund name opens the page without a reload; Ctrl, Cmd or middle click opens a new tab as usual */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.rwl");if(!a||(e.target.closest("[data-sv],[data-g],[data-cmp],[data-rm]")))return;if(e.ctrlKey||e.metaKey||e.shiftKey||e.button){e.stopPropagation();return}e.preventDefault();e.stopPropagation();openDetail(a.dataset.rid)},true);
/* the star on every fund row and in search: runs first, so the row or result underneath is not opened */
(function(){
  function hit(e){return e.target&&e.target.closest?e.target.closest("[data-sv]"):null}
  document.addEventListener("mousedown",function(e){if(hit(e))e.preventDefault()},true);
  document.addEventListener("click",function(e){var s=hit(e);if(!s)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();svToggle(s.dataset.sv)},true);
  document.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" ")return;var s=hit(e);if(!s)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();svToggle(s.dataset.sv)},true);
  var ch=document.getElementById("svChip");
  if(ch)ch.addEventListener("click",function(){setTab("boards");setTimeout(function(){var m=$("mine");if(m&&!m.hidden)m.scrollIntoView({behavior:"smooth",block:"start"})},60)});
  svSync();
  window.addEventListener("resize",metaSoon);
  try{var mm=q1(".hdr-meta");if(mm)new MutationObserver(metaSoon).observe(mm,{childList:true,subtree:true,characterData:true})}catch(e){}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(metaSoon);metaSoon();
})();
function screenDef(){
  var v=S.scView;if(!v||!v.list.length)return {need:"No fund matches these filters."};
  var key=SCP[S.sort.k]?S.sort.k:"r3",per=SCP[key][0],list=v.list,hmap={},hold=false;
  if(S.fQ&&v.qw.length){list.forEach(function(r){var h=holdOf(r,v.qw);if(h)hmap[r.id]=h});hold=Object.keys(hmap).length>0}
  if(!hold){if(!list.some(function(r){var x=scrVal(r,key);return x!=null&&!isNaN(x)}))return {need:"These funds do not have a return for this period yet."};
    return {file:"SIF-Radar-Screener-"+per.replace(/\s+/g,"-"),draw:function(R,G){R.screener(G,repScr(list,key))},short:function(){var d=repScr(list,key);return {t:"SIF Screener",s:d.sub+", "+per+" return, "+S.plan+" plan",k:d.sum.map(function(q){return [q[0],q[1]]})}}}}
  var ha=list.filter(function(r){return hmap[r.id]}).sort(function(a,b){return hmap[b.id][1]-hmap[a.id][1]}),hl=ha.slice(0,15),dd=function(){return repList(hl,{hmap:hmap,all:ha.length})};
  return {file:"SIF-Radar-Funds-holding-"+String(S.fQ).replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,24),draw:function(R,G){R.listPic(G,dd())},short:function(){var d=dd();return {t:d.title,s:d.sub,k:d.sum}}}}
function planFile(n,rows){if(/fund-houses|SIF-Radar-news|industry-AUM/i.test(n))return n;var p=(rows&&rows.length&&rows[0].plan)||S.plan;return n.replace(/\.jpg$/i,"-"+p+"-plan.jpg")}
async function shareCard(rows,btn,custom){
  var ico=btn.classList.contains("fib"),old=btn.textContent;btn.disabled=true;if(ico)btn.classList.add("busy");else btn.textContent="Making picture\u2026";
  try{
    await Promise.all([shFonts(),loadQr()]);var cmp=!custom&&rows.length>1;
    var one=!custom&&!cmp,oneD=one?await fundFacts(rows[0],{},true):null;
    if(cmp){await scLoad(rows);var pi=(S.cmpRP!=null&&scPtsOf(rows,S.cmpRP).length>=2)?S.cmpRP:cmpRkBest(rows);S.cmpRkData=pi>=0?{pi:pi,pts:scPtsOf(rows,pi)}:null}
    var W=1240,H=1754,K=2,cv=document.createElement("canvas");cv.width=W*K;cv.height=H*K;var c=cv.getContext("2d");c.scale(K,K);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
    await loadFs().catch(function(){});var R=await loadRep(),G=R.canvas(c);
    if(cmp)R.compare(G,repCmp(rows));else if(one)R.fundPic(G,oneD);else if(custom.rep)R.screener(G,custom.rep());else if(custom.aum)R.aumPic(G,custom.aum());else if(custom.list)R.listPic(G,custom.list());
    else{R.frameTop(G,custom.h1||"SIF Radar List",custom.h2||"Specialised Investment Fund (SIF)");c.save();c.translate(0,-28);custom.draw(c,W,H);c.restore();R.frameEnd(G,custom.verb||"Daily NAV, returns and risk of every SIF at",custom.path||"")}S.cmpRkData=null;
    var blob=await new Promise(function(ok){cv.toBlob(ok,"image/jpeg",.95)});if(!blob)throw new Error("img");
    var nmf=custom?custom.file:"SIF-Radar-"+rows.map(function(r){return shNm(r).replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,rows.length>1?30:60)}).join("-vs-")+".jpg",file=new File([blob],planFile(nmf,rows),{type:"image/jpeg"});
    var cap=custom?custom.cap:(cmp?"SIF comparison: "+rows.map(shNm).join(" vs "):shNm(rows[0])+" (SIF)")+". Returns as on "+shND(rows[0])+", past data. See every SIF at "+SH.URL+"\nFor education only, not a recommendation. Consult your Personal Finance Professional (PFP) before taking a decision.";
    try{track("share","picture")}catch(e){}
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file],text:cap,title:"SIF Radar"})}catch(e){if(!e||e.name!=="AbortError"){shSave(blob,planFile(nmf,rows),cap,btn)}}
    }else shSave(blob,planFile(nmf,rows),cap,btn)
  }catch(e){console.log(e);btn.style.outline="2px solid var(--bad)";setTimeout(function(){btn.style.outline=""},2500)}
  btn.disabled=false;btn.classList.remove("busy");if(btn.textContent==="Making picture\u2026")btn.textContent=old}
function shSave(blob,name,cap,btn){var a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},4000);
  var ok=function(m){if(btn.classList.contains("fib")){cmpToast(m+".");return}var o=btn.dataset.lb||btn.textContent;btn.textContent=m;setTimeout(function(){btn.textContent="Share as picture"},3500)};
  try{navigator.clipboard.writeText(cap).then(function(){ok("Saved. Caption copied")},function(){ok("Saved to your device")})}catch(e){ok("Saved to your device")}}
/* ---------- the row under the scrolling line (23 Dec 2026): Back (installed app only) and three icons: picture for WhatsApp, PDF, link. Every page describes itself in ptDef(). ---------- */
async function pdfOut(doc,name){var b=doc.output("blob"),f=new File([b],name,{type:"application/pdf"});
  if(navigator.standalone===true&&navigator.canShare&&navigator.canShare({files:[f]})){await ptSend({files:[f]},b,name,"The PDF is ready");return}ptSave(b,name)}
function ptSave(b,name){var a=document.createElement("a"),u=URL.createObjectURL(b);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},4000)}
function ptAsk(msg,fn){var t=$("cmpToast");cmpToast(msg,9000);var u=document.createElement("button");u.type="button";u.className="tu";u.textContent="Share now";u.onclick=function(){t.hidden=true;fn()};t.appendChild(u)}
/* phones close the share window for a page that took too long; then one more tap is asked for */
async function ptSend(d,b,name,msg){try{await navigator.share(d)}catch(e){if(e&&e.name==="AbortError")return;if(e&&e.name==="NotAllowedError")return ptAsk(msg+".",function(){navigator.share(d).catch(function(x){if(!x||x.name!=="AbortError")ptSave(b,name)})});ptSave(b,name)}}
function ptUrl(){if(S.tab==="aum")return aumLink();return SH.URL+location.pathname+(S.plan==="Direct"&&S.tab!=="boards"?"?plan=direct":"")}
var ptS=function(v){return v==null||isNaN(v)?null:{t:shP(v),c:shCol(v)}},ptQ=function(r){var q=latestQ(r);return q?{q:q.q}:null};
function ptGrp(list,fn){return CATS.map(function(c){var l=list.filter(function(r){return r.cat===c[0]});return l.length?{t:c[0]+"  ("+l.length+")",rows:l.map(fn)}:null}).filter(Boolean)}
function ptScope(){return [S.labCat||"All categories",S.labSty||null,(S.plan||"Regular")+" plan, Growth"].filter(Boolean).join(", ")}
function ptTable(file,d){d.navDate=d.navDate||repDate((S.rows[0]||{}).navDate);return {file:file,noPlan:d.noPlan,draw:function(R,G){R.tablePic(G,d)},short:function(){return {t:d.title,s:d.sub,k:d.sum}}}}
async function ptDef(){
  var t=S.tab,p=location.pathname.replace(/\/+$/,""),nd=repDate((S.rows[0]||{}).navDate);
  if(/\/mixlab$/.test(p)){var mx=window.sifMix;return mx?mx():{need:"MIXLAB is still loading."}}
  if(t==="fund"&&/\/sif-expense-ratio$/.test(p)){var g=[],n=0,rg=[],dr=[];
    [].forEach.call(document.querySelectorAll(".ers"),function(w){var h=w.previousElementSibling;while(h&&h.tagName!=="H2")h=h.previousElementSibling;
      g.push({t:h?h.textContent:"",rows:[].map.call(w.querySelectorAll("tbody tr"),function(tr){var a=tr.cells[0].querySelector("a"),sm=tr.cells[0].querySelector("small"),tg=[].filter.call(tr.querySelectorAll(".ertg"),function(e){return !e.hidden})[0],q=tg&&tg.querySelector(".qb"),x=function(i){var v=tr.cells[i].textContent;return /\d/.test(v)?{t:v}:null};
        if(x(1)){n++;rg.push(parseFloat(x(1).t));dr.push(parseFloat(x(2).t))}return {n:a.textContent,s:sm?sm.textContent:"",v:[x(1),x(2),x(3),sm?{t:sm.textContent.replace("figure not available yet","\u2013")}:null,q?{q:+q.dataset.q}:null]}})})});
    g.forEach(function(q){q.rows.forEach(function(r){if(!r.v[3]&&r.v[0])r.v[3]={t:ptMon()}})});var f=function(a){return Math.min.apply(null,a).toFixed(2)+"% to "+Math.max.apply(null,a).toFixed(2)+"%"};
    return ptTable("SIF-Radar-Expense-ratio",{noPlan:1,l1:"Figures of",navDate:ptMon(),h1:"SIF Expense Ratio",h2:"Regular and Direct plans",title:"SIF expense ratio",sub:"Yearly base expense ratio, as given by each fund house",sum:[[String(n),"funds with a figure"],[f(rg),"Regular plan"],[f(dr),"Direct plan"]],cols:[["Regular",110],["Direct",110],["Difference",116],["Figure of",130],["Return rank",110]],groups:g,count:"g",path:"/sif-expense-ratio",end:"Statutory levies (GST, STT, stamp duty), brokerage, and SEBI and exchange charges are extra. Return rank is about past returns, not cost. The order is not a recommendation."})}
  if(t==="fund"&&/\/funds$/.test(p)){var L=peers();return ptTable("SIF-Radar-SIF-NAV-list",{h1:"SIF NAV Today",h2:"Every live strategy",title:"SIF NAV and returns",sub:(S.plan||"Regular")+" plan, Growth, by category",sum:[[String(L.length),"live strategies"],[String(L.filter(function(r){return r.ret[0]>0}).length)+" up, "+L.filter(function(r){return r.ret[0]<0}).length+" down","last NAV day"],[nd,"NAV date"]],
    cols:[["NAV (\u20b9)",120],["1M",92],["3M",92],["6M",92],["Since start",104],["Rank",80]],groups:ptGrp(L,function(r){return {n:gpCase(shNm(r)),v:[r.nav!=null?{t:r.nav.toFixed(4)}:null,ptS(r.ret[2]),ptS(r.ret[3]),ptS(r.ret[4]),ptS(r.since),ptQ(r)]}}),count:"g",path:"/funds",end:"Since start is the change since each fund's own first NAV, so it covers different periods. Rank is the latest monthly quartile in the fund's own category. Past data, not a recommendation."})}
  if(t==="fund"){var r=/\/fund\/[^\/]+$/.test(p)&&S.rows.find(function(x){return x.id===S.detId});if(!r)return null;var fd=null,get=async function(){return fd||(fd=await fundFacts(r,{},true))};
    return {file:"SIF-Radar-"+shNm(r).replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60),pre:get,draw:function(R,G){R.fundPic(G,fd)},pdf:function(b){return fundPdf(r,b)},short:function(){var q=latestQ(r);return {t:gpCase(shNm(r)),s:(r.cat||"")+", "+(r.plan||"Regular")+" plan, Growth. NAV date "+nd,k:[[r.nav!=null?"\u20b9"+r.nav.toFixed(4):"\u2013","NAV"],[shP(r.ret[3]),"3 months",shCol(r.ret[3])],[shP(r.since),"since first NAV",shCol(r.since)],[q?"Q"+q.q:"\u2013","rank, "+(q?monLabel(q.month):"not ranked yet")]]}}}}
  if(t==="short"){var c=S.short.map(function(id){return S.rows.find(function(x){return x.id===id})}).filter(Boolean);if(c.length<2)return {need:"Add 2 or 3 funds to compare first."};
    return {file:"SIF-Radar-"+c.map(function(x){return shNm(x).replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,30)}).join("-vs-"),pre:async function(){await scLoad(c);var pi=(S.cmpRP!=null&&scPtsOf(c,S.cmpRP).length>=2)?S.cmpRP:cmpRkBest(c);S.cmpRkData=pi>=0?{pi:pi,pts:scPtsOf(c,pi)}:null},draw:function(R,G){R.compare(G,repCmp(c));S.cmpRkData=null},pdf:function(b){return comparePdf(c,b)},
      short:function(){return {t:c.map(function(x){return gpCase(shNm(x)).replace(/\s+Long[\s-]*Short.*$/i,"")}).join(" vs "),s:"SIF comparison, "+S.plan+" plan. 3 month return, NAV date "+nd,k:c.map(function(x){return [shP(x.ret[3]),gpCase(shNm(x)).replace(/\s+Long[\s-]*Short.*$/i,""),shCol(x.ret[3])]})}}}}
  if(t==="screen")return screenDef();
  if(t==="boards")return mineDef();
  if(t==="strats")return gpDef("strat");if(t==="houses")return gpDef("house");
  if(t==="aum"){await loadFs();if(!aumFacts())return {need:"The figures are still loading."};return {file:"SIF-Radar-SIF-industry-AUM",noPlan:1,draw:function(R,G){R.aumPic(G,aumRep())},pages:[function(R,G){R.aumPic(G,aumRep())},function(R,G){R.aumP2(G,aumRep())}],short:function(){var d=aumRep();return {t:"SIF industry AUM, "+d.lab,s:"Size, flows and fund houses. Source: AMFI SIF Monthly Report",k:d.k4.map(function(q){return [q[1],q[0],q[3]]})}}}}
  if(t==="quart"){if(!S.monthly)return {need:"The ranking is still loading."};var all=peers(),w=all.map(function(r){return {r:r,c:consOf(r)}}).filter(function(x){return x.c&&x.c.mode}),md=S.ldSort||"cons",gv={cons:function(x){return x.c.key},r3:function(x){return x.r.ret[3]},r5:function(x){return x.r.ret[5]}}[md];
    w.sort(function(a,b){var x=gv(a),y=gv(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return y-x});var ck=lastCompleteKey(),show=S.ldAll?w:w.slice(0,10);
    return ptTable("SIF-Radar-Performance-ranking",{h1:"SIF Performance",h2:"Monthly ranking",title:"Fund consistency leaderboard",sub:(S.ldAll?"All rated funds":"Top 10 of "+w.length+" rated funds")+", sorted by "+({cons:"consistency",r3:"3 month return",r5:"12 month return"})[md]+", "+S.plan+" plan",sum:[[w.length+" of "+all.length,"funds rated"],[monLabel(ck),"latest ranked month"],[String(Math.max.apply(null,w.map(function(x){return x.c.score}))),"highest score, out of 100"]],
      cols:[["Category",220],["Month rank",104],["3M",92],["12M",92],["Tag",70],["Consistency score",190]],groups:[{rows:show.map(function(x){return {n:gpCase(shNm(x.r)),s:(houseOf(x.r)||{}).short||"",v:[{t:x.r.cat},ptQ(x.r),ptS(x.r.ret[3]),ptS(x.r.ret[5]),{t:"C"+x.c.mode,b:1},{bar:x.c.score/100,t:String(x.c.score)}]}})}],pts:show.map(function(x,i){var k=S.risk[x.r.id]||{};return k.vol!=null&&x.r.ret[3]!=null?{x:k.vol,y:x.r.ret[3],k:i+1}:null}).filter(Boolean),ptl:"3M return",path:"/performance",end:"The score, 0 to 100, shows how steadily a fund has ranked inside its own category. A fund needs 3 ranked months. C1 means mostly in the top 25%. It is a record of the past, not a prediction or a recommendation."})}
  if(t==="nfo"){var nf=nfoAll(),sN={open:"Open",live:"Now live",closed:"Closed"};if(!nf.length)return {need:"No NFO is listed right now."};nf=nf.slice().sort(function(a,b){return (b.closes||"")<(a.closes||"")?-1:1});
    return ptTable("SIF-Radar-SIF-NFO-list",{noPlan:1,h1:"SIF NFO List",h2:"New fund offers",l1:"Made on",navDate:shStamp().replace(/,? \d\d:.*$/,""),title:"SIF new fund offers",sub:"Latest closing date first",sum:["open","closed","live"].map(function(k){return [String(nf.filter(function(n){return nfoState(n)===k}).length),({open:"open now",closed:"closed, NAV awaited",live:"now live"})[k]]}),cols:[["Fund house",290],["Closing date",160],["Status",120]],groups:[{rows:nf.map(function(n){var st=nfoState(n);return {n:n.name,s:n.cat||"",v:[{t:n.house||"\u2013"},{t:n.closes?fdate(n.closes):"\u2013"},{t:sN[st],b:1,c:st==="open"?"#0f7a49":null}]}})}],path:"/nfo",verb:"New SIF offers and their dates at",end:"Dates come from fund house announcements where available, and from news reports otherwise. Confirm on the fund house website before you invest. A listing here is not a recommendation."})}
  if(t==="find"){if(S.fi<FQ.length)return {need:"Answer the questions first. Then you can share your matches."};var M=findMatch(),ml=M.list.filter(function(x){return labPass(x.r)}).slice(0,S.fAll?8:4);if(!ml.length)return {need:"No fund matches this choice."};
    return ptTable("SIF-Radar-Find-My-SIF",{h1:"Find My SIF",h2:"Matches for my answers",title:"Funds that match my answers",sub:ptScope(),sum:[[String(M.list.length),"live strategies checked"],[M.cap===99?"Any level":"Up to "+M.cap+"%","yearly ups and downs I accept"],[String(ml[0].m),"highest match, out of 100"]],cols:[["Match, of 100",180],["Category",200],["Style",180],["Bumpiness",110],["Rank",80]],groups:[{rows:ml.map(function(x){return {n:gpCase(shNm(x.r)),s:(houseOf(x.r)||{}).short||"",v:[{bar:x.m/100,t:String(x.m)},{t:x.r.cat},{t:x.st||"Not mapped"},x.vol!=null?{t:f2(x.vol)+"%"}:null,ptQ(x.r)]}})}],pts:ml.map(function(x,i){return x.vol!=null&&x.r.ret[3]!=null?{x:x.vol,y:x.r.ret[3],k:i+1}:null}).filter(Boolean),ptl:"3M return",path:"/find-my-sif",verb:"Answer seven questions of your own at",end:"Match looks at category (35), style (30), yearly ups and downs (25) and consistency (10). It is a sorting aid built on seven answers and past data. It is not a recommendation, and a high match does not mean a fund will do well."})}
  if(t==="whatif"){var wf=S.wfR;if(!wf)return {need:"Choose a fund and tap Show me first."};return {file:"SIF-Radar-What-if",draw:function(R,G){R.whatPic(G,wf)},short:function(){return {t:"What if I had invested "+wf.amt+"?",s:wf.name+", from "+wf.from+" to "+wf.to,k:[[wf.val,"value on "+wf.to],[wf.chg,"change",wf.chgC],[wf.k[1][1],"biggest fall",wf.k[1][3]]]}}}}
  if(t==="cush"||t==="pain"||t==="persona"){var st=await labStats(),lp=peers().filter(labPass),D=function(r){return st[r.id]||{n:0}};if(!lp.length)return {need:"No fund has this category and style together."};
    if(t==="cush"){lp.sort(function(a,b){var x=D(a).score,y=D(b).score;return x==null?(y==null?0:1):y==null?-1:y-x});var sc=lp.map(D).filter(function(o){return o.score!=null}),cn=function(k){return String(sc.filter(function(o){return cushLabel(o.score)[0]===k}).length)};
      return ptTable("SIF-Radar-Fall-Cushion",{h1:"Fall Cushion",h2:"How SIFs fall with the market",title:"Fall Cushion",sub:ptScope(),sum:[[cn("Strong"),"strong, 70 or more"],[cn("Moderate"),"moderate, 40 to 69"],[cn("Weak"),"weak, below 40"],[String(lp.length-sc.length),"too new to score"]],cols:[["Cushion score",220],["Strength",120],["Falls, per 1 fall",150],["Rises, per 1 rise",150]],count:"g",
        groups:ptGrp(lp,function(r){var o=D(r);if(o.score==null)return {n:gpCase(shNm(r)),v:[{t:"Needs more data",c:"#566362"},null,null,null]};var lb=cushLabel(o.score),cl={Strong:"#0f7a49",Moderate:"#8a5a00",Weak:"#b3382c"}[lb[0]];return {n:gpCase(shNm(r)),v:[{bar:o.score/100,t:String(o.score),c:cl},{t:lb[0],b:1,c:cl},{t:o.dc<0?"Rose":(o.dc/100).toFixed(2)},o.rs!=null?{t:(o.rs/100).toFixed(2)}:null]}}),path:"/fall-cushion",end:"Looks at the days on which the Nifty 500 TRI fell. 0.40 means the fund fell 0.40 for every 1 the market fell. Compare within one category, because debt or gold also softens a fall. Past data, not a prediction."})}
    if(t==="pain"){var dp=function(r){var o=D(r);return o.n<20?null:o.dip?o.dip.pct:0};lp.sort(function(a,b){var x=dp(a),y=dp(b);return x==null?(y==null?0:1):y==null?-1:x-y});var ok=lp.filter(function(r){return dp(r)!=null}),bk=ok.filter(function(r){var d=D(r).dip;return !d||d.recT}).length;
      return ptTable("SIF-Radar-10-lakh-Pain-Meter",{h1:"\u20b910 Lakh Pain Meter",h2:"The worst dip on the way",title:"\u20b910 lakh Pain Meter",sub:ptScope(),sum:[[Math.min.apply(null,ok.map(dp)).toFixed(2)+"%","smallest worst dip"],[Math.max.apply(null,ok.map(dp)).toFixed(2)+"%","largest worst dip","#b3382c"],[bk+" of "+ok.length,"back at the old high"]],cols:[["Since",116],["Value now",126],["Worst dip",126],["Dip %",90],["Back to the high",160]],count:"g",
        groups:ptGrp(lp,function(r){var o=D(r),d=o.dip;if(o.n<20)return {n:gpCase(shNm(r)),v:[{t:"Too new",c:"#566362"},null,null,null,null]};return {n:gpCase(shNm(r)),v:[{t:fmtD(o.first)},{t:lakh(o.cur)},d?{t:"\u2212"+lakh(d.loss),c:"#b3382c"}:{t:"No dip"},d?{t:d.pct.toFixed(2)+"%"}:null,d?(d.recT?{t:"in "+d.days+" days",c:"#0f7a49"}:{t:"Not yet",c:"#8a5a00"}):null]}}),path:"/pain-meter",end:"Assumes \u20b910 lakh was put in at each fund's first NAV. Funds started on different dates, so a young fund has had less time to face a bad patch. Tax and exit load are not included. Past data, not a prediction."})}
    if(S.scP==null||!S.scNav){await scLoad();if(S.scP==null){S.scP=0;for(var i=SC_P.length-1;i>=0;i--)if(scPts(i).length>=8){S.scP=i;break}}}
    var pn={},rows=ptGrp(lp,function(r){var o=D(r),pr=personaOf(o);if(pr)pn[pr.nm]=(pn[pr.nm]||0)+1;return {n:gpCase(shNm(r)),v:pr?[{t:pr.nm,b:1}].concat(["Swings","Falls","Market link"].map(function(k){var c=pr.chips.filter(function(q){return q[0]===k})[0];return c?{t:c[1].replace(" cushion","")}:null})):[{t:"Too new to profile",c:"#566362"},null,null,null]}});
    var T=ptTable("SIF-Radar-Fund-Personality",{h1:"Fund Personality",h2:"How each SIF behaves",title:"Fund Personality",sub:ptScope(),sum:["Steady walker","Steady jogger","Sprinter"].map(function(k,i){return [String(pn[k]||0),k+["s, small swings","s, average swings","s, bigger swings"][i]]}),cols:[["Personality",200],["Swings",130],["Fall cushion",140],["Market link",150]],count:"g",groups:rows,path:"/fund-personality",end:"Swings are compared with other funds of the same category. Fall cushion shows how well a fund held up on days the market fell. Market link is how closely it moves with the Nifty 500 TRI. It describes the past, and is not a rating."});return T}
  return null}
function ptMon(){var m={},b="";Object.keys(S.fs||{}).forEach(function(k){var x=S.fs[k].month;if(/^[A-Z][a-z]{2} \d{4}$/.test(x||""))m[x]=(m[x]||0)+1});Object.keys(m).forEach(function(k){if(!b||m[k]>m[b])b=k});return b||"\u2013"}
/* which icons a page shows: pages that are only text have just the link */
function ptHas(){var t=S.tab,p=location.pathname.replace(/\/+$/,"");if(t==="fund")return /\/(fund\/[^\/]+|funds|sif-expense-ratio|mixlab)$/.test(p);if(t==="boards")return svGet().length>0;return /^(short|screen|quart|find|whatif|cush|pain|persona|aum|strats|houses|nfo)$/.test(t)}
function ptApp(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}
function ptBar(){var b=$("pgt");if(!b)return;var on=ptHas();[].forEach.call(b.querySelectorAll('[data-pt="pic"],[data-pt="pdf"]'),function(x){x.hidden=!on});b.hidden=S.tab==="boards";var fd=S.tab==="fund"&&/\/fund\/[^\/]+\/?$/.test(location.pathname);$("pgBack").hidden=!(fd||ptApp()&&S.tab!=="boards");b.classList.toggle("fd",fd);$("addShort").hidden=$("saveFund").hidden=!fd}
async function ptCanvas(d,w,h,k,draw){await Promise.all([shFonts(),loadQr()]);var R=await loadRep(),cv=document.createElement("canvas");cv.width=w*k;cv.height=h*k;var c=cv.getContext("2d");c.scale(k,k);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";draw(R,R.canvas(c),c);return cv}
function ptBlob(cv,q){return new Promise(function(ok,no){cv.toBlob(function(b){b?ok(b):no(new Error("img"))},"image/jpeg",q)})}
async function ptGo(btn){
  var kind=btn.dataset.pt,d=null;if(btn.disabled)return;btn.disabled=true;btn.classList.add("busy");
  try{
    if(S.tab==="news"){d=ptNewsDef();if(!d){cmpToast("The news is still loading. Please try again.");return}kind="pic"}
    if(!S.rows.length&&ptHas()){cmpToast("Data is still loading. Please try again.");return}
    if(ptHas()){await loadFs();d=await ptDef()}
    if(kind!=="link"){if(!d||d.need){cmpToast(d&&d.need||"There is nothing to share on this page yet.");return}
      var nm=d.file+(d.noPlan?"":"-"+(S.plan||"Regular")+"-plan");
      if(kind==="pic"){if(d.pre)await d.pre();var cv=d.canvas?await d.canvas():await ptCanvas(d,1240,1754,2,d.draw),b=await ptBlob(cv,.95),f=new File([b],nm+".jpg",{type:"image/jpeg"});try{track("share","picture")}catch(e){}
        if(navigator.canShare&&navigator.canShare({files:[f]}))await ptSend(d.cap?{files:[f],text:d.cap}:{files:[f]},b,nm+".jpg","The picture is ready");else{ptSave(b,nm+".jpg");cmpToast("Picture saved. Attach it in WhatsApp.")}return}
      try{track("share","pdf")}catch(e){}
      if(d.pdf){await d.pdf(btn);return}
      var J=await loadJsPdf(),R=await loadRep();await loadQr();if(d.pre)await d.pre();var doc=new J.jsPDF({unit:"mm",format:"a4",compress:true});
      if(d.img){var c2=await ptCanvas(d,1240,1754,2,d.draw);doc.addImage(c2.toDataURL("image/jpeg",.92),"JPEG",0,0,210,297)}
      else{await pdfFonts(doc);var G=R.pdf(doc),pg=d.pages||[d.draw];pg.forEach(function(fn,i){if(i)doc.addPage();fn(R,G);if(pg.length>1)R.pageNo(G,i+1,pg.length)})}
      doc.setProperties({title:nm.replace(/-/g," "),author:"SIF Radar (Deep Pocket Fintech Pvt Ltd)"});await pdfOut(doc,nm+".pdf");return}
    /* link with a short picture */
    var u=ptUrl(),sh=d&&d.short&&!d.need?d.short():null;if(!sh){var h=q1("#v-"+S.tab+" h1,#v-"+S.tab+" h2"),m=document.querySelector('meta[name="description"]');sh=S.tab==="boards"?{t:"SIF Radar",s:"Daily NAV, returns, risk and monthly ranking of every Specialised Investment Fund in India"}:{t:h?h.textContent.trim().replace(/\s+/g," "):document.title.split("|")[0].trim(),s:m?m.content:""}}
    try{track("share","link")}catch(e){}
    if(navigator.share){var sb=null,sf=null;try{sb=await ptBlob(await ptCanvas(null,1240,650,1,function(R,G){R.shortPic(G,sh)}),.9);sf=new File([sb],"SIF-Radar.jpg",{type:"image/jpeg"})}catch(e){}
      var o=sf&&navigator.canShare&&navigator.canShare({files:[sf]})?{files:[sf],text:u}:{url:u,title:sh.t};
      try{await navigator.share(o)}catch(e){if(e&&e.name==="AbortError")return;if(e&&e.name==="NotAllowedError")return ptAsk("The link is ready.",function(){navigator.share(o).catch(function(){})});await ptCopy(u)}}
    else await ptCopy(u)
  }catch(e){console.log(e);cmpToast("This could not be made. Please try again.")}
  finally{btn.disabled=false;btn.style.opacity="";btn.classList.remove("busy")}}
async function ptCopy(u){try{await navigator.clipboard.writeText(u);cmpToast("Link copied.")}catch(e){cmpToast(u,9000)}}
(function(){var b=$("pgt");if(!b)return;
  b.addEventListener("click",function(ev){var x=ev.target.closest("[data-pt]");if(x){ptGo(x);return}
    if(ev.target.closest("#pgBack")){var n=0,at=location.href;try{n=+sessionStorage.getItem("sifNav")||0}catch(e){}if(n<2){location.href=BASE+"/";return}history.back();setTimeout(function(){if(location.href===at&&!document.hidden)location.href=BASE+"/"},700)}});
  /* fonts and the drawing kit are fetched at the first touch, so the share window opens sooner */
  b.addEventListener("pointerdown",function(ev){if(ev.target.closest("[data-pt]")){shPrep();loadRep().catch(function(){})}},{passive:true});
  try{sessionStorage.setItem("sifNav",String((+sessionStorage.getItem("sifNav")||0)+1))}catch(e){}ptBar()})();
/* NFO closing date in a calendar: Google Calendar or an .ics file */
function calBtn(n){return nfoState(n)==="open"&&n.closes?"<button type=\"button\" class=\"calb\" data-cal=\""+esc(n.name)+"\">"+icoB("<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5\"/>","<span>Add to calendar</span>")+"</button>":""}
function calData(n){var a=n.closes.replace(/-/g,""),b=new Date(Date.parse(n.closes)+864e5).toISOString().slice(0,10).replace(/-/g,"");
  return {a:a,b:b,t:"SIF NFO closes today: "+n.name,d:"Last day of this new fund offer"+(n.house?" from "+n.house:"")+". Source of the date: "+(n.source||"fund house")+". Dates can change, so confirm on the fund house website. For information only, not a recommendation. "+PFP+" "+SH.URL+"/nfo/"}}
document.addEventListener("click",function(ev){
  var x=ev.target.closest("[data-cal]"),o=$("calPop");if(!x&&o&&!ev.target.closest("#calPop")){o.remove();return}if(!x)return;ev.preventDefault();ev.stopPropagation();if(o)o.remove();
  var n=nfoAll().find(function(q){return q.name===x.dataset.cal});if(!n)return;var c=calData(n),p=document.createElement("div");p.id="calPop";p.setAttribute("role","dialog");p.setAttribute("aria-label","Add to calendar");
  p.innerHTML="<button type=\"button\" class=\"calx\" aria-label=\"Close\">\u2715</button><b>Add to calendar</b><span>"+esc(n.name)+" closes on "+esc(fdate(n.closes))+"</span><a class=\"btn btn-p\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text="+encodeURIComponent(c.t)+"&amp;dates="+c.a+"/"+c.b+"&amp;details="+encodeURIComponent(c.d)+"\">Google Calendar</a><button type=\"button\" class=\"btn\" data-ics>iPhone or other calendar</button>";
  document.body.appendChild(p);p.querySelector(".calx").onclick=function(){p.remove()};p.querySelector("a").onclick=function(){setTimeout(function(){p.remove()},200)};
  p.querySelector("[data-ics]").onclick=function(){var es=function(v){return v.replace(/\\/g,"\\\\").replace(/[,;]/g,"\\$&")},ln=function(v){var o="";while(v.length>60){o+=v.slice(0,60)+"\r\n ";v=v.slice(60)}return o+v},
      ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SIF Radar//NFO//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT","UID:"+c.a+"-"+n.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"@sifradar.in","DTSTAMP:"+new Date().toISOString().replace(/[-:]|\.\d{3}/g,""),"DTSTART;VALUE=DATE:"+c.a,"DTEND;VALUE=DATE:"+c.b,"SUMMARY:"+es(c.t),"DESCRIPTION:"+es(c.d),"URL:"+SH.URL+"/nfo/","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+es(c.t),"TRIGGER:-PT15H","END:VALARM","END:VEVENT","END:VCALENDAR"].map(ln).join("\r\n")+"\r\n";
    ptSave(new Blob([ics],{type:"text/calendar"}),"SIF-NFO-"+c.a+".ics");p.remove();cmpToast("Open the saved file to add it to your calendar.")}},true);
/* radar message: blip({k: short name for the anonymous count, t: first line, s: second line, go: what a tap does}). Opens for 9 seconds, rests as a dot for one minute (a tap opens it again), then leaves. */
var BLT=0;
function blip(o){
  var seen=0;function cnt(a){if(o.k)track("msg",a+"-"+o.k)}
  var old=$("blip");if(old)old.remove();clearTimeout(BLT);var H=document.documentElement,d=document.createElement("div");d.id="blip";d.setAttribute("role","status");
  d.innerHTML='<button type="button" class="bgo" aria-label="'+esc(o.t+". "+o.s)+'"><svg class="rad" viewBox="0 0 52 52" aria-hidden="true"><g fill="none" stroke="var(--blip-a)" stroke-opacity=".5"><circle cx="26" cy="26" r="21"/><circle cx="26" cy="26" r="11"/></g><g class="swp"><path d="M26 26V5A21 21 0 0 0 9.5 13Z" fill="var(--blip-a)" opacity=".35"/><path d="M26 26V5" stroke="var(--blip-a)" stroke-width="2"/></g><circle class="dot" cx="35" cy="17" r="3.5" fill="var(--blip-d)"/><circle cx="26" cy="26" r="2" fill="var(--blip-t)"/></svg><span class="btx"><b>'+esc(o.t)+'</b><small>'+esc(o.s)+'</small></span></button><button type="button" class="blx" aria-label="Close">\u2715</button>';
  function off(){clearTimeout(BLT);H.classList.remove("blipo");d.classList.add("bye");setTimeout(function(){d.remove()},300)}
  function open(){clearTimeout(BLT);if(!seen){seen=1;cnt("see")}d.classList.add("open");H.classList.add("blipo");d.querySelector(".blx").tabIndex=0;BLT=setTimeout(rest,9000)}
  function rest(){if(d.contains(document.activeElement)&&d.matches(":focus-within:has(:focus-visible)")){BLT=setTimeout(rest,5000);return}d.classList.remove("open");H.classList.remove("blipo");d.querySelector(".blx").tabIndex=-1;BLT=setTimeout(off,60000)}
  d.querySelector(".bgo").onclick=function(){if(!d.classList.contains("open")){open();return}cnt("tap");off();o.go()};d.querySelector(".blx").onclick=function(){cnt("close");off()};
  document.body.appendChild(d);BLT=setTimeout(open,700);return d}
function saveGo(){var hl=function(){document.documentElement.classList.add("svh");setTimeout(function(){document.documentElement.classList.remove("svh")},5000)};
  var f=S.tab==="fund"&&$("saveFund");if(f){f.scrollIntoView({block:"center",behavior:"smooth"});hl();return}if(S.tab!=="boards")setTab("boards");setTimeout(function(){var t=$("top3");if(t)t.scrollIntoView({block:"start",behavior:"smooth"});hl()},250)}
/* one gentle hint about saving funds: first visit only, once, and never for anyone who has a saved fund */
(function(){
  var tries=0;function ok(){try{return localStorage.getItem("sifVisits")==="1"&&!localStorage.getItem("sifHint")&&!svGet().length}catch(e){return false}}
  var iv=setInterval(function(){if(++tries>40||!ok()){clearInterval(iv);return}
    var p=$("chatPanel"),cn=$("cmpToast");if(tries<2||document.hidden||!/^(boards|quart|screen|fund)$/.test(S.tab)||!S.rows.length||(p&&!p.hidden)||(cn&&!cn.hidden)||!$("legal").hidden)return;
    clearInterval(iv);try{localStorage.setItem("sifHint","1")}catch(e){}
    blip({k:"save",t:"Follow your favourite funds",s:"Tap the heart to save a fund",go:saveGo});},3000);
})();
/* ---------- home page tiles: full pages (/live-strategies/ and /fund-houses/) for the lists of live strategies and fund houses (18 Dec 2026) ---------- */
S.gp={k:null,sort:{strat:{k:"n",d:1},house:{k:"cnt",d:-1}}};
function gpD(iso){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||"");return m?(+m[3])+" "+MON[+m[2]-1]:""}
function gpToday(){return new Date(Date.now()+19800000).toISOString().slice(0,10)}
function gpCase(n){n=n.replace(/Ex-\s+Top/,"Ex-Top").replace(/Long\s+-\s+Short/,"Long-Short");return n===n.toUpperCase()?n.split(" ").map(function(w){return /SIF$/.test(w)?w:w.toLowerCase().replace(/(^|-)([a-z])/g,function(m,a,b){return a+b.toUpperCase()})}).join(" "):n}
/* New: the first NAV of the scheme falls in the current calendar month (India time). A fund house is new when its very first SIF NAV does. */
function newThis(r){var d=pd(r&&r.first);return !!d&&d.toISOString().slice(0,7)===gpToday().slice(0,7)}
var NEWB='<i class="newb">New</i>';
function gpStrat(){return peers().map(function(r){var h=houseOf(r);return {id:r.id,nw:newThis(r),r:r,n:gpCase(shNm(r)),h:h?h.short:(r.sif||"–"),hf:h?h.full:"",c:r.cat||"–"}})}
function gpHouses(){var m={},nf=S.nfo||[],td=gpToday();
  peers().forEach(function(r){var h=houseOf(r),k=h?h.short:(r.sif||"?");var o=m[k]||(m[k]={k:k,full:h?h.full:"",cnt:0,web:"",rs:[],nw:true});o.cnt++;if(!newThis(r))o.nw=false;o.rs.push(r);var f=fsOf(r);if(!o.web&&f&&/^https:\/\//.test(f.web||""))o.web=f.web});
  return Object.keys(m).map(function(k){var o=m[k],fl=(o.full||"").toLowerCase(),ns=nf.filter(function(x){return fl&&String(x.house||"").toLowerCase()===fl&&(!x.closes||x.closes>=td)}).sort(function(a,b){return String(a.opens||a.closes).localeCompare(String(b.opens||b.closes))});
    if(!o.web){var w=nf.filter(function(x){return fl&&String(x.house||"").toLowerCase()===fl&&/^https:\/\//.test(x.web||"")})[0];if(w)o.web=w.web}
    o.nfo=ns.map(function(x){var st=x.opens&&x.opens>td?"Opens "+gpD(x.opens):(x.closes?(x.opens&&x.opens<=td?"Open till ":"Closes ")+gpD(x.closes):"Announced");return {n:x.name,st:st}});return o})}
function gpTbl(kind,list){
  var so=S.gp.sort[kind];
  if(kind==="strat"){var hd='<tr><th data-gs="n">Strategy</th><th data-gs="h">Fund house</th><th data-gs="c">Category</th></tr>';
    return '<table class="gpt"><colgroup><col style="width:50%"><col style="width:19%"><col style="width:31%"></colgroup><thead>'+hd+'</thead><tbody>'+list.map(function(x){return '<tr><td><span class="gln">'+lg(x.r)+'<button type="button" class="gl" data-gid="'+esc(x.id)+'">'+esc(x.n)+'</button>'+(x.nw?NEWB:'')+'</span></td><td title="'+esc(x.hf)+'">'+esc(x.h)+'</td><td>'+esc(x.c)+'</td></tr>'}).join("")+'</tbody></table>'}}
/* SIF brand names: "iSIF SIF" in the sheet reads as iSIF. The slug is the section address on /fund-houses/ (same rule in scripts/build_fund_pages.py) */
function brNm(s){s=String(s||"").replace(/(sif) SIF$/i,"$1");return s.replace(/^[A-Z]{4,}(?= )/,function(w){return w.charAt(0)+w.slice(1).toLowerCase()})}
function brId(s){return brNm(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
function brGo(id){if(S.tab!=="houses")setTab("houses");try{history.replaceState(history.state,"",BASE+"/fund-houses/#"+id)}catch(e){}S.brTo=id;gpRender()}
function gpBrands(){var m={};gpHouses().forEach(function(o){o.rs.forEach(function(r){var k=brNm(r.sif),b=m[k]||(m[k]={n:k,id:brId(r.sif),o:o,l:[],aum:0,c:0,ms:{}}),f=fsOf(r),a=f&&f.aumCr!=null?f.aumCr:null;if(a!=null){b.aum+=a;b.c++;b.ms[f.month||""]=1}b.l.push({r:r,a:a})})});
  return Object.keys(m).map(function(k){m[k].l.sort(function(a,b){return shNm(a.r).localeCompare(shNm(b.r))});return m[k]}).sort(function(a,b){return a.n.toLowerCase().localeCompare(b.n.toLowerCase())})}
function brHtml(){var B=gpBrands();return '<nav class="brx" aria-label="Go to a SIF brand">'+B.map(function(b){return '<a href="#'+b.id+'" data-br="'+b.id+'">'+esc(b.n)+'</a>'}).join("")+'</nav><div class="brg">'+B.map(function(b){var o=b.o,ms=Object.keys(b.ms).filter(Boolean).join(", ");
    return '<article class="brc" id="'+b.id+'"><div class="brh"><span class="fmg">'+lg(b.l[0].r)+'</span><div><h2>'+esc(b.n)+(o.nw?' '+NEWB:'')+'</h2><p>'+esc(o.full||o.k)+'</p></div></div>'
     +'<dl><div><dt>AUM</dt><dd>'+(!S.fs?'\u2026':b.c?crFmt(b.aum):'Not printed yet')+'</dd><dd class="s">'+(b.c?esc(ms)+' factsheet'+(b.c<b.l.length?', '+b.c+' of '+b.l.length+' strategies':''):'')+'</dd></div><div><dt>Live strategies</dt><dd>'+b.l.length+'</dd><dd class="s">'+(o.nfo.length?'NFO: '+esc(o.nfo[0].n)+', '+esc(o.nfo[0].st.charAt(0).toLowerCase()+o.nfo[0].st.slice(1)):'No open NFO in our list')+'</dd></div></dl>'
     +'<table><colgroup><col><col style="width:78px"><col style="width:100px"></colgroup><thead><tr><th>Strategy</th><th>NAV</th><th>AUM</th></tr></thead><tbody>'+b.l.map(function(x){return '<tr><td>'+rwl(x.r,esc(fundNm(x.r)))+'</td><td>'+(x.r.nav==null?'\u2013':x.r.nav.toFixed(4))+'</td><td>'+(x.a==null?'\u2013':crFmt(x.a))+'</td></tr>'}).join("")+'</tbody></table>'
     +(o.web?'<a class="brw" href="'+esc(o.web)+'" target="_blank" rel="noopener noreferrer">Official '+esc(b.n)+' website \u2197</a>':'')+'</article>'}).join("")+'</div>'}
function gpSorted(kind){var so=S.gp.sort[kind],l=kind==="strat"?gpStrat():gpHouses();
  var key=function(x){return so.k==="nfo"?(x.nfo.length?0:1):x[so.k]};
  l.sort(function(a,b){var x=key(a),y=key(b);return (typeof x==="number"?x-y:String(x).localeCompare(String(y)))*so.d||String(a.n||a.k).localeCompare(String(b.n||b.k))});return l}
function gpRender(){var k=S.tab==="strats"?"strat":S.tab==="houses"?"house":null;if(!k)return;S.gp.k=k;var b=$("gpB-"+k),t=$("gpT-"+k);if(!b)return;
  if(!S.rows.length||!S.ready){return}
  var l=gpSorted(k);
  if(k==="strat"){put(t,l.length+" live <span class=\"hgr\">SIF</span> strategies");
    var two=window.innerWidth>=1000,h=Math.ceil(l.length/2);
    put(b,(two?'<div class="gp2">'+gpTbl(k,l.slice(0,h))+gpTbl(k,l.slice(h))+'</div>':gpTbl(k,l))+'<p class="gpnote">One row per strategy ('+S.plan+' Plan, Growth Option). Tap a strategy to open it. Tap a heading to sort. <b>New</b> marks a scheme whose first NAV came in the current month.</p>')}
  else{put(t,"<span class=\"hgr\">SIF</span> brands and fund houses");if(!S.fs&&!S.brL){S.brL=1;loadFs().then(gpRender)}
    put(b,'<p class="lead">Every SIF in India is sold under its own brand name. Find the brand, the mutual fund house behind it, its AUM, live strategies and official website.</p>'+brHtml()+'<p class="gpnote">NAV is of the '+S.plan+' Plan, Growth option. AUM adds up the fund AUM printed in the AMC factsheets of the month shown; a strategy with no printed AUM is not estimated. NFO details come from our NFO list, so confirm on the fund house site. <b>New</b> marks a brand whose first NAV came in the current month. Brands are listed A to Z. This is not a ranking.</p>');
    var to=S.brTo||(!S.brD&&location.hash.slice(1)),el=to&&/^[a-z0-9-]+$/.test(to)&&$(to);if(el&&S.fs){S.brD=1;S.brTo="";setTimeout(function(){el=$(to);if(!el||S.tab!=="houses")return;el.scrollIntoView({block:"start"});[].forEach.call(qa(".brc.on"),function(x){x.classList.remove("on")});el.classList.add("on")},260)}}}
/* ---------- industry AUM page: AMFI totals by month, and the split by fund house from the AMC factsheets ---------- */
function aumFacts(){
  var A=(S.ind||[]).filter(function(x){return x.aum!=null}),la=A[A.length-1],pv=A[A.length-2];if(!la)return null;
  var F=A.filter(function(x){return x.flow!=null}),l3=F.slice(-3),hm={},ps=peers(),cm={};
  ps.forEach(function(r){var h=houseOf(r),k=h?h.short:(r.sif||"Other"),o=hm[k]||(hm[k]={k:k,full:h?h.full:k,r:r,l:[],aum:0,n:0,m:{}}),f=fsOf(r),a=f&&f.aumCr!=null?f.aumCr:null;o.l.push({r:r,a:a,m:a!=null&&f?f.month:""});if(a!=null){o.aum+=a;o.n++;o.m[f.month||"?"]=1;var c=cm[r.cat]||(cm[r.cat]=[0,0]);c[0]+=a;c[1]++}});
  var hs=Object.keys(hm).map(function(k){return hm[k]}).sort(function(a,b){return b.aum-a.aum||a.k.localeCompare(b.k)}),tot=hs.reduce(function(s,h){return s+h.aum},0),n=hs.reduce(function(s,h){return s+h.n},0),ms={};
  hs.forEach(function(h){h.l.sort(function(a,b){return (b.a||0)-(a.a||0)});Object.keys(h.m).forEach(function(m){ms[m]=1});h.ms=Object.keys(h.m).join(", ")});
  var mk=function(m){return Date.parse("1 "+m)||0};
  return {A:A,la:la,lab:MON[+la.k.slice(5,7)-1]+" "+la.k.slice(0,4),mom:pv&&pv.aum>0?(la.aum/pv.aum-1)*100:null,avg:l3.length?l3.reduce(function(s,x){return s+x.flow},0)/l3.length:null,hs:hs,tot:tot,n:n,all:ps.length,ms:Object.keys(ms).sort(function(a,b){return mk(b)-mk(a)}),
    cats:Object.keys(cm).map(function(k){return [k,cm[k][0],cm[k][1]]}).sort(function(a,b){return b[1]-a[1]})}}
function aumLink(){var d=S.ind&&aumFacts();return SH.URL+"/industry-aum/"+(d?"?m="+d.lab.toLowerCase().replace(" ","-"):"")}   /* the month in the link makes WhatsApp fetch the new snapshot every month */
function aumBars(l,key,col,dec){var W=520,H=230,L=6,B=24,T=22,n=l.length,mx=Math.max.apply(null,l.map(function(x){return x[key]||0}).concat([1])),w=(W-L*2)/n,g="";l.forEach(function(x,i){var v=x[key],h=v>0?(H-B-T)*v/mx:0,cx=L+w*(i+.5);g+="<rect x=\""+(cx-w*.34).toFixed(1)+"\" y=\""+(H-B-h).toFixed(1)+"\" width=\""+(w*.68).toFixed(1)+"\" height=\""+h.toFixed(1)+"\" rx=\"3\" fill=\"var("+col+")\""+(i===n-1?"":" opacity=\".62\"")+"><title>"+monLabel(x.k)+": "+crFmt(v)+"</title></rect><text class=\"v\" x=\""+cx.toFixed(1)+"\" y=\""+(H-B-h-5).toFixed(1)+"\" text-anchor=\"middle\">"+(v==null?"":(v/1000).toFixed(1))+"</text><text x=\""+cx.toFixed(1)+"\" y=\""+(H-7)+"\" text-anchor=\"middle\">"+MON[+x.k.slice(5)-1]+"</text>"});return "<svg viewBox=\"0 0 "+W+" "+H+"\" role=\"img\" aria-label=\""+dec+"\">"+g+"</svg>"}
function renderAum(){
  var b=$("aumBox");if(!b||!S.ready)return;loadIndustry();if(S.ind==null||!S.rows.length)return;var d=aumFacts();if(!d){b.innerHTML="<div class=\"empty\">Industry figures could not be loaded. Please refresh the page.</div>";return}
  var cell=function(l,v,s,c){return "<div><small>"+l+"</small><b class=\""+(c||"")+"\">"+v+"</b><small>"+s+"</small></div>"},mx=d.hs[0]?d.hs[0].aum:1,A=d.A.slice(-12),op={};
  [].forEach.call(b.querySelectorAll(".aH[open]"),function(e){op[e.dataset.k]=1});
  put(b,"<div class=\"aT\">"+cell("Industry AUM",crFmt(d.la.aum),d.lab+", AMFI")+cell("Change in the month",d.mom==null?"\u2013":fmtPct(d.mom,1),"month-end AUM",d.mom>0?"pos":d.mom<0?"neg":"")+cell("Net inflow",d.la.flow==null?"\u2013":crFmt(d.la.flow),"in "+d.lab)+cell("Folios",d.la.fo?d.la.fo.toLocaleString("en-IN"):"\u2013",(d.la.sch?d.la.sch+" schemes, ":"")+"AMFI count")+"</div>"
   +"<div class=\"aC\"><div><h3>Month-end AUM</h3><small class=\"note\">\u20b9 thousand crore</small>"+aumBars(A,"aum","--bright","Month-end SIF industry AUM for the last "+A.length+" months")+"</div><div><h3>Net inflow each month</h3><small class=\"note\">\u20b9 thousand crore</small>"+aumBars(A.filter(function(x){return x.flow!=null}),"flow","--q3","Monthly net inflow into SIFs")+"</div></div>"
   +"<div class=\"aB\"><h3>AUM by fund house</h3><p class=\"lead\">From each fund house's own factsheet ("+(d.ms.join(" and ")||"month not known")+"). Tap a fund house to see its strategies.</p>"+(S.fs?d.hs.map(function(h,i){var top="<span class=\"r\">"+(h.n?i+1:"\u2013")+"</span><span class=\"fmg\">"+lg(h.r)+"</span><b>"+esc(h.k)+"<small>"+h.l.length+(h.l.length===1?" strategy":" strategies")+(h.n&&h.n<h.l.length?", "+h.n+" printed":"")+(h.ms?" \u00b7 "+esc(h.ms):"")+"</small></b><span class=\"hbar\"><i style=\"width:"+(h.aum/mx*100).toFixed(1)+"%\"></i></span><span class=\"n\">"+(h.n?crFmt(h.aum):"Not printed")+"</span><span class=\"n pc\">"+(h.n?(h.aum/d.tot*100).toFixed(1)+"%":"")+"</span><span class=\"m\">"+esc(h.ms)+"</span>";
       return "<details class=\"aH\" data-k=\""+esc(h.k)+"\""+(op[h.k]?" open":"")+"><summary>"+top+"<svg width=\"9\" height=\"15\" viewBox=\"0 0 9 15\" fill=\"none\" stroke=\"var(--bright)\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M1.5 1.5l6 6-6 6\"/></svg></summary><ul>"+h.l.map(function(x){return "<li><span>"+rwl(x.r,esc(gpCase(shNm(x.r))))+"</span><span>"+(x.a==null?"Not printed yet":crFmt(x.a))+"</span></li>"}).join("")+h.l.map(function(x){return x.r.sif}).filter(function(s,i,L){return s&&L.indexOf(s)===i}).map(function(s){return "<li><a class=\"brl\" href=\"/fund-houses/#"+brId(s)+"\" data-br=\""+brId(s)+"\">All about "+esc(brNm(s))+" \u203a</a></li>"}).join("")+"</ul></details>"}).join(""):"<div class=\"note\">Loading factsheet figures\u2026</div>")+"</div>"
   +"<div class=\"aB\"><h3>AUM by category</h3><div class=\"mix\" style=\"margin-top:10px\">"+d.cats.map(function(c){return "<div class=\"mixr\"><span>"+esc(c[0])+" ("+c[2]+")</span><span class=\"mixb\"><i style=\"width:"+(c[1]/d.cats[0][1]*100).toFixed(1)+"%\"></i></span><b>"+crFmt(c[1])+"</b></div>"}).join("")+"</div></div>"
   +"<p class=\"note\" style=\"margin-top:18px\">Industry AUM, net inflow, folios and scheme count come from the AMFI SIF Monthly Report. The fund house split adds up the fund AUM printed in the AMC factsheets: "+crFmt(d.tot)+" from "+d.n+" of "+d.all+" strategies. It will not match the AMFI total, because some factsheets are of an earlier month and some print no AUM. The share of each house is its share of the factsheet total, not of the AMFI total. "+esc(PFP)+"</p>")}
function aumRep(){var d=aumFacts(),f1=function(v){return "\u20b9"+Math.round(v).toLocaleString("en-IN")+" Cr"};return {lab:d.lab,stamp:shStamp(),url:SH.URL+"/industry-aum",k4:[["Industry AUM",f1(d.la.aum),d.lab+", AMFI"],["Change in the month",shP(d.mom),"month-end AUM",shCol(d.mom)],["Net inflow",d.la.flow==null?"\u2013":f1(d.la.flow),"in "+d.lab],["Folios",d.la.fo?d.la.fo.toLocaleString("en-IN"):"\u2013","AMFI count"]],
  aum:d.A.slice(-12).map(function(x){return [monLabel(x.k),x.aum]}),flow:d.A.slice(-12).filter(function(x){return x.flow!=null}).map(function(x){return [monLabel(x.k),x.flow]}),
  hs:d.hs.map(function(h){return {n:h.k,c:h.l.length,p:h.n,a:h.n?h.aum:null,s:h.n?h.aum/d.tot*100:null,m:h.ms}}),
  st:[].concat.apply([],d.hs.map(function(h){return h.l.map(function(x){return {n:gpCase(shNm(x.r)),h:h.k,c:x.r.cat,y:peerOf(x.r)||"\u2013",a:x.a,m:x.m}})})).sort(function(a,b){return (b.a||0)-(a.a||0)}),
  note:"The fund house split adds up the AUM printed in the AMC factsheets: "+f1(d.tot)+" from "+d.n+" of "+d.all+" strategies ("+d.ms.join(" and ")+"). It will not match the AMFI total, because some factsheets are of an earlier month and some print no AUM. Share is the share of this factsheet total."}}
var GPV={strat:"strats",house:"houses",aum:"aum"};
document.addEventListener("click",function(ev){
  var t=ev.target.closest("[data-gp]");if(t){shPrep();setTab(GPV[t.dataset.gp]);return}
  if(ev.target.closest("[data-pgx]")){setTab("boards");return}
  var br=ev.target.closest("a[data-br]");if(br){if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;ev.preventDefault();brGo(br.dataset.br);return}
  if(S.tab!=="strats"&&S.tab!=="houses")return;
  var th=ev.target.closest(".gpt th[data-gs]");if(th){var so=S.gp.sort[S.gp.k],k=th.dataset.gs;if(so.k===k)so.d=-so.d;else{so.k=k;so.d=(k==="cnt")?-1:1}gpRender();return}
  var g=ev.target.closest("[data-gid]");if(g)openDetail(g.dataset.gid)});
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&(S.tab==="strats"||S.tab==="houses"))setTab("boards")});
(function(){var t;window.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){if(S.tab==="strats")gpRender()},200)})})();
function gpShortName(x){return x.n.replace(/\s+Long[\s-]*Short(\s+(Fund|SIF))?$/i,"").replace(/\s+Fund$/i,"")}
function shDrawStrat(c,W,H,d){
  var x0=70,TW=W-140,y=214,gap=30,hw=(TW-gap)/2;
  shT(c,d.title,W/2,y,shH(48),SH.NAVY,"center");y+=60;
  c.font=shF(500,21);shWrap(c,d.sub,TW).slice(0,2).forEach(function(l){shT(c,l,W/2,y,shF(500,21),SH.MUT,"center");y+=28});y+=12;
  var cats=[],by={};d.list.forEach(function(x){if(!by[x.c]){by[x.c]=[];cats.push(x.c)}by[x.c].push(x)});
  var items=[];cats.forEach(function(ct){items.push({hd:ct+"  \u00b7  "+by[ct].length});by[ct].sort(function(a,b){return a.n.localeCompare(b.n)}).forEach(function(x){items.push(x)})});
  var half=Math.ceil(items.length/2);if(items[half-1]&&items[half-1].hd)half--;
  var rowsOnly=items.filter(function(it){return !it.hd}),hs17=0;rowsOnly.forEach(function(it){c.font=shF(600,17);hs17=Math.max(hs17,c.measureText(it.h).width)});hs17=Math.min(Math.ceil(hs17)+6,270);
  var npx=shUni(c,rowsOnly.map(gpShortName),hw-hs17-36,700,19,15);
  var cols=[items.slice(0,half),items.slice(half)],rh=Math.min(42,Math.floor((1235-y)/Math.max(cols[0].length,cols[1].length,1)));
  cols.forEach(function(col,ci){var x=x0+ci*(hw+gap),yy=y,k=0;
    col.forEach(function(it){
      if(it.hd){c.fillStyle=SH.TEAL;c.fillRect(x,yy,hw,rh);shT(c,it.hd,x+12,yy+rh/2-11,shF(800,20),"#fff");k=0}
      else{if(k++%2===0){c.fillStyle=SH.SOFT;c.fillRect(x,yy,hw,rh)}
        var f=shrFit(c,gpShortName(it),hw-hs17-36,700,npx,npx);shT(c,f[0],x+12,yy+rh/2-npx/2-1,shF(700,npx),SH.NAVY);
        var h2=shrFit(c,it.h,hs17,600,17,17);shT(c,h2[0],x+hw-12,yy+rh/2-8.5-1,shF(600,17),SH.MUT,"right")}
      c.strokeStyle="#e3e7ec";c.lineWidth=1;c.beginPath();c.moveTo(x,yy+rh);c.lineTo(x+hw,yy+rh);c.stroke();yy+=rh})});
  shSources(c,70,1285,[["Strategies","One row per strategy, "+S.plan+" Plan, Growth Option. NAV list: AMFI daily NAV"],["Fund house","As per SIF Radar records of each SIF brand. Listing is not a recommendation"],["Picture made on",shStamp()]],W-140)}
function shDrawHouses(c,W,H,d){
  var x0=70,TW=W-140,y=214;
  shT(c,d.title,W/2,y,shH(48),SH.NAVY,"center");y+=60;
  c.font=shF(500,21);shWrap(c,d.sub,TW).slice(0,2).forEach(function(l){shT(c,l,W/2,y,shF(500,21),SH.MUT,"center");y+=28});y+=12;
  var nw=50,cw=150,fw=TW-nw-cw-440,vx=[x0,x0+nw,x0+nw+fw,x0+nw+fw+cw,x0+TW],hh=46,GL="#d9dee5";
  c.fillStyle=SH.HEAD;c.fillRect(x0,y,TW,hh);var ty=y+hh/2-11;shT(c,"#",x0+nw/2,ty,shF(700,19),SH.MUT,"center");shT(c,"Fund house",vx[1]+14,ty,shF(700,19),SH.MUT);shT(c,"Strategies",vx[2]+cw/2,ty,shF(700,19),SH.MUT,"center");shT(c,"NFO",vx[3]+14,ty,shF(700,19),SH.MUT);
  var line=function(y0,h){c.strokeStyle=GL;c.lineWidth=1.5;vx.forEach(function(x){c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+h);c.stroke()});c.beginPath();c.moveTo(x0,y0+h);c.lineTo(x0+TW,y0+h);c.stroke()};line(y,hh);y+=hh;
  var rh=Math.min(54,Math.floor((1235-y)/Math.max(d.list.length,1))),hpx=shUni(c,d.list.map(function(o){return o.k}),fw-28,800,24,17),
    ntx=function(o){return o.nfo.length?o.nfo[0].st+(o.nfo.length>1?"  +"+(o.nfo.length-1):""):"\u2013"},npx2=shUni(c,d.list.map(ntx),440-26,700,20,15);
  d.list.forEach(function(o,i){if(i%2===1){c.fillStyle=SH.SOFT;c.fillRect(x0,y,TW,rh)}
    shT(c,String(i+1),x0+nw/2,y+rh/2-11,shF(700,19),SH.MUT,"center");
    var f=shrFit(c,o.k,fw-28,800,hpx,hpx);shT(c,f[0],vx[1]+14,y+rh/2-hpx/2-1,shF(800,hpx),SH.NAVY);
    shT(c,String(o.cnt),vx[2]+cw/2,y+rh/2-13,shF(800,25),SH.NAVY,"center");
    var nt=o.nfo.length?o.nfo[0].st+(o.nfo.length>1?"  +"+(o.nfo.length-1):""):"\u2013",nf=shrFit(c,nt,440-26,o.nfo.length?700:500,npx2,npx2);shT(c,nf[0],vx[3]+14,y+rh/2-npx2/2-1,shF(o.nfo.length?700:500,npx2),o.nfo.length?SH.TEAL:SH.MUT);
    line(y,rh);y+=rh});
  shSources(c,70,1285,[["Strategies","Live SIF strategies of the fund house, "+S.plan+" Plan, Growth Option"],["NFO","From the SIF Radar NFO list. Confirm dates on the fund house site"],["Picture made on",shStamp()]],W-140)}
function gpDef(k){var l=gpSorted(k),nd=shND(S.rows[0]||{}),file,title,draw,h2,path;
  if(k==="strat"){title=l.length+" live SIF strategies";file="SIF-Radar-live-SIF-strategies.jpg";h2="Live strategies by category";path="/live-strategies";draw=function(c,W,H){shDrawStrat(c,W,H,{title:title,sub:"Every live strategy, grouped by category, with its fund house. NAV date "+nd,list:l})}}
  else{l=l.slice().sort(function(a,b){return b.cnt-a.cnt||a.k.localeCompare(b.k)});title=l.length+" fund houses with a live SIF";file="SIF-Radar-SIF-fund-houses.jpg";h2="Fund houses with a SIF";path="/fund-houses";draw=function(c,W,H){shDrawHouses(c,W,H,{title:title,sub:"Fund houses ranked by number of live strategies, with any open or announced NFO. NAV date "+nd,list:l})}}
  return {file:file.replace(/\.jpg$/,""),img:1,draw:function(R,G,c){R.frameTop(G,"SIF Universe",h2);c.save();c.translate(0,-28);draw(c,1240,1754);c.restore();R.frameEnd(G,"Daily NAV, returns and risk of every SIF at",path)},short:function(){return {t:title,s:h2+", "+S.plan+" plan, NAV date "+nd,k:[]}}}}

/* ---------- load ---------- */
/* mode: 0 = normal (shows "Reading SIF Returns…"); 1 = silent (no status line, button stays on); 2 = silent and changes nothing on screen unless the fund data really changed (used for the automatic refresh, so the page never blinks) */
async function load(force,mode){
  mode=mode||0;
  if(!S.mcp){setStatus("The data link is not set yet. Add the Apps Script web app address in the DATA_URL line of the page.");return}
  if(!mode){$("refresh").disabled=true;if(S.ready)setStatus("Reading SIF Returns…");else setTimeout(function(){if(!S.ready)setStatus("Reading SIF Returns…")},2500)}
  try{
    if(force){try{await S.mcp.invalidate(SERVER,TOOL)}catch(e){}navCache={};if(mode<2){S.news=null;S.evid=null;benchData=null;S.monthly=null;S.fom=null;S.ind=null}}
    /* the slow tabs (tags, houses, scheme benchmarks) are read at the same time as the daily tab, so Home paints once instead of twice */
    var slowOK=false,slowP=(async function(){
      try{var sbr=await getVals(RET_ID,"'Scheme Benchmarks'!A1:H200");S.sbm={};for(var si=1;si<sbr.length;si++){var sr=sbr[si];if(sr&&sr[0])S.sbm[skey(sr[0])]=String(sr[4]||"").trim()}}catch(e){S.sbm=null}
      try{var hv=await getVals(RET_ID,"'SIF Houses'!A1:F200");var hm={};for(var hi=1;hi<hv.length;hi++){var hr=hv[hi];if(hr&&hr[0]&&hr[1]&&/^confirmed/i.test(hr[3]||""))hm[String(hr[0]).trim()]=[String(hr[1]).trim(),String(hr[2]||hr[1]).trim()]}if(Object.keys(hm).length)S.houses=hm}catch(e){}
      try{var tg=await getVals(RET_ID,"'Fund Tags'!A1:H400");S.tags={};
        for(var i=1;i<tg.length;i++){var t=tg[i];if(!t||!t[1])continue;var pv=(t[7]||t[3]||"").trim();if(pv&&!/^needs/i.test(pv))S.tags[skey(t[1])]=pv}}catch(e){}
      slowOK=true})();
    var nr=parseReturns(await getVals(RET_ID,"Returns!A1:W300")),nsig=JSON.stringify(nr);
    S.lastLoad=Date.now();
    if(mode===2&&S.sig===nsig&&S.rows.length)return;
    if(mode===2){S.news=null;S.evid=null;benchData=null;S.monthly=null;S.fom=null;S.ind=null}
    S.rows=nr;S.sig=nsig;syncSel();
    S.loadedAt=new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"});
    if(!S.ready){   /* read what this page needs before the first draw, at most 1.5 seconds */
      try{S.risk=parseRisk(await getVals(RET_ID,"Risk Metrics!A1:T300"))}catch(e){}
      var fp=S.tab==="fund"&&isFundPath(),need=[slowP,loadMonthly(),loadIndustry()];
      if(fp||/^(screen|short|houses|strats|aum)$/.test(S.tab))need.push(loadFs());if(fp||/^(screen|short)$/.test(S.tab))need.push(loadParams());if(/^(nfo|houses|strats)$/.test(S.tab))need.push(loadNfo());if(/^(nfo|news)$/.test(S.tab))need.push(loadNews());
      await capT(Promise.all(need.map(function(x){return Promise.resolve(x).catch(function(){})})),1500)}
    else await capT(slowP,1500);
    var pre=slowOK,first=!S.ready;S.ready=1;
    renderAll();if(!mode)setStatus("");loadIndustry();
    try{localStorage.setItem("sifdesk2",JSON.stringify({rows:S.rows,at:S.loadedAt,ts:Date.now()}))}catch(e){}
    try{var df=new URLSearchParams(location.search).get("f");if(df&&!S.deepDone){S.deepDone=1;var dr=S.rows.filter(function(x){return String(x.id)===df})[0];if(dr)openDetail(dr.id,false,true)}else fundBoot()}catch(e){}
    if(!first)try{S.risk=parseRisk(await getVals(RET_ID,"Risk Metrics!A1:T300"));if(S.tab==="screen")renderScreen();if(S.tab==="quart")renderPf();if(S.tab==="fund")fundSoon()}catch(e){}
    if(!first||!S.par||!Object.keys(S.par).length)loadParams();if(!first||!S.fs)loadFs().then(function(){if(S.tab==="boards")renderMine();if(S.tab==="aum")renderAum()});loadNfo().then(function(){nfoNav();renderNfoHome();if(S.tab==="nfo")renderNfo()});
    try{await slowP;if(!pre)renderAll()}catch(e){}
    loadIndustry();loadMonthly();loadNews();
  }catch(e){if(!mode)setStatus(errMsg(e));if(!S.ready){S.ready=1;renderAll()}}
  $("refresh").disabled=false;
  requestAnimationFrame(function(){document.documentElement.classList.remove("ld")});
  staleBanner();
}
/* amber notice when 2 or more trading days have passed without a new NAV. The NAV of a day is published early next morning, so one waiting day is normal. Weekends and the NSE holidays in data/holidays.json do not count; the list is read only when a day looks missing. */
function tdMissed(nav,today,H){var n=0,t=Date.parse(nav+"T00:00:00Z")+864e5,e=Date.parse(today+"T00:00:00Z");for(;t<e&&n<30;t+=864e5){var w=new Date(t).getUTCDay();if(w&&w<6&&(H||[]).indexOf(new Date(t).toISOString().slice(0,10))<0)n++}return n}
async function staleBanner(){try{var nd="";(S.rows||[]).forEach(function(r){var d=pd(r.navDate),k=d?d.toISOString().slice(0,10):"";if(k>nd)nd=k});if(!nd)return;
  var td=gpToday(),late=tdMissed(nd,td)>=2,b=$("staleBar");
  if(late){if(!S.hol)S.hol=await fetch(BASE+"/data/holidays.json").then(function(r){return r.ok?r.json():{}}).then(function(j){return j.days||[]}).catch(function(){return []});late=tdMissed(nd,td,S.hol)>=2;b=$("staleBar")}
  if(!late){if(b)b.remove();return}
  if(!b){b=document.createElement("div");b.id="staleBar";b.setAttribute("role","status");var mn=q1("main");mn.parentNode.insertBefore(b,mn)}
  b.textContent="Data delayed: the latest NAV shown is for "+fdate(nd)+". We are checking the daily update; figures may be out of date."}catch(e){}}
function bind(){
  (function(){var n=$("bnav");if(n)n.addEventListener("click",function(ev){var b=ev.target.closest("button[data-t]");if(b)setTab(b.dataset.t)});var bc=$("bnCmpN");if(bc)bc.textContent=S.short&&S.short.length||""})();
  (function(){var t=$("tick");if(t)t.addEventListener("click",function(){var on=t.classList.toggle("pz");t.setAttribute("aria-pressed",on?"true":"false");t.title=on?"Tap to scroll again":"Tap to pause"});if(t){t.setAttribute("role","button");t.setAttribute("aria-pressed","false");t.title="Tap to pause"}})();
  foldLeads(["v-quart","v-screen","v-news"]);leadSync();window.addEventListener("resize",leadSync);window.addEventListener("orientationchange",leadSync);
  hdrPlace();window.addEventListener("resize",hdrPlace);window.addEventListener("orientationchange",hdrPlace);
  function pr(a,b,on){a.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-pressed",on?"false":"true")}
  $("bPeriods").onclick=function(ev){var b=ev.target.closest("[data-bp]");if(!b)return;S.bp=+b.dataset.bp;renderBoards()};
  pr($("pReg"),$("pDir"),S.plan!=="Direct");
  function setPlan(p){if(S.plan===p)return;try{track("plan","to-"+p)}catch(e){}S.plan=p;S.fom=null;try{localStorage.setItem("sifPlan",p)}catch(e){}try{window.dispatchEvent(new CustomEvent("sifplan",{detail:p}))}catch(e){}pr($("pReg"),$("pDir"),p==="Regular");syncSel();renderAll();try{svSync();cmpSync()}catch(e){}
    if(S.tab==="fund"&&S.detId){var n=inPlan(S.detId);if(n!==S.detId)renderFund(n)}}
  $("pReg").onclick=function(){setPlan("Regular")};
  $("pDir").onclick=function(){setPlan("Direct")};
  $("refresh").onclick=function(){load(true)};
  $("sfOpen").onclick=function(){if(document.documentElement.classList.contains("mm"))sfSheet(true);else{var o=$("sflt").classList.toggle("wide");this.setAttribute("aria-expanded",o?"true":"false")}};$("s2Go").onclick=s2Apply;$("s2Sort").onchange=function(){var k=this.value;S.sortPick=1;S.sort={k:k,d:(k==="name"||k==="vol")?1:-1};renderScreen()};$("sfDone").onclick=$("sfShow").onclick=$("sfBack").onclick=function(){sfSheet(false)};$("sfClr2").onclick=function(){$("sfClear").click()};
  $("menuBtn").onclick=function(ev){ev.stopPropagation();menuOpen(!$("tabs").classList.contains("open"))};
  document.addEventListener("click",function(ev){var n=$("tabs");if(n&&n.classList.contains("open")&&!ev.target.closest("#tabs,#menuBtn"))menuOpen(false)});
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape"){if($("sflt").classList.contains("on")){sfSheet(false);$("sfOpen").focus()}else if($("tabs").classList.contains("open")){menuOpen(false);$("menuBtn").focus()}}});
  window.addEventListener("resize",function(){if(!document.documentElement.classList.contains("mm"))menuOpen(false)});
  $("tabs").onclick=function(ev){var b=ev.target.closest("button");if(!b)return;
    if(b.classList.contains("ngb")){ngToggle(b.parentNode);return}
    if(b.dataset.legal){ngClose();menuOpen(false);return}
    if(b.dataset.href){location.href=BASE+b.dataset.href;return}
    if(b.dataset.t&&b.dataset.jump){goTo(b.dataset.t,b.dataset.jump);return}
    if(b.dataset.t)setTab(b.dataset.t)};
  document.addEventListener("click",function(ev){if(!ev.target.closest("#tabs"))ngClose();var j=ev.target.closest("[data-jump]");if(j&&!j.closest("#tabs"))goTo(j.dataset.t||"boards",j.dataset.jump)});
  window.addEventListener("resize",function(){if(!document.documentElement.classList.contains("mm"))ngClose()});window.addEventListener("scroll",function(){if(!document.documentElement.classList.contains("mm"))ngClose()},{passive:true});
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape")ngClose()});
  [].forEach.call(qa("#tabs .ng"),function(g){g.addEventListener("mouseenter",function(){if(window.matchMedia("(hover:hover)").matches&&!document.documentElement.classList.contains("mm"))ngOpen(g)});g.addEventListener("mouseleave",function(){g.dataset.click="";if(window.matchMedia("(hover:hover)").matches)ngClose()})});
  $("qPeriods").onclick=function(ev){var b=ev.target.closest("button");if(b){S.qp=+b.dataset.p;renderQuart()}};
  $("fCat").onchange=function(){S.fCat=this.value;renderScreen()};
  $("sflt").addEventListener("change",function(ev){var e=ev.target;if(e.dataset&&e.dataset.f){S.f=S.f||{};S.f[e.dataset.f]=e.value;renderScreen()}});
  $("sfClear").onclick=function(){S.sortPick=0;S.scTab="all";[].forEach.call($("sfTabs").children,function(b){b.setAttribute("aria-selected",b.dataset.st==="all"?"true":"false")});S.sort={k:"r3",d:-1};S.f={};S.fCat="";S.fQ="";S.rg={};S.rgOn={};renderSfPanes();$("fQ").value="";$("topq").value="";$("fCat").value="";[].forEach.call(qa("#sflt select[data-f]"),function(e){e.value=""});renderScreen()};
  /* deep search (16 Dec 2026): funds first, then fund houses, then news. Filters while typing. A tap goes straight to that fund, fund house list or news item. Enter shows every fund match in the Screener. */
  (function(){
    var inp=$("topq"),box=document.createElement("div"),items=[],act=-1;
    box.id="dsr";box.className="dsr";box.setAttribute("role","listbox");box.hidden=true;inp.parentNode.appendChild(box);
    inp.setAttribute("role","combobox");inp.setAttribute("aria-expanded","false");inp.setAttribute("aria-controls","dsr");
    var T=function(x){return newsNorm(x)};
    function words(q){return T(q).trim().split(/\s+/).filter(Boolean)}
    function hit(hay,ws){for(var i=0;i<ws.length;i++)if(hay.indexOf(ws[i])<0)return false;return true}
    /* pages and sections of the site, searchable by name or topic */
    var PAGES=[["Home","boards","Saved funds, top and bottom funds by category, industry AUM and latest news","home saved funds top bottom category industry aum assets"],
      ["Performance","quart","Month-by-month ranking of every SIF within its category","ranking month by month quartile top 25% bottom 25% category rank"],
      ["Consistency Ranking","quart","Gold, Silver and C1 to C4 badges: which funds stay in the top group month after month","consistency ranking gold silver badge c1 c2 c3 c4 steady"],
      ["Screener","screen","Filter every SIF by category, fund house, rank, consistency, return and fall","screener filter table sort columns"],
      ["Find My SIF","find","Answer seven questions and see matching funds","find my sif match questions"],
      ["What if","whatif","See what a past start date would have felt like","what if past start date sip lumpsum"],
      ["Fall Cushion","cush","How much each fund fell when the market fell","fall cushion downside market fall"],
      ["\u20b910 lakh Pain Meter","pain","What \u20b910 lakh would have gone through since the fund's first NAV","pain meter 10 lakh worst dip drawdown"],
      ["Fund Personality","persona","One plain line on how each fund behaves","fund personality behaviour"],
      ["Compare funds","short","Put funds side by side","compare side by side shortlist"],
      ["Industry AUM","aum","Industry size, monthly inflow and the fund house split","industry aum inflow folios fund house wise market share size"],
      ["SIF News","news","Headlines and a monthly archive of SIF news","sif news headlines archive"],
      ["NFO","nfo","New fund offers open now and recently closed","nfo new fund offer launch subscription"],
      ["Feedback","feedback","Tell us what to improve","feedback contact suggestion report"]];
    function pages(ws){return PAGES.filter(function(x){return hit(T(x[0]+" "+x[3]),ws)}).sort(function(a,b){return (T(b[0]).indexOf(ws[0])===0)-(T(a[0]).indexOf(ws[0])===0)}).slice(0,4)}
    function run(q){
      var ws=words(q),out={f:[],h:[],n:[],p:[],nAll:0,fAll:0};if(!ws.length)return out;
      var seenName={};
      peers().forEach(function(r){
        var hs=houseOf(r),nm=T(shortName(r.name)),hz=T(r.sif+" "+(hs?hs.full+" "+hs.short:"")),ct=T(r.cat||"");
        var fsx=fsOf(r),ft=fsx?T((fsx.bm||"")+" "+(fsx.mgr||"")+" "+(fsx.band||"")+" "+(fsx.top||[]).map(function(t){return t[0]}).join(" ")):"";
        if(!hit(nm+" "+hz+" "+ct+" "+ft,ws))return;
        var sc=hit(nm,ws)?(nm.indexOf(ws[0])===0?100:nm.indexOf(" "+ws[0])>=0?80:60):hit(hz,ws)?40:hit(nm+" "+hz+" "+ct,ws)?20:10;
        var hd=holdOf(r,ws);if(hd&&sc<40)sc=10;
        out.f.push({r:r,sc:sc,nm:nm,hd:hd,w:hd?hd[1]:-1})});
      out.nf=nfoAll().filter(function(n){return nfoState(n)!=="live"&&hit(T(n.name+" "+(n.house||"")+" "+n.brand+" nfo new fund offer"),ws)}).slice(0,4);
      out.p=pages(ws);
      out.f.sort(function(a,b){return b.sc-a.sc||b.w-a.w||a.nm.localeCompare(b.nm)});out.fAll=out.f.length;out.f=out.f.slice(0,6);
      var hm={};peers().forEach(function(r){var hs=houseOf(r),k=hs?hs.short:"Other";var o=hm[k]||(hm[k]={k:k,full:hs?hs.full:"Other",n:0,b:""});o.n++;if(o.b.indexOf(r.sif)<0)o.b+=" "+r.sif});
      Object.keys(hm).forEach(function(k){var o=hm[k];if(hit(T(o.k+" "+o.full+o.b),ws))out.h.push(o)});
      out.h.sort(function(a,b){return b.n-a.n}).splice(3);
      if(S.news){var all=S.news.filter(function(n,i){return hit(newsHay(n),ws)});out.nAll=all.length;out.n=all.slice(0,5)}
      return out}
    function g(t){return '<div class="dg" role="presentation">'+t+'</div>'}
    function draw(){
      var q=inp.value.trim();items=[];act=-1;
      if(q.length<1){box.hidden=true;inp.setAttribute("aria-expanded","false");return}
      var o=run(q),h="";
      if(!o.f.length)h+=g("Funds")+'<div class="dn">No fund matches</div>';
      if(o.f.length){h+=g("Funds");o.f.forEach(function(x){var r=x.r,q=latestQ(r),cb=cBadge(consOf(r));items.push({t:"f",id:r.id});h+='<div class="dfw"><button type="button" class="di" role="option" data-i="'+(items.length-1)+'"><span class="dtop"><b>'+lg(r)+esc(gpCase(shNm(r)))+amcTag(r)+'</b><span class="dbd">'+(q?'<span class="dk">Rank</span><span class="qb" data-q="'+q.q+'">'+QW[q.q]+'</span>':'')+(cb?'<span class="dk">Consistency</span>'+cb:'')+'</span></span>'+(x.hd?holdTag(x.hd,r):'')+'</button>'+starH(r.id)+'</div>'});
        if(o.fAll>o.f.length){items.push({t:"fa",q:q});h+='<button type="button" class="di more" role="option" data-i="'+(items.length-1)+'">See all '+o.fAll+' matching funds</button>'}}
      if(o.nf&&o.nf.length){h+=g("New fund offers");o.nf.forEach(function(n){var st=nfoState(n);items.push({t:"nf"});h+='<button type="button" class="di" role="option" data-i="'+(items.length-1)+'"><span class="dtop"><b>'+esc(n.name)+'</b><span class="dbd">'+nfoChip(st)+'</span></span><span>'+esc((n.house||"")+(n.closes?" · "+(st==="open"?"closes ":"closed ")+fdate(n.closes):""))+'</span></button>'})}
      if(!o.h.length)h+=g("Fund houses")+'<div class="dn">No fund house matches</div>';
      if(o.h.length){h+=g("Fund houses");o.h.forEach(function(x){items.push({t:"h",k:x.k});h+='<button type="button" class="di" role="option" data-i="'+(items.length-1)+'"><b>'+esc(x.k)+'</b><span>'+esc(x.full)+" · "+x.n+" fund"+(x.n===1?"":"s")+'</span></button>'})}
      if(S.news==null){h+=g("News")+'<div class="dn">Loading news…</div>';if(S.mcp)loadNews().then(function(){if(inp.value.trim()===q)draw()},function(){})}
      else if(o.n.length){h+=g("News");o.n.forEach(function(n){items.push({t:"n",n:n});h+='<button type="button" class="di" role="option" data-i="'+(items.length-1)+'"><b>'+esc(n.h)+'</b><span>'+esc(fdate(ndate(n)))+'</span></button>'});
        if(o.nAll>o.n.length){items.push({t:"na",q:q});h+='<button type="button" class="di more" role="option" data-i="'+(items.length-1)+'">See all '+o.nAll+' matching headlines</button>'}}
      else h+=g("News")+'<div class="dn">No news matches</div>';
      if(o.p&&o.p.length){h+=g("Website content");o.p.forEach(function(x){items.push({t:"p",tab:x[1]});h+='<button type="button" class="di" role="option" data-i="'+(items.length-1)+'"><b>'+esc(x[0])+'</b><span>'+esc(x[2])+'</span></button>'})}
      if(!items.length&&S.news!=null)h+='<div class="dn">Nothing matches all of these words. Try fewer or shorter words.</div>';
      box.innerHTML=h;box.hidden=false;inp.setAttribute("aria-expanded","true")}
    function close(){box.hidden=true;inp.setAttribute("aria-expanded","false")}
    function go(it){
      close();inp.blur();
      if(it.t==="f"){if(S.tab==="boards"||true){openDetail(it.id)}}
      else if(it.t==="fa"){S.sortPick=0;S.fQ=T(it.q);$("fQ").value=it.q;S.f={};S.fCat="";setTab("screen");renderScreen()}
      else if(it.t==="h"){S.fQ="";$("fQ").value="";S.fCat="";S.scTab="all";S.f={house:it.k};var hs=$("fHouse");if(hs)hs.value=it.k;setTab("screen");renderScreen();var h=$("fHouse");if(h)h.value=it.k}
      else if(it.t==="n"){var n=it.n;S.nf={y:n.d.slice(0,4),m:n.d.slice(5,7),q:"",lim:50};setTab("news");renderNews();
        setTimeout(function(){var ds=qa("#nfOut details.nws");for(var i=0;i<ds.length;i++){var h3=ds[i].querySelector("h3");if(h3&&h3.textContent===n.h){ds[i].open=true;ds[i].scrollIntoView({block:"center"});break}}},120)}
      else if(it.t==="p"){setTab(it.tab);window.scrollTo(0,0)}
      else if(it.t==="nf"){setTab("nfo");window.scrollTo(0,0)}
      else if(it.t==="na"){S.nf={y:S.nf&&S.nf.y,m:S.nf&&S.nf.m,q:it.q,lim:50};setTab("news");renderNews()}}
    inp.addEventListener("input",function(){draw()});
    inp.addEventListener("focus",function(){if(S.news==null&&S.mcp)loadNews().catch(function(){});if(inp.value.trim())draw()});
    inp.addEventListener("keydown",function(e){
      var bs=box.querySelectorAll(".di");
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(!bs.length)return;e.preventDefault();act=(act+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;[].forEach.call(bs,function(b,i){b.classList.toggle("on",i===act)});bs[act].scrollIntoView({block:"nearest"})}
      else if(e.key==="Enter"){e.preventDefault();if(act>=0&&items[act])go(items[act]);else if(inp.value.trim())go({t:S.tab==="news"?"na":"fa",q:inp.value.trim()})}
      else if(e.key==="Escape"){close()}});
    box.addEventListener("mousedown",function(e){e.preventDefault()});
    box.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".di");if(b)go(items[+b.dataset.i])});
    document.addEventListener("click",function(e){if(!box.hidden&&!inp.parentNode.contains(e.target))close()});
  })();
  $("logo").onclick=function(ev){ev.preventDefault();setTab("boards")};
  /* Glossary: letter buttons and links to one word (/sif-glossary/#risk-band). No history entry, so Back still leaves the page. */
  (function(){
    function go(id,add){var e=/^[a-z0-9-]+$/.test(id)&&document.getElementById(id);if(!e||!e.closest("#v-fund"))return false;var hd=document.querySelector("header"),p=hd?getComputedStyle(hd).position:"",o=Math.max(p==="sticky"||p==="fixed"?hd.offsetHeight:0,64);window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-o-14);if(add)try{history.replaceState(history.state,"","#"+id)}catch(x){}return true}
    document.addEventListener("click",function(ev){var a=ev.target.closest(".glz a");if(a&&go(a.getAttribute("href").slice(1),1))ev.preventDefault()});
    if(document.querySelector(".glz")&&location.hash.length>1)setTimeout(function(){go(location.hash.slice(1))},300);
  })();
  /* Expense ratio page: tap a heading to sort every category table (blank values stay last); the Q and C tags follow the plan switch */
  (function(){
    function tg(){[].forEach.call(document.querySelectorAll(".ertg"),function(e){e.hidden=e.dataset.p!==S.plan})}
    tg();window.addEventListener("sifplan",tg);
    document.addEventListener("click",function(ev){var b=ev.target.closest(".ers th[data-ek] button");if(!b)return;
      var th=b.parentNode,k=+th.dataset.ek,d=th.getAttribute("aria-sort")==="ascending"?-1:1,top=th.getBoundingClientRect().top;
      [].forEach.call(document.querySelectorAll(".ers table"),function(t){
        [].forEach.call(t.querySelectorAll("th"),function(h){h.setAttribute("aria-sort",+h.dataset.ek===k?(d>0?"ascending":"descending"):"none")});
        var nm=function(r){return r.cells[0].querySelector("a").textContent.toLowerCase()},B=t.tBodies[0];
        [].slice.call(B.rows).sort(function(x,y){var n=nm(x)<nm(y)?-1:1;if(!k)return n*d;var a=parseFloat(x.cells[k].textContent),c=parseFloat(y.cells[k].textContent);if(isNaN(a)||isNaN(c))return isNaN(a)&&isNaN(c)?n:isNaN(a)?1:-1;return (a-c)*d||n}).forEach(function(r){B.appendChild(r)})});
      window.scrollBy(0,th.getBoundingClientRect().top-top)});
  })();
  document.addEventListener("click",function(ev){var a=ev.target.closest("[data-href]");if(a){location.href=BASE+a.dataset.href;return}var g=ev.target.closest("[data-go]");if(!g)return;if(g.tagName==="A"){if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;ev.preventDefault()}setTab(g.dataset.go)});
  $("pfx").addEventListener("change",function(ev){var k=ev.target.dataset&&ev.target.dataset.pf;if(!k)return;S.pf[k]=ev.target.value;S.pf.all=0;renderPf()});
  $("pfx").addEventListener("click",function(ev){var t=ev.target,b=t.closest("[data-pp]"),P=S.pf;if(!P)return;if(b){P.per=b.dataset.pp;renderPf();var n=q1('#pfPer [data-pp="'+P.per+'"]');if(n)n.focus({preventScroll:true});return}
    var hd=t.closest("[data-pfd]");if(hd||t.closest("#pfDir")){if(hd&&hd.dataset.pfd!==P.per){P.per=hd.dataset.pfd;P.d=-1}else P.d=-P.d;renderPf();if(hd){var y=q1('#pfList [data-pfd="'+P.per+'"]');if(y)y.focus({preventScroll:true})}return}
    if(t.closest("#pfReset")){P.cat=P.sty=P.con=P.vol="";P.all=0;renderPf();q1('#pfx [data-pf="cat"]').focus({preventScroll:true});return}
    if(t.closest("[data-pfall]")){P.all=!P.all;renderPf()}});
  $("lead").addEventListener("click",function(ev){var b=ev.target.closest("[data-ls]");if(b){S.ldSort=b.dataset.ls;renderLeader();return}if(ev.target.closest("[data-lall]")){S.ldAll=!S.ldAll;renderLeader();return}var o=ev.target.closest("[data-open]");if(o)openDetail(o.dataset.open)});
  $("fQ").oninput=function(){S.fQ=this.value.trim().toLowerCase();S.sortPick=0;renderScreen()};
  $("sfTabs").onclick=function(ev){var b=ev.target.closest("[data-st]");if(b)sfTab(b.dataset.st)};
  $("sflt").addEventListener("change",function(ev){var e=ev.target;
    if(e.dataset.rgk){var k=e.dataset.rgk;S.rgOn[k]=e.checked;if(!e.checked)delete S.rg[k];renderSfPanes();renderScreen();return}
    if(e.dataset.quick){var kv=e.dataset.quick.split(":");S.f=S.f||{};S.f[kv[0]]=e.checked?kv[1]:"";var sl=q1("#sflt select[data-f="+kv[0]+"]");if(sl)sl.value=S.f[kv[0]];renderScreen()}});
  $("sflt").addEventListener("input",function(ev){var e=ev.target;if(e.dataset.rgi==null)return;var c=e.closest(".rgc"),k=c.dataset.k,ex=rgExt(k),ins=c.querySelectorAll("input[type=range]"),a=+ins[0].value,b=+ins[1].value;
    if(a>b){if(e.dataset.rgi==="0"){a=b;ins[0].value=a}else{b=a;ins[1].value=b}}
    var span=(ex.hi-ex.lo)||1,tr=c.querySelector(".rgt i");tr.style.left=((a-ex.lo)/span*100)+"%";tr.style.width=((b-a)/span*100)+"%";
    c.querySelector("[data-o=\"0\"]").textContent=rgFmt(k,a,ex);c.querySelector("[data-o=\"1\"]").textContent=rgFmt(k,b,ex);
    if(a<=ex.lo+1e-9&&b>=ex.hi-1e-9)delete S.rg[k];else S.rg[k]=[a,b];renderScreen()});
  $("sflt").addEventListener("click",function(ev){var x=ev.target.closest("[data-rgx]");if(x){var k=x.dataset.rgx;S.rgOn[k]=false;delete S.rg[k];renderSfPanes();renderScreen()}});
  $("tbl").onclick=function(ev){
    var sb=ev.target.closest("[data-star]");if(sb){var on=svToggle(sb.dataset.star);sb.classList.toggle("on",on);sb.setAttribute("aria-pressed",on?"true":"false");return}
    var th=ev.target.closest("th");
    if(th&&th.dataset.k){var k=th.dataset.k;S.sortPick=1;S.sort=S.sort.k===k?{k:k,d:-S.sort.d}:{k:k,d:k==="name"?1:(k==="dd"||k==="worst"||k==="vol"||k==="psd"||k==="pdd")?1:-1};renderScreen();return}
    var cb=ev.target.closest("[data-cmp]");if(cb){cmpToggle(cb.dataset.cmp);return}
    var tr=ev.target.closest("tr[data-id]");if(tr)openDetail(tr.dataset.id);
  };
  $("monthly").onclick=function(ev){var th=ev.target.closest("th[data-mk]");if(th){var k=th.dataset.mk,m=S.mSort||(S.mSort={k:null,d:-1});if(m.k===k)m.d=-m.d;else{m.k=k;m.d=k==="name"?1:-1}renderMonthly();return}var cb=ev.target.closest("[data-cmp]");if(cb){cmpToggle(cb.dataset.cmp);return}var tr=ev.target.closest("tr[data-id]");if(tr)openDetail(tr.dataset.id)};
  $("boards").onclick=function(ev){var t=ev.target.closest("[data-bx]");if(t){S.bx=S.bx||{};var k=t.dataset.bx;S.bx[k]=!S.bx[k];renderBoards();return}var b=ev.target.closest(".row");if(b&&b.dataset.id)openDetail(b.dataset.id)};
  $("bells").onclick=function(ev){var c=ev.target.closest("circle");if(c){var r=S.rows.find(function(x){return x.id===c.dataset.id});if(r)$("bellTip").textContent=shortName(r.name)+" · "+PERIODS[S.qp][0]+" "+fmtPct(r.ret[S.qp])}};
  $("nfoList").addEventListener("click",function(ev){var c=ev.target.closest("[data-id]");if(c)openDetail(c.dataset.id)});
  $("mine").addEventListener("click",function(ev){var mm=ev.target.closest("[data-mm]");if(mm){S.mineAll=!S.mineAll;renderMine();return}var x=ev.target.closest("[data-rm]");if(x){ev.stopPropagation();var a=svGet(),i=a.indexOf(x.dataset.rm);if(i>=0){a.splice(i,1);svSet(a)}renderMine();return}var c=ev.target.closest("[data-id]");if(c)openDetail(c.dataset.id)});
  $("mine").addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){var c=ev.target.closest("[data-rm]");if(c){ev.preventDefault();c.click()}}});
  (function(){var t=$("toTop"),on=false;window.addEventListener("scroll",function(){var n=window.scrollY>700;if(n!==on){on=n;t.classList.toggle("show",n)}},{passive:true});t.onclick=function(){window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}})();
  $("topland").onclick=function(ev){var b=ev.target.closest(".fmr[data-id]");if(b)openDetail(b.dataset.id)};
}
bind();bindX();
(function(){var t=routeTab();chatInit();if(!t){try{history.replaceState({},"",BASE+"/")}catch(e){}t="boards"}S.vf=t==="fund"?location.pathname:null;setTab(t,true);if(S.rows.length)fundBoot();
  try{history.scrollRestoration="manual"}catch(e){}
  window.addEventListener("popstate",function(ev){var y=ev.state&&ev.state.y||0,k=routeTab()||"boards";
    if(k==="fund"&&isFundPath()){var r=fundByPath(location.pathname);if(r)openDetail(r.id,true);else location.reload()}
    else if(k==="fund"){if(S.vf!==location.pathname){location.reload();return}setTab("fund",true)}
    else setTab(k,true);
    window.scrollTo(0,y);setTimeout(function(){window.scrollTo(0,y)},80)})})();
(function(){
  var btn=document.getElementById("themeBtn");if(!btn)return;
  function isDark(){return document.documentElement.getAttribute("data-theme")==="dark"}
  function label(){var d=isDark();btn.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode");var t=btn.querySelector(".thm-t");if(t)t.textContent=d?"Light":"Dark";var m=q1('meta[name="theme-color"]');if(m)m.setAttribute("content",d?"#0a1616":"#ffffff")}
  btn.addEventListener("click",function(){var n=isDark()?"light":"dark";document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("sifTheme",n)}catch(e){}label()});
  label();
})();
(function(){
  /* app features: installable, saved copy for offline, offline notice, "/" opens search */
  try{
    var l=document.createElement("link");l.rel="manifest";l.href=BASE+"/manifest.webmanifest";document.head.appendChild(l);
    var ai=document.createElement("link");ai.rel="apple-touch-icon";ai.href=BASE+"/icons/apple-touch-icon.png";document.head.appendChild(ai);
    if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))
      window.addEventListener("load",function(){navigator.serviceWorker.register(BASE+"/sw.js",{scope:BASE+"/"}).catch(function(){})});
    /* the saved data is shown first; when the service worker later gets newer data it tells the page, and the page reads it again by itself (waits while a fund sheet is open) */
    if("serviceWorker" in navigator){var fT=null;navigator.serviceWorker.addEventListener("message",function(ev){
      if(!ev.data||ev.data.type!=="sif-data-fresh")return;clearTimeout(fT);
      (function go(n){fT=setTimeout(function(){var rb=$("refresh");if((S.tab==="fund"||rb&&rb.disabled)&&n<8)return go(n+1);var u=String(ev.data.url||"");if(/news\.json/.test(u)){if(!S.newsBusy){S.news=null;loadNews()}return}if(/parameters\.json/.test(u)){try{loadParams()}catch(e){}return}load(true,2)},n?4000:1500)})(0)})}
  }catch(e){}
  var bar=null;
  function ago(ms){var m=Math.round(ms/6e4);if(m<1)return "just now";if(m<60)return m+" min ago";var h=Math.round(m/60);if(h<24)return h+(h===1?" hour ago":" hours ago");var d=Math.round(h/24);return d+(d===1?" day ago":" days ago")}
  var offT=null;
  function offTxt(){var t="You are offline. Showing the last saved data.";try{if(document.documentElement.classList.contains("mm")){var c=JSON.parse(localStorage.getItem("sifdesk2")||"null");if(c&&c.ts)t="You are offline. Showing data saved "+ago(Date.now()-c.ts)+"."}}catch(e){}return t}
  function off(){if(bar)return;bar=document.createElement("div");bar.id="offBar";bar.setAttribute("role","status");bar.textContent=offTxt();document.body.appendChild(bar);offT=setInterval(function(){if(bar)bar.textContent=offTxt()},6e4)}
  function on(){if(bar){bar.remove();bar=null}if(offT){clearInterval(offT);offT=null}}
  window.addEventListener("offline",off);window.addEventListener("online",on);if(navigator.onLine===false)off();
  var dp=null,ib=document.getElementById("installBtn");
  /* phones: small "add to home screen" card on the 2nd visit, then on the 5th, 10th, 15th... A new visit starts after 30 minutes away. Never twice on one day, never inside the installed app, never again once installed. */
  var visits=0,isNew=false;try{var vn=Date.now(),vt=+localStorage.getItem("sifVisitT")||0;visits=+localStorage.getItem("sifVisits")||0;if(vn-vt>18e5||!visits){visits++;isNew=true;localStorage.setItem("sifVisits",String(visits))}localStorage.setItem("sifVisitT",String(vn));
    document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")try{localStorage.setItem("sifVisitT",String(Date.now()))}catch(e){}})}catch(e){}
  lvStart(isNew);setTimeout(fbUrl,2500);
  /* one general card per due visit: "add to home screen", "alerts" or "save a fund" (23 Dec 2026). They take turns (2 home, 5 alerts, 10 save, 15 home...). What is already done is skipped; the save card is only for people without a saved fund. Once SIF Radar is on the home screen only the alerts card is left, and once alerts are on only the home screen card. On an iPhone alerts need the home screen first. */
  function nudge(){try{
    if(!isNew||!(visits===2||(visits>0&&visits%5===0))||localStorage.getItem("sifInstDay")===new Date().toDateString())return "";
    var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),home=!localStorage.getItem("sifInstOk")&&!instApp(),
      bell=AL.on&&localStorage.getItem("sifAlOn")!=="1"&&alCan()&&Notification.permission!=="denied"&&(!ios||instApp());
    var L=[home?"home":"",bell?"bell":"",svGet().length?"":"save"],k=visits===2?0:visits/5;return L[k%3]||L[(k+1)%3]||L[(k+2)%3]}catch(e){return ""}}
  function instDue(){return !!nudge()}
  function instApp(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}
  function instBusy(){var a=document.activeElement,t=a&&a.tagName;return document.visibilityState!=="visible"||t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||getComputedStyle(document.body).overflow==="hidden"||[].some.call(document.querySelectorAll('[role="dialog"],[aria-modal="true"]'),function(e){return e.id!=="instCard"&&e.offsetHeight>0&&getComputedStyle(e).visibility!=="hidden"})}
  function instOk(){try{localStorage.setItem("sifInstOk","1")}catch(e){}var c=document.getElementById("instCard");if(c)c.remove()}
  function instShow(){try{
    if(!document.documentElement.classList.contains("mm")||CARD||ssGet("sifCard")||document.getElementById("instCard")||document.getElementById("blip")||!instDue())return true;
    if(instBusy()||document.getElementById("alBox"))return false;
    var nk=nudge(),bell=nk==="bell";cardUp();try{localStorage.setItem("sifInstDay",new Date().toDateString())}catch(e){}
    if(nk==="save")blip({k:"save",t:"Follow your favourite funds",s:"Tap the heart, up to 5 funds",go:saveGo});
    else if(bell)blip({k:"alerts",t:"Get important SIF updates",s:"Switch on alerts, 2 a week at most",go:alOpen});
    else blip(instIos()?{k:"home",t:"Get all features on iPhone",s:"Add SIF Radar to your home screen",go:instGo}:{k:"home",t:"Install SIF Radar as an app",s:"One tap, full screen, all features",go:instGo});return true;
  }catch(e){return true}}
  function instIos(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}
  function instGo(){if(dp){var p=dp;dp=null;p.prompt();return}if(!document.getElementById("instCard"))instCard()}
  /* the "Install" line inside the alerts box (Android phones, not yet installed) */
  document.addEventListener("click",function(ev){if(ev.target.closest&&ev.target.closest("[data-inst]")){alClose();instGo()}});
  function instCard(){
    var ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),inapp=/FBAN|FBAV|Instagram|LinkedInApp|WhatsApp|; wv\)/i.test(ua);
    var up='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
    var st=dp?null:inapp?["Open the menu here and choose <b>Open in "+(ios?"Safari":"Chrome")+"</b>.","There, "+(ios?"tap <b>Share</b> "+up+", then <b>Add to Home Screen</b>.":"tap the three dots, then <b>Add to Home screen</b>.")]
      :ios?["Tap <b>Share</b> "+up+". If you do not see it, tap the three dots first.","Scroll down and tap <b>Add to Home Screen</b>.","Tap <b>Add</b>."]
      :["Tap the three dots at the top right.","Tap <b>Add to Home screen</b> or <b>Install app</b>."];
    var c=document.createElement("div");c.id="instCard";c.className="instn";c.setAttribute("role","region");c.setAttribute("aria-label","Add SIF Radar to your home screen");
    c.innerHTML='<button type="button" class="instx" aria-label="Close">\u2715</button><div class="insth"><img src="'+BASE+'/icons/icon-192.png" alt="" width="40" height="40"><div><b>'+(ios?'Add SIF Radar to your home screen':'Install SIF Radar as an app')+'</b><span>'+(ios?'On an iPhone this is needed for alerts. ':'All features in one place, full screen. ')+'Opens in one tap. Nothing to download from a store.</span></div></div>'+(st?'<ol>'+st.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ol>':'')+'<div class="instb"><button type="button" class="btn" data-i="no">Later</button><button type="button" class="btn instgo" data-i="'+(dp?'go">Install':'ok">I have added it')+'</button></div>';
    document.body.appendChild(c);
    c.onclick=function(ev){var b=ev.target.closest("button");if(!b)return;if(b.dataset.i==="ok")return instOk();if(b.dataset.i==="go"&&dp){var p=dp;dp=null;p.prompt();p.userChoice.then(function(){c.remove()},function(){c.remove()});return}c.remove()}}
  /* once a month (23 Dec 2026): when a new month's ranks are out, returning visitors get one card that opens "Fund of the month". It takes the place of any other card on that visit, and stops 20 days after the ranks came out. */
  function monthCard(n){
    if(!isNew||visits<2)return false;
    lvEvents().then(function(ev){
      var e=ev.filter(function(x){return x.k==="rank"&&x.m}).sort(function(a,b){return a.m<b.m?1:-1})[0],age=e?(Date.parse(gpToday())-Date.parse(e.d))/864e5:99;
      if(!e||age>20||localStorage.getItem("sifMonth")===e.m)return cards(0,1);
      if(S.fom&&S.fom.key&&S.fom.key!==e.m)return cards(0,1);
      if(CARD||ssGet("sifCard")||document.getElementById("instCard"))return;
      if(instBusy()){if(n<6)setTimeout(function(){monthCard(n+1)},10000);return}
      var mn=NEWS_MON[+e.m.slice(5)-1];
      cardUp();try{localStorage.setItem("sifMonth",e.m)}catch(x){}
      blip({k:"month",t:mn+" ranks are out",s:"See the fund of the month",go:fomGo});
    }).catch(function(){cards(0,1)});
    return true;
  }
  /* compare tip (23 Dec 2026): after 3 different funds are opened in one sitting, offers to compare those of the same category. The list of opened funds lives only in this browser tab (or in the page's memory when the browser blocks storage) and is never sent. At most once in 7 days, and not for someone who already has funds in Compare. */
  var OP=null,TIP=0,CARD=false;
  function ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  function ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}
  function cardUp(){CARD=true;ssSet("sifCard","1")}
  S.cmpTip=function(r){
    var g=regRow(r);if(!OP){try{OP=JSON.parse(ssGet("sifOpened")||"[]")}catch(e){}if(!Array.isArray(OP))OP=[]}
    OP=OP.filter(function(x){return x!==g.id});OP.unshift(g.id);OP=OP.slice(0,12);ssSet("sifOpened",JSON.stringify(OP));
    clearTimeout(TIP);if(OP.length<3||S.short.length||CARD||ssGet("sifCard"))return;
    try{if(Date.now()-(+localStorage.getItem("sifCmpTip")||0)<6048e5)return}catch(e){}
    var same=OP.map(function(id){return S.rows.find(function(x){return x.id===id})}).filter(function(x){return x&&x.cat===g.cat}).slice(0,3);if(same.length<2)return;
    (function go(n){TIP=setTimeout(function(){
      if(S.tab!=="fund"||S.short.length||CARD||document.getElementById("instCard"))return;
      if(instBusy()||document.getElementById("blip")){if(n<6)go(n+1);return}
      cardUp();try{localStorage.setItem("sifCmpTip",String(Date.now()))}catch(e){}
      blip({k:"compare",t:"Compare these "+same.length+" funds?",s:g.cat+", side by side",go:function(){S.short=same.map(function(x){return inPlan(x.id)});saveShort();cmpSync();track("cmp","tip");setTab("short");window.scrollTo(0,0)}});
    },n?6000:4000)})(0);
  };
  /* opens Home at "Fund of the month"; waits until the list is ready so the page does not move afterwards */
  function fomGo(){if(S.tab!=="boards")setTab("boards");(function go(n){var t=$("topland");if((!t||!S.fom||!S.rows.length||!LV.done)&&n<30){setTimeout(function(){go(n+1)},150);return}if(t)setTimeout(function(){t.scrollIntoView({block:"start",behavior:"smooth"})},80)})(0)}
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;if(ib)ib.hidden=false;try{localStorage.removeItem("sifInstOk")}catch(x){}});
  window.addEventListener("appinstalled",function(){track("install","");dp=null;if(ib)ib.hidden=true;instOk()});
  /* wait until the person has had time to read; if something else is open, try again a little later, then leave it for the next due visit */
  function cards(n,now){if(instDue())setTimeout(function(){if(!instShow()&&n<6)cards(n+1)},now?0:10000)}
  setTimeout(function(){if(!monthCard(0))cards(0,1)},15000);
  if(ib)ib.addEventListener("click",function(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;ib.hidden=true})});
  document.addEventListener("keydown",function(e){
    if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;
    var t=e.target,tag=t&&t.tagName;if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable))return;
    var q=document.getElementById("topq");if(q){e.preventDefault();q.focus();q.select()}
  });
})();
(function(){
  function closeG(){var o=document.getElementById("gpop");if(o)o.remove()}
  function showG(el){
    var g=GL[el.dataset.g];if(!g)return;var had=document.getElementById("gpop");closeG();if(had&&had.dataset.k===el.dataset.g)return;
    var d=document.createElement("div");d.id="gpop";d.dataset.k=el.dataset.g;d.setAttribute("role","dialog");
    d.innerHTML="<b>"+esc(g[0])+"</b>"+(g[1]?"<i>Also called: "+esc(g[1])+"</i>":"")+esc(g[2]);document.body.appendChild(d);
    var r=el.getBoundingClientRect(),w=d.offsetWidth,l=Math.max(12,Math.min(r.left,window.innerWidth-w-12)),t=r.bottom+8;
    if(t+d.offsetHeight>window.innerHeight-8)t=Math.max(8,r.top-d.offsetHeight-8);
    d.style.left=l+"px";d.style.top=t+"px";
  }
  document.addEventListener("click",function(ev){
    var g=ev.target.closest&&ev.target.closest(".qm");
    if(g){ev.preventDefault();ev.stopPropagation();showG(g);return}
    if(!ev.target.closest("#gpop"))closeG();
    var sh=ev.target.closest&&ev.target.closest("a.shb");if(sh)track("share",sh.dataset.share||"");var wa=ev.target.closest&&ev.target.closest('a[href^="https://wa.me/"]:not(.shb)');if(wa)track("wa",S.tab);
    var id=ev.target.id;
    if(id==="bMore"){S.bAll=!S.bAll;renderBoards()}
    else if(id==="sfCols"){S.allCols=!S.allCols;renderScreen()}
  },true);
  document.addEventListener("keydown",function(ev){
    if(ev.key==="Escape")closeG();
    if((ev.key==="Enter"||ev.key===" ")&&ev.target.classList&&ev.target.classList.contains("qm")){ev.preventDefault();showG(ev.target)}
  });
  window.addEventListener("scroll",closeG,true);
})();
setTimeout(function(){try{track("plan",S.plan)}catch(e){}},1500);
try{var c=JSON.parse(localStorage.getItem("sifdesk2")||"null");if(c&&c.rows){S.rows=c.rows;S.sig=JSON.stringify(c.rows);S.loadedAt=c.at+" (saved)";syncSel();setTimeout(function(){if(!S.ready){S.ready=1;renderAll()}},700)}}catch(e){}   /* the saved copy is drawn only when the data files are slow or the phone is offline */
(async function(){
  try{S.mcp=window.claude?await window.claude.use("mcp"):null}catch(e){S.mcp=null}
  if(!S.mcp)S.mcp=makeShim();
  await load(false,S.sig?1:0);
})();
(function(){var y=window.scrollY||0,h=document.documentElement,tm,tq=document.getElementById("topq");if(tq){tq.addEventListener("focus",function(){h.classList.add("srch")});tq.addEventListener("blur",function(){setTimeout(function(){h.classList.remove("srch")},250)})}window.addEventListener("scroll",function(){var n=window.scrollY||0,d=n-y;if(Math.abs(d)<6)return;var end=n+window.innerHeight>=document.documentElement.scrollHeight-40;h.classList.toggle("fab-away",d>0&&n>200&&!end);if(d>0&&n>120)h.classList.add("hdr-up");else if(d<0||n<=120)h.classList.remove("hdr-up");y=n;clearTimeout(tm);tm=setTimeout(function(){h.classList.remove("fab-away")},1500)},{passive:true})})();
document.addEventListener("visibilitychange",function(){if(!document.hidden&&S.mcp&&S.loadedAt&&!$("refresh").disabled&&Date.now()-(S.lastLoad||0)>6e5)load(true,2)});
})();
