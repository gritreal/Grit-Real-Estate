export interface BlogBlock {
  type: "paragraph" | "heading" | "list" | "table" | "image" | "gallery" | "contact" | "disclaimer";
  text?: string;
  level?: 2 | 3;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  src?: string;
  alt?: string;
  caption?: string;
  images?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  name?: string;
  phone?: string;
  email?: string;
  mls?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  author: {
    name: string;
    role: string;
    image: string;
    slug: string;
  };
  readTime: string;
  tags: string[];
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "45-acres-overbrook-ks-s-ranter-rd",
    title: "45 Acres Near Overbrook, Kansas: Crop Ground, Timber and a Rocky-Bottom Creek",
    excerpt: "45.41 acres on S Ranter Road near Overbrook, KS, with crop ground, mature timber, a creek and a water meter on site. $380,000.",
    coverImage: "/images/blog/overbrook-45-acres-overview.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Overbrook, KS", "Land & Acreage"],
    content: [
      {
        type: "paragraph",
        text: "Most farm ground gives you a field. This tract gives you a field, a timbered edge and a creek with a rocky bottom.",
      },
      {
        type: "paragraph",
        text: "The property covers 45.41 acres along S Ranter Road near Overbrook. It is listed at $380,000, or roughly $8,400 an acre.",
      },
      {
        type: "heading",
        level: 2,
        text: "The land",
      },
      {
        type: "paragraph",
        text: "Open crop ground makes up the working part of the tract, with a winding grassed waterway running through it. Mature timber and wooded cover line the field edges, which adds appeal for wildlife watching and recreation. The views are rolling and rural, and the evening skies are worth staying for.",
      },
      {
        type: "image",
        src: "/images/blog/overbrook-45-acres-creek.jpg",
        alt: "Rocky-bottom creek flowing beneath mature timber on the 45.41-acre tract along S Ranter Road near Overbrook, KS",
        caption: "Rocky-bottom creek bordered by mature trees along the edge of the tract.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/overbrook-45-acres-cropland.jpg",
            alt: "Aerial view of the open crop ground, grassed waterway, and S Ranter Road frontage near Overbrook, Kansas",
            caption: "Open crop ground with a winding grassed waterway and gravel road frontage.",
          },
          {
            src: "/images/blog/overbrook-45-acres-timber-creek.jpg",
            alt: "Top-down aerial showing crop ground meeting mature timber and creek cover on the 45.41-acre parcel",
            caption: "Mature timber and creek cover bordering the working crop ground.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Three ways to look at it",
      },
      {
        type: "list",
        items: [
          "Farm it: Add crop ground to an operation you already run.",
          "Hold it: Own land that is in agricultural use today.",
          "Explore building: Look into a place in the country, once you have confirmed with the county that the tract qualifies.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What is already there",
      },
      {
        type: "list",
        items: [
          "Water: A rural water meter is on the property.",
          "Power: Overhead lines run along the road.",
          "Road: Gravel frontage, publicly maintained.",
          "Flood plain: Listed as not in a flood plain.",
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/overbrook-45-acres-field.jpg",
            alt: "Open crop ground looking toward overhead power lines along S Ranter Road under an evening sky",
            caption: "Open farm ground with overhead power lines running along S Ranter Road.",
          },
          {
            src: "/images/blog/overbrook-45-acres-road-frontage.jpg",
            alt: "Gravel road frontage and rural fence line along S Ranter Road at sunset near Overbrook, KS",
            caption: "Publicly maintained gravel road frontage and golden-hour Kansas views.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What to check before you buy",
      },
      {
        type: "list",
        items: [
          "Building: The land is zoned agricultural. Ask the county about building eligibility before you plan a home.",
          "Sewer: There is no sewer service, so a home would need a private system.",
          "Electric: Ask the utility what it would cost to bring service in from the road.",
          "Crops: Ask about any current farm lease, and who has the right to harvest what is planted.",
          "Taxes: Listed at $3,633 a year.",
          "Financing: The seller will consider cash, conventional or private financing.",
        ],
      },
      {
        type: "paragraph",
        text: "The tract is offered as one complete parcel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Walk it in person",
      },
      {
        type: "paragraph",
        text: "A creek and a timber line are hard to judge from an aerial photo. Call before you visit, and I will help you find the property.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2655783",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including acreage, property lines, utilities, zoning and building eligibility.",
      },
    ],
  },
  {
    slug: "1905-two-story-downtown-garnett-ks-601-e-4th-ave",
    title: "A 1905 Two-Story on a Corner Lot Near Downtown Garnett",
    excerpt: "Updated 1905 two-story in Garnett, KS with 3 beds, 2 baths, upstairs laundry and a detached two-car garage on a corner lot. $160,000.",
    coverImage: "/images/blog/garnett-two-story-exterior.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Garnett, KS", "Residential"],
    content: [
      {
        type: "paragraph",
        text: "The laundry room is upstairs, next to the bedrooms. In a house built in 1905, that is a rare convenience.",
      },
      {
        type: "paragraph",
        text: "601 E 4th Avenue is a three-bedroom, two-bath home with 1,984 square feet, close to downtown Garnett. It is listed at $160,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "Old character, fresh surfaces",
      },
      {
        type: "paragraph",
        text: "Warm wood trim runs through the house against freshly painted white walls. Flooring includes wood, luxury vinyl plank and tile. There is a formal dining room, and the large kitchen has space to cook and gather.",
      },
      {
        type: "paragraph",
        text: "All three bedrooms are upstairs, and they are generously sized.",
      },
      {
        type: "image",
        src: "/images/blog/garnett-two-story-dining.jpg",
        alt: "Formal dining room at 601 E 4th Avenue in Garnett, KS featuring warm original wood trim, hardwood floors, and white walls",
        caption: "Warm original wood trim, hardwood floors, and freshly painted white walls in the formal dining room.",
      },
      {
        type: "heading",
        level: 2,
        text: "Outside",
      },
      {
        type: "paragraph",
        text: "The home sits on a treed corner lot of about 11,200 square feet with a patio, partial privacy fencing and a shed. The detached two-car garage can handle parking, storage or a workshop.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/garnett-two-story-garage.jpg",
            alt: "Inside the detached two-car garage at 601 E 4th Avenue in Garnett, Kansas",
            caption: "Spacious detached two-car garage for parking and storage.",
          },
          {
            src: "/images/blog/garnett-two-story-workshop.jpg",
            alt: "Dedicated workshop space with built-in workbench inside the detached garage",
            caption: "Dedicated workshop space with built-in workbench.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/blog/garnett-two-story-gameroom.jpg",
        alt: "Finished bonus room with pool table inside the detached garage building at 601 E 4th Avenue",
        caption: "Finished bonus space off the workshop, ideal for hobbies or a rec room.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to know",
      },
      {
        type: "list",
        items: [
          "Appliances listed: Refrigerator, gas range, washer and dryer.",
          "Heating and cooling: The home does not have central air. Ask about the current heating and cooling setup when you schedule your showing.",
          "Basement: Full, cellar style.",
          "Utilities: City water and sewer.",
          "HOA dues: None.",
          "Financing: The seller will consider cash or conventional offers.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The neighborhood",
      },
      {
        type: "paragraph",
        text: "Garnett’s local shops and dining are minutes away. You get small-town living inside city limits, with a yard and a garage.",
      },
      {
        type: "heading",
        level: 2,
        text: "Come take a look",
      },
      {
        type: "paragraph",
        text: "Call to set up a showing and see how the updates and the original character work together.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2647986",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including square footage, lot size, room dimensions and zoning.",
      },
    ],
  },
  {
    slug: "1930-farmhouse-8-7-acres-rantoul-ks-2403-vermont-rd",
    title: "A 1930 Farmhouse on 8.7 Creekside Acres Near Rantoul, Kansas",
    excerpt: "4-bed, 2-bath 1930 farmhouse on 8.7 acres with a creek on three sides near Rantoul, KS. Outbuildings, full basement, detached garage. $299,000.",
    coverImage: "/images/blog/rantoul-farmhouse-front.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Rantoul, KS", "Acreage"],
    content: [
      {
        type: "paragraph",
        text: "This farmhouse needs updating. If that sentence made you lean in, keep reading.",
      },
      {
        type: "paragraph",
        text: "2403 Vermont Road is a two-story home built in 1930, set on 8.7 treed acres with a creek wrapping around three sides. It is listed at $299,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "The house",
      },
      {
        type: "paragraph",
        text: "There are four bedrooms and two full baths in 1,466 square feet. The primary bedroom is on the main level, along with the living room, formal dining room, kitchen and a mud and utility room. The other three bedrooms and a full bath are upstairs.",
      },
      {
        type: "paragraph",
        text: "Older details are still here, including wood floors, wood windows and a wood-burning fireplace in the living room. The home also has central air and natural gas heat. The full basement can be reached from inside the house or through a cellar entrance.",
      },
      {
        type: "image",
        src: "/images/blog/rantoul-farmhouse-porch.jpg",
        alt: "Front porch and exterior of the 1930 two-story farmhouse at 2403 Vermont Road near Rantoul, Kansas",
        caption: "Covered front porch, mature shade trees, and detached garage at 2403 Vermont Road.",
      },
      {
        type: "heading",
        level: 2,
        text: "The land and outbuildings",
      },
      {
        type: "paragraph",
        text: "Multiple outbuildings give you space for equipment, animals, a shop or hobbies. There is also a detached three-car garage. The trees and the creek give the place a tucked-away feel.",
      },
      {
        type: "image",
        src: "/images/blog/rantoul-farmhouse-aerial.jpg",
        alt: "Highlighted aerial view of the 8.7 treed acres, outbuildings, and creek treeline at 2403 Vermont Road near Rantoul, KS",
        caption: "Aerial view highlighting the 8.7 treed acres tucked along the creek treeline.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to know up front",
      },
      {
        type: "list",
        items: [
          "Flood plain: The property is listed as being in a flood plain. Look at the flood map and get an insurance quote before you make an offer. Ask how the mapped area sits relative to the house and outbuildings.",
          "Condition: Budget for updates, and get a thorough inspection.",
          "Utilities: Rural water and a septic system.",
          "Schools: Central Heights district.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Who should come look",
      },
      {
        type: "paragraph",
        text: "This one suits a buyer who wants acreage and outbuildings, and who sees a project as a reason to buy. Showings are by appointment.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2652257",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including acreage, property lines, square footage, flood status and zoning.",
      },
    ],
  },
  {
    slug: "10-acres-western-johnson-county-151st-evening-star",
    title: "10 Acres in Western Johnson County With a Pond, a Horse Barn and Room to Build",
    excerpt: "Build on about 10 acres at 151st St and Evening Star Rd in Johnson County, KS. Pond, natural spring and four-stall horse barn. $320,000.",
    coverImage: "/images/blog/joco-10-acres-aerial.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Johnson County, KS", "Land & Acreage"],
    content: [
      {
        type: "paragraph",
        text: "Most building sites start as an empty field. This one already has a pond, mature trees, fencing and a four-stall horse barn.",
      },
      {
        type: "paragraph",
        text: "The property sits at the corner of 151st Street and Evening Star Road, just off hard-surface roads and outside city limits. It is listed at $320,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "The land",
      },
      {
        type: "paragraph",
        text: "The roughly 10 acres mix open ground with mature trees, so you can weigh a sunny homesite against a sheltered one. There is a small pond and a natural spring. The land is in agricultural use today, with hay and horses both listed.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/joco-10-acres-barn.jpg",
            alt: "Four-stall horse barn with pipe-fenced runs surrounded by mature trees on 10 acres in western Johnson County, KS",
            caption: "Four-stall horse barn with fenced runs already in place.",
          },
          {
            src: "/images/blog/joco-10-acres-pond.jpg",
            alt: "Aerial view of the tree-lined pond and green pasture at 151st Street and Evening Star Road",
            caption: "Tree-lined pond and fenced pasture on the roughly 10-acre tract.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What to know before you build",
      },
      {
        type: "list",
        items: [
          "Utilities: Electric and rural water are at the road. Neither is connected to a homesite yet, so ask the water district about meter availability and cost.",
          "Sewer: There is no sewer service. Plan on a private system.",
          "Road: Gravel, publicly maintained.",
          "Survey: The parcel has not been surveyed, and the acreage is an estimate.",
          "Flood plain: Listed as not in a flood plain.",
          "Schools: Gardner Edgerton district.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The location",
      },
      {
        type: "paragraph",
        text: "You get a country setting with a workable drive to Lawrence, Topeka or Kansas City. If you have been trying to keep horses at home without giving up your job in town, put this one on your list.",
      },
      {
        type: "image",
        src: "/images/blog/joco-10-acres-pasture.jpg",
        alt: "Aerial view of the corner of 151st Street and Evening Star Road showing open green pasture and mature trees in Johnson County, KS",
        caption: "Corner of 151st Street and Evening Star Road with open pasture and mature treeline.",
      },
      {
        type: "heading",
        level: 2,
        text: "Walk it in person",
      },
      {
        type: "paragraph",
        text: "Photos flatten land. Call before you visit, and please walk the property instead of driving on it.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2647049",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including acreage, property lines, zoning, restrictions and utilities.",
      },
    ],
  },
  {
    slug: "truman-lake-home-warsaw-mo-29662-hwy-uu",
    title: "A Truman Lake Home Near Warsaw, Ready for Your Finishing Touches",
    excerpt: "4-bed, 3-bath home built in 2021 near Truman Lake in Warsaw, MO. Walk-out basement, in-floor heat, three-car garage. $500,000.",
    coverImage: "/images/blog/truman-lake-home-front.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Warsaw, MO", "Lakefront & Lake View"],
    content: [
      {
        type: "paragraph",
        text: "This house is not finished, and that is the opportunity. The big work is done, and the final touches are yours to choose.",
      },
      {
        type: "paragraph",
        text: "Built in 2021, 29662 Highway UU has four bedrooms, three full baths and roughly 4,000 square feet. It is listed at $500,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "Close to the water",
      },
      {
        type: "paragraph",
        text: "The lot is a little over half an acre and backs to Corps of Engineers land. A short walk takes you to a quiet cove and the water’s edge. The marina is about 1.5 miles away, and there is room to park a boat or RV at home.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/truman-lake-aerial.jpg",
            alt: "Aerial view of 29662 Highway UU overlooking Truman Lake near Warsaw, Missouri",
            caption: "Expansive aerial view of the home and Truman Lake just minutes from the marina.",
          },
          {
            src: "/images/blog/truman-lake-lot-cove.jpg",
            alt: "Top-down aerial highlighting the half-acre lot backing to Corps of Engineers land and the quiet cove",
            caption: "The half-acre lot backs to Corps of Engineers land, a short walk from a quiet cove.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What is already in place",
      },
      {
        type: "list",
        items: [
          "Hydronic in-floor heat on the lower level and in the upstairs main living area",
          "Two-stage, dual-fuel heat pump",
          "On-demand water heater",
          "Floor insulation for sound control",
          "Custom cabinets and a kitchen island",
          "Full walk-out basement with a bedroom",
          "Storm shelter and safe room on the lower level",
          "Attached three-car garage",
          "Deck, porch and covered patio",
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/truman-lake-kitchen.jpg",
            alt: "Custom wood cabinets, granite kitchen island, and open living area at 29662 Highway UU",
            caption: "Custom wood cabinetry and oversized kitchen island already installed.",
          },
          {
            src: "/images/blog/truman-lake-lakeview-windows.jpg",
            alt: "Wall of picture windows overlooking Truman Lake from inside the home",
            caption: "Panoramic Truman Lake views from the main living area windows.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What is left for you",
      },
      {
        type: "paragraph",
        text: "Bring your own ideas for the finishes. Walk through with a contractor, or a careful eye, and price the remaining work before you write an offer. If you plan to finance, ask your lender early how they treat a home that still needs finishing.",
      },
      {
        type: "image",
        src: "/images/blog/truman-lake-rear-exterior.jpg",
        alt: "Rear exterior of 29662 Highway UU showing the full walk-out basement, covered deck, and exterior ready for finishing touches",
        caption: "Full walk-out lower level, deck, and expansive lake-facing windows ready for your finishing touches.",
      },
      {
        type: "heading",
        level: 2,
        text: "The practical details",
      },
      {
        type: "paragraph",
        text: "The home has rural water and a septic system. It sits on a paved, publicly maintained road, has no HOA dues and is listed as not in a flood plain.",
      },
      {
        type: "heading",
        level: 2,
        text: "See it for yourself",
      },
      {
        type: "paragraph",
        text: "Showings are by appointment. Come see the house, then walk down to the cove.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2653320",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including square footage, lot size, property lines, restrictions and lake access.",
      },
    ],
  },
  {
    slug: "10-wooded-acres-barnett-missouri-16426-grace-rd",
    title: "10 Wooded Acres Near Barnett, Missouri for Hunting, Camping or Going Off-Grid",
    excerpt: "About 10.13 wooded acres near Barnett, MO, within reach of Lake of the Ozarks. No listed restrictions. $60,000.",
    coverImage: "/images/blog/barnett-acres-canopy.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Barnett, MO", "Land & Acreage"],
    content: [
      {
        type: "paragraph",
        text: "There is no power, no sewer and no road frontage here. For the right buyer, that is the point.",
      },
      {
        type: "paragraph",
        text: "This tract at 16426 Grace Road covers about 10.13 wooded acres in Morgan County. It is listed at $60,000, or roughly $5,900 an acre.",
      },
      {
        type: "heading",
        level: 2,
        text: "The land",
      },
      {
        type: "paragraph",
        text: "Expect mature timber, abundant wildlife and a secluded feel. There are no buildings on the property, and no covenants or restrictions are listed. Nearby towns and Lake of the Ozarks amenities are within a reasonable drive.",
      },
      {
        type: "image",
        src: "/images/blog/barnett-acres-trail.jpg",
        alt: "Wooded ridge and leaf-covered trail through mature oak timber at 16426 Grace Road near Barnett, MO",
        caption: "Mature hardwood timber and quiet wooded ridge at 16426 Grace Road.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ways to use it",
      },
      {
        type: "list",
        items: [
          "A hunting retreat",
          "A weekend camping spot",
          "An off-grid setup",
          "A future homesite, once you have confirmed utilities and access",
          "A long-term land holding",
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/barnett-acres-aerial.jpg",
            alt: "Top-down aerial view of the secluded wooded clearing near Barnett, Missouri",
            caption: "Top-down aerial view of the secluded clearing tucked inside the timber.",
          },
          {
            src: "/images/blog/barnett-acres-timber.jpg",
            alt: "Elevated view of mature hardwood trees and evergreens on the 10.13-acre Morgan County tract",
            caption: "Open hardwood understory and natural wildlife cover across the tract.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Do this homework first",
      },
      {
        type: "list",
        items: [
          "Access: You reach the property by easement. Read the recorded easement and confirm it covers how you plan to use the land, including construction traffic and utility lines.",
          "Well: The listing describes a well already in place. Verify its condition, output and water quality.",
          "Power and sewer: Neither is in place. Price out solar or a line extension, and a septic system.",
          "Internet: No provider is listed.",
          "Survey: There is no survey, so the acreage and boundaries are approximate.",
          "Zoning: Listed as residential.",
        ],
      },
      {
        type: "paragraph",
        text: "Annual taxes were listed at $117 for 2025.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/blog/barnett-acres-well.jpg",
            alt: "Existing hand-pump well located on the wooded property near Barnett, MO",
            caption: "Existing well setup on the property.",
          },
          {
            src: "/images/blog/barnett-acres-ridge.jpg",
            alt: "Wooded hillside with mature oaks and cedars in Morgan County, Missouri",
            caption: "Secluded timbered slope with mature oak and cedar trees.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Walk the property",
      },
      {
        type: "paragraph",
        text: "Ten wooded acres look much the same in every photo. Call to arrange a visit and get directions to the easement.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "3586791",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including acreage, access, well, zoning, restrictions and utilities.",
      },
    ],
  },
  {
    slug: "tjs-mainstreet-grill-overbrook-ks",
    title: "Own TJ’s Mainstreet Grill in Overbrook: Building and Business Together",
    excerpt: "TJ’s Mainstreet Grill in Overbrook, KS is for sale as a turnkey restaurant and bar, building and business included. $225,000, negotiable.",
    coverImage: "/images/blog/tjs-mainstreet-grill-exterior.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Overbrook, KS", "Commercial"],
    content: [
      {
        type: "paragraph",
        text: "Opening a restaurant usually means finding a space, building a kitchen and then waiting for customers. TJ’s Mainstreet Grill already has all three.",
      },
      {
        type: "paragraph",
        text: "The Overbrook restaurant and bar at 309 Maple Street is for sale as a turnkey operation, with the real estate and the business included. The asking price is $225,000. The price is negotiable, and the seller is motivated.",
      },
      {
        type: "heading",
        level: 2,
        text: "What the price includes",
      },
      {
        type: "list",
        items: [
          "The building, with 4,465 total square feet",
          "The operating business, its name and its goodwill",
          "Furniture, fixtures and equipment",
          "Inventory and signs",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "An established business",
      },
      {
        type: "paragraph",
        text: "TJ’s has a loyal local following, and regulars know it for the patty melt and prime rib. The business is offered as a profitable operation. Financials are available after you sign a nondisclosure agreement, so you can check the numbers yourself.",
      },
      {
        type: "image",
        src: "/images/blog/tjs-mainstreet-grill-bar.jpg",
        alt: "Interior bar and seating at TJ's Mainstreet Grill in Overbrook, Kansas",
        caption: "The established bar area inside TJ’s Mainstreet Grill at 309 Maple Street.",
      },
      {
        type: "heading",
        level: 2,
        text: "The kitchen and dining room",
      },
      {
        type: "paragraph",
        text: "The full commercial kitchen includes a walk-in cooler, hood system, grill and fryers. Seating capacity is approximately 120.",
      },
      {
        type: "image",
        src: "/images/blog/tjs-mainstreet-grill-dining.jpg",
        alt: "Bar and dining room view inside TJ's Mainstreet Grill in Overbrook, KS",
        caption: "Bar and dining room area with seating capacity for approximately 120 guests.",
      },
      {
        type: "heading",
        level: 2,
        text: "The location",
      },
      {
        type: "paragraph",
        text: "TJ’s is in the heart of Overbrook, just off US-56, within reach of both locals and highway travelers. The property is zoned C2 and has on-street parking.",
      },
      {
        type: "heading",
        level: 2,
        text: "Separate office space",
      },
      {
        type: "paragraph",
        text: "The building also includes separate office space, listed at about 600 square feet. Ask for the current lease terms and rental income.",
      },
      {
        type: "heading",
        level: 2,
        text: "Questions to ask",
      },
      {
        type: "list",
        items: [
          "What do the last few years of financials show?",
          "Which licenses and permits will you need to apply for in your own name?",
          "What is the age and condition of the major equipment?",
          "What transition help is available from the current owner?",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Take the next step",
      },
      {
        type: "paragraph",
        text: "This could suit an owner-operator who wants a running start, or an investor who wants the building and the business together. Tours are by appointment, so please call instead of asking the staff.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2627166",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including financials, square footage, lease terms, zoning, licensing and included items.",
      },
    ],
  },
  {
    slug: "updated-ottawa-triplex-417-w-2nd-st",
    title: "An Updated Ottawa Triplex: Rent All Three Units, or Live in One",
    excerpt: "Updated triplex at 417 W 2nd St in Ottawa, KS. One 3-bed unit, two 1-bed units, shared laundry and a corner lot. $242,000.",
    coverImage: "/images/blog/ottawa-triplex-exterior.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Ottawa, KS", "Multi-Family"],
    content: [
      {
        type: "paragraph",
        text: "One building, three apartments and two ways to use it. Rent every unit, or live in one and let the other two help with the costs.",
      },
      {
        type: "paragraph",
        text: "417 W 2nd Street is a two-story triplex in Ottawa, built in 1900 and updated inside. It has 2,600 finished square feet and is listed at $242,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "The units",
      },
      {
        type: "table",
        headers: ["Unit", "Bedrooms", "Baths"],
        rows: [
          ["Apartment A", "3", "2"],
          ["Apartment B", "1", "1"],
          ["Apartment C", "1", "1"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What has been updated",
      },
      {
        type: "list",
        items: [
          "Luxury vinyl plank flooring",
          "Kitchens with shaker-style cabinetry",
          "Refreshed bathrooms",
          "Fresh paint and modern fixtures",
        ],
      },
      {
        type: "image",
        src: "/images/blog/ottawa-triplex-interior.jpg",
        alt: "Updated interior of 417 W 2nd Street triplex showing luxury vinyl plank flooring and kitchen with shaker-style cabinetry",
        caption: "Updated interior featuring luxury vinyl plank flooring, fresh paint, and shaker-style cabinetry.",
      },
      {
        type: "heading",
        level: 2,
        text: "The building and lot",
      },
      {
        type: "paragraph",
        text: "The home still has its curb appeal, with a wraparound porch on a corner lot of about a quarter acre. Vinyl siding keeps exterior upkeep low. There is off-street parking and a shared on-site laundry.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to know",
      },
      {
        type: "list",
        items: [
          "Leases: Month to month.",
          "Management: The owner manages the property today.",
          "Utilities: City water and sewer, with individual water heaters.",
          "Flood plain: Listed as not in a flood plain.",
          "HOA dues: None.",
          "Financing: The seller will consider cash or conventional offers.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Run your own numbers",
      },
      {
        type: "paragraph",
        text: "Ask for the current rent roll, the leases and a year of actual expenses, including which bills the owner pays. Confirm with the city how the property is zoned and that three units are allowed. Then compare the real net income with the price.",
      },
      {
        type: "heading",
        level: 2,
        text: "See all three units",
      },
      {
        type: "paragraph",
        text: "Call to schedule a private showing. Some units may be occupied, so please do not stop by unannounced.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
        mls: "2632623",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including income, expenses, leases, zoning, square footage and lot size.",
      },
    ],
  },
  {
    slug: "overbrook-farmhouse-5-acres-or-10",
    title: "One Overbrook Farmhouse, Two Ways to Buy It: 5 Acres or 10",
    excerpt: "Choose 5 or 10 acres with this 3-bedroom farmhouse and barn five minutes from Overbrook, KS. From $210,000.",
    coverImage: "/images/blog/overbrook-farmhouse.jpg",
    date: "December 29, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "2 min read",
    tags: ["Featured Listings", "Overbrook, KS", "Acreage"],
    content: [
      {
        type: "paragraph",
        text: "How much land do you actually want to mow, fence and feed? At 190 N 300 Road, you get to decide.",
      },
      {
        type: "paragraph",
        text: "The same three-bedroom farmhouse and barn are offered with your choice of acreage:",
      },
      {
        type: "table",
        headers: ["Option", "Acreage", "Price", "MLS#"],
        rows: [
          ["Smaller tract", "About 5 acres", "$210,000", "2650513"],
          ["Larger tract", "About 10 acres", "$275,000", "2652587"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The house",
      },
      {
        type: "paragraph",
        text: "The two-story home is more than 100 years old and has 1,347 square feet, three bedrooms and one full bath. It has vinyl siding, a composition roof, central air and a stone cellar with an inside entrance.",
      },
      {
        type: "heading",
        level: 2,
        text: "The barn and land",
      },
      {
        type: "paragraph",
        text: "Bring your animals. The barn is ready for livestock, equipment or storage, and there is open ground to garden, roam or start a project. It could work as a hobby farm or a horse property.",
      },
      {
        type: "heading",
        level: 2,
        text: "Which option fits?",
      },
      {
        type: "paragraph",
        text: "Five acres may be plenty for a garden, a few animals and some elbow room, at the lower price. Ten gives you about twice the ground for animals and projects. Walk both before you choose.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to know",
      },
      {
        type: "list",
        items: [
          "Survey: Final acreage for either option will be set by a legal survey.",
          "Taxes: The current figure will be adjusted once the tract is split, so ask before you budget.",
          "Utilities: Rural water and a septic system.",
          "Flood plain: Listed as not in a flood plain.",
          "HOA dues: None.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The location",
      },
      {
        type: "paragraph",
        text: "The property is about five minutes east of Overbrook, with easy highway access for commuting to Topeka, Lawrence, Ottawa or the Kansas City metro.",
      },
      {
        type: "heading",
        level: 2,
        text: "Schedule a showing",
      },
      {
        type: "paragraph",
        text: "Showings are by appointment. Ask to see where the 5-acre and 10-acre lines are expected to fall.",
      },
      {
        type: "contact",
        name: "Jenna Pearce, Grit Real Estate LLC",
        phone: "785-218-8577",
        email: "RealEstateGrit@gmail.com",
      },
      {
        type: "disclaimer",
        text: "Price and availability may change. Buyer to verify all information, including acreage, property lines, square footage, taxes, zoning and restrictions.",
      },
    ],
  },
  {
    slug: "5-tips-for-first-time-homebuyers-in-kansas-city",
    title: "5 Tips for First-Time Homebuyers in Kansas City",
    excerpt: "Buying your first home can feel overwhelming. Here are 5 essential tips to help Kansas City buyers navigate the market with confidence.",
    coverImage: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    date: "August 20, 2026",
    author: {
      name: "Jenna Pearce",
      role: "Broker | Founder",
      image: "/agents/jenna_v2.jpg",
      slug: "jenna-pearce",
    },
    readTime: "5 min read",
    tags: ["Home Buying", "Kansas City", "Finance"],
    content: [
      {
        type: "paragraph",
        text: "The Kansas City real estate market is dynamic, vibrant, and full of opportunities. For first-time homebuyers, however, the process can feel like a maze. Understanding local neighborhoods, budgeting properly, and knowing what to expect during negotiations are critical to landing your dream home without the stress.",
      },
      {
        type: "paragraph",
        text: "At Grit Real Estate, we believe in arming our clients with the knowledge they need to make bold decisions. Here are five crucial tips for anyone looking to buy their first home in the KC Metro area.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Get Pre-Approved Before You Start Looking",
      },
      {
        type: "paragraph",
        text: "Before you scroll through listings or attend open houses, speak with a trusted local lender. A pre-approval letter does two things: it gives you a realistic budget so you don't fall in love with a home outside your price range, and it shows sellers that you are a serious, qualified buyer when you make an offer.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Research KC Neighborhoods Individually",
      },
      {
        type: "paragraph",
        text: "Kansas City is a collection of unique enclaves, each with its own charm, pricing, and amenities. From the historic streets of Brookside and the bustling energy of the Crossroads to the family-friendly suburbs of Overland Park and Lee's Summit, make sure you spend time exploring. Drive the streets at different times of day, check commute times, and research local schools.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Account for Hidden Costs",
      },
      {
        type: "paragraph",
        text: "Your monthly mortgage payment is only one part of homeownership. When calculating your budget, don't forget to factor in:",
      },
      {
        type: "list",
        items: [
          "Property taxes (which vary between Kansas and Missouri sides)",
          "Homeowners insurance",
          "Maintenance and emergency funds (we recommend setting aside 1% of the home value annually)",
          "HOA fees, if applicable in your desired neighborhood",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "4. Differentiate Between 'Needs' and 'Wants'",
      },
      {
        type: "paragraph",
        text: "It is rare to find a first home that checks every single box. Make a list of 'must-haves' (e.g., location, number of bedrooms, a functional kitchen) and 'nice-to-haves' (e.g., granite countertops, a finished basement, or a specific paint color). Focus on structural elements and layout, as cosmetic details can always be updated later.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. Partner with a Hardworking Local Agent",
      },
      {
        type: "paragraph",
        text: "As a first-time buyer, you need an advocate in your corner who understands local market trends, knows how to negotiate contract terms, and has the grit to see the deal through. A good agent will guide you through inspections, appraisals, and closing documents, ensuring your interests are protected at every turn.",
      },
    ],
  },
  {
    slug: "how-to-prepare-your-home-for-sale-checklist",
    title: "How to Prepare Your Home for Sale: A Complete Checklist",
    excerpt: "Ready to list your property? Follow our ultimate checklist to maximize your home value and attract serious buyers fast.",
    coverImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    date: "August 15, 2026",
    author: {
      name: "Megan Reuter",
      role: "Realtor",
      image: "/agents/megan_v2.jpg",
      slug: "megan-reuter",
    },
    readTime: "6 min read",
    tags: ["Selling Tips", "Home Improvement"],
    content: [
      {
        type: "paragraph",
        text: "First impressions are everything when listing your home. Buyers are looking for properties that feel clean, spacious, and move-in ready. Investing a bit of time and effort into preparing your home before it hits the market can result in higher offers and less time on market.",
      },
      {
        type: "paragraph",
        text: "To help you stay organized, we've put together a comprehensive checklist to prepare your home for professional photos and showings.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Declutter and Depersonalize",
      },
      {
        type: "paragraph",
        text: "The goal is to allow buyers to visualize themselves living in your home. This is much easier when they aren't looking at your family photos or personal items.",
      },
      {
        type: "list",
        items: [
          "Pack away family photographs, diplomas, and highly personal decor.",
          "Clear kitchen countertops, leaving only a few decorative items (like a bowl of fresh fruit).",
          "Organize closets and cabinets; buyers will open them, and spacious storage is a huge selling point.",
          "Donate or store excess furniture to make rooms feel larger.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Tackle Deep Cleaning",
      },
      {
        type: "paragraph",
        text: "A clean home signals to buyers that the property has been well-maintained. Consider hiring a professional service for a top-to-bottom deep clean.",
      },
      {
        type: "list",
        items: [
          "Wash windows inside and out to let in maximum natural light.",
          "Steam clean carpets and polish hardwood floors.",
          "Scrub grout line in bathrooms and kitchens.",
          "Ensure the home smells fresh—avoid heavy artificial scents, opting instead for neutral, clean air.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Make Minor Repairs",
      },
      {
        type: "paragraph",
        text: "Small defects can raise red flags for buyers, making them wonder if larger, hidden issues exist.",
      },
      {
        type: "list",
        items: [
          "Fix leaky faucets and running toilets.",
          "Replace burnt-out lightbulbs with high-efficiency LEDs (warm white creates a cozy feel).",
          "Patch holes in drywall and touch up paint.",
          "Tighten loose cabinet hardware and door handles.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Boost Curb Appeal",
      },
      {
        type: "paragraph",
        text: "A buyer's experience begins the moment they pull up to the curb. Make sure your home's exterior invites them inside.",
      },
      {
        type: "list",
        items: [
          "Mow the lawn, trim bushes, and weed the flower beds.",
          "Power-wash the driveway, sidewalks, and siding.",
          "Paint or replace a worn front door, and add a fresh, clean welcome mat.",
          "Add potted flowers near the entryway for a splash of color.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Partner with an Expert Stager",
      },
      {
        type: "paragraph",
        text: "Every home has a unique story, and staging is how we tell it. At Grit Real Estate, we work with sellers to highlight their home's best features, ensuring it stands out in online listings and looks spectacular during showings.",
      },
    ],
  },
  {
    slug: "understanding-the-midwest-real-estate-market",
    title: "Understanding the Midwest Real Estate Market in 2026",
    excerpt: "A look at the current housing trends, inventory shifts, and interest rate updates across Kansas and Missouri.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    date: "August 1, 2026",
    author: {
      name: "Pamela Brandt",
      role: "Realtor",
      image: "/agents/pamela_v2.jpg",
      slug: "pamela-brandt",
    },
    readTime: "4 min read",
    tags: ["Market Trends", "Midwest"],
    content: [
      {
        type: "paragraph",
        text: "The real estate market has seen significant shifts over the past few seasons, and the Midwest is no exception. Known for its stability, affordability, and strong economic base, Kansas and Missouri have continued to draw attention from both local buyers and out-of-state relocations.",
      },
      {
        type: "paragraph",
        text: "Whether you are planning to buy, sell, or simply keep an eye on your home's equity, understanding these macro trends will help you make informed decisions.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Steady Demand and Healthy Pricing",
      },
      {
        type: "paragraph",
        text: "While some coastal markets have seen pricing volatility, the Midwest remains remarkably resilient. Home prices in the Kansas City metro and surrounding rural communities continue to show steady, sustainable appreciation. This growth is backed by genuine local demand, low unemployment, and the area's reputation as an affordable place to raise a family.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. The Inventory Challenge",
      },
      {
        type: "paragraph",
        text: "Inventory—the number of homes available for sale—remains below historical averages. Because many homeowners are locked into lower mortgage rates from years past, they are choosing to stay put. This limited supply means well-priced, high-quality homes are still seeing competitive offers, sometimes within days of hitting the market.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Interest Rate Stabilization",
      },
      {
        type: "paragraph",
        text: "Interest rates have begun to stabilize, bringing a sense of predictability back to the market. Buyers are adapting to the current rate environment, recognizing that refinancing is always an option in the future if rates decline further. The stability has prompted many buyers who sat on the sidelines in 2024 and 2025 to re-enter the market.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. The Rise of Suburban and Rural-Edge Markets",
      },
      {
        type: "paragraph",
        text: "With remote and hybrid work schedules here to stay, buyers are willing to trade a shorter commute for more square footage and larger yards. We are seeing increased interest in communities on the outer edges of major hubs—towns that offer peaceful, close-knit living while remaining within driving distance of city amenities.",
      },
      {
        type: "heading",
        level: 2,
        text: "What This Means For You",
      },
      {
        type: "paragraph",
        text: "If you are selling, preparation and strategic pricing are key to maximizing your return. If you are buying, patience, clear budgeting, and swift action when the right home appears are essential. No matter your goals, having an expert team like Grit Real Estate on your side ensures you navigate these market waters with confidence.",
      },
    ],
  },
];
