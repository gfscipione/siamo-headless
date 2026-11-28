import type { GuideCopy, GuideUI } from "@/app/components/planning-guide/PlanningGuideArticle";

export const guideCopy = {
  "eyebrow": "A guide for homeowners",
  "h1": "Designing a Riviera Maya Home for Heat, Humidity and Everyday Living",
  "intro": "A home in the Riviera Maya should feel as good to live in as it looks when you first walk through the door. That means thinking beyond a palette of natural textures: where the afternoon sun falls, how you move between the living room and terrace, and what caring for the furniture will involve once you are using the home. Whether you live in Playa del Carmen or are preparing a home here from another country, considering these decisions together gives you a clearer starting point for your interior design.",
  "coverage_note": "For homeowners planning a complete residence in Playa del Carmen and the Riviera Maya. Product suitability and care depend on the specific item and its setting.",
  "sections": [
    {
      "id": "use",
      "h2": "Start with how each space will be used",
      "paragraphs": [
        "A shaded terrace, an enclosed bedroom and a seat beside an open doorway have different conditions. Before choosing finishes or furniture, consider where each piece will sit, whether it may receive direct sun or rain, and how frequently the space will be used.",
        "Then add the everyday details. Will family gather around the dining table for long meals? Do guests move between the pool and the living area? Will the home be occupied throughout the year or for shorter stays?",
        "These questions turn a broad request for a tropical interior into a brief that reflects your home."
      ]
    },
    {
      "id": "materials",
      "h2": "Choose materials for their setting, not just their appearance",
      "paragraphs": [
        "Wood brings warmth and texture, but its response to moisture belongs in the selection process. Wood exchanges moisture with the surrounding air and can change dimensions as conditions change. A protective finish does not make it unaffected by humidity.",
        "Rather than choosing by species name or photograph alone, ask the supplier about the intended setting, construction, finish and care instructions for the particular piece. A beautiful indoor cabinet and a table intended for an exposed terrace are different specifications.",
        "The same approach applies to metal frames and fittings: confirm suitability for the location and the maintenance the manufacturer recommends. There is no single material choice that removes the need to consider exposure and care."
      ],
      "links": [
        {
          "label": "USDA Wood Handbook",
          "href": "https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr113/ch03.pdf"
        }
      ]
    },
    {
      "id": "upholstery",
      "h2": "Look at the whole upholstered piece",
      "paragraphs": [
        "Fabric colour and texture are only part of choosing a sofa or terrace chair. Ask whether the fabric is intended for the planned use, how the complete cushion should be cared for, and what cleaning or drying arrangements it requires.",
        "Resistance does not mean no maintenance. For example, Sunbrella explains that mildew can develop on dirt left on its fabrics, even though the fabrics themselves do not promote that growth. Its care guidance also distinguishes between different upholstery constructions. Those instructions apply to the specified product; they should not be assumed to suit every textile.",
        "Choose a care routine you can realistically maintain, especially if you use the home only part of the year."
      ],
      "links": [
        {
          "label": "Sunbrella upholstery care",
          "href": "https://www.sunbrella.com/clean-sunbrella-upholstery"
        }
      ]
    },
    {
      "id": "indoor-outdoor",
      "h2": "Connect indoor and outdoor spaces without treating them as identical",
      "paragraphs": [
        "The living room and terrace can share a palette or repeat a texture while using different materials suited to each location. Visual continuity does not require buying the same furniture for both.",
        "Consider the arrangement as well as the pieces: comfortable seating, space to move, the relationship between dining areas, and how the home will feel in the evening. The aim is a connected home that supports everyday activities, rather than separate rooms furnished one purchase at a time."
      ]
    },
    {
      "id": "care",
      "h2": "Agree on care before making the final selections",
      "paragraphs": [
        "Before approving a piece, ask for its care instructions and clarify what happens when the home is unoccupied. Who will look after cushions, notice an issue or arrange the recommended maintenance?",
        "Keep product details and care documents together. This makes it easier to understand what you have selected and to pass the relevant information to whoever helps you look after the home."
      ]
    },
    {
      "id": "next-step",
      "h2": "Bring the decisions together before buying",
      "paragraphs": [
        "Materials, furniture, comfort and care affect one another. Reviewing them as a whole can help you identify conflicts before individual purchases become fixed decisions."
      ],
      "links": [
        {
          "label": "Start with the home design and furnishing guide",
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
  "breadcrumb_current": "Designing for the Riviera Maya climate",
  "hero_link": "Explore the guide",
  "hero_target": "#use",
  "contents": "In this guide",
  "contents_label": "Guide contents",
  "mobile_contents_label": "Guide contents on mobile",
  "hero_alt": "Living area at Mayan Sanctuary, an interior design project by Siamo in Playa del Carmen",
  "hero_caption": "Mayan Sanctuary · Interior design by Siamo",
  "case_alt": "Interior design by Siamo",
  "case_caption": "Interior design by Siamo"
} as const satisfies GuideUI;
