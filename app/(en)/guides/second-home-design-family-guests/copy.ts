import type { GuideCopy, GuideUI } from "@/app/components/planning-guide/PlanningGuideArticle";

export const guideCopy = {
  "eyebrow": "A guide for homeowners",
  "h1": "Designing a Second Home in Riviera Maya for Family and Guests",
  "intro": "Your second home may have two very different rhythms: a quiet stay with your immediate family, and a holiday when relatives or friends come together. Designing around both starts with more than deciding how many beds will fit. Before furnishing your home in Playa del Carmen or the Riviera Maya, think about the days you want to spend there. Where will everyone gather? Where can someone read, work or rest? What would make arriving feel like coming home, rather than checking into somewhere temporary?",
  "coverage_note": "For homeowners preparing a second residence for personal and family use in Playa del Carmen and the Riviera Maya. Start with the way you want to live in the home.",
  "sections": [
    {
      "id": "stays",
      "h2": "Plan for a typical stay and a full house",
      "paragraphs": [
        "Describe two versions of a visit: the people who usually stay and the larger group you occasionally host. Consider the living and dining areas alongside the bedrooms. Enough places to sleep do not automatically mean enough comfortable places to sit, eat or spend an evening together.",
        "Use the larger gathering to test the plan, rather than letting it dictate every room throughout the year. The goal is a home that works for your usual life and can welcome others when needed."
      ]
    },
    {
      "id": "shared-and-quiet",
      "h2": "Give shared time and quiet time their own place",
      "paragraphs": [
        "A generous gathering space is valuable, but so is somewhere to step away. Think about the relationship between bedrooms, living areas and terraces, and how different routines might overlap.",
        "If some family members wake early while others sleep late, or someone needs a quiet place for a call, bring that into the brief. These are useful design decisions to discuss before furniture positions are fixed."
      ]
    },
    {
      "id": "guest-rooms",
      "h2": "Make guest rooms useful between visits",
      "paragraphs": [
        "Start with how often guests stay and what the room needs to do at other times. A space used for occasional visitors might also support reading, hobbies or working during longer family stays.",
        "Any combination should still work when guests arrive. Consider where belongings will go, what needs to be moved and whether the room can be used comfortably without rearranging the rest of the home. Flexible does not have to mean temporary."
      ]
    },
    {
      "id": "storage",
      "h2": "Leave room for the things that make it yours",
      "paragraphs": [
        "Clothes, books, games and personal objects help a second home feel familiar. Plan where those things belong, alongside space for guests to unpack.",
        "Think through arrival, too: where bags land, where shoes and beach items go, and what you want within reach after travelling. Storage is part of how the home works, not simply what remains after selecting the furniture."
      ]
    },
    {
      "id": "whole-home",
      "h2": "Bring the rooms together before choosing individual pieces",
      "paragraphs": [
        "Your home can have a shared direction without every room looking identical. Consider layout, lighting, materials and furniture as connected decisions, while allowing bedrooms and gathering spaces to have different moods.",
        "An attractive dining table is only one part of a dining area; its size, seating and relationship to the surrounding spaces matter together. The same applies to the link between an indoor living room and a terrace."
      ],
      "links": [
        {
          "label": "guide to designing for the Riviera Maya climate",
          "href": "/guides/designing-a-home-for-riviera-maya-climate/"
        }
      ]
    },
    {
      "id": "next-step",
      "h2": "Prepare a brief for the whole home",
      "paragraphs": [
        "You do not need a shopping list to start. Explain who will use the home, how long visits usually last, which spaces matter most and what you want to keep. Include both everyday routines and the occasions when the house is busiest.",
        "Siamo reviews the location and scope to assess whether its full-service interior design fits your project."
      ],
      "links": [
        {
          "label": "Prepare your brief with the home design and furnishing guide",
          "href": "/guides/planning-home-design-and-furnishing/"
        }
      ],
      "cta": {
        "label": "Explore full-service interior design",
        "href": "/services/full-service/"
      }
    }
  ]
} as const satisfies GuideCopy;

export const guideUI = {
  "skip": "Skip to content",
  "breadcrumb_label": "Breadcrumb",
  "home": "Home",
  "breadcrumb_current": "Second home design for family and guests",
  "hero_link": "Explore the guide",
  "hero_target": "#stays",
  "contents": "In this guide",
  "contents_label": "Guide contents",
  "mobile_contents_label": "Guide contents on mobile",
  "hero_alt": "Living area at Mayan Sanctuary, an interior design project by Siamo in Playa del Carmen",
  "hero_caption": "Mayan Sanctuary · Interior design by Siamo",
  "case_alt": "Interior design by Siamo",
  "case_caption": "Interior design by Siamo"
} as const satisfies GuideUI;
