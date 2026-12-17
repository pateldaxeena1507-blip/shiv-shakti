// ============================================================================
// SERVICES & PROJECTS DATA (Plain JavaScript)
// Every single service (12) and project (12) has its own distinct design &
// Before/After photo pair matching its exact name and category.
// ============================================================================

window.ShivShaktiData = (() => {
  const PAIRS = {
    kitchenWalnut: {
      before: "assets/work/kitchen-before.jpg",
      after: "assets/work/kitchen-after.jpg",
    },
    kitchenSage: {
      before: "assets/work/kitchen2-before.jpg",
      after: "assets/work/kitchen2-after.jpg",
    },
    bedroomTeak: {
      before: "assets/work/bedroom-before.jpg",
      after: "assets/work/bedroom-after.jpg",
    },
    bedroomFluted: {
      before: "assets/work/bedroom2-before.jpg",
      after: "assets/work/bedroom2-after.jpg",
    },
    livingFlutedTv: {
      before: "assets/work/living-before.jpg",
      after: "assets/work/living-after.jpg",
    },
    livingArchitectural: {
      before: "assets/work/living-arch-before.jpg",
      after: "assets/work/living-arch-after.jpg",
    },
    livingScandi: {
      before: "assets/work/living2-before.jpg",
      after: "assets/work/living2-after.jpg",
    },
    homeCustom: {
      before: "assets/work/home-custom-before.jpg",
      after: "assets/work/home-custom-after.jpg",
    },
    wardrobeSliding: {
      before: "assets/work/wardrobe-before.jpg",
      after: "assets/work/wardrobe-after.jpg",
    },
    wardrobeMinimalTeak: {
      before: "assets/work/wardrobe2-before.jpg",
      after: "assets/work/wardrobe2-after.jpg",
    },
    officeWorkstations: {
      before: "assets/work/office-before.jpg",
      after: "assets/work/office-after.jpg",
    },
    officeCorridor: {
      before: "assets/work/office2-before.jpg",
      after: "assets/work/office2-after.jpg",
    },
    officeTimberStudio: {
      before: "assets/work/studio-before.jpg",
      after: "assets/work/studio-after.jpg",
    },
    cafeRoastery: {
      before: "assets/work/cafe-before.jpg",
      after: "assets/work/cafe-after.jpg",
    },
    restaurantFineDine: {
      before: "assets/work/restaurant-before.jpg",
      after: "assets/work/restaurant-after.jpg",
    },
    commercialBistro: {
      before: "assets/work/bistro-before.jpg",
      after: "assets/work/bistro-after.jpg",
    },
  };

  const SERVICES = [
    // Residential Furniture (6 — all unique photos)
    {
      id: "bedroom-furniture",
      beforeImage: PAIRS.bedroomTeak.before,
      beforeAlt:
        "Bare unfurnished apartment bedroom prior to custom bed and wardrobe installation",
      name: "Bedroom Furniture",
      category: "Residential",
      description:
        "Hydraulic storage beds, upholstered headboards, bedside tables, and dressing consoles crafted for serene everyday comfort.",
      longDescription:
        "Your bedroom should combine restful warmth with clutter-free storage. We design and fabricate custom hydraulic box beds, cushioned or fluted timber headboards, matching bedside tables, study/vanity corners, and full dressing consoles built strictly to your room dimensions.",
      idealFor: "Master Bedrooms, Guest Rooms, Kids Bedrooms & Villas",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "18mm BWP / Commercial Grade Plywood & Seasoned Hardwood",
        finishes: "Natural Teak Veneer, Matte Laminate, Acrylic or PU Polish",
        hardware: "Heavy-Duty Hydraulic Lift Channels & Soft-Close Drawer Slides",
      },
      highlights: [
        "Noise-free hydraulic storage bed frames with strong steel lift brackets",
        "Custom padded, fluted wood, or cane-accented headboards",
        "Matching floating or floor-standing bedside tables with concealed wiring",
        "Integrated dressing mirror units with hidden jewelry & cosmetic organizers",
      ],
      image: PAIRS.bedroomTeak.after,
      imageAlt:
        "Completed Indian master bedroom with teak platform bed, upholstered headboard, and full wardrobe",
    },
    {
      id: "modular-kitchen",
      beforeImage: PAIRS.kitchenWalnut.before,
      beforeAlt:
        "Bare cement-plastered kitchen walls and open kadappa granite platform before modular work",
      name: "Modular Kitchen",
      category: "Residential",
      description:
        "Ergonomic L-shaped, U-shaped, and island kitchens with moisture-resistant ply, soft-close channels, and sleek finishes.",
      longDescription:
        "Built for heavy Indian cooking workflows and effortless upkeep, our modular kitchens combine calibrated moisture-resistant BWP marine plywood carcasses with precision-aligned drawers, corner carousels, tall pantry units, and easy-to-clean shutter finishes.",
      idealFor: "New Apartments, Independent Homes, Kitchen Renovations",
      timeline: "3 – 5 Weeks",
      materials: {
        core: "IS:710 BWP Marine Plywood / HDHMR Moisture-Resistant Carcass",
        finishes: "High-Gloss Acrylic, Matte Anti-Fingerprint Laminate, Fluted Glass & PU",
        hardware: "Soft-Close Tandem Drawers, Pantry Pull-Outs & Corner Magic Units",
      },
      highlights: [
        "Tailored L-shaped, U-shaped, parallel, or island kitchen ergonomics",
        "Moisture-proof under-sink aluminum/PVC lining and ventilation cutouts",
        "Dedicated tall units for built-in microwave, OTG, and bottle pull-outs",
        "Concealed profile lighting under overhead cabinets for crisp counter visibility",
      ],
      image: PAIRS.kitchenWalnut.after,
      imageAlt:
        "Completed custom Indian modular kitchen with walnut base cabinets, cream shutters, and tall pantry",
    },
    {
      id: "wardrobes",
      beforeImage: PAIRS.wardrobeSliding.before,
      beforeAlt:
        "Bare plastered recessed wall with contractor pencil marks and concrete loft slab before wardrobe install",
      name: "Wardrobes",
      category: "Residential",
      description:
        "Floor-to-ceiling sliding, hinged, and walk-in wardrobes engineered with smart internal organizers and mirror shutters.",
      longDescription:
        "Maximize every square foot of wall height with custom floor-to-ceiling wardrobes and loft storage. Whether you prefer sleek sliding tracks for compact bedrooms or grand walk-in closets with glass shutters and warm sensor lighting, every compartment is planned around your wardrobe.",
      idealFor: "Master Suites, Walk-In Closets, Compact Bedrooms & Kids Rooms",
      timeline: "2 – 3 Weeks",
      materials: {
        core: "18mm Calibrated Commercial / BWP Plywood with 1mm Edge Banding",
        finishes: "Veneer, Textured Laminate, Lacquered Glass & Fluted Profiles",
        hardware: "Smooth-Glide Sliding Channels, Soft-Close Hinges & Trouser Pull-Outs",
      },
      highlights: [
        "Floor-to-ceiling design with seamless overhead loft storage",
        "Custom internal dividers for sarees, blazers, drawers, and locker safes",
        "Aluminum-framed tinted glass or full-length mirror shutter options",
        "Motion-sensor LED strip lighting inside hanging bays",
      ],
      image: PAIRS.wardrobeSliding.after,
      imageAlt:
        "Completed sliding teak laminate wardrobe with frosted glass band, loft cabinets, and dressing console",
    },
    {
      id: "living-room-furniture",
      beforeImage: PAIRS.livingArchitectural.before,
      beforeAlt:
        "Empty unfurnished architectural living room with timber window frames and bare plank flooring before sofa and table installation",
      name: "Living Room Furniture",
      category: "Residential",
      description:
        "Bespoke sofas, wooden coffee tables, accent consoles, and wall paneling that anchor warm, welcoming living spaces.",
      longDescription:
        "Your living room sets the tone for the entire home. We craft solid-wood and upholstered seating, sculptural center tables, foyer shoe & key consoles, dining sets, and architectural wall paneling tailored to your room's traffic flow and natural light.",
      idealFor: "Living Rooms, Drawing Rooms, Foyers & Open-Plan Lounges",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "Seasoned Teak / Marandi Solid Wood & High-Density Foam Framing",
        finishes: "Melamine / PU Wood Polish, Natural Veneer & Performance Fabrics",
        hardware: "Concealed Console Hinges, Brass Inlays & Felt Floor Glides",
      },
      highlights: [
        "Custom L-shaped, 3+2, or lounge sofas sized cleanly to room proportions",
        "Solid-wood coffee tables, nesting side tables, and entryway consoles",
        "Fluted timber, brass inlay, or stone-cladded feature wall paneling",
        "Matching dining tables and crockery sideboards for open living-dining plans",
      ],
      image: PAIRS.livingArchitectural.after,
      imageAlt:
        "Spacious contemporary living room with custom sofa, solid wood center table, and architectural wood trim",
    },
    {
      id: "tv-units",
      beforeImage: PAIRS.livingFlutedTv.before,
      beforeAlt:
        "Bare TV wall with exposed electrical conduit and socket cutouts before fluted walnut paneling",
      name: "TV Units",
      category: "Residential",
      description:
        "Floating media consoles, fluted wooden backdrops, concealed cable routing, and ambient LED display niches.",
      longDescription:
        "Turn your entertainment wall into an uncluttered focal point. Our custom TV units hide every set-top box, router, and power cable behind clean access panels while pairing floating storage drawers with warm wood louvers and backlit display shelves.",
      idealFor: "Living Rooms, Family Lounges & Master Bedroom Media Walls",
      timeline: "1 – 2 Weeks",
      materials: {
        core: "18mm Moisture-Resistant Plywood & Charcoal/Wood Louver Panels",
        finishes: "Walnut Veneer, Matte Laminate, Marble-Look Laminate & Profile LED",
        hardware: "Push-to-Open / Soft-Close Drawer Channels & Hidden Wire Grommets",
      },
      highlights: [
        "100% concealed HDMI, power, and Wi-Fi router wire management",
        "Floating bottom consoles for effortless floor cleaning underneath",
        "Warm backlit display niches for books, art pieces, and soundbars",
        "Engineered wall-mount reinforcement for large-format 55–85 inch TVs",
      ],
      image: PAIRS.livingFlutedTv.after,
      imageAlt:
        "Completed fluted walnut TV panel and floating media console in a sunlit living room",
    },
    {
      id: "customized-home-furniture",
      beforeImage: PAIRS.homeCustom.before,
      beforeAlt:
        "Bare plastered apartment wall with exposed electrical switchboxes before bespoke home woodwork and paneling",
      name: "Customized Home Furniture",
      category: "Residential",
      description:
        "Tailor-made study desks, pooja units, crockery cabinets, shoe racks, and full-home turnkey woodwork built to measure.",
      longDescription:
        "Every home has unique corners and traditions that ready-made furniture never fits properly. We build bespoke pooja mandirs, ergonomic work-from-home study stations, bar/crockery cabinets, utility laundry storage, and complete full-home turnkey woodwork.",
      idealFor: "Full-Home Contracting, Study Rooms, Pooja Corners & Balconies",
      timeline: "2 – 6 Weeks (Scope Dependent)",
      materials: {
        core: "BWP / MR Plywood, Seasoned Timber & Corian / Stone Accents",
        finishes: "CNC Jaali Cuts, Gold Brass Accents, Veneers & Matte Laminates",
        hardware: "Soft-Close Hinges, Lockable Drawers & Glass Display Fittings",
      },
      highlights: [
        "Custom pooja units with CNC wood jaali, bell niches, and drawer storage",
        "Ergonomic study & WFH desks with overhead bookcases and task lighting",
        "Glass-front crockery units, bar counters, and ventilated shoe cabinets",
        "Single-contract full-home execution across all rooms with unified finishes",
      ],
      image: PAIRS.homeCustom.after,
      imageAlt:
        "Bespoke residential seating, solid wood side tables, and custom wall paneling",
    },

    // Commercial Furniture (6 — all unique photos)
    {
      id: "office-furniture",
      beforeImage: PAIRS.officeWorkstations.before,
      beforeAlt:
        "Bare commercial office concrete shell with floor electrical conduits prior to workstation fit-out",
      name: "Office Furniture",
      category: "Commercial",
      description:
        "Executive cabins, conference tables, storage credenzas, and acoustic partitions built for productive modern offices.",
      longDescription:
        "Create an organized, impressive workplace that reflects your company's professionalism. We fabricate executive MD desks, boardroom conference tables with integrated power boxes, file credenzas, and sleek wood-and-glass cabin partitions.",
      idealFor: "Corporate Offices, CA/Law Practices, Clinics & Co-Working Studios",
      timeline: "2 – 5 Weeks",
      materials: {
        core: "Heavy-Duty Commercial Plywood, Blockboard & Powder-Coated Steel",
        finishes: "Scratch-Resistant Textured Laminate, Veneer & Toughened Glass",
        hardware: "Flip-Top Power Boxes, Cable Trays & Central-Lock Pedestals",
      },
      highlights: [
        "Large conference tables with concealed pop-up HDMI/power modules",
        "Executive desks paired with matching back-credenza storage",
        "Wood-framed toughened glass partitions for quiet acoustic cabins",
        "Durable scratch- and stain-resistant surfaces built for daily team use",
      ],
      image: PAIRS.officeWorkstations.after,
      imageAlt:
        "Completed corporate office with walnut modular workstations, storage walls, and glass manager cabin",
    },
    {
      id: "cafe-furniture",
      beforeImage: PAIRS.cafeRoastery.before,
      beforeAlt:
        "Raw cement-plastered commercial shell with exposed plumbing stub-outs before cafe fit-out",
      name: "Cafe Furniture",
      category: "Commercial",
      description:
        "Durable solid-wood cafe tables, bar stools, barista service counters, and cozy banquette seating with high-traffic finishes.",
      longDescription:
        "Great cafes keep guests lingering comfortably while withstanding non-stop daily service. We craft solid-wood and metal-base cafe tables, custom espresso/POS counters, pastry display cladding, communal benches, and cozy cushioned banquettes.",
      idealFor: "Coffee Shops, Bakeries, Dessert Parlors & Tea Lounges",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "Seasoned Solid Wood, BWP Marine Ply & Mild Steel Frames",
        finishes: "Waterproof Matte PU Coating, Compact Laminate & Commercial Fabric",
        hardware: "Heavy-Duty Leveling Glides, Concealed Cash Drawers & Stainless Trim",
      },
      highlights: [
        "Spill- and heat-resistant sealed tabletops built for continuous turnover",
        "Ergonomic barista/POS counters planned around coffee machine & sink plumbing",
        "Space-maximizing wall banquette seating with under-bench storage",
        "Custom menu boards, condiment stations, and warm timber wall cladding",
      ],
      image: PAIRS.cafeRoastery.after,
      imageAlt:
        "Completed cafe interior with solid wood tables, leather booth seating, slatted wall, and barista counter",
    },
    {
      id: "restaurant-furniture",
      beforeImage: PAIRS.restaurantFineDine.before,
      beforeAlt:
        "Raw concrete commercial restaurant shell with bare columns and ceiling wires prior to dining interior buildout",
      name: "Restaurant Furniture",
      category: "Commercial",
      description:
        "Custom dining tables, upholstered booths, host desks, and architectural timber wall slats tailored for hospitality venues.",
      longDescription:
        "From intimate fine-dining rooms to bustling all-day restaurants, we manufacture dining table clusters, plush tufted booth seating, host/waiter service stations, bar counters, and acoustic timber wall slats that elevate guest comfort.",
      idealFor: "Fine Dining Restaurants, Family Kitchens, Bistros & Cloud-Kitchen Lounges",
      timeline: "3 – 5 Weeks",
      materials: {
        core: "Solid Hardwood, BWP Plywood & High-Resilience Commercial Foam",
        finishes: "Stain-Proof Leatherette, PU-Sealed Timber & Fluted Oak/Walnut Slats",
        hardware: "Weighted Cast-Iron/MS Table Bases & Soft-Close Cutlery Stations",
      },
      highlights: [
        "Modular 2-seater and 4-seater tables that combine smoothly for large groups",
        "Easy-wipe commercial upholstery booths with comfortable lumbar angles",
        "Host reception podiums and discreet POS/cutlery waiter stations",
        "Architectural wooden ceiling baffles and slatted feature walls",
      ],
      image: PAIRS.restaurantFineDine.after,
      imageAlt:
        "Upscale fine dining restaurant interior with custom wood slatted walls and booth seating",
    },
    {
      id: "commercial-interior-furniture",
      beforeImage: PAIRS.officeTimberStudio.before,
      beforeAlt:
        "Empty commercial studio shell with tall industrial windows and bare plastered walls prior to timber partitions",
      name: "Commercial Interior Furniture",
      category: "Commercial",
      description:
        "Complete contracting for retail showrooms, clinics, salons, and studios—combining display fixtures with clean carpentry.",
      longDescription:
        "Turnkey interior woodwork for retail stores, boutiques, dental/medical clinics, salons, and architectural showrooms. We align display shelving, backlit product niches, billing desks, and storage walls cleanly with your brand palette.",
      idealFor: "Retail Showrooms, Salons, Medical Clinics, Jewellers & Boutiques",
      timeline: "3 – 6 Weeks",
      materials: {
        core: "Commercial Plywood, HDHMR, Toughened Glass & Brushed Brass/SS",
        finishes: "High-Pressure Laminates, Duco/PU Paint & Integrated Showcase LEDs",
        hardware: "Lockable Glass Display Tracks, Heavy Shelf Brackets & Concealed Hinges",
      },
      highlights: [
        "Backlit retail merchandise shelving and island display gondolas",
        "Clean-surface clinical cabinetry and hygienic salon styling stations",
        "Billing counters with concealed POS, printer, and UPS compartments",
        "Fast-track execution planned around your store launch date",
      ],
      image: PAIRS.officeTimberStudio.after,
      imageAlt:
        "Completed commercial interior featuring custom timber glass partitions, open shelving, and lounge furniture",
    },
    {
      id: "reception-workstation-furniture",
      beforeImage: PAIRS.officeCorridor.before,
      beforeAlt:
        "Raw concrete office floorplate with exposed ceiling cable trays and drywall seams prior to reception and corridor fit-out",
      name: "Reception & Workstation Furniture",
      category: "Commercial",
      description:
        "Signature reception counters and modular multi-desk workstations with concealed raceways and ergonomic clearances.",
      longDescription:
        "Make a strong first impression at the entrance while keeping daily team seating organized. We fabricate sculpted fluted or stone-accented reception desks alongside multi-seat modular workstation bays with neat LAN/power raceways and privacy dividers.",
      idealFor: "Corporate Lobbies, IT Offices, Educational Institutes & Agencies",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "18–25mm Commercial Ply/MDF, Steel Legs & Acoustic Pinboard Panels",
        finishes: "Fluted Wood, Corian/Quartz Top Counters, Matte Laminate & Brass Trim",
        hardware: "Integrated Wire Raceways, Keyboard Trays & Lockable Mobile Pedestals",
      },
      highlights: [
        "Custom front-desk reception counters sized for 1–3 receptionists",
        "Linear and cluster workstations with dedicated power/network channels",
        "Fabric-wrapped acoustic desk dividers for reduced open-office noise",
        "Under-desk mobile drawer pedestals with centralized locking",
      ],
      image: PAIRS.officeCorridor.after,
      imageAlt:
        "Corporate workstation corridor with custom walnut credenza cabinetry and glass meeting rooms",
    },
    {
      id: "customized-commercial-furniture",
      beforeImage: PAIRS.commercialBistro.before,
      beforeAlt:
        "Empty industrial commercial hall with exposed brick and concrete slab prior to custom bistro woodwork",
      name: "Customized Commercial Furniture",
      category: "Commercial",
      description:
        "Architectural counters, display shelving, and custom commercial woodwork fabricated strictly to your brand specifications.",
      longDescription:
        "Have an architect's CAD drawing or a one-of-a-kind commercial fixture concept? We partner directly with business owners and interior designers to fabricate custom architectural counters, product demo tables, acoustic paneling, and bespoke commercial carpentry.",
      idealFor: "Architect Collaborations, Flagship Stores, Lounges & Hospitality",
      timeline: "Custom Schedule",
      materials: {
        core: "Architectural Grade Plywood, Solid Timber, Metal & Acrylic",
        finishes: "Custom Stain Matching, Veneer Book-Matching & Brass Fabrication",
        hardware: "Commercial-Grade Soft-Close & Custom Metal Joinery",
      },
      highlights: [
        "Strict adherence to architectural 2D/3D working drawings and elevations",
        "Mock-up sampling for stains, veneers, and custom joinery profiles",
        "Multi-material integration combining timber, steel, glass, and lighting",
        "Dedicated site supervisor for clean coordination with MEP & ceiling teams",
      ],
      image: PAIRS.commercialBistro.after,
      imageAlt:
        "Expansive custom commercial interior with communal oak tables and custom service counter",
    },
  ];

  const PROJECTS = [
    // 1. Kitchen #1
    {
      id: "proj-island-modular-kitchen",
      beforeImage: PAIRS.kitchenWalnut.before,
      beforeAlt:
        "Bare cement-plastered Indian kitchen wall and open kadappa granite platform before modular cabinets",
      title: "Walnut & Cream Modular Kitchen",
      category: "Residential",
      subType: "Kitchen",
      location: "Ahmedabad — Apartment",
      year: "2026",
      area: "145 sq. ft. Kitchen",
      timeline: "3.5 Weeks",
      scope: "BWP Marine Ply Carcass, Tall Pantry & Chimney Hood",
      description:
        "Complete modular kitchen transformation turning a bare kadappa-and-plaster shell into a warm walnut and matte-cream kitchen with full storage.",
      longDescription:
        "Starting from bare cement walls, chiseled electrical grooves, and open granite partitions, our team built moisture-resistant BWP marine plywood base shutters in warm walnut laminate, overhead cream cabinets, a built-in chimney housing, and a full-height appliance pantry tower.",
      materials: "IS:710 Marine BWP Ply, Walnut & Cream Matte Laminate, Soft-Close Channels",
      highlights: [
        "Enclosed open granite platform with moisture-resistant walnut base shutters",
        "Full-height right-side pantry and microwave/oven housing tower",
        "Soft-close tandem cutlery and thali drawers with SS profiles",
        "Tiled backsplash integration and clean electrical switchboard alignment",
      ],
      image: PAIRS.kitchenWalnut.after,
      imageAlt:
        "Completed walnut and cream Indian modular kitchen with granite counter and tall pantry",
      featured: true,
    },
    // 2. Kitchen #2 (Completely different Sage & Light Oak L-shaped kitchen!)
    {
      id: "proj-open-plan-kitchen-living",
      beforeImage: PAIRS.kitchenSage.before,
      beforeAlt:
        "Bare cement-plastered kitchen alcove with open kadappa supports, chimney core cutout, and exposed sink plumbing before sage & oak cabinets",
      title: "Sage & Light Oak L-Shaped Kitchen",
      category: "Residential",
      subType: "Kitchen",
      location: "Ahmedabad — Duplex Home",
      year: "2026",
      area: "165 sq. ft. L-Kitchen",
      timeline: "4 Weeks",
      scope: "Sage G-Profile Lower Units, Oak Overhead Cabinets & Tall Pantry",
      description:
        "Fresh L-shaped family kitchen pairing matte sage-green lower shutters and white quartz with light oak upper cabinets and left appliance tower.",
      longDescription:
        "Designed for bright cross-ventilation and effortless everyday cooking, this L-shaped kitchen combines G-profile sage-green lower drawers with warm light-oak upper shutters, under-cabinet warm profile lighting, and a dedicated microwave/oven tower on the left.",
      materials: "IS:710 BWP Marine Ply, Matte Sage & Oak Laminates, White Quartz & G-Profiles",
      highlights: [
        "Handleless G-profile matte sage-green drawers and corner carousels",
        "Full-height left pantry and built-in appliance tower in light oak",
        "Continuous under-cabinet LED strip lighting across white subway tile backsplash",
        "Waterproof under-sink aluminum cladding with clean plumbing cutouts",
      ],
      image: PAIRS.kitchenSage.after,
      imageAlt:
        "Completed sage green and light oak L-shaped modular kitchen with white quartz counter and tall pantry",
    },

    // 3. Bedroom #1
    {
      id: "proj-fluted-master-bedroom",
      beforeImage: PAIRS.bedroomTeak.before,
      beforeAlt:
        "Empty bare apartment bedroom with plain walls and electrical switch points prior to furniture",
      title: "Teak & Cream Master Bedroom Suite",
      category: "Residential",
      subType: "Bedroom",
      location: "Ahmedabad — Residence",
      year: "2026",
      area: "210 sq. ft. Master Bedroom",
      timeline: "3 Weeks",
      scope: "King Hydraulic Bed, Side Tables & Full Wardrobe",
      description:
        "Turnkey master bedroom contracting pairing a solid teak platform bed and tufted headboard with a full-height loft wardrobe.",
      longDescription:
        "From an empty bare-walled apartment room, we fabricated and installed a custom teak veneer hydraulic storage bed, cushioned neutral headboard, matching dual-drawer bedside tables, and a wall-to-wall 6-door wardrobe with overhead loft cabinets.",
      materials: "18mm BWP Plywood, Teak Veneer, Cream Matte Laminate & Hydraulic Channels",
      highlights: [
        "Hydraulic lift storage bed framed in 18mm plywood and seasoned wood",
        "Matching bedside drawers aligned directly beneath wall switchboards",
        "Floor-to-ceiling wardrobe with integrated lofts fitting the niche cleanly",
        "Hand-finished melamine polish across all exposed teak frames",
      ],
      image: PAIRS.bedroomTeak.after,
      imageAlt:
        "Completed master bedroom with teak platform bed, side tables, and floor-to-ceiling wardrobe",
      featured: true,
    },
    // 4. Bedroom #2 (Distinct Luxury Fluted Upholstered Bedroom!)
    {
      id: "proj-botanical-accent-suite",
      beforeImage: PAIRS.bedroomFluted.before,
      beforeAlt:
        "Empty master bedroom suite with bare wall outlets, ceiling light junction, and floor-to-ceiling windows prior to fluted bed installation",
      title: "Fluted Upholstered Luxury Bedroom",
      category: "Residential",
      subType: "Bedroom",
      location: "Ahmedabad — Penthouse",
      year: "2025",
      area: "250 sq. ft. Suite",
      timeline: "3.5 Weeks",
      scope: "Fluted Velvet Platform Bed, Floating Nightstands & Drapery Pelmet",
      description:
        "Plush contemporary master suite featuring a vertically fluted upholstered king bed frame, floating drawers, and concealed curtain pelmets.",
      longDescription:
        "Crafted for understated hotel-grade comfort, this suite centers on a wide vertically fluted upholstered platform bed flanked by clean floating nightstands, brass accent lighting, and full-height recessed curtain pelmets.",
      materials: "18mm BWP Plywood, Performance Velvet Upholstery, Matte Lacquer & Brass Trim",
      highlights: [
        "Custom vertically fluted headboard and wrap-around upholstered bed rail",
        "Wall-mounted floating nightstands keeping floor space clear",
        "Concealed ceiling curtain pelmets along full window span",
        "Matching upholstered ottomans at the foot of the bed",
      ],
      image: PAIRS.bedroomFluted.after,
      imageAlt:
        "Completed luxury master bedroom with vertically fluted upholstered bed and floating side tables",
    },

    // 5. Living & TV #1
    {
      id: "proj-warm-walnut-living",
      beforeImage: PAIRS.livingFlutedTv.before,
      beforeAlt:
        "Unfurnished living room with bare TV wall and exposed conduit wires prior to woodworking",
      title: "Fluted Walnut TV Wall & Living Suite",
      category: "Residential",
      subType: "Living & TV",
      location: "Ahmedabad — 3 BHK Apartment",
      year: "2026",
      area: "280 sq. ft. Living Area",
      timeline: "2.5 Weeks",
      scope: "Fluted TV Panel, Floating Console, Sofa & Center Table",
      description:
        "Full living room furniture transformation concealing wall wiring behind fluted walnut slats with a floating media console and custom seating.",
      longDescription:
        "Working from an empty sunlit apartment lounge with exposed TV wall conduits, our carpenters built a full-height fluted walnut louver backdrop, a four-drawer floating media console, a solid-wood coffee table, and tailored neutral L-seating.",
      materials: "BWP Plywood, Fluted Walnut Louvers, Solid Timber & Textured Upholstery",
      highlights: [
        "100% concealed TV power, HDMI, and router wiring behind fluted panel",
        "Floating 4-drawer console keeping floor tiles clear for easy cleaning",
        "Custom L-shaped sofa and solid walnut center table sized for circulation",
        "Delivered and handed over cleanly in 18 days",
      ],
      image: PAIRS.livingFlutedTv.after,
      imageAlt:
        "Completed living room with fluted walnut TV console, sofa seating, and solid wood coffee table",
      featured: true,
    },
    // 6. Living & TV #2 (Distinct Scandinavian Living & Turned Wood Tables!)
    {
      id: "proj-sculptural-living-lounge",
      beforeImage: PAIRS.livingScandi.before,
      beforeAlt:
        "Empty sunlit living room with plain back wall, contractor pencil layout lines, and bare tiled floor prior to furniture placement",
      title: "Scandinavian Living & Solid Wood Tables",
      category: "Residential",
      subType: "Living & TV",
      location: "Ahmedabad — Residence",
      year: "2025",
      area: "310 sq. ft. Lounge",
      timeline: "3 Weeks",
      scope: "Turned Solid Wood Coffee Tables, Sectional Sofa & Media Storage",
      description:
        "Airy Scandinavian-inspired living lounge outfitted with sculpted turned solid-wood coffee tables, tailored sectional sofa, and woven rug.",
      longDescription:
        "Built for a bright corner lounge, featuring handcrafted turned-wood drum coffee tables, deep breathable linen-upholstered sectional seating, and minimalist wall framing that preserves open daylight.",
      materials: "Seasoned Solid Ash & Teak Wood, BWP Ply Framing & Woven Linen Fabric",
      highlights: [
        "Hand-turned solid wood round coffee tables with smooth rounded edges",
        "Deep modular sectional sofa sized cleanly to window clearances",
        "Low-glare matte wood finish highlighting natural timber rings",
        "Kid-friendly chamfered edges and stain-guarded upholstery",
      ],
      image: PAIRS.livingScandi.after,
      imageAlt:
        "Bright living room featuring sculpted round solid wood coffee tables and sectional lounge sofa",
    },

    // 7. Wardrobe #1
    {
      id: "proj-teak-minimalist-wardrobe",
      beforeImage: PAIRS.wardrobeSliding.before,
      beforeAlt:
        "Bare bedroom recess with pencil measurement markings and exposed concrete loft beam before wardrobe",
      title: "Sliding Teak & Glass Wardrobe Wall",
      category: "Residential",
      subType: "Wardrobe",
      location: "Ahmedabad — Apartment",
      year: "2025",
      area: "11-ft Bedroom Wall",
      timeline: "2 Weeks",
      scope: "Sliding Wardrobe, Overhead Loft & Dressing Console",
      description:
        "Custom sliding wardrobe and built-in dressing corner engineered directly into a bare concrete loft recess with pencil-marked precision.",
      longDescription:
        "Measured right onto the bare plastered wall and raw concrete loft slab, we boxed the niche cleanly in teak laminate, installed smooth heavy-duty sliding doors with frosted glass center bands, built 8 overhead loft shutters, and added a floating dressing mirror console.",
      materials: "18mm Calibrated Plywood, Teak Wood Laminate, Frosted Glass & Aluminum Channels",
      highlights: [
        "Clean boxing and framing around raw concrete loft ledge",
        "Smooth-glide sliding doors saving bedroom floor clearance",
        "Built-in right-side dressing mirror with floating drawer and socket cutout",
        "Full-width overhead loft storage for seasonal luggage",
      ],
      image: PAIRS.wardrobeSliding.after,
      imageAlt:
        "Completed sliding teak wardrobe with frosted glass inserts, loft cabinets, and dressing desk",
      featured: true,
    },
    // 8. Wardrobe #2 (Distinct Natural Solid Teak Hinged Cabinet!)
    {
      id: "proj-wardrobe-dressing-niche",
      beforeImage: PAIRS.wardrobeMinimalTeak.before,
      beforeAlt:
        "Bare plastered bedroom wall niche with carpenter pencil layout lines prior to installing the natural teak wardrobe",
      title: "Natural Teak Minimalist Wardrobe",
      category: "Residential",
      subType: "Wardrobe",
      location: "Ahmedabad — Bungalow",
      year: "2025",
      area: "Guest Bedroom Storage",
      timeline: "2 Weeks",
      scope: "Hinged Teak Veneer Wardrobe & Recessed Finger Pulls",
      description:
        "Warm minimalist hinged wardrobe crafted in matched natural teak veneer with recessed solid-wood finger pulls and soft-close hardware.",
      longDescription:
        "Crafted for a heritage-style bedroom, this freestanding/built-in double wardrobe highlights continuous horizontal teak grain, recessed chamfered wooden pulls, and custom internal saree/blazer drawers.",
      materials: "18mm BWP Plywood, Natural Burmese Teak Veneer & Soft-Close Hinges",
      highlights: [
        "Recessed solid teak handles keeping the facade flush and handle-free",
        "Velvet-lined jewelry & watch drawer with hidden safe compartment",
        "Anti-warp door straighteners built into full-height shutters",
        "Hand-rubbed matte melamine finish protecting natural wood grain",
      ],
      image: PAIRS.wardrobeMinimalTeak.after,
      imageAlt:
        "Completed natural teak veneer minimalist hinged wardrobe with recessed handles",
    },

    // 9. Office #1
    {
      id: "proj-executive-office-studio",
      beforeImage: PAIRS.officeWorkstations.before,
      beforeAlt:
        "Bare commercial concrete office shell with exposed floor conduit boxes prior to workstations",
      title: "Corporate Workstations & Glass Cabin",
      category: "Commercial",
      subType: "Office",
      location: "Ahmedabad — Corporate Tower",
      year: "2026",
      area: "1,800 sq. ft. Office",
      timeline: "4 Weeks",
      scope: "Modular Workstations, Storage Wall & Wood-Framed Cabin",
      description:
        "Complete commercial fit-out turning a raw concrete shell into an organized corporate floorplate with walnut workstations and a glass MD cabin.",
      longDescription:
        "Starting from bare screed flooring, raw concrete pillars, and floor-level power conduits, our team executed modular white-and-walnut desk bays, concealed raceway cabling, a full-length wall storage credenza, and a timber-framed toughened-glass manager cabin.",
      materials: "Commercial Plywood, Walnut & Frost Laminate, Powder-Coated Steel & Toughened Glass",
      highlights: [
        "Concealed power and LAN wiring routed directly from floor conduit boxes",
        "Walnut-framed toughened glass executive cabin around existing column",
        "Full-wall overhead and base document storage credenza cabinetry",
        "Lockable under-desk drawer pedestals for every workstation seat",
      ],
      image: PAIRS.officeWorkstations.after,
      imageAlt:
        "Completed corporate office with walnut workstations, wall credenzas, and timber-framed glass cabin",
      featured: true,
    },
    // 10. Office / Reception #2 (Distinct Dark Glass Corridor & Lounge Credenza!)
    {
      id: "proj-corporate-workstation-bay",
      beforeImage: PAIRS.officeCorridor.before,
      beforeAlt:
        "Bare commercial concrete office floorplate with raw pillars and drywall partitions before walnut credenza and glass cabin install",
      title: "Corporate Corridor & Credenza Bay",
      category: "Commercial",
      subType: "Reception",
      location: "Ahmedabad — Business Park",
      year: "2026",
      area: "2,400 sq. ft. Floor",
      timeline: "4.5 Weeks",
      scope: "Low Walnut Credenzas, Pantry Built-Ins & Framed Glass Cabins",
      description:
        "Sleek corporate lobby corridor and reception lounge featuring custom low oak/walnut credenzas, matte-black glass cabins, and pantry unit.",
      longDescription:
        "Transforming an open commercial floorplate into a structured multi-team office with integrated corridor storage credenzas, built-in coffee/pantry cabinetry, and acoustic framed glass cabins.",
      materials: "Commercial Plywood, Walnut Veneer, Matte Black Aluminum & Toughened Glass",
      highlights: [
        "Custom low open-and-closed walnut credenzas along reception corridor",
        "Integrated matte-black glass meeting rooms with acoustic seals",
        "Built-in office pantry cabinetry housing refrigerator and coffee station",
        "Delivered on schedule ahead of company move-in",
      ],
      image: PAIRS.officeCorridor.after,
      imageAlt:
        "Completed corporate office corridor with custom wooden credenza storage and glass cabins",
    },

    // 11. Cafe & Restaurant #1
    {
      id: "proj-artisan-roastery-cafe",
      beforeImage: PAIRS.cafeRoastery.before,
      beforeAlt:
        "Empty bare cement-plastered commercial shell with exposed plumbing and coiled ceiling wires",
      title: "Slatted Timber Cafe & Roastery",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "Ahmedabad — High Street",
      year: "2025",
      area: "1,400 sq. ft. Cafe",
      timeline: "4 Weeks",
      scope: "Barista Counter, Leatherette Booths, Slatted Wall & Tables",
      description:
        "Full hospitality transformation converting a raw cement shell into a warm wood-slatted cafe with custom counter and booth seating.",
      longDescription:
        "From raw cement walls, bare concrete floors, exposed plumbing pipes, and dangling pendant wires, we crafted vertical timber wall slats, deep tufted leatherette banquette seating, solid-wood dining tables, and a slatted barista service counter.",
      materials: "Seasoned Solid Wood, BWP Marine Ply, Waterproof Matte PU & Commercial Leatherette",
      highlights: [
        "Custom slatted wood barista counter built over floor plumbing points",
        "Full-length vertical timber wall slats creating acoustic warmth",
        "Tufted commercial leatherette corner booth seating and solid-wood chairs",
        "PU-sealed tabletops engineered for continuous daily hospitality use",
      ],
      image: PAIRS.cafeRoastery.after,
      imageAlt:
        "Completed cafe interior with slatted wood wall, leather booth seating, solid wood tables, and counter",
      featured: true,
    },
    // 12. Cafe & Restaurant #2 (Distinct Upscale Wood-Slat Fine Dining!)
    {
      id: "proj-fine-dine-bistro",
      beforeImage: PAIRS.restaurantFineDine.before,
      beforeAlt:
        "Empty raw concrete restaurant hall with unfinished columns and hanging ceiling wires prior to fine-dining woodworking",
      title: "Signature Wood-Slat Fine Dining",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "Ahmedabad — Commercial Hub",
      year: "2025",
      area: "2,200 sq. ft. Restaurant",
      timeline: "5 Weeks",
      scope: "Architectural Timber Screens, Tufted Booths & Dining Tables",
      description:
        "Upscale fine-dining interior crafted with towering vertical timber screens, deep black tufted leather booths, and custom dining tables.",
      longDescription:
        "Executed for a high-volume evening dining room, featuring double-height vertical wooden slat dividers, tailored commercial leather booth seating, weighted solid-top tables, and backlit bar display cabinetry.",
      materials: "Teak Veneer Slats, BWP Marine Ply, High-Density Foam & Commercial Leatherette",
      highlights: [
        "Floor-to-ceiling vertical wooden slat screens creating intimate dining zones",
        "Custom black tufted perimeter booths engineered for commercial durability",
        "Wobble-free weighted table bases with scratch-resistant timber tops",
        "Integrated host podium and concealed waiter cutlery stations",
      ],
      image: PAIRS.restaurantFineDine.after,
      imageAlt:
        "Completed upscale fine dining restaurant with vertical wood slat screens and black booth seating",
    },
  ];

  return { SERVICES, PROJECTS };
})();
