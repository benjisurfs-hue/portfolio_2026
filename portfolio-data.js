window.PORTFOLIO_DATA = {
  "projects": [
    {
      "id": "traverse",
      "label": "On the Traverse / AI-Assisted Ski Discovery",
      "title": "Helping skiers find the right mountain with AI",
      "role": "Product Designer & Developer",
      "summary": [
        "I designed and built an AI-assisted ski discovery platform, using feedback from 50+ preview users to refine search, comparison and filtering."
      ],
      "source": "https://benji.kim/traverse.html",
      "shape": "phone",
      "homePreview": {
        "kind": "video",
        "src": "./assets/portfolio/traverse/onthetraverse-walkthrough-v2.mp4",
        "poster": "./assets/portfolio/traverse/onthetraverse-walkthrough-v2-poster.jpg",
        "alt": "On the Traverse Explore, Details and Compare walkthrough",
        "autoplay": true
      },
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgContainer.png",
        "alt": "On the Traverse ski guide interface",
        "title": "",
        "caption": ""
      },
      "hero": {
        "kind": "video",
        "src": "./assets/portfolio/traverse/onthetraverse-walkthrough-v2.mp4",
        "poster": "./assets/portfolio/traverse/onthetraverse-walkthrough-v2-poster.jpg",
        "alt": "On the Traverse Explore, Details and Compare walkthrough",
        "title": "Helping skiers find the right mountain for their trip",
        "caption": ""
      },
      "previewCopy": [
        "Problem: Skiers struggle to find the right Northeast mountain because the best choice depends on the trip, not just size.",
        "Solution: I built a ski discovery tool that interprets requests and matches supported criteria to Google Sheet resort data. Feedback from 50+ preview users informed interaction changes."
      ],
      "sections": [
        {
          "slug": "opening",
          "title": "Overview",
          "headline": "Helping skiers find the right mountain for their trip",
          "meta": "Product Designer & Developer · On the Traverse · Launched winter 2026",
          "aliases": [
            "summary",
            "opening"
          ]
        },
        {
          "slug": "problem",
          "title": "1. Skiers choose mountains for different trips",
          "aliases": [
            "learning",
            "what-we-learned",
            "1.-problem-&-what-we-learned"
          ],
          "text": "The best mountain depends on the trip. Travel time, terrain, atmosphere and who’s coming can all change the answer. Skiers describe a day out in their own words. Translating that description into a set of filters adds work before they can even browse."
        },
        {
          "slug": "decision",
          "title": "2. Ground search in available resort data",
          "text": "AI interprets the skier’s request. Application rules check the criteria against the mountain catalog, choose eligible mountains and rank them. Search can answer only requests supported by data in my Google Sheet. Each result explains which attributes matched.",
          "workflow": [
            "Skier describes a trip",
            "AI identifies preferences",
            "Check criteria against catalog"
          ],
          "branches": [
            [
              "Supported",
              "Rank eligible mountains and explain each match."
            ],
            [
              "Unsupported criteria",
              "Explain that the data does not support the request and offer another way to explore."
            ]
          ],
          "aliases": [
            "2.-key-decision"
          ]
        },
        {
          "slug": "design",
          "title": "3. Rework comparison, sort and filters",
          "moments": [
            {
              "title": "Ask",
              "caption": "Illustrative Ask walkthrough: natural-language search is limited to supported Google Sheet data.",
              "images": [
                {
                  "src": "./assets/portfolio/traverse/onthetraverse-ask-ny.mp4",
                  "alt": "On the Traverse Ask search walkthrough in New York",
                  "width": 390,
                  "height": 844,
                  "kind": "video",
                  "poster": "./assets/portfolio/traverse/onthetraverse-ask-ny-poster.jpg",
                  "caption": "",
                  "autoplay": true
                }
              ]
            },
            {
              "title": "Explore",
              "caption": "Browse mountain facts alongside editorial notes about the experience.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/traverse-1.png",
                  "alt": "Browse mountain facts and editorial context.",
                  "width": 390,
                  "height": 800
                }
              ]
            },
            {
              "title": "Compare",
              "caption": "Resort comparison aligns the same terrain, access and trip details; preview feedback informed the rework.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/traverse-2.png",
                  "alt": "Align terrain, access, and trip details across selected mountains.",
                  "width": 390,
                  "height": 800
                }
              ]
            },
            {
              "title": "Details",
              "caption": "Look beyond the numbers to understand the mountain’s character and tradeoffs.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/traverse-3.png",
                  "alt": "Read the character and tradeoffs behind the numbers.",
                  "width": 390,
                  "height": 800
                }
              ]
            }
          ],
          "aliases": [
            "3.-design"
          ],
          "text": "Preview feedback and engagement data led me to rework resort comparison and how sort and filter work together."
        },
        {
          "slug": "outcome",
          "title": "4. Preview feedback informed changes",
          "aliases": [
            "reflection",
            "4.-outcome"
          ],
          "text": "50+ users tried a preview link. I tracked engagement, session time, scroll depth and clicks, and solicited feedback. This informed changes to resort comparison and how sorting and filtering work together.",
          "evaluation": [
            "Intent — Did the search understand the trip?",
            "Constraints — Did every match meet the supported requirements?",
            "Relevance — Would the skier consider these mountains?",
            "Recovery — Is there a useful next step when information is missing?"
          ],
          "tests": [
            "Ask skiers to explain why a mountain matched their request.",
            "Check whether they notice unsupported criteria and missing facts.",
            "Have them compare mountains and return to browsing without losing their place."
          ],
          "closing": "Traverse launched winter 2026. Preview testing informed interaction design; it did not validate recommendation accuracy. The evaluation questions and tests below are proposed next steps, not results."
        }
      ],
      "page": "traverse.html",
      "scanSummary": {
        "Problem": "The best Northeast ski area depends on the trip; translating travelers’ preferences into filters adds work.",
        "My role": "Designed and built the guide, structured resort data and built search, with editorial help.",
        "Biggest decision": "Use AI to interpret requests, then check only criteria supported by the Google Sheet. Preview feedback led me to rework comparison and sort/filter interaction.",
        "Result": "50+ users tried a preview link. Engagement, session time, scroll depth, clicks and solicited feedback informed design changes. Launched winter 2026."
      }
    },
    {
      "id": "insuremytrip",
      "label": "InsureMyTrip / Conversational AI for Travelers",
      "title": "From quote forms to conversational insurance shopping",
      "role": "Product Designer & Developer",
      "summary": [
        "I designed and developed a conversational insurance prototype that reduced quote time from about 7 minutes to 3 in an 11-person usability test."
      ],
      "source": "https://benji.kim/from-quote-forms-to-conversations.html",
      "shape": "phone",
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/travel-insurance/covered-ai-revised-1.png",
        "alt": "The traveler describes a 10-day February skiing trip to Japan. Destination, timing, and activity are extracted into editable tags."
      },
      "hero": {
        "kind": "video",
        "src": "./assets/portfolio/travel-insurance/trip-coverage-continuous-chat.mp4",
        "poster": "./assets/portfolio/travel-insurance/continuous-chat-poster.jpg",
        "alt": "Trip coverage continuous chat walkthrough",
        "title": "From Quote Forms to Conversations",
        "caption": ""
      },
      "previewCopy": [
        "Problem: Travel insurance quote forms collect your trip details but don't tell you whether a policy actually covers what you plan to do.",
        "Solution: I designed and built a conversational concept alone, with purchasing not implemented. In an 11-person test, quote time fell from about 7 minutes to 3."
      ],
      "sections": [
        {
          "slug": "opening",
          "title": "Overview",
          "aliases": [
            "summary",
            "opening"
          ],
          "headline": "Helping travelers understand what's covered, not just get a quote",
          "meta": "Product Designer & Developer · InsureMyTrip · 2026 · Conversational AI"
        },
        {
          "slug": "problem",
          "title": "1. Quote forms left coverage unclear",
          "aliases": [
            "learning",
            "what-we-learned",
            "1.-problem-&-what-we-learned"
          ],
          "text": "Quote forms ask where you're going and what the trip costs, but don't tell you whether a policy covers what you plan to do. Travelers must decode insurance terms and compare a long list of plans on their own."
        },
        {
          "slug": "decision",
          "title": "2. Conversation for discovery; comparison for choice",
          "text": "Conversation gathers the trip details; a structured view supports the choice. Chat lets people describe plans naturally, but comparing policies still needs limits and exclusions side by side. When coverage can't be verified, the assistant says so.",
          "steps": [
            "Describe",
            "Clarify",
            "Confirm",
            "Compare"
          ],
          "quote": "“Neither plan’s backcountry eligibility has been verified. Check terrain, activity exclusions and rescue provisions in the policy wording.”",
          "aliases": [
            "2.-key-decision"
          ]
        },
        {
          "slug": "design",
          "title": "3. Correct assumptions and flag uncertainty",
          "moments": [
            {
              "title": "Ask what matters",
              "caption": "Backcountry skiing can change what's covered.",
              "images": [
                {
                  "src": "./assets/portfolio/travel-insurance/covered-ai-revised-2.png",
                  "alt": "The assistant explains why resort boundaries matter. When the traveler is unsure, it marks resort-only skiing as an editable assumption.",
                  "width": 650,
                  "height": 1407
                }
              ]
            },
            {
              "title": "Make assumptions correctable",
              "caption": "Travelers can fix the summary without starting over.",
              "images": [
                {
                  "src": "./assets/portfolio/travel-insurance/covered-ai-revised-3.png",
                  "alt": "The summary distinguishes stated, assumed, and missing information. Exact dates, traveler ages, and trip cost are the three required missing details.",
                  "width": 650,
                  "height": 1407
                },
                {
                  "src": "./assets/portfolio/travel-insurance/covered-ai-revised-5.png",
                  "alt": "The traveler corrects the resort-only assumption. The assistant updates the trip and rechecks both plans without asking for previously supplied details again.",
                  "width": 650,
                  "height": 1407
                }
              ]
            },
            {
              "title": "Be honest about uncertainty",
              "caption": "Illustrative plan comparison: unverified backcountry eligibility is visible before selection.",
              "images": [
                {
                  "src": "./assets/portfolio/travel-insurance/covered-ai-revised-4.png",
                  "alt": "Two illustrative plans show medical and evacuation limits, verified resort skiing, and unverified backcountry coverage. The traveler can inspect benefits, exclusions, and policy wording.",
                  "width": 650,
                  "height": 1407
                }
              ]
            }
          ],
          "aliases": [
            "3.-design"
          ]
        },
        {
          "slug": "outcome",
          "title": "4. Faster quotes; higher reported confidence",
          "aliases": [
            "reflection",
            "4.-outcome"
          ],
          "stats": [
            [
              "About 7 → 3 minutes",
              "Quote time"
            ],
            [
              "0 → 11 of 11",
              "Confident or no doubt"
            ]
          ],
          "ratings": [
            [
              "Not very",
              2,
              0
            ],
            [
              "A little",
              3,
              0
            ],
            [
              "So-so",
              6,
              0
            ],
            [
              "Confident",
              0,
              3
            ],
            [
              "No doubt",
              0,
              8
            ]
          ],
          "method": "Eleven travelers completed both the existing Soventure quote form and the conversational concept in recorded remote sessions. The starting flow was split between participants. We observed follow-up questions. After each flow, participants rated their confidence in the policy choice on a five-point scale.",
          "closing": "This small test measured self-reported confidence, not comprehension. Purchasing was not implemented. A next test would check whether travelers can correctly explain what their plan covers and excludes."
        }
      ],
      "homePreview": {
        "kind": "video",
        "src": "./assets/portfolio/travel-insurance/home-covered-ai-v3-iphone.mp4",
        "poster": "./assets/portfolio/travel-insurance/home-covered-ai-v3-iphone-poster.jpg",
        "autoplay": true,
        "alt": "Covered AI conversational travel insurance walkthrough with keyboard, status messages, pressed button states, and travel date picker"
      },
      "page": "from-quote-forms-to-conversations.html",
      "scanSummary": {
        "Problem": "Quote forms collect trip details but leave people decoding coverage and exclusions on their own.",
        "My role": "Lead Product Designer and Engineer; I designed and built it alone. All functionality worked except purchasing.",
        "Biggest decision": "Use conversation to gather and correct trip details, then a structured comparison; flag coverage that cannot be verified.",
        "Result": "11 travelers tried both flows. Quote time was about 7 → 3 minutes; 11 of 11 reported confidence or no doubt after the concept (self-reported confidence, not comprehension)."
      }
    },
    {
      "id": "soventure",
      "label": "Soventure / Travel Insurance for Consumers",
      "title": "Redesigning travel insurance to increase purchase conversion",
      "role": "Senior UX Designer",
      "summary": [
        "I led the redesign of the insurance shopping experience, achieving 20 percentage points higher purchase conversion than InsureMyTrip in an A/B test."
      ],
      "source": "https://benji.kim/insurance.html",
      "shape": "wide",
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgImageSoventureProductInterface.png",
        "alt": "Soventure product interface",
        "title": "",
        "caption": ""
      },
      "hero": {
        "kind": "video",
        "src": "./assets/portfolio/soventure/demo.mp4",
        "poster": "./assets/portfolio/case-study-layout/soventure-0.png",
        "alt": "Soventure product demo",
        "title": "A clearer path to travel insurance—and 20 percentage points higher conversion",
        "caption": ""
      },
      "previewCopy": [
        "Problem: Travelers couldn't tell whether an insurance plan actually covered their trip.",
        "Solution: I redesigned comparison, quoting and checkout. Purchase conversion was 20 percentage points higher than InsureMyTrip in a 50/50 A/B test across mobile and desktop."
      ],
      "sections": [
        {
          "slug": "opening",
          "title": "Overview",
          "lead": "",
          "sidebarSummary": "",
          "html": "<div class=\"chapter-content\"></div>",
          "detailsHtml": "<div class=\"chapter-content\"></div>",
          "evidenceHtml": "<div class=\"chapter-content\"></div>",
          "media": [
            {
              "kind": "video",
              "src": "./assets/portfolio/soventure/demo.mp4",
              "poster": "./assets/portfolio/case-study-layout/soventure-0.png",
              "alt": "Soventure product demo",
              "title": "A clearer path to travel insurance—and 20 percentage points higher conversion",
              "caption": ""
            }
          ],
          "aliases": [
            "summary",
            "opening"
          ],
          "meta": "Senior UX Designer · Soventure · 2023–2026 · Quote, comparison & checkout",
          "soventureStory": true
        },
        {
          "slug": "problem",
          "title": "1. Coverage uncertainty and slow results",
          "lead": "Travelers couldn’t tell whether a plan covered their actual trip.",
          "sidebarSummary": "Travelers couldn’t tell whether a plan covered their actual trip.",
          "html": "<div class=\"chapter-content\"><p>Travelers couldn’t tell whether a plan covered their actual trip. Medical and cancellation coverage mattered most; activity coverage was often unclear.</p><p>We saw significant drop-off between quote and results. Using Datadog, I found results loaded in about 8 seconds, roughly twice as long as competing platforms.</p><figure class=\"soventure-evidence\"><figcaption><p>Traveler interview notes and activity-specific coverage questions.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "detailsHtml": "<div class=\"chapter-content\"><p>Travelers couldn’t tell whether a plan covered their actual trip. Medical and cancellation coverage mattered most; activity coverage was often unclear.</p><p>We saw significant drop-off between quote and results. Using Datadog, I found results loaded in about 8 seconds, roughly twice as long as competing platforms.</p><figure class=\"soventure-evidence\"><figcaption><p>Traveler interview notes and activity-specific coverage questions.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "evidenceHtml": "<div class=\"chapter-content\"><p>Travelers couldn’t tell whether a plan covered their actual trip. Medical and cancellation coverage mattered most; activity coverage was often unclear.</p><p>We saw significant drop-off between quote and results. Using Datadog, I found results loaded in about 8 seconds, roughly twice as long as competing platforms.</p><figure class=\"soventure-evidence\"><figcaption><p>Traveler interview notes and activity-specific coverage questions.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/case-study-layout/soventure-1.png",
              "title": "Research evidence",
              "alt": "Traveler interview notes and a handwritten question about climbing coverage above 500 meters without fixed ropes.",
              "caption": "Traveler interview notes and activity-specific coverage questions."
            }
          ],
          "aliases": [
            "learning",
            "what-we-learned",
            "1.-problem-&-what-we-learned"
          ],
          "soventureStory": true
        },
        {
          "slug": "decision",
          "title": "2. Remove upgrades after modeling tradeoffs",
          "lead": "We modeled both checkout scenarios before removing upgrades.",
          "sidebarSummary": "We modeled both checkout scenarios before removing upgrades.",
          "html": "<div class=\"chapter-content\"><p>I argued for removing checkout upgrades. The head of ecommerce wanted to retain them because of the risk to average order value. We modeled both scenarios before choosing to remove upgrades.</p><p>Average order value was slightly lower, but conversion increased.</p><figure class=\"soventure-evidence\"><figcaption><p>Before/after checkout: remove add-ons, consolidate acknowledgements, surface return policy.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "detailsHtml": "<div class=\"chapter-content\"><p>I argued for removing checkout upgrades. The head of ecommerce wanted to retain them because of the risk to average order value. We modeled both scenarios before choosing to remove upgrades.</p><p>Average order value was slightly lower, but conversion increased.</p><figure class=\"soventure-evidence\"><figcaption><p>Before/after checkout: remove add-ons, consolidate acknowledgements, surface return policy.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "evidenceHtml": "<div class=\"chapter-content\"><p>I argued for removing checkout upgrades. The head of ecommerce wanted to retain them because of the risk to average order value. We modeled both scenarios before choosing to remove upgrades.</p><p>Average order value was slightly lower, but conversion increased.</p><figure class=\"soventure-evidence\"><figcaption><p>Before/after checkout: remove add-ons, consolidate acknowledgements, surface return policy.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/case-study-layout/soventure-2.png",
              "title": "Simplified checkout",
              "alt": "Before and after checkout: add-ons removed, required terms consolidated, and the return policy surfaced.",
              "caption": "Remove add-ons, consolidate required acknowledgements, and surface the return policy."
            }
          ],
          "soventureStory": true,
          "aliases": [
            "2.-key-decision"
          ]
        },
        {
          "slug": "design",
          "title": "3. Faster quotes and activity coverage",
          "lead": "Separate quote form; prioritize the first results view; add an activity coverage filter.",
          "sidebarSummary": "Separate quote form; prioritize the first results view; add an activity coverage filter.",
          "html": "<div class=\"chapter-content\"><h3>A dedicated quote page worked better</h3><p>We expected an embedded homepage form to reduce friction. Travelers completed the journey more often with a dedicated quote page.</p><figure class=\"soventure-evidence\"><figcaption><p>Embedded versus dedicated quote form.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure><h3>Get travelers to results faster</h3><p>I worked with engineering and product to cut unnecessary API calls and prioritize data for the first view. We added an activity coverage filter.</p><h3>Results, comparison and purchase</h3><figure class=\"soventure-evidence\"><figcaption><p>Quote results: filters and key coverage limits.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"1\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Compare price, benefits and coverage.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"2\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Purchase: consolidated traveler, payment and acknowledgement details.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"3\"></div></figure></div>",
          "detailsHtml": "<div class=\"chapter-content\"><h3>A dedicated quote page worked better</h3><p>We expected an embedded homepage form to reduce friction. Travelers completed the journey more often with a dedicated quote page.</p><figure class=\"soventure-evidence\"><figcaption><p>Embedded versus dedicated quote form.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure><h3>Get travelers to results faster</h3><p>I worked with engineering and product to cut unnecessary API calls and prioritize data for the first view. We added an activity coverage filter.</p><h3>Results, comparison and purchase</h3><figure class=\"soventure-evidence\"><figcaption><p>Quote results: filters and key coverage limits.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"1\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Compare price, benefits and coverage.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"2\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Purchase: consolidated traveler, payment and acknowledgement details.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"3\"></div></figure></div>",
          "evidenceHtml": "<div class=\"chapter-content\"><h3>A dedicated quote page worked better</h3><p>We expected an embedded homepage form to reduce friction. Travelers completed the journey more often with a dedicated quote page.</p><figure class=\"soventure-evidence\"><figcaption><p>Embedded versus dedicated quote form.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"0\"></div></figure><h3>Get travelers to results faster</h3><p>I worked with engineering and product to cut unnecessary API calls and prioritize data for the first view. We added an activity coverage filter.</p><h3>Results, comparison and purchase</h3><figure class=\"soventure-evidence\"><figcaption><p>Quote results: filters and key coverage limits.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"1\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Compare price, benefits and coverage.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"2\"></div></figure><figure class=\"soventure-evidence\"><figcaption><p>Purchase: consolidated traveler, payment and acknowledgement details.</p></figcaption><div class=\"study-screens\" data-soventure-media=\"3\"></div></figure></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/case-study-layout/soventure-4.png",
              "title": "Dedicated quote page finding",
              "alt": "Comparison of an embedded homepage quote form and a dedicated quote page; the dedicated page performed better.",
              "caption": "A homepage form looked faster. The dedicated quote page performed better."
            },
            {
              "kind": "image",
              "src": "./assets/portfolio/soventure/journey-results.png",
              "title": "Quote results",
              "alt": "Soventure quote results showing filters and travel insurance plan cards.",
              "caption": "Travelers can filter plans and scan key coverage limits."
            },
            {
              "kind": "image",
              "src": "./assets/portfolio/soventure/journey-comparison.png",
              "title": "Plan comparison",
              "alt": "Soventure side-by-side comparison of three travel insurance plans.",
              "caption": "Compare plans by price, benefits and coverage."
            },
            {
              "kind": "image",
              "src": "./assets/portfolio/soventure/journey-purchase.png",
              "title": "Purchase",
              "alt": "Soventure purchase page with traveler, payment, policy and acknowledgement details.",
              "caption": "Checkout consolidates traveler, payment and acknowledgement details."
            }
          ],
          "soventureStory": true,
          "aliases": [
            "3.-design"
          ]
        },
        {
          "slug": "outcome",
          "title": "4. Purchase conversion rose 20 points",
          "lead": "Purchase conversion was 20 percentage points higher in a 50/50 mobile and desktop A/B test.",
          "sidebarSummary": "Purchase conversion was 20 percentage points higher in a 50/50 mobile and desktop A/B test.",
          "html": "<div class=\"chapter-content\"><p class=\"soventure-primary-result\"><strong>20 percentage points higher purchase conversion than InsureMyTrip</strong></p><p>50/50 A/B test across mobile and desktop · 1–2 weeks · Conversion meant purchase. Traffic volume and absolute conversion rates are not disclosed.</p><h3>Secondary results</h3><ul class=\"soventure-secondary-results\"><li>About 3 seconds faster results load</li><li>3.5–5% lower bounce rate (reported)</li></ul><p>The parent site adopted changes including quote results, plan layout and a shortened purchase flow. Average order value was slightly lower; conversion and order value should be considered together.</p></div>",
          "detailsHtml": "<div class=\"chapter-content\"><p class=\"soventure-primary-result\"><strong>20 percentage points higher purchase conversion than InsureMyTrip</strong></p><p>50/50 A/B test across mobile and desktop · 1–2 weeks · Conversion meant purchase. Traffic volume and absolute conversion rates are not disclosed.</p><h3>Secondary results</h3><ul class=\"soventure-secondary-results\"><li>About 3 seconds faster results load</li><li>3.5–5% lower bounce rate (reported)</li></ul><p>The parent site adopted changes including quote results, plan layout and a shortened purchase flow. Average order value was slightly lower; conversion and order value should be considered together.</p></div>",
          "evidenceHtml": "<div class=\"chapter-content\"><p class=\"soventure-primary-result\"><strong>20 percentage points higher purchase conversion than InsureMyTrip</strong></p><p>50/50 A/B test across mobile and desktop · 1–2 weeks · Conversion meant purchase. Traffic volume and absolute conversion rates are not disclosed.</p><h3>Secondary results</h3><ul class=\"soventure-secondary-results\"><li>About 3 seconds faster results load</li><li>3.5–5% lower bounce rate (reported)</li></ul><p>The parent site adopted changes including quote results, plan layout and a shortened purchase flow. Average order value was slightly lower; conversion and order value should be considered together.</p></div>",
          "media": [],
          "aliases": [
            "reflection",
            "4.-outcome"
          ],
          "soventureStory": true
        }
      ],
      "homePreview": {
        "kind": "video",
        "src": "./assets/portfolio/soventure/Soventure · From results to buy.mp4",
        "poster": "./assets/portfolio/soventure/home-results-to-buy-poster.jpg",
        "autoplay": true,
        "alt": "Soventure results to purchase walkthrough"
      },
      "page": "insurance.html",
      "scanSummary": {
        "Problem": "Travelers couldn’t tell whether plans covered their trip; quote-to-results drop-off and slow results compounded the problem.",
        "My role": "Senior UX Designer (2023–2026); owned comparison, quote and purchase with design, insurance and engineering partners.",
        "Biggest decision": "Model both checkout scenarios, then remove upgrades despite the average-order-value tradeoff; make activity coverage easier to find.",
        "Result": "Purchase conversion was 20 percentage points higher than InsureMyTrip in a 50/50 mobile and desktop A/B test; results loaded about 3 seconds faster."
      }
    },
    {
      "id": "firstthought",
      "label": "FirstThought / Financial Services & Research for Life Sciences",
      "title": "Reducing expert vetting from days to an hour",
      "role": "Product Design Lead",
      "summary": [
        "As the sole designer, I led product strategy and design for a research platform that reduced expert vetting time from 2–3 days to about an hour."
      ],
      "source": "https://benji.kim/firstthought.html",
      "shape": "wide",
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgImageFirstThoughtProductInterface.png",
        "alt": "FirstThought product interface",
        "title": "",
        "caption": ""
      },
      "hero": {
        "kind": "video",
        "src": "./assets/portfolio/firstthought/demo.mp4",
        "poster": "./assets/portfolio/case-study-layout/firstthought-0.png",
        "alt": "FirstThought product demo",
        "title": "From days to hours: streamlining expert research",
        "caption": ""
      },
      "previewCopy": [
        "Problem: Research managers lost time assembling expert information one source and one page at a time.",
        "Solution: I led design of a CRM, automated discovery and outreach platform. Expert vetting fell from 2–3 days to about 1 hour, tracked in our CRM."
      ],
      "sections": [
        {
          "slug": "opening",
          "title": "Overview",
          "aliases": [
            "summary",
            "opening"
          ],
          "headline": "From days to hours: streamlining expert research",
          "meta": "Product Design Lead · FirstThought · 2019–2022 · Expert discovery & research operations"
        },
        {
          "slug": "problem",
          "title": "1. Manual expert vetting took days",
          "aliases": [
            "learning",
            "what-we-learned",
            "1.-problem-&-what-we-learned"
          ],
          "text": "Research managers assembled evidence about potential experts one page at a time. Every clinical-trial page meant another round of finding names, copying text and organizing details before managers could judge whether someone fit a client’s brief.",
          "detail": "I built a JavaScript scraper to extract trial text and organize it into fields. The prototype showed us which steps we could automate and where managers still needed to exercise judgment."
        },
        {
          "slug": "decision",
          "title": "2. Automate high-value work; buy the rest",
          "text": "I sequenced the roadmap around the next constraint managers faced. First they needed a place to keep expert records. Then they needed a faster way to find candidates, a way to track outreach and, finally, a way to get more replies.",
          "steps": [
            "CRM",
            "Discovery",
            "Email",
            "SMS"
          ],
          "detail": "The scraper helped us identify manual work worth automating. We used vendors for scheduling and payments because the return did not justify building them in-house.",
          "aliases": [
            "2.-key-decision"
          ]
        },
        {
          "slug": "design",
          "title": "3. Find, review and screen experts",
          "moments": [
            {
              "title": "Expert search",
              "caption": "Search for relevant clinical-trial experience without opening each trial page.",
              "images": [
                {
                  "src": "./assets/portfolio/firstthought/walkthrough-expert-search.png",
                  "alt": "FirstThought expert search and discovery interface"
                }
              ]
            },
            {
              "title": "Candidate review",
              "caption": "Review evidence against the client brief before outreach.",
              "images": [
                {
                  "src": "./assets/portfolio/firstthought/walkthrough-candidate-review.png",
                  "alt": "FirstThought candidate review interface"
                }
              ]
            },
            {
              "title": "Outreach screening",
              "caption": "Ask screening questions and check project qualification.",
              "images": [
                {
                  "src": "./assets/portfolio/firstthought/walkthrough-outreach-screening.png",
                  "alt": "FirstThought outreach and expert screening interface"
                }
              ]
            }
          ],
          "aliases": [
            "3.-design"
          ]
        },
        {
          "slug": "outcome",
          "title": "4. Vetting fell to about an hour",
          "aliases": [
            "reflection",
            "4.-outcome"
          ],
          "stats": [
            [
              "2–3 days → about 1 hour",
              "Expert vetting time (tracked in CRM)"
            ],
            [
              "1.5×",
              "SMS response rate vs. email"
            ]
          ],
          "text": "FirstThought internal results",
          "detail": "The 25-person team handled 7,500+ expert candidates a year. Vetting time was tracked in our CRM. Across 2,000+ messages over several months, SMS response rate was 1.5 times email response rate.",
          "partnership": "https://www.globenewswire.com/news-release/2021/09/21/2300570/0/en/lifesci-partners-announces-strategic-partnership-with-expert-network-firstthought.html"
        }
      ],
      "homePreview": {
        "kind": "video",
        "src": "./assets/portfolio/firstthought/home-candidate-walkthrough-v2.mp4",
        "poster": "./assets/portfolio/firstthought/home-candidate-poster-v2.jpg",
        "autoplay": true,
        "alt": "FirstThought Carbon candidate walkthrough"
      },
      "page": "firstthought.html",
      "scanSummary": {
        "Problem": "Research managers assembled expert evidence one page at a time, slowing vetting.",
        "My role": "Founding Member & Product Design Lead (2019–2022); sole designer, owned roadmap and product identity.",
        "Biggest decision": "Sequence the roadmap around managers’ constraints: CRM, discovery, outreach; use vendors for scheduling and payments instead of building them in-house.",
        "Result": "Expert vetting fell from 2–3 days to about 1 hour, tracked in our CRM. SMS response rate was 1.5× email."
      }
    },
    {
      "id": "cureatr",
      "label": "Cureatr / Medication Recommendation for Clinicians",
      "title": "Making complex medication histories easier to understand",
      "role": "Lead UX Designer",
      "summary": [
        "I led the design of a visual medication timeline and contextual alerts for a product deployed across 20+ hospital systems."
      ],
      "source": "https://benji.kim/cureatr.html",
      "shape": "phone",
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/cureatr/demo.gif",
        "alt": "Cureatr product demo",
        "title": "",
        "caption": ""
      },
      "hero": {
        "kind": "image",
        "src": "./assets/portfolio/cureatr/demo.gif",
        "alt": "Animated Cureatr medication history and prescription timeline demo",
        "title": "From scattered medication records to a tool used across 20+ hospital systems",
        "caption": "",
        "width": 400,
        "height": 803
      },
      "previewCopy": [
        "Problem: Clinicians had to piece together patients' medication histories from scattered records and memory before making decisions.",
        "Solution: I designed a visual medication timeline and contextual controlled-substance alerts for a product deployed across 20+ hospital systems."
      ],
      "sections": [
        {
          "slug": "opening",
          "title": "Overview",
          "headline": "From scattered medication records to a tool used across 20+ hospital systems",
          "meta": "Lead UX Designer · Cureatr · 2016–2019 · Medication timeline & clinical alerts",
          "aliases": [
            "summary",
            "opening"
          ]
        },
        {
          "slug": "problem",
          "title": "1. Records obscured medication history",
          "aliases": [
            "learning",
            "what-we-learned",
            "1.-problem-&-what-we-learned"
          ],
          "text": "Clinicians pieced together medication histories from prescription records, printouts and patient recall. A UX researcher and I brought a working prototype to hospital staff around New York. Clinicians readily understood horizontal scrolling, and most of the staff we met used iOS.",
          "moments": [
            {
              "title": "",
              "caption": "Clinicians had to reconcile information from multiple records before they could see a patient’s medication history.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-1.png",
                  "alt": "Paper medication records and notes about reconciling a patient’s medication history.",
                  "width": 2080,
                  "height": 1168
                }
              ]
            }
          ]
        },
        {
          "slug": "decision",
          "title": "2. A timeline made overlaps visible",
          "text": "A visual timeline was easier to understand than a table and mattered to the product. I chose a horizontal timeline to show when prescriptions started and ended; a shared time axis made gaps and overlaps visible.",
          "moments": [
            {
              "title": "",
              "caption": "Origami prototype used to test horizontal scrolling and the medication timeline.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-2.png",
                  "alt": "The Origami workspace and medication timeline prototype.",
                  "width": 2149,
                  "height": 1490
                }
              ]
            }
          ],
          "aliases": [
            "2.-key-decision"
          ]
        },
        {
          "slug": "design",
          "title": "3. Alerts stayed in context",
          "text": "Watching users interact with the prototype informed the change from a modal alert to a sliding panel. The product used modals for confirmations; a sliding panel signaled a different kind of action and kept the alert’s source in context. In the hospital, the full-screen alert competed with other alerts, so I reduced it to the information that needed attention.",
          "moments": [
            {
              "title": "Overlap alert",
              "caption": "sliding panel presents overlapping opioid prescriptions, prescribers, pharmacies and review actions.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-alert-panel.webp",
                  "alt": "Overlap alert",
                  "width": 398,
                  "height": 771
                }
              ]
            },
            {
              "title": "Prescription history",
              "caption": "medication details show dispensing dates, days supplied, dose notes and directions.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-prescription-detail.webp",
                  "alt": "Prescription history",
                  "width": 390,
                  "height": 780
                }
              ]
            },
            {
              "title": "Medication timeline",
              "caption": "shared time axis displays medication history and potential overlaps.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-medication-timeline.webp",
                  "alt": "Medication timeline",
                  "width": 398,
                  "height": 852
                }
              ]
            },
            {
              "title": "Current medications",
              "caption": "medication list flags a potential controlled-substance overlap and links to the timeline.",
              "images": [
                {
                  "src": "./assets/portfolio/case-study-layout/cureatr-medication-list.webp",
                  "alt": "Current medications",
                  "width": 418,
                  "height": 852
                }
              ]
            }
          ],
          "aliases": [
            "3.-design"
          ]
        },
        {
          "slug": "outcome",
          "title": "4. Deployed across 20+ hospital systems",
          "aliases": [
            "reflection",
            "4.-outcome"
          ],
          "stats": [
            [
              "20+ hospital systems",
              "Cureatr deployments"
            ]
          ],
          "sources": [
            [
              "Mather Hospital reported that staff could see patients’ medications and where they filled prescriptions without calling pharmacies.",
              "Read the Mather Hospital testimonial ↗",
              "https://www.businesswire.com/news/home/20200324005333/en/Cureatr-to-Offer-Open-Access-to-Medication-Management-Software-During-COVID-19-Outbreak"
            ],
            [
              "AssureCare later acquired technology from Cureatr and SinfoniaRx.",
              "Read the acquisition announcement ↗",
              "https://www.assurecare.com/articles/assurecare-acquires-cureatr-and-sinfoniarx-technology"
            ]
          ]
        }
      ],
      "homePreview": {
        "kind": "video",
        "src": "./assets/portfolio/cureatr/home-medication-timeline.webm",
        "poster": "./assets/portfolio/cureatr/home-medication-timeline.png",
        "autoplay": true,
        "alt": "Cureatr medication timeline walkthrough"
      },
      "page": "cureatr.html",
      "scanSummary": {
        "Problem": "Clinicians pieced together medication history from scattered records and patient recall.",
        "My role": "Lead UX Designer (2016–2019); owned the medication timeline and alerts, working with research, product and mobile development.",
        "Biggest decision": "Use a visual timeline rather than a table; change the full-screen alert to a sliding panel so its source remains in context.",
        "Result": "Product deployed across 20+ hospital systems. Prototype observation informed the timeline and alert changes."
      }
    },
    {
      "id": "travel-insurance-ai",
      "hiddenFromNavigation": true,
      "label": "Travel Insurance in the Age of AI Agents",
      "title": "What changes when travelers shop for insurance through AI",
      "role": "Senior User Experience Designer & Researcher",
      "summary": [],
      "source": "https://benji.kim/comparison-tables-to-conversations.html",
      "shape": "wide",
      "preview": {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgImageATravelerUsingAPhoneWithTheMessageYourNextCustomerMayNeverSeeYourHomepage.png",
        "alt": "A traveler using a phone, with the message: Your next customer may never see your homepage.",
        "title": "",
        "caption": ""
      },
      "hero": {
        "kind": "image",
        "src": "./assets/portfolio/travel-insurance-motion-walkthrough.gif",
        "alt": "Animated concept walkthrough of conversational travel-insurance shopping, from trip questions to checkout.",
        "title": "Concept walkthrough",
        "caption": ""
      },
      "previewCopy": [
        "Problem: Travelers struggled to interpret insurance coverage and increasingly turned to AI to understand whether a policy fit their needs.",
        "Solution: Drawing on roughly 100 interviews and session recordings, I identified opportunities to design comparison experiences for both people and AI agents, grounded in clearer policy evidence."
      ],
      "sections": [
        {
          "slug": "chapter-1",
          "title": "A Short Preface",
          "lead": "",
          "html": "<div class=\"prose\"><p>There is a certain kind of shopper who reads the fine print. He is rare, he is usually alone, and he is almost always right. For four years I watched people buy travel insurance, and for most of that time I assumed the job of a comparison site was to make the fine print unnecessary. A good table, a clear price, a recommended plan. Done.</p>\n<p>I was half right. People did want to skip the fine print. They just didn't want to skip the <em>understanding</em>. Eventually they found someone else to do it for them.</p>\n<p>This is a case study about that shift: what I saw, how sure I am, and what I think it means for anyone who builds comparison experiences. It is a pattern observed at one company over four years. It is not a forecast, and I'd ask you to read it that way.</p></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/section-one-reaction.gif",
              "alt": "Musicians continue playing their string instruments amid a busy scene.",
              "title": "Preface reaction",
              "caption": "Musicians continue playing their string instruments amid a busy scene."
            }
          ],
          "sidebarSummary": "Travelers wanted to skip the fine print, not the understanding. This case study explores the shift I observed as they began turning to AI to interpret insurance.",
          "evidenceHtml": "",
          "detailsHtml": "<div class=\"prose\"><p>There is a certain kind of shopper who reads the fine print. He is rare, he is usually alone, and he is almost always right. For four years I watched people buy travel insurance, and for most of that time I assumed the job of a comparison site was to make the fine print unnecessary. A good table, a clear price, a recommended plan. Done.</p>\n<p>I was half right. People did want to skip the fine print. They just didn't want to skip the <em>understanding</em>. Eventually they found someone else to do it for them.</p>\n<p>This is a case study about that shift: what I saw, how sure I am, and what I think it means for anyone who builds comparison experiences. It is a pattern observed at one company over four years. It is not a forecast, and I'd ask you to read it that way.</p></div>"
        },
        {
          "slug": "chapter-2",
          "title": "Context",
          "lead": "",
          "html": "<div class=\"prose\"><p>I spent four years working for a travel insurance aggregator, where I was a senior user experience designer. The job was UX, but it grew to include product design and, as the company downsized, marketing. I also helped with the adventure insurance subsidiary, which taught me more about travel insurance than I had planned to learn. Over that time I led roughly 100 moderated customer interviews. We were originally trying to learn how people used our site, how they behaved as travelers, and what they thought about travel insurance. We were not trying to learn about AI. That turned out to be the useful part.</p>\n<p>I also spent a good deal of time in Hotjar session recordings, which are an underrated form of company. They don't flatter you, and they don't explain themselves.</p></div>",
          "media": [],
          "sidebarSummary": "Over four years at a travel insurance aggregator, I led roughly 100 moderated customer interviews. The research originally focused on how travelers used the site and thought about insurance.",
          "evidenceHtml": "",
          "detailsHtml": "<div class=\"prose\"><p>I spent four years working for a travel insurance aggregator, where I was a senior user experience designer. The job was UX, but it grew to include product design and, as the company downsized, marketing. I also helped with the adventure insurance subsidiary, which taught me more about travel insurance than I had planned to learn. Over that time I led roughly 100 moderated customer interviews. We were originally trying to learn how people used our site, how they behaved as travelers, and what they thought about travel insurance. We were not trying to learn about AI. That turned out to be the useful part.</p>\n<p>I also spent a good deal of time in Hotjar session recordings, which are an underrated form of company. They don't flatter you, and they don't explain themselves.</p></div>"
        },
        {
          "slug": "chapter-3",
          "title": "Observation One: The Explanation Gets Outsourced",
          "lead": "",
          "html": "<div class=\"prose\"><p>The first sign was small. Three years ago, a participant mentioned ChatGPT. That is why I asked: he had never heard of our site. Nobody on the team made much of it.</p>\n<p>Then it kept happening. In our first year, no participants mentioned it. In the second year, two did. In the third, ten. By the fourth, there were too many to mention.</p>\n<p>What they asked it was more revealing than the fact that they asked. The questions were not \"which plan is cheapest?\" Our table could answer that. They were closer to:</p>\n<ul><li>I'm going to Italy with a pre-existing condition and a firm commitment to gelato. What insurance do I need?</li><li>If my flight is late and the cruise ship leaves without me, who do I yell at, and is it covered?</li><li>I'm heli-skiing in Norway. Does my plan cover being airlifted off the mountain I was just airlifted onto?</li></ul>\n<p>People used our site to find the options and used the chatbot to understand them. This is a sensible division of labor. It is also a slightly alarming one, if you are the site.</p></div><figure class=\"agent-decision\"><h3>Example: Designing the agent’s decision process</h3><ol class=\"agent-decision-steps\"><li class=\"decision-step decision-trip\"><strong>Traveler describes their trip</strong><span>Destination, activities, cost, concerns</span></li><li class=\"decision-step\"><strong>Agent identifies missing information</strong><span>Ask only questions that materially affect coverage</span></li><li class=\"decision-step decision-question\"><strong>Is the information sufficient?</strong><div class=\"decision-branches\"><div><b>No</b><span>Clarify or escalate</span></div><div><b>Yes</b><span>Research options</span></div></div></li><li class=\"decision-step\"><strong>Verify policy details and compare suitability</strong><span>Coverage, exclusions, eligibility, current quotes</span></li><li class=\"decision-step decision-approval\"><strong>Explain recommendation and request approval</strong><span>Traveler makes the final purchase decision</span></li></ol></figure>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/home/travel-insurance-ai-home.png",
              "alt": "From comparing plans to understanding protection: a traditional insurance comparison interface beside a conversational AI assistant that clarifies trip needs.",
              "title": "",
              "caption": "Two ways to find coverage: a comparison table and a conversational assistant. Illustrative interfaces, plan details, and prices—not live quotes or tested outcomes."
            }
          ],
          "sidebarSummary": "More participants began mentioning ChatGPT, using it to interpret exclusions and whether a policy fit their needs rather than simply comparing prices.",
          "evidenceHtml": "<figure class=\"agent-decision\"><h3>Example: Designing the agent’s decision process</h3><ol class=\"agent-decision-steps\"><li class=\"decision-step decision-trip\"><strong>Traveler describes their trip</strong><span>Destination, activities, cost, concerns</span></li><li class=\"decision-step\"><strong>Agent identifies missing information</strong><span>Ask only questions that materially affect coverage</span></li><li class=\"decision-step decision-question\"><strong>Is the information sufficient?</strong><div class=\"decision-branches\"><div><b>No</b><span>Clarify or escalate</span></div><div><b>Yes</b><span>Research options</span></div></div></li><li class=\"decision-step\"><strong>Verify policy details and compare suitability</strong><span>Coverage, exclusions, eligibility, current quotes</span></li><li class=\"decision-step decision-approval\"><strong>Explain recommendation and request approval</strong><span>Traveler makes the final purchase decision</span></li></ol></figure>",
          "detailsHtml": "<div class=\"prose\"><p>The first sign was small. Three years ago, a participant mentioned ChatGPT. That is why I asked: he had never heard of our site. Nobody on the team made much of it.</p>\n<p>Then it kept happening. In our first year, no participants mentioned it. In the second year, two did. In the third, ten. By the fourth, there were too many to mention.</p>\n<p>What they asked it was more revealing than the fact that they asked. The questions were not \"which plan is cheapest?\" Our table could answer that. They were closer to:</p>\n<ul><li>I'm going to Italy with a pre-existing condition and a firm commitment to gelato. What insurance do I need?</li><li>If my flight is late and the cruise ship leaves without me, who do I yell at, and is it covered?</li><li>I'm heli-skiing in Norway. Does my plan cover being airlifted off the mountain I was just airlifted onto?</li></ul>\n<p>People used our site to find the options and used the chatbot to understand them. This is a sensible division of labor. It is also a slightly alarming one, if you are the site.</p></div>"
        },
        {
          "slug": "chapter-4",
          "title": "Observation Two: Visitors Who Weren't Quite Visitors",
          "lead": "",
          "html": "<div class=\"prose\"><p>In the last two years, the recordings began to show something I had not seen before: sessions that looked as though someone was visiting on a person's behalf.</p>\n<p>These sessions stood out for two reasons: a Claude label hovering over the page, and cursor movement that looked more intentional than a typical visitor's. They were not common, but their number rose in the fourth year.</p>\n<p>In two or three of these recordings, I noticed a blinking Claude logo hovering over the page. I'll say plainly what I think this is, and what I don't know.</p></div>",
          "media": [],
          "sidebarSummary": "Some session recordings appeared to show AI agents visiting on users’ behalf. The pattern increased in the fourth year, but the recordings alone cannot establish what was happening.",
          "evidenceHtml": "",
          "detailsHtml": "<div class=\"prose\"><p>In the last two years, the recordings began to show something I had not seen before: sessions that looked as though someone was visiting on a person's behalf.</p>\n<p>These sessions stood out for two reasons: a Claude label hovering over the page, and cursor movement that looked more intentional than a typical visitor's. They were not common, but their number rose in the fourth year.</p>\n<p>In two or three of these recordings, I noticed a blinking Claude logo hovering over the page. I'll say plainly what I think this is, and what I don't know.</p></div>"
        },
        {
          "slug": "chapter-5",
          "title": "What People Were Actually Buying",
          "lead": "",
          "html": "<div class=\"prose\"><p>Here is the part I find most interesting, and the part a UX researcher is best placed to say.</p>\n<p>The job was never \"show me a list of prices.\" Price is the easy part of travel insurance. The hard part is a quiet, expensive question: <em>if something goes wrong, will this actually pay?</em></p>\n<p>Answering that means understanding exclusions, definitions, deadlines and conditions, which are written in a register that no one speaks aloud. A comparison table is very good at ranking. It is much less good at reassuring.</p>\n<p>When people reached for a chatbot, they weren't abandoning comparison. They were adding the thing the comparison left out.</p>\n<p>One further detail makes this plainer. A comparison site like SquareMouth or InsureMyTrip cannot price a plan lower than the insurer sells it direct. The price is the same either way, so the site's value was never the discount. It was the choosing: narrowing the field and making sense of it. That is precisely the work people began handing to an assistant, and an agent that goes straight to the insurer gives up nothing on cost.</p>\n<p>The site once sat between the traveler and the insurer. Now the explaining often happens in an assistant first, and an agent can go to the insurer directly at the same price.</p></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/home/travel-insurance-ai-journey.png",
              "alt": "Conceptual journey diagram: traveler to comparison site to insurer; ChatGPT added to explain policies; a possible future agent route directly to the insurer.",
              "title": "",
              "caption": "Conceptual journey diagram: traveler to comparison site to insurer; ChatGPT added to explain policies; a possible future agent route directly to the insurer."
            }
          ],
          "sidebarSummary": "The hard part of buying insurance was understanding whether it would actually pay if something went wrong. Chatbots offered an alternative way to ask coverage questions.",
          "evidenceHtml": "",
          "detailsHtml": "<div class=\"prose\"><p>Here is the part I find most interesting, and the part a UX researcher is best placed to say.</p>\n<p>The job was never \"show me a list of prices.\" Price is the easy part of travel insurance. The hard part is a quiet, expensive question: <em>if something goes wrong, will this actually pay?</em></p>\n<p>Answering that means understanding exclusions, definitions, deadlines and conditions, which are written in a register that no one speaks aloud. A comparison table is very good at ranking. It is much less good at reassuring.</p>\n<p>When people reached for a chatbot, they weren't abandoning comparison. They were adding the thing the comparison left out.</p>\n<p>One further detail makes this plainer. A comparison site like SquareMouth or InsureMyTrip cannot price a plan lower than the insurer sells it direct. The price is the same either way, so the site's value was never the discount. It was the choosing: narrowing the field and making sense of it. That is precisely the work people began handing to an assistant, and an agent that goes straight to the insurer gives up nothing on cost.</p>\n<p>The site once sat between the traveler and the insurer. Now the explaining often happens in an assistant first, and an agent can go to the insurer directly at the same price.</p></div>"
        },
        {
          "slug": "chapter-6",
          "title": "Outcome",
          "lead": "",
          "html": "<div class=\"prose\"><details class=\"essay-limitations\" open=\"\"><summary><span class=\"limitations-label\">Read implications &amp; limitations</span><span class=\"limitations-indicator\">+</span></summary><div class=\"limitations-content\"><p>Let’s begin with the license, which people tend to treat as a locked door. It’s more of a coat check. If you click through to the insurer’s own site and buy there, the insurer holds the license, makes the disclosures, and binds the policy. The assistant hands you off and steps back, much like a good friend who recommends a tailor and doesn’t come into the fitting room.</p><p>Some awkwardness remains in what happens before the handoff. If the assistant discusses specific rates, steers you toward one policy, and earns a fee only when you buy, regulators may start to wonder whether it’s selling insurance without admitting it. A flat referral fee, or no fee, keeps things simple. A commission is where the lawyers come in, and the lawyers always come in.</p><p>Then there’s the API, which everyone assumes is the real obstacle. It is, in the practical sense. But it’s a symptom, not the disease. Insurers keep quote access private because they want to control who sells their products, protect their pricing, keep out the fraudsters, and avoid annoying the airlines and booking sites that send them business. The technology is not the problem. Insurers could open the door tomorrow if they wanted this particular guest, and some will once AI assistants start sending them customers worth having.</p><p>In the meantime, there’s a workaround that requires no one’s blessing. A browser agent can fill in each insurer’s quote form and bring back the numbers. It’s slower and a bit fragile, and some sites won’t love it, but it works today as long as you’re watching.</p><p>So the realistic arrangement is this: the assistant does the research, gathers the quotes, and sends you to the insurer’s checkout. The license is the easy part. The harder questions are access, incentives, and who answers for it when the assistant misreads an exclusion. That last one is worth settling before anyone buys anything.</p></div></details></div><div class=\"prose\"><p>What I'd do differently: make the site easy for an agent to read, if that can be done. I would also stop assuming that was the whole job, since an agent can go straight to the insurer at the same price. It is the question I would want answered before anyone calls it a funeral.</p>\n\n<p>What I learned, in the end, is an old lesson wearing new clothes. People do not want information. They want to feel they have understood something before they pay for it. The tools change. That does not.</p></div>",
          "media": [
            {
              "kind": "image",
              "src": "./assets/portfolio/ai-travel-insurance-shopping.png",
              "alt": "Five illustrative screens showing conversational trip planning, quote comparison, policy review, and purchase checkout.",
              "title": "",
              "caption": "A conversational insurance shopping concept, from trip questions to purchase."
            }
          ],
          "sidebarSummary": "AI shopping raises questions about policy evidence, compensation, customer consent, and how comparison sites fit into the purchasing journey; these observations describe one company, not a forecast. I would design for both human and agent readers while questioning what comparison sites uniquely provide, because people need to understand a decision before they feel ready to pay.",
          "evidenceHtml": "",
          "detailsHtml": "<div class=\"prose\"><details class=\"essay-limitations\" open=\"\"><summary><span class=\"limitations-label\">Read implications &amp; limitations</span><span class=\"limitations-indicator\">+</span></summary><div class=\"limitations-content\"><p>Let’s begin with the license, which people tend to treat as a locked door. It’s more of a coat check. If you click through to the insurer’s own site and buy there, the insurer holds the license, makes the disclosures, and binds the policy. The assistant hands you off and steps back, much like a good friend who recommends a tailor and doesn’t come into the fitting room.</p><p>Some awkwardness remains in what happens before the handoff. If the assistant discusses specific rates, steers you toward one policy, and earns a fee only when you buy, regulators may start to wonder whether it’s selling insurance without admitting it. A flat referral fee, or no fee, keeps things simple. A commission is where the lawyers come in, and the lawyers always come in.</p><p>Then there’s the API, which everyone assumes is the real obstacle. It is, in the practical sense. But it’s a symptom, not the disease. Insurers keep quote access private because they want to control who sells their products, protect their pricing, keep out the fraudsters, and avoid annoying the airlines and booking sites that send them business. The technology is not the problem. Insurers could open the door tomorrow if they wanted this particular guest, and some will once AI assistants start sending them customers worth having.</p><p>In the meantime, there’s a workaround that requires no one’s blessing. A browser agent can fill in each insurer’s quote form and bring back the numbers. It’s slower and a bit fragile, and some sites won’t love it, but it works today as long as you’re watching.</p><p>So the realistic arrangement is this: the assistant does the research, gathers the quotes, and sends you to the insurer’s checkout. The license is the easy part. The harder questions are access, incentives, and who answers for it when the assistant misreads an exclusion. That last one is worth settling before anyone buys anything.</p></div></details></div><div class=\"prose\"><p>What I'd do differently: make the site easy for an agent to read, if that can be done. I would also stop assuming that was the whole job, since an agent can go straight to the insurer at the same price. It is the question I would want answered before anyone calls it a funeral.</p>\n\n<p>What I learned, in the end, is an old lesson wearing new clothes. People do not want information. They want to feel they have understood something before they pay for it. The tools change. That does not.</p></div>",
          "aliases": [
            "chapter-7",
            "reflection",
            "reflection",
            "outcome"
          ],
          "sourceSummaries": [
            "AI shopping raises questions about policy evidence, compensation, customer consent, and how comparison sites fit into the purchasing journey. These observations describe one company, not a forecast.",
            "I would design for both human and agent readers while questioning what comparison sites uniquely provide. People need to understand a decision before they feel ready to pay."
          ],
          "sourceLeads": []
        }
      ]
    }
  ],
  "about": {
    "title": "About me",
    "paragraphs": [
      "I'm Ben, a product designer based in Brooklyn, New York.",
      "My career began in finance before transitioning into design, which shaped how I approach problems today. I'm interested in not only how products look and feel, but how they work, why people use them, and how they create value for a business.",
      "I've spent much of my career building products from the ground up, working across healthcare, financial services, insurance, travel, and B2B marketplaces. Often as the first designer on a team, my responsibilities have extended beyond design into research, product strategy, analytics, and development.",
      "More recently, I've been exploring conversational interfaces, AI-driven experiences, and new ways of bringing design and engineering closer together. I enjoy building functional prototypes, working with real data, and testing ideas beyond the design canvas.",
      "Outside of work, I'm an avid skier, traveler, and outdoor enthusiast. My interest in the outdoors led me to build On the Traverse, an independent project exploring how technology can help people make better travel decisions."
    ],
    "media": [
      {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgImageBenjiSurfingAWave.png",
        "alt": "Benji surfing a wave",
        "title": "",
        "caption": ""
      },
      {
        "kind": "video",
        "src": "./assets/portfolio/about/snow.mp4",
        "poster": "./assets/portfolio/home/layout-133/imgVideoBenjiOnTheSnow.png",
        "alt": "Benji on the snow",
        "title": "",
        "caption": ""
      },
      {
        "kind": "image",
        "src": "./assets/portfolio/home/layout-133/imgImageBenjiPreparingFoodInAChefsJacket.png",
        "alt": "Benji preparing food in a chef’s jacket",
        "title": "",
        "caption": ""
      }
    ]
  }
};
