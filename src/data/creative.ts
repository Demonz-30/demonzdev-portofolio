import { assetPath } from "@/lib/paths";
export interface PhotographyWork {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  shortIntro: string;
  description: string;
  image: string;
  width: number;
  height: number;
  aspectRatio: string;
  orientation: "landscape" | "portrait";
  year: string;
  role: string;
  tools: string[];
  visualDetails: {
    composition: string;
    lighting: string;
    colorPalette: string;
  };
  technicalDetails: {
    camera: string;
    lens: string;
    settings: string;
    dimensions: string;
    format: string;
  };
}

export interface VideographyWork {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  shortIntro: string;
  description: string;
  video: string;
  poster?: string;
  webm?: string;
  width: number;
  height: number;
  aspectRatio: string;
  duration: string;
  year: string;
  role: string;
  tools: string[];
  visualDetails: {
    composition: string;
    lighting: string;
    pacing: string;
  };
  technicalDetails: {
    resolution: string;
    format: string;
    duration: string;
    camera: string;
  };
}

export interface CreativeCodeWork {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  shortIntro: string;
  description: string;
  video: string;
  poster?: string;
  webm?: string;
  width: number;
  height: number;
  aspectRatio: string;
  duration: string;
  year: string;
  role: string;
  tools: string[];
  visualDetails: {
    system: string;
    interaction: string;
    aesthetic: string;
  };
  technicalDetails: {
    resolution: string;
    format: string;
    duration: string;
  };
}

export interface GraphicDesignWork {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  shortIntro: string;
  description: string;
  image: string;
  width: number;
  height: number;
  aspectRatio: string;
  orientation: "landscape" | "portrait";
  year: string;
  role: string;
  tools: string[];
  visualDetails: {
    composition: string;
    typography: string;
    colorPalette: string;
  };
  technicalDetails: {
    dimensions: string;
    format: string;
    medium: string;
    provenance?: string;
  };
}

export const photographyWorks: PhotographyWork[] = [
{
    id: "wjnc-stage-performer",
    slug: "wjnc-stage-performer",
    number: "01",
    title: "WJNC // STAGE PERFORMER ILLUMINATION",
    category: "Cultural & Performance",
    tagline: "Stage Lighting Dynamics & High-Contrast Cultural Portraiture",
    shortIntro: "Live cultural performance capture of a carnival artist in elaborate traditional wayang attire under theatrical stage illumination.",
    description: "Captured during the Wayang Jogja Night Carnival (WJNC), this frame isolates the performer amidst intense directional stage lighting. The telephoto framing compresses the background crowd while rendering the detailed beadwork and ornate headdress in crisp relief.",
    image: assetPath("/assets/photography/gallery/wjnc-stage-performer.webp"),
    width: 1440,
    height: 2560,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Cultural Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Spot Metering", "Stage Lighting Balance"],
    visualDetails: {
      composition: "Tight vertical framing isolating performer silhouette against shadowed stage background",
      lighting: "High-contrast theatrical spotlights with controlled highlight rolloff on gold embroidery",
      colorPalette: "Deep stage indigo, brilliant theatrical amber, and intricate ceremonial gold"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "73mm • f/8.0 • 1/200s • ISO 400",
      dimensions: "2532 × 4500 px (Native Master)",
      format: "WebP (1440 × 2560 px Optimized)"
    }
  },
{
    id: "wjnc-costume-illumination",
    slug: "wjnc-costume-illumination",
    number: "02",
    title: "WJNC // CARNIVAL COSTUME GEOMETRY",
    category: "Cultural & Performance",
    tagline: "Telephoto Compression & Intricate Wearable Art Craftsmanship",
    shortIntro: "Telephoto isolation of carnival wearable art highlighting structural symmetry, backlighting, and textile textures.",
    description: "An architectural exploration of contemporary carnival costume design. Shot at 210mm telephoto focal length to compress visual layers, detailing the interplay between hand-crafted wing structures and atmospheric stage smoke.",
    image: assetPath("/assets/photography/gallery/wjnc-costume-illumination.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Cultural Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Compression", "Atmospheric Fog Capture"],
    visualDetails: {
      composition: "Symmetrical horizontal tableau balancing back-lit costume arches across the frame",
      lighting: "Diffused rim lighting accentuating wing textures with soft forward fill",
      colorPalette: "Radiant goldenrod, incandescent crimson, and smoky atmospheric violet"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "210mm • f/8.0 • 1/200s • ISO 640",
      dimensions: "4500 × 2532 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "wjnc-night-procession",
    slug: "wjnc-night-procession",
    number: "03",
    title: "WJNC // NIGHT PROCESSION CADENCE",
    category: "Cultural & Performance",
    tagline: "Street-Level Street Procession & Ambient Illumination Rhythm",
    shortIntro: "Environmental portrait of street-level carnival performers progressing through the illuminated nighttime thoroughfare.",
    description: "Documenting the communal cadence of the nighttime cultural parade. The fast shutter at ISO 2500 freezes motion under challenging ambient street illumination while preserving the energetic atmosphere of the festival.",
    image: assetPath("/assets/photography/gallery/wjnc-night-procession.webp"),
    width: 1440,
    height: 2560,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Night Street Photography & Cultural Documentation",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Low-Light Street Capture", "High-ISO Noise Control"],
    visualDetails: {
      composition: "Dynamic vertical perspective following procession depth toward distant city lights",
      lighting: "Ambient street festival glow blended with portable lighting rigs",
      colorPalette: "Warm sodium streetlight amber, rich traditional textiles, and midnight charcoal"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "55mm • f/4.5 • 1/60s • ISO 2500",
      dimensions: "3376 × 6000 px (Native Master)",
      format: "WebP (1440 × 2560 px Optimized)"
    }
  },
{
    id: "wjnc-carnival-portrait",
    slug: "wjnc-carnival-portrait",
    number: "04",
    title: "WJNC // CHARISMATIC CARNIVAL PORTRAIT",
    category: "Portrait & Character",
    tagline: "Shallow Depth of Field Character Study in Cultural Regalia",
    shortIntro: "Candid shallow-depth portrait of a carnival performer capturing intense expressive facial character and traditional headdress.",
    description: "Utilizing a 50mm prime lens wide open at f/2.0, this portrait isolates the human emotion of the festival. The razor-thin focal plane brings the performer's gaze and ceremonial makeup into sharp focus against buttery bokeh spheres.",
    image: assetPath("/assets/photography/gallery/wjnc-carnival-portrait.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Festival Character Portraiture",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Shallow Depth of Field", "Available Light Portraiture"],
    visualDetails: {
      composition: "Rule-of-thirds close-up centering eye line with creamy circular bokeh background",
      lighting: "Soft ambient parade floodlight acting as gentle key light on facial contours",
      colorPalette: "Vibrant ceremonial greens, delicate skin warmth, and luminous gold highlights"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8 Prime",
      settings: "50mm • f/2.0 • 1/80s • ISO 500",
      dimensions: "6000 × 3376 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "wjnc-cultural-tableau",
    slug: "wjnc-cultural-tableau",
    number: "05",
    title: "WJNC // CULTURAL CARNIVAL TABLEAU",
    category: "Cultural & Performance",
    tagline: "Ensemble Choreography & Environmental Festive Grandeur",
    shortIntro: "Wide-aspect ensemble documentation featuring interacting performers in traditional folklore adaptations.",
    description: "An environmental tableau capturing multiple synchronized performers on the street stage. The 50mm prime optic resolves intricate costume embroidery and expressive body language across the ensemble.",
    image: assetPath("/assets/photography/gallery/wjnc-cultural-tableau.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Cultural Documentary & Group Framing",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Ensemble Framing", "Dynamic Action Capture"],
    visualDetails: {
      composition: "Multi-layered horizontal arrangement balancing foreground gesture with background spectacle",
      lighting: "Cross-directional festival spotlights providing dimensional modeling across performers",
      colorPalette: "Rich royal purples, brilliant saffron yellows, and festival night blacks"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8 Prime",
      settings: "50mm • f/2.0 • 1/80s • ISO 500",
      dimensions: "6000 × 3376 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "palestine-rally-flag-bearer",
    slug: "palestine-rally-flag-bearer",
    number: "06",
    title: "PALESTINE SOLIDARITY // BANNER BEARERS",
    category: "Photojournalism & Documentary",
    tagline: "Outdoor Civic March & Monumental Flag Movement Freeze",
    shortIntro: "Documentary journalism photograph of march participants bearing giant Palestinian flags through city streets.",
    description: "Photographed during the peaceful 'Run for Palestine' civic gathering. The fast 1/200s shutter speed and Micro Four Thirds sensor balance frozen flag motion against the expansive open sky, capturing civic unity and momentum.",
    image: assetPath("/assets/photography/gallery/palestine-rally-flag-bearer.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Photojournalism & Social Documentary",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Documentary Pacing", "High-Dynamic Sunlight Capture"],
    visualDetails: {
      composition: "Low-angle dynamic upward framing emphasizing flag fabric billowing across diagonal axes",
      lighting: "High midday natural sunlight softened by atmospheric haze",
      colorPalette: "Pan-Arab red, green, black, and white banners contrasted against soft urban grey"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "42mm • f/5.6 • 1/200s • ISO 200",
      dimensions: "4619 × 2600 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "palestine-solidarity-portrait",
    slug: "palestine-solidarity-portrait",
    number: "07",
    title: "PALESTINE SOLIDARITY // COMMUNITY VOICES",
    category: "Photojournalism & Documentary",
    tagline: "Human Interest Environmental Portrait in Public Movement",
    shortIntro: "Close environmental documentary portrait of a participant during the civic solidarity walk.",
    description: "Capturing the human heart of the civic movement. The portrait reflects determined yet peaceful engagement, framing traditional keffiyeh textiles and expressive eyes amidst the crowd.",
    image: assetPath("/assets/photography/gallery/palestine-solidarity-portrait.webp"),
    width: 1440,
    height: 2559,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Human Interest Photojournalism",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Candid Street Portraiture", "Natural Contrast Control"],
    visualDetails: {
      composition: "Tight vertical orientation emphasizing facial resolve with gentle background crowd separation",
      lighting: "Soft open-sky daylight providing clean catchlights without harsh facial shadows",
      colorPalette: "Monochrome keffiyeh patterning, natural skin tones, and subtle green accents"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "40mm • f/5.6 • 1/200s • ISO 200",
      dimensions: "1951 × 3466 px (Native Master)",
      format: "WebP (1440 × 2559 px Optimized)"
    }
  },
{
    id: "palestine-demonstration-march",
    slug: "palestine-demonstration-march",
    number: "08",
    title: "PALESTINE SOLIDARITY // BROAD AVENUE MARCH",
    category: "Photojournalism & Documentary",
    tagline: "Wide-Angle Public Gathering Scale & Urban Boulevard Context",
    shortIntro: "Wide-angle observational capture establishing the sheer scale of the community march along the urban boulevard.",
    description: "Shot at the wide 14mm focal length (28mm full-frame equivalent), this documentary view records thousands of families and youth filling the main thoroughfare. The high shutter speed of 1/3200s ensures tack-sharp definition from foreground to distant avenue horizon.",
    image: assetPath("/assets/photography/gallery/palestine-demonstration-march.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Photojournalism & Crowd Documentation",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Wide-Angle Architecture Framing", "Rapid Action Freezing"],
    visualDetails: {
      composition: "One-point perspective down the avenue vanishing line anchored by leading banners",
      lighting: "Bright overhead sun with clean deep shadow rendering on asphalt",
      colorPalette: "Urban asphalt blues, vibrant flag red-and-green highlights, and white crowd attire"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "14mm • f/4.5 • 1/3200s • ISO 200",
      dimensions: "4494 × 2529 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "palestine-human-interest-crowd",
    slug: "palestine-human-interest-crowd",
    number: "09",
    title: "PALESTINE SOLIDARITY // CIVIC CONGREGATION",
    category: "Photojournalism & Documentary",
    tagline: "Intergenerational Solidarity & Communal Presence",
    shortIntro: "Mid-telephoto documentary capture chronicling diverse generations marching side by side in solidarity.",
    description: "An intimate documentary record of collective spirit. The 42mm focal length compresses layers of marchers, illustrating family participation across generations united in a peaceful public statement.",
    image: assetPath("/assets/photography/gallery/palestine-human-interest-crowd.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Photojournalism & Event Documentation",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Telephoto Compression", "Candid Pacing"],
    visualDetails: {
      composition: "Medium-range layered group composition showing interconnected participants",
      lighting: "Direct daylight with soft ambient fill reflecting off pavement and banners",
      colorPalette: "Earthy neutrals, crisp white fabrics, and rich flag accents"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "42mm • f/5.6 • 1/800s • ISO 200",
      dimensions: "4592 × 2584 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "palestine-rally-in-motion",
    slug: "palestine-rally-in-motion",
    number: "10",
    title: "PALESTINE SOLIDARITY // FLAGS IN THE WIND",
    category: "Photojournalism & Documentary",
    tagline: "Dynamic Textile Action & High-Speed Rana Freezing",
    shortIntro: "Dynamic action capture freezing the ripple and flutter of multiple flags billowing simultaneously.",
    description: "A study in dynamic fluid motion within photojournalism. At 1/640s shutter speed, every fold and crease of the flying banners is arrested mid-air against the tropical midday canopy.",
    image: assetPath("/assets/photography/gallery/palestine-rally-in-motion.webp"),
    width: 1920,
    height: 1081,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Photojournalism Action Photography",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Action Motion Freeze", "Dynamic Range Control"],
    visualDetails: {
      composition: "Diagonal thrust of flag poles cutting across atmospheric negative space",
      lighting: "Translucent backlight shining through woven textile flags",
      colorPalette: "Translucent textile greens, vibrant primary reds, and sky cerulean"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "42mm • f/5.6 • 1/640s • ISO 200",
      dimensions: "4592 × 2584 px (Native Master)",
      format: "WebP (1920 × 1081 px Optimized)"
    }
  },
{
    id: "palestine-convoy-perspective",
    slug: "palestine-convoy-perspective",
    number: "11",
    title: "PALESTINE SOLIDARITY // MARCH PERSPECTIVE",
    category: "Photojournalism & Documentary",
    tagline: "Vertical Perspective on Participant Density and Direction",
    shortIntro: "Vertical perspective framing marchers moving forward with visible discipline and peaceful presence.",
    description: "Vertical framing designed for mobile editorial consumption. Highlights the physical depth of the procession, leading the viewer's eye through successive ranks of participants toward the front banners.",
    image: assetPath("/assets/photography/gallery/palestine-convoy-perspective.webp"),
    width: 1440,
    height: 2560,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Mobile Photojournalism & Storytelling",
    tools: ["Panasonic DMC-G7", "Lumix G Vario 14-42mm", "Vertical Editorial Composition", "Documentary Pacing"],
    visualDetails: {
      composition: "Strong vertical leading lines along sidewalk edges and banner poles",
      lighting: "Soft ambient street reflection and open-sky illumination",
      colorPalette: "Cool road slate, crisp cotton whites, and deep flag greens"
    },
    technicalDetails: {
      camera: "Panasonic DMC-G7",
      lens: "Lumix G Vario 14-42mm",
      settings: "42mm • f/5.6 • 1/500s • ISO 200",
      dimensions: "2373 × 4218 px (Native Master)",
      format: "WebP (1440 × 2560 px Optimized)"
    }
  },
{
    id: "heritage-interior-timber-hall",
    slug: "heritage-interior-timber-hall",
    number: "12",
    title: "HERITAGE ARCHITECTURE // SACRED TIMBER RAFTERS",
    category: "Architectural & Interior",
    tagline: "Traditional Javanese Woodcraft & Natural Hallway Illumination",
    shortIntro: "Architectural study of traditional timber truss joints, high ceilings, and ambient daylight filtration.",
    description: "Documenting vernacular wooden architecture in Yogyakarta. The 30mm prime on APS-C captures natural light cascading through timber lattice screens, highlighting historical craftsmanship and spatial dignity.",
    image: assetPath("/assets/photography/gallery/heritage-interior-timber-hall.webp"),
    width: 1920,
    height: 1280,
    aspectRatio: "3/2",
    orientation: "landscape",
    year: "2026",
    role: "Architectural Photography & Cultural Preservation",
    tools: ["Canon EOS 60D", "Sigma 30mm f/1.4 DC HSM", "Ambient Lighting Balance", "Orthogonal Correction"],
    visualDetails: {
      composition: "Rigorous perspective alignment emphasizing parallel roof beams and vertical support pillars",
      lighting: "Soft lateral ambient light spilling from open timber doors across textured floor tiles",
      colorPalette: "Warm honey teak, antique umber timbers, and burnished terracotta"
    },
    technicalDetails: {
      camera: "Canon EOS 60D",
      lens: "Sigma 30mm f/1.4 DC HSM",
      settings: "30mm • f/2.2 • 1/160s • ISO 800",
      dimensions: "5184 × 3456 px (Native Master)",
      format: "WebP (1920 × 1280 px Optimized)"
    }
  },
{
    id: "heritage-spatial-geometry",
    slug: "heritage-spatial-geometry",
    number: "13",
    title: "HERITAGE ARCHITECTURE // SPATIAL SYMMETRY",
    category: "Architectural & Interior",
    tagline: "Geometric Harmony & Ambient Spatial Equilibrium",
    shortIntro: "Wide geometric perspective showcasing symmetrical pavilion timber construction and stone basework.",
    description: "A disciplined geometric study focusing on structural symmetry in Javanese architecture. Highlights the balance between heavy teak support beams and open spatial ventilation.",
    image: assetPath("/assets/photography/gallery/heritage-spatial-geometry.webp"),
    width: 1920,
    height: 1079,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Architectural Documentation & Spatial Analysis",
    tools: ["Canon EOS 60D", "Sigma 30mm f/1.4 DC HSM", "Symmetrical Framing", "Shadow Dynamic Control"],
    visualDetails: {
      composition: "Strict central axis symmetry framing exposed roof rafters into balanced quadrants",
      lighting: "Natural open-air daylight with balanced fill under the wide eaves",
      colorPalette: "Rich walnut wood tones, muted cream plaster, and natural granite slate"
    },
    technicalDetails: {
      camera: "Canon EOS 60D",
      lens: "Sigma 30mm f/1.4 DC HSM",
      settings: "30mm • f/2.2 • 1/250s • ISO 800",
      dimensions: "5184 × 2912 px (Native Master)",
      format: "WebP (1920 × 1079 px Optimized)"
    }
  },
{
    id: "joglo-craftsmanship-detail",
    slug: "joglo-craftsmanship-detail",
    number: "14",
    title: "TRADITIONAL JOGLO // TEAK JOINERY & CARVING",
    category: "Architectural & Interior",
    tagline: "Macro Texture & Mortise-and-Tenon Woodworking Precision",
    shortIntro: "Vertical detail study of authentic mortise-and-tenon teak woodworking joint and heritage carved relief.",
    description: "Focusing on the tactile heritage of traditional carpenters. Shot at f/2.8 to render wood grain, carving chisel marks, and interlocking joins with tactile intimacy.",
    image: assetPath("/assets/photography/gallery/joglo-craftsmanship-detail.webp"),
    width: 1440,
    height: 1921,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Heritage Craftsmanship Documentation",
    tools: ["Canon EOS 60D", "Sigma 30mm f/1.4 DC HSM", "Macro Texture Framing", "Raking Side Light"],
    visualDetails: {
      composition: "Vertical pillar framing revealing wood grain and structural peg interlocking",
      lighting: "Directional raking sunlight grazing across carved relief surfaces to reveal tactile depth",
      colorPalette: "Warm natural teak gold, deep shadow grooves, and organic grain patterns"
    },
    technicalDetails: {
      camera: "Canon EOS 60D",
      lens: "Sigma 30mm f/1.4 DC HSM",
      settings: "30mm • f/2.8 • 1/400s • ISO 800",
      dimensions: "3377 × 4503 px (Native Master)",
      format: "WebP (1440 × 1921 px Optimized)"
    }
  },
{
    id: "joglo-pendopo-architecture",
    slug: "joglo-pendopo-architecture",
    number: "15",
    title: "TRADITIONAL JOGLO // EXPANSIVE PENDOPO PERSPECTIVE",
    category: "Architectural & Interior",
    tagline: "Panoramic Hall Architecture & Ambient Environmental Breadth",
    shortIntro: "Wide environmental capture of the communal pendopo gathering pavilion within the Joglo complex.",
    description: "Environmental architecture documentation framing the open-air communal pavilion. The perspective integrates the surrounding natural courtyard with the solid shelter of the traditional roofline.",
    image: assetPath("/assets/photography/gallery/joglo-pendopo-architecture.webp"),
    width: 1920,
    height: 1441,
    aspectRatio: "4/3",
    orientation: "landscape",
    year: "2026",
    role: "Architectural & Environmental Documentation",
    tools: ["Canon EOS 60D", "Sigma 30mm f/1.4 DC HSM", "Environmental Wide Framing", "Exterior-Interior Balance"],
    visualDetails: {
      composition: "Three-quarter architectural perspective connecting exterior courtyard to interior pavilion",
      lighting: "Soft afternoon ambient light filtering through perimeter garden foliage",
      colorPalette: "Lush tropical green reflections, polished teak amber, and clean architectural lines"
    },
    technicalDetails: {
      camera: "Canon EOS 60D",
      lens: "Sigma 30mm f/1.4 DC HSM",
      settings: "30mm • f/2.8 • 1/125s • ISO 800",
      dimensions: "4643 × 3483 px (Native Master)",
      format: "WebP (1920 × 1441 px Optimized)"
    }
  },
// VERIFIED ASSET: 16,9.webp perceptually matches _staging/downloads/Photography/1QxNDPU5-RIdlGgX1mw3y_yUv9yLtj698/demonzcoffe/foto/DSC09474.jpg.
{
    id: "robusta-lampung-composition",
    slug: "robusta-lampung-composition",
    number: "16",
    title: "ROBUSTA LAMPUNG COMPOSITION",
    category: "Commercial Product",
    tagline: "Packaging & Origin Collateral in Natural Sunlight",
    shortIntro: "Outdoor commercial composition pairing the Demonz Coffee pouch and companion origin profile card on textured stone.",
    description: "Staged commercial study highlighting product packaging, typography, and flavor metrics. The stand-up roast pouch rests alongside its origin profile card on weathered stone, bathed in natural daylight filtering through tree foliage.",
    image: assetPath("/assets/photography/Creative/fotografi/16,9.webp"),
    width: 1280,
    height: 720,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Product Photography & Staging",
    tools: ["Commercial Staging", "Natural Lighting", "Packaging Detail", "Depth of Field"],
    visualDetails: {
      composition: "Offset arrangement placing pouch and companion tasting card across natural stone",
      lighting: "Soft ambient daylight with tree canopy bokeh highlights",
      colorPalette: "Earthy stone browns, rich roasted coffee blacks, and lush foliage greens"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1280 × 720 px",
      format: "WebP (1280 × 720 px)"
    }
  },
// BLOCKED (content integrity): no distinct authentic original for this work was found in _staging/downloads or public. It still shares 16,9.webp with #16 robusta-lampung-composition; no substitution made.
{
    id: "joglo-community-gathering",
    slug: "joglo-community-gathering",
    number: "17",
    title: "JOGLO COMMUNITY GATHERING",
    category: "Event Documentary",
    tagline: "Traditional Architectural Setting & Collective Presence",
    shortIntro: "Environmental documentary photograph of a community gathering within an authentic wooden Joglo hall.",
    description: "Wide-angle observational capture of community participants gathered under the exposed timber rafters of a traditional Joglo structure. The composition documents cultural cohesion, shared interaction, and spatial architecture.",
    image: assetPath("/assets/photography/Creative/fotografi/16,9.webp"),
    width: 1280,
    height: 720,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Event & Documentary Photography",
    tools: ["Documentary Capture", "Architectural Framing", "Ambient Light", "Cultural Context"],
    visualDetails: {
      composition: "Symmetrical wide framing utilizing vertical wooden pillars as natural frames",
      lighting: "Diffused open-hall ambient daylight balanced with interior incandescent pendants",
      colorPalette: "Rich natural teak timbers, clean tile reflections, and diverse textile tones"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1280 × 720 px",
      format: "WebP (1280 × 720 px)"
    }
  },
// VERIFIED ASSET: 16,9 (2).webp perceptually matches _staging/downloads/Photography/1QxNDPU5-RIdlGgX1mw3y_yUv9yLtj698/demonzcoffe/foto/quality_restoration_20260729172513269.jpg.
{
    id: "botanical-foliage-study",
    slug: "botanical-foliage-study",
    number: "18",
    title: "BOTANICAL FOLIAGE STUDY",
    category: "Commercial Product",
    tagline: "Matte Coffee Packaging Against Tropical Vegetation",
    shortIntro: "Commercial product study contrasting the Demonz Coffee pouch against dense tropical plant foliage.",
    description: "An exploration of organic-versus-industrial contrast. The matte black pouch stands delineating against a textured backdrop of living tropical leaves, highlighting natural origin and graphic typography.",
    image: assetPath("/assets/photography/Creative/fotografi/16,9%20(2).webp"),
    width: 1280,
    height: 720,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Product Photography & Botanical Framing",
    tools: ["Commercial Photography", "Botanical Framing", "Natural Contrast", "Selective Focus"],
    visualDetails: {
      composition: "Right-anchored subject placement balanced by large leafy foreground elements",
      lighting: "Directional daylight with natural soft shadows in the leafy background",
      colorPalette: "Deep forest greens, matte black packaging, and fiery coffee splash graphic"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1280 × 720 px",
      format: "WebP (1280 × 720 px)"
    }
  },
// BLOCKED (content integrity): no distinct authentic original for this work was found in _staging/downloads or public. It still shares 16,9 (2).webp with #18 botanical-foliage-study; no substitution made.
{
    id: "handover-moment-joglo",
    slug: "handover-moment-joglo",
    number: "19",
    title: "HANDOVER MOMENT // JOGLO",
    category: "Event Documentary",
    tagline: "Formal Book Presentation in Traditional Pavilion",
    shortIntro: "Documentary capture of a formal handover and presentation moment inside the Joglo hall.",
    description: "A focused documentary record of a presentation ceremony. Community members and guests share a commemorative book presentation against the backdrop of seated participants and traditional wooden architecture.",
    image: assetPath("/assets/photography/Creative/fotografi/16,9%20(2).webp"),
    width: 1280,
    height: 720,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Documentary Photography",
    tools: ["Photojournalism", "Event Coverage", "Available Light", "Candid Pacing"],
    visualDetails: {
      composition: "Center-focused subjects framed by attending community members",
      lighting: "Natural ambient hall light with gentle open-air side fill",
      colorPalette: "Warm wood tones, soft neutral apparel, and lilac book accent"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1280 × 720 px",
      format: "WebP (1280 × 720 px)"
    }
  },
{
    id: "studio-broadcast-setup",
    slug: "studio-broadcast-setup",
    number: "20",
    title: "STUDIO BROADCAST SETUP",
    category: "Production & Studio",
    tagline: "Behind-the-Scenes Lighting & Creator Workspace",
    shortIntro: "Behind-the-scenes perspective capturing studio lighting instruments, projection accents, and presenter desk.",
    description: "An environmental production study documenting the physical apparatus of modern content creation. Softboxes, directional studio spots, and decorative gobo projections frame the creator desk setup.",
    image: assetPath("/assets/photography/Creative/fotografi/3,4.webp"),
    width: 1073,
    height: 1280,
    aspectRatio: "4/5",
    orientation: "portrait",
    year: "2026",
    role: "Production Documentation",
    tools: ["Studio Lighting", "BTS Photography", "Gobo Projection", "Set Architecture"],
    visualDetails: {
      composition: "Layered studio depth showing lighting modifiers, backdrop curtain, and presenter",
      lighting: "Artificial multi-point studio lighting with high-contrast gobo projection pattern",
      colorPalette: "Neutral curtain greys, acid lime wall accent, and warm amber projection"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1073 × 1280 px",
      format: "WebP (1073 × 1280 px)"
    }
  },
{
    id: "documentary-pov-framing",
    slug: "documentary-pov-framing",
    number: "21",
    title: "DOCUMENTARY POV // FRAMING",
    category: "Behind The Scenes & POV",
    tagline: "First-Person Perspective Framing Event on Camera Screen",
    shortIntro: "First-person perspective holding a DSLR camera, displaying the live composition of the Joglo event on screen.",
    description: "A photographer's perspective capturing the physical act of documentation. The camera body and LCD monitor take center stage, revealing the live preview of the pavilion gathering in real-time.",
    image: assetPath("/assets/photography/Creative/fotografi/3,4%20(2).webp"),
    width: 960,
    height: 1280,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Creative Direction & POV Capture",
    tools: ["POV Composition", "Depth of Field", "Documentary Perspective", "Tactile Framing"],
    visualDetails: {
      composition: "Subject foreground hand holding camera body with defocused hall background",
      lighting: "Direct outdoor daylight with subtle shadows across paving blocks",
      colorPalette: "Matte black camera body, warm skin tones, and rich timber pavilion hues"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "960 × 1280 px",
      format: "WebP (960 × 1280 px)"
    }
  },
{
    id: "sunset-capture-field-pov",
    slug: "sunset-capture-field-pov",
    number: "22",
    title: "SUNSET CAPTURE // FIELD POV",
    category: "Behind The Scenes & POV",
    tagline: "Mirrorless Camera at Dusk Over Sports Pitch",
    shortIntro: "First-person POV holding a mirrorless camera overlooking an athletic pitch at sunset.",
    description: "An atmospheric look at outdoor sports capture. The camera LCD displays framing settings and live subject monitoring against golden sunset skies and vivid sports turf.",
    image: assetPath("/assets/photography/Creative/fotografi/3,4%20(3).webp"),
    width: 960,
    height: 1280,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Field Documentation & POV Capture",
    tools: ["Mirrorless POV", "Sunset Atmosphere", "Sports Framing", "Live Display"],
    visualDetails: {
      composition: "Central camera device framed against split background of mesh wall and open turf",
      lighting: "Golden-hour sunset backlight contrasting with luminous LCD display",
      colorPalette: "Saturated sunset golds, vibrant field greens, and deep device blacks"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "960 × 1280 px",
      format: "WebP (960 × 1280 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16.webp is duplicated with #24 minimal-studio-portrait. No substitution made.
{
    id: "urban-multimedia-documentary",
    slug: "urban-multimedia-documentary",
    number: "23",
    title: "URBAN MULTIMEDIA DOCUMENTARY",
    category: "Street & Environmental Portraiture",
    tagline: "Field Documentary Portrait in Front of Urban Graffiti",
    shortIntro: "Documentary portrait of a creator in transit, framed against bold urban street art textures.",
    description: "A street environmental portrait focusing on tactile material contrast: field jacket embroidered branding, rugged backpack hardware, and layered urban mural art.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16.webp"),
    width: 1153,
    height: 1364,
    aspectRatio: "1153/1364",
    orientation: "portrait",
    year: "2026",
    role: "Visual Direction & Street Photography",
    tools: ["Street Photography", "Ambient Lighting", "Environmental Composition", "Color Grading"],
    visualDetails: {
      composition: "Low-angle leading perspective following the subject through mural corridors",
      lighting: "Diffused daylight with rim lighting accentuating fabric textures",
      colorPalette: "Deep moss greens, weathered graphite blacks, and vivid mural yellows and cyans"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1153 × 1364 px",
      format: "WebP (1153 × 1364 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16.webp is duplicated with #23 urban-multimedia-documentary. No substitution made.
{
    id: "minimal-studio-portrait",
    slug: "minimal-studio-portrait",
    number: "24",
    title: "MINIMAL STUDIO PORTRAIT",
    category: "Studio Portraiture",
    tagline: "Clean Studio Headshot Against Neutral Backdrop",
    shortIntro: "Understated studio portrait studying natural expression against a minimalist neutral backdrop.",
    description: "A disciplined, restrained studio portrait emphasizing form and mood over ornamentation. Soft directional studio light gently defines facial features and draped fabric contours.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16.webp"),
    width: 1153,
    height: 1364,
    aspectRatio: "1153/1364",
    orientation: "portrait",
    year: "2026",
    role: "Studio Portrait Photography",
    tools: ["Studio Lighting", "Minimal Composition", "Portrait Framing", "Neutral Backdrop"],
    visualDetails: {
      composition: "Centered portrait orientation with generous vertical head space",
      lighting: "Soft frontal studio fill light producing subtle garment shadows",
      colorPalette: "Monochromatic grey curtain tones and deep matte black apparel"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1153 × 1364 px",
      format: "WebP (1153 × 1364 px)"
    }
  },
// VERIFIED ASSET: 9,16 (2).webp perceptually matches _staging/downloads/Photography/1QxNDPU5-RIdlGgX1mw3y_yUv9yLtj698/demonzcoffe/foto/quality_restoration_20251019144105111.jpg.
{
    id: "artisanal-batch-formulation",
    slug: "artisanal-batch-formulation",
    number: "25",
    title: "ARTISANAL BATCH FORMULATION",
    category: "Craft & Process Photography",
    tagline: "Direct POV of Real-World Batch Packaging",
    shortIntro: "First-person perspective holding a sealed Demonz Coffee Robusta pouch amid packaging operations.",
    description: "Tactile documentation of physical coffee production. The foreground hand presents the sealed roast pouch while background bags and prep surfaces convey the rhythm of batch packaging.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(2).webp"),
    width: 1200,
    height: 1600,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Production Documentation & Craft Capture",
    tools: ["Process Documentation", "POV Composition", "Natural Lighting", "Tactile Textures"],
    visualDetails: {
      composition: "Direct foreground subject focus with atmospheric depth into packaging workflow",
      lighting: "Overhead ambient light catching pouch highlights and grind textures",
      colorPalette: "Rich roast browns, matte black label finish, and warm amber splash graphic"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1200 × 1600 px",
      format: "WebP (1200 × 1600 px)"
    }
  },
// BLOCKED (content integrity): no distinct authentic original for this work was found in _staging/downloads or public. It still shares 9,16 (2).webp with #25 artisanal-batch-formulation; no substitution made.
{
    id: "octabox-silhouette-study",
    slug: "octabox-silhouette-study",
    number: "26",
    title: "OCTABOX SILHOUETTE STUDY",
    category: "Conceptual Studio Lighting",
    tagline: "High-Contrast Backlit Silhouette Geometry",
    shortIntro: "Minimal conceptual studio study framing a figure silhouette directly against an illuminated octagonal softbox.",
    description: "An exercise in extreme contrast and graphic shape. Positioned directly between camera and light source, the subject is rendered in pure silhouette within the octagonal geometric frame.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(2).webp"),
    width: 1200,
    height: 1600,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Studio Lighting & Silhouette Study",
    tools: ["High-Contrast Lighting", "Silhouette Composition", "Studio Softbox", "Geometric Framing"],
    visualDetails: {
      composition: "Center-aligned geometric silhouette framed within an octagonal glow",
      lighting: "Single high-output studio octabox backlight with zero frontal fill",
      colorPalette: "Pristine diffuse white against deep obsidian shadows"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1200 × 1600 px",
      format: "WebP (1200 × 1600 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16 (3).webp is duplicated with #28 golden-hour-street-portrait. No substitution made.
{
    id: "aromatic-steam-dynamics",
    slug: "aromatic-steam-dynamics",
    number: "27",
    title: "AROMATIC STEAM DYNAMICS",
    category: "Commercial Product & Motion",
    tagline: "Controlled Studio Capture of Rising Coffee Steam",
    shortIntro: "Studio visual study capturing delicate thermal steam rising above freshly packaged coffee roast.",
    description: "Controlled commercial visual experiment capturing thermal fluid dynamics. Delicate wisps of steam rise gracefully from the package against a crisp white studio background.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(3).webp"),
    width: 1064,
    height: 1600,
    aspectRatio: "2/3",
    orientation: "portrait",
    year: "2026",
    role: "Studio Direction & Product Capture",
    tools: ["High-Key Studio Lighting", "Steam Dynamics", "Contrast Isolation", "Thermal Styling"],
    visualDetails: {
      composition: "Vertical symmetry centering the product with organic smoke trajectories",
      lighting: "High-key studio lighting isolating the translucent vapor trails",
      colorPalette: "Pure white backdrop, deep matte black packaging, and fiery roast splash accent"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1064 × 1600 px",
      format: "WebP (1064 × 1600 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16 (3).webp is duplicated with #27 aromatic-steam-dynamics. No substitution made.
{
    id: "golden-hour-street-portrait",
    slug: "golden-hour-street-portrait",
    number: "28",
    title: "GOLDEN HOUR STREET PORTRAIT",
    category: "Street & Natural Light",
    tagline: "Low Sun Angles & High-Contrast Street Styling",
    shortIntro: "Street portrait bathed in late afternoon golden light, emphasizing floral pattern styling and warm rim shadows.",
    description: "An environmental street portrait captured during peak golden hour. Low-angled sunlight illuminates floral shirt patterns and sunglasses reflections against warm street textures.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(3).webp"),
    width: 1064,
    height: 1600,
    aspectRatio: "2/3",
    orientation: "portrait",
    year: "2026",
    role: "Street & Natural Light Portraiture",
    tools: ["Golden Hour Lighting", "Street Styling", "Natural Fill", "Color Grading"],
    visualDetails: {
      composition: "Vertical street composition with subject resting against an urban utility pole",
      lighting: "Raking golden-hour sunlight creating warm rim contours and specular highlights",
      colorPalette: "Warm amber sun tones, floral emeralds, and cool pavement asphalt"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1064 × 1600 px",
      format: "WebP (1064 × 1600 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16 (4).webp is duplicated with #30 natural-canopy-portraiture. No substitution made.
{
    id: "the-psychology-of-money",
    slug: "the-psychology-of-money",
    number: "29",
    title: "THE PSYCHOLOGY OF MONEY",
    category: "Editorial Still Life",
    tagline: "Open Volume & Custom Bookmark on Weathered Teak",
    shortIntro: "Still life study of Morgan Housel's book spread and Demonz illustrated bookmark on aged wood grain.",
    description: "An editorial still life exploring quiet reflection and typography. An open spread of 'The Psychology of Money' rests on teak grain, accompanied by an illustrated Demonz bookmark under soft garden light.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(4).webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Editorial Photography & Still Life",
    tools: ["Editorial Still Life", "Typography Framing", "Natural Morning Light", "Macro Texture"],
    visualDetails: {
      composition: "Top-down diagonal perspective balancing book pages with soft bokeh foliage",
      lighting: "Soft directional daylight raking across textured paper and wood grain",
      colorPalette: "Warm cream paper tones, aged timber browns, and deep foliage greens"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "900 × 1600 px",
      format: "WebP (900 × 1600 px)"
    }
  },
// BLOCKED (content integrity): no authentic source image for this work was found in _staging/downloads; 9,16 (4).webp is duplicated with #29 the-psychology-of-money. No substitution made.
{
    id: "natural-canopy-portraiture",
    slug: "natural-canopy-portraiture",
    number: "30",
    title: "NATURAL CANOPY PORTRAITURE",
    category: "Environmental Portraiture",
    tagline: "Framed Between Tree Trunks Under Tropical Sunlight",
    shortIntro: "Environmental portrait framed naturally between two tree trunks with tropical palm leaves in the background.",
    description: "An outdoor environmental portrait utilizing natural foreground elements. Two textured trunks frame the subject, with palm fronds and overhead sunlight creating an organic visual rhythm.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(4).webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Environmental Portraiture",
    tools: ["Natural Framing", "Direct Daylight", "Tropical Foliage", "Depth Separation"],
    visualDetails: {
      composition: "Natural dual-pillar framing guiding focus directly to the central subject",
      lighting: "Direct top daylight filtering through palm fronds with strong foreground shadows",
      colorPalette: "Warm bark textures, golden palm yellows, and floral garment patterns"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "900 × 1600 px",
      format: "WebP (900 × 1600 px)"
    }
  },
{
    id: "historical-monument-study",
    slug: "historical-monument-study",
    number: "31",
    title: "HISTORICAL MONUMENT STUDY",
    category: "Documentary & Heritage",
    tagline: "Subject Contemplating Ir. Soekarno Memorial Stone",
    shortIntro: "Documentary photograph of a subject observing the carved Ir. Soekarno memorial stone in late afternoon light.",
    description: "An environmental documentary study exploring heritage and reflection. The subject stands before the carved stone monument of Indonesia's first president, bathed in warm afternoon sunlight.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(5).webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Heritage & Documentary Photography",
    tools: ["Documentary Capture", "Monument Framing", "Late Afternoon Sun", "Heritage Story"],
    visualDetails: {
      composition: "Right-offset subject observing vertical carved stone memorial monolith",
      lighting: "Late afternoon directional sunlight casting sharp subject shadow across stone base",
      colorPalette: "Weathered grey stone, golden lawn greens, and warm sunlight tones"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "900 × 1600 px",
      format: "WebP (900 × 1600 px)"
    }
  },
{
    id: "organic-origin-canopy",
    slug: "organic-origin-canopy",
    number: "32",
    title: "ORGANIC ORIGIN CANOPY",
    category: "Agricultural & Product",
    tagline: "Coffee Pouch Nestled in Living Coffee Tree Branches",
    shortIntro: "Commercial origin photograph nestling the Demonz Coffee pouch among living coffee leaves and green cherries.",
    description: "An agricultural product study emphasizing raw botanical origin. The coffee pouch is positioned directly within living coffee tree foliage, surrounded by unripened green coffee cherries.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(6).webp"),
    width: 960,
    height: 1280,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Origin & Agricultural Photography",
    tools: ["Agricultural Staging", "Foliage Depth", "Natural Environment", "Botanical Detail"],
    visualDetails: {
      composition: "Pouch centered within interwoven coffee branches and developing fruit clusters",
      lighting: "Dappled sunlight filtering through thick canopy with deep shaded accents",
      colorPalette: "Lush botanical greens, deep coffee blacks, and fiery splash graphic"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "960 × 1280 px",
      format: "WebP (960 × 1280 px)"
    }
  },
{
    id: "horizon-and-highland-origin",
    slug: "horizon-and-highland-origin",
    number: "33",
    title: "HORIZON & HIGHLAND ORIGIN",
    category: "Environmental & Origin",
    tagline: "Coffee Pouch Held Against Rooftops and Distant Mountains",
    shortIntro: "Environmental capture holding the coffee pouch high against a village roofscape and mountain horizon.",
    description: "A panoramic environmental perspective connecting the finished roast to its regional landscape. The pouch is held aloft overlooking terracotta roofs, village architecture, and distant highland peaks.",
    image: assetPath("/assets/photography/Creative/fotografi/9,16%20(7).webp"),
    width: 960,
    height: 1280,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Environmental & Landscape Photography",
    tools: ["Environmental Staging", "Landscape Depth", "POV Composition", "Available Light"],
    visualDetails: {
      composition: "Foreground hand framing product against expansive rural village backdrop and mountain ridges",
      lighting: "Bright daylight under slightly overcast blue skies",
      colorPalette: "Terracotta roof reds, vibrant village greens, mountain indigos, and open sky blue"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "960 × 1280 px",
      format: "WebP (960 × 1280 px)"
    }
  }
];

export const videographyWorks: VideographyWork[] = [
  {
    id: "demonz-motion-reel",
    slug: "demonz-motion-reel",
    number: "01",
    title: "DEMONZ MOTION & DOCUMENTARY REEL",
    category: "Motion & Documentary Videography",
    tagline: "Cinematic Narrative & Observational Visual Flow",
    shortIntro: "Cinematic motion piece exploring documentary storytelling, visual pacing, and environmental capture.",
    description: "A continuous motion study focusing on visual pacing, ambient sound design, and field documentation. Captured in native widescreen format, the reel compiles moments of community presence, craft execution, and observational cinematography.",
    video: assetPath("/assets/photography/Creative/video%20grafi/videpgrafi.mp4"),
    poster: assetPath("/assets/photography/Creative/video%20grafi/videpgrafi-poster.webp"),
    width: 848,
    height: 480,
    aspectRatio: "848/480",
    duration: "01:46",
    year: "2026",
    role: "Videography, Visual Capture & Editing",
    tools: ["Motion Capture", "Observational Cinematography", "Field Audio", "Pacing & Sequence"],
    visualDetails: {
      composition: "Native widescreen framing capturing horizontal depth and spatial continuity",
      lighting: "Available natural light transitioning across varied indoor and outdoor environments",
      pacing: "Measured documentary pacing emphasizing authentic presence and atmosphere"
    },
    technicalDetails: {
      resolution: "848 × 480 px (Widescreen)",
      format: "MP4 (H.264 / AAC)",
      duration: "106.23 seconds (01:46)",
      camera: "Not available"
    }
  },
  {
    id: "munzalan-mubarakan-documentary",
    slug: "munzalan-mubarakan-documentary",
    number: "02",
    title: "Munzalan Mubarakan — Productive Waqf Documentation",
    category: "Documentary & Social Impact Videography",
    tagline: "Aerial Campus Documentation & Community Waqf Overview",
    shortIntro: "Visual documentation of the Munzalan Mubarakan productive waqf area, featuring aerial footage of its campus environment and surrounding landscape.",
    description: "Visual documentation of the Munzalan Mubarakan productive waqf area, featuring aerial footage of its campus environment and surrounding landscape. Produced as collaborative work with the PMMI Media Team, capturing campus facilities, community infrastructure, and regional waqf initiatives.",
    video: assetPath("/assets/photography/Creative/videography/munzalan-full.mp4"),
    poster: assetPath("/assets/photography/Creative/videography/munzalan-poster.webp"),
    webm: assetPath("/assets/photography/Creative/videography/munzalan-full.webm"),
    width: 960,
    height: 540,
    aspectRatio: "16/9",
    duration: "04:25",
    year: "2026",
    role: "Collaborative work — PMMI Media Team (Camera & Editor)",
    tools: ["Aerial Cinematography", "Field Documentation", "Sequence Editing"],
    visualDetails: {
      composition: "Low-altitude aerial drone tracking shots capturing campus facilities, outdoor activity courts, and surrounding landscape depth",
      lighting: "Natural daylight illuminating the educational complex and surrounding greenery",
      pacing: "Steady observational aerial movement emphasizing institutional scale and location context"
    },
    technicalDetails: {
      resolution: "960 × 540 px (16:9 Web)",
      format: "MP4 (H.264 / AAC) & WebM (VP8 / Opus)",
      duration: "265.77 seconds (04:25)",
      camera: "Aerial Drone & Cinema Field Camera"
    }
  },
  {
    id: "oriflakes-industrial-visit",
    slug: "oriflakes-industrial-visit",
    number: "03",
    title: "Oriflakes — Industrial Visit",
    category: "Industrial & Manufacturing Field Videography",
    tagline: "Factory Floor Documentation & Production Process Flow",
    shortIntro: "Industrial visit documentation capturing the production environment and a manufacturing process at Oriflakes.",
    description: "Industrial visit documentation capturing the production environment and a manufacturing process at Oriflakes. Captured in native 9:16 vertical video framing, documenting cleanroom cereal milling, machinery operation, and facility workflows during a site visit.",
    video: assetPath("/assets/photography/Creative/videography/oriflakes-full.mp4"),
    poster: assetPath("/assets/photography/Creative/videography/oriflakes-poster.webp"),
    webm: assetPath("/assets/photography/Creative/videography/oriflakes-full.webm"),
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    duration: "01:07",
    year: "2026",
    role: "Field Videographer",
    tools: ["Handheld Mobile Production", "Field Videography", "Vertical Sequence Framing"],
    visualDetails: {
      composition: "Native 9:16 vertical framing focusing on hygienic machinery operations and cereal milling processes",
      lighting: "Ambient industrial factory lighting with calibrated neutral cleanroom tones",
      pacing: "Focused process documentation tracking technician operation and raw ingredient preparation"
    },
    technicalDetails: {
      resolution: "720 × 1280 px (9:16 Web)",
      format: "MP4 (H.264 / AAC) & WebM (VP8 / Opus)",
      duration: "67.63 seconds (01:07)",
      camera: "Mobile Production Rig"
    }
  }
,
  {
    id: "computational-video-enhancement",
    slug: "computational-video-enhancement",
    number: "04",
    title: "AI VIDEO ENHANCEMENT & RESTORATION STUDY",
    category: "Computational Video & AI Lab",
    tagline: "High-Fidelity 720p60 Visual Restoration & Noise Suppression",
    shortIntro: "Technical videography study showcasing computational upscaling, artifact reduction, and 60fps frame interpolation on documentary video footage.",
    description: "An engineering and creative exploration of computational video restoration. Evaluates visual sharpening, suppression of compression artifacts, flicker stabilization, and 60fps temporal smoothing on a 1280×720 H.264 master stream delivered at 60fps.",
    video: assetPath("/assets/photography/Creative/videography/quality-restoration-full.mp4"),
    webm: assetPath("/assets/photography/Creative/videography/quality-restoration-full.webm"),
    poster: assetPath("/assets/photography/Creative/videography/ai-restoration-poster.webp"),
    width: 1280,
    height: 720,
    aspectRatio: "16/9",
    duration: "00:59",
    year: "2026",
    role: "Post-Processing, Video Engineering & Color Grading",
    tools: [
      "H.264 60fps Master",
      "Computational Upscaling",
      "Artifact Reduction",
      "Temporal Smoothing",
      "FFmpeg Lavf61.7"
    ],
    visualDetails: {
      composition: "Cinematic landscape framing focusing on high-frequency facial and architectural textures",
      lighting: "Enhanced dynamic contrast with stabilized highlights and deep shadow detail",
      pacing: "Smooth 60fps high-temporal resolution playback with artifact-free panning"
    },
    technicalDetails: {
      resolution: "1280 × 720 px (16:9 Web)",
      format: "MP4 (H.264 60fps / AAC) & WebM (VP8 60fps)",
      duration: "59.88 seconds (00:59)",
      camera: "Digital Master Render (Lavf61.7.100 Pipeline)"
    }
  }
];

export const creativeCodeWorks: CreativeCodeWork[] = [
  {
    id: "computational-visual-experiments",
    slug: "computational-visual-experiments",
    number: "01",
    title: "COMPUTATIONAL VISUAL EXPERIMENTS",
    category: "Creative Code & Interactive Systems",
    tagline: "Algorithmic Motion & Generative Interface Exploration",
    shortIntro: "Screen recording capture of generative visual experiments and computational design interactions.",
    description: "A digital recording documenting experiments in generative typography, algorithmic layout, and dynamic screen systems. Explores code as an expressive creative medium for interactive interfaces.",
    video: assetPath("/assets/photography/Creative/creative%20code/creative%20code.mp4"),
    poster: assetPath("/assets/photography/Creative/creative%20code/creative-code-poster.webp"),
    width: 480,
    height: 864,
    aspectRatio: "480/864",
    duration: "00:29",
    year: "2026",
    role: "Creative Coding & Visual Systems",
    tools: ["Interactive Canvas", "Generative Motion", "Visual Algorithms", "Screen Capture"],
    visualDetails: {
      system: "Algorithmic visual sequences responding to screen coordinates and state changes",
      interaction: "Real-time visual feedback loops exploring motion dynamics",
      aesthetic: "High-contrast dark-mode interface with experimental typography"
    },
    technicalDetails: {
      resolution: "480 × 864 px (Vertical Screen Capture)",
      format: "MP4 (H.264 / AAC)",
      duration: "29 seconds (00:29)"
    }
  },
  {
    id: "dmz-bot-engine-architecture",
    slug: "dmz-bot-engine-architecture",
    number: "02",
    title: "DMZ BOT // AUTOMATED RUNTIME & TEST SUITE",
    category: "Node.js Backend & WhatsApp Automation",
    tagline: "Modular Plugin Architecture with 103 Unit Test Verification Suites",
    shortIntro: "Automated test harness and terminal workflow verifying 103 unit tests across session moderation, command routing, and content normalization.",
    description: "Production-grade TypeScript and Node.js messaging engine built for high-throughput WhatsApp automation. Demonstrates rigorous unit testing with 103 passing assertions, modular command pipelines, and resilient state machines.",
    video: assetPath("/assets/photography/Creative/creative%20code/dmz-bot-test-runner.mp4"),
    poster: assetPath("/assets/photography/Creative/creative%20code/dmz-bot-test-runner.webp"),
    width: 800,
    height: 800,
    aspectRatio: "1/1",
    duration: "00:08",
    year: "2026",
    role: "Backend Architecture & Test Engineering",
    tools: ["Node.js", "TypeScript", "Node Test Runner", "Pino Logger", "Docker"],
    visualDetails: {
      system: "Automated test harness executing concurrent moderation state transitions",
      interaction: "Terminal telemetry displaying live assertion passes and millisecond profiling",
      aesthetic: "Monochrome dark CLI console accented with emerald pass markers"
    },
    technicalDetails: {
      resolution: "800 × 800 px (Terminal Recording)",
      format: "MP4 (H.264 Baseline / 30fps)",
      duration: "8 seconds (Looping Demo)"
    }
  },
  {
    id: "offgrid-mesh-runtime",
    slug: "offgrid-mesh-runtime",
    number: "03",
    title: "OFFGRID MESSENGER // BLUETOOTH MESH RUNTIME",
    category: "Android Kotlin & Tactical P2P Protocol",
    tagline: "Zero-Infrastructure Tactical P2P Messaging Architecture",
    shortIntro: "Jetpack Compose interface and BLE mesh background service running on Android for offline localized communication.",
    description: "Native Android implementation of an offline mesh communicator using BLE advertisement packets, foreground services, and Ed25519 identity verification. Enables secure team coordination when cellular and internet infrastructure fail.",
    video: assetPath("/assets/photography/Creative/creative%20code/offgrid-mesh-runtime.mp4"),
    poster: assetPath("/assets/photography/Creative/creative%20code/offgrid-mesh-runtime.webp"),
    width: 800,
    height: 800,
    aspectRatio: "1/1",
    duration: "00:08",
    year: "2026",
    role: "Android Systems & Protocol Engineering",
    tools: ["Android Kotlin", "Jetpack Compose", "BLE Mesh Protocol", "Ed25519", "Room SQLite"],
    visualDetails: {
      system: "Zero-infrastructure peer advertisement, RSSI proximity discovery, and Diffie-Hellman handshake",
      interaction: "Real-time packet dispatch telemetry and hop-by-hop ACK confirmation",
      aesthetic: "Tactical dark-mode console with cyan protocol headers and purple crypto markers"
    },
    technicalDetails: {
      resolution: "800 × 800 px (Protocol Runtime Recording)",
      format: "MP4 (H.264 Baseline / 30fps)",
      duration: "8 seconds (Looping Demo)"
    }
  }
];

export const graphicDesignWorks: GraphicDesignWork[] = [
  {
    id: "masjid-arroyan-kajian-poster",
    slug: "masjid-arroyan-kajian-poster",
    number: "01",
    title: "MASJID ARROYAN KAJIAN POSTER",
    category: "Community Publication & Event Design",
    tagline: "Islamic Event Typographic Structure & Arabic Calligraphy Accents",
    shortIntro: "High-contrast announcement poster for community study gatherings at Masjid Arroyan, integrating clean Arabic calligraphy with modern typographic hierarchy.",
    description: "An architectural publication design balancing traditional Islamic motifs with contemporary event branding. Built with high-legibility typographic blocks, subtle geometric framing, and calibrated warm ambient lighting.",
    image: assetPath("/assets/photography/Creative/graphic-design/masjid-arroyan-kajian-poster.webp"),
    width: 1024,
    height: 1535,
    aspectRatio: "1024/1535",
    orientation: "portrait",
    year: "2026",
    role: "Graphic Designer / Visual Communication",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Arabic Typography", "Print CMYK Pre-press"],
    visualDetails: {
      composition: "Vertical 2:3 ratio with centered typographic anchor and balanced Islamic arches",
      typography: "High-contrast sans-serif event titling paired with traditional calligraphic glyphs",
      colorPalette: "Warm ambient gold and emerald accents anchored on deep slate black"
    },
    technicalDetails: {
      dimensions: "1024 × 1535 px (Print Master: A3 / A4)",
      format: "WebP (Q85) / Master PNG 2.1 MB",
      medium: "Digital Publication & Physical Print"
    }
  },
  {
    id: "athifanisa-class-poster",
    slug: "athifanisa-class-poster",
    number: "02",
    title: "ATHIFANISA COMMERCIAL CLASS POSTER",
    category: "Commercial Event Marketing",
    tagline: "Educational Workshop Staging & Promotional Brand Palette",
    shortIntro: "High-resolution promotional marketing poster designed for educational workshops, establishing brand presence through clear visual hierarchy and commercial color staging.",
    description: "Commercial event marketing artwork tailored for educational workshops and skill development programs. Features deliberate space allocation for speaker profiles, agenda timelines, and registration pathways.",
    image: assetPath("/assets/photography/Creative/graphic-design/athifanisa-class-poster.webp"),
    width: 1414,
    height: 2000,
    aspectRatio: "1414/2000",
    orientation: "portrait",
    year: "2026",
    role: "Commercial Visual Designer",
    tools: ["Adobe Illustrator", "Vector Illustration", "Commercial Layout", "Color Balancing"],
    visualDetails: {
      composition: "Multi-tier commercial hierarchy prioritizing course outcomes and attendee value",
      typography: "Geometric grotesque headline system supported by tabular agenda details",
      colorPalette: "Vibrant brand accents with high-contrast text legibility"
    },
    technicalDetails: {
      dimensions: "1414 × 2000 px (Commercial B2 / A2 Format)",
      format: "WebP (Q85) / Master PNG 2.9 MB",
      medium: "Commercial Digital Campaign & Poster Print"
    }
  },
  {
    id: "geometrik-tipografi-c2pa-poster",
    slug: "geometrik-tipografi-c2pa-poster",
    number: "03",
    title: "GEOMETRIK & TIPOGRAFI C2PA POSTER",
    category: "Editorial & Provenance Design",
    tagline: "Algorithmic Geometry, Swiss Typography & Digital Provenance",
    shortIntro: "Precision typography and geometric poster study incorporating modern C2PA digital provenance framing and asymmetric grid systems.",
    description: "An experimental exploration of international typographic style and computational geometry. Investigates how digital content credentials and provenance metadata can be integrated directly into poster art.",
    image: assetPath("/assets/photography/Creative/graphic-design/geometrik-tipografi-c2pa-poster.webp"),
    width: 1024,
    height: 1536,
    aspectRatio: "1024/1536",
    orientation: "portrait",
    year: "2026",
    role: "Editorial & Typography Designer",
    tools: ["Adobe Illustrator", "Swiss Grid Systems", "C2PA Provenance Framing", "Typography Hierarchy"],
    visualDetails: {
      composition: "Asymmetric Swiss grid layout with mathematical geometric modules",
      typography: "Rationalist modernist type system with dynamic tracking and weights",
      colorPalette: "Monochrome grayscale with controlled cyan highlight indicators"
    },
    technicalDetails: {
      dimensions: "1024 × 1536 px (Editorial Master Format)",
      format: "WebP (Q85) / Master PNG 2.3 MB",
      medium: "Editorial Print & Digital Design Exhibition",
      provenance: "C2PA Verified Digital Provenance"
    }
  },
  {
    id: "umbul-umbul-paskas-varian-d",
    slug: "umbul-umbul-paskas-varian-d",
    number: "04",
    title: "PASKAS BAHAGIA UMBUL-UMBUL BANNER",
    category: "Large-Format Print & Event Identity",
    tagline: "Street-Visibility Vertical Banner (Approved Varian D)",
    shortIntro: "Vertical large-format 1024×4128 event banner engineered for street visibility and wind flutter readability, verified as the final print-ready production release Varian D.",
    description: "Large-format outdoor banner designed for streetlamp and event perimeter installation during PASKAS Bahagia community initiatives. Formatted in extreme vertical 1:4 aspect ratio with high-visibility color zoning and collaborative PMMI media team attribution.",
    image: assetPath("/assets/photography/Creative/graphic-design/umbul-umbul-paskas-varian-d.webp"),
    width: 1024,
    height: 4128,
    aspectRatio: "1024/4128",
    orientation: "portrait",
    year: "2026",
    role: "Publication & Print Designer (PMMI Media Team Collaboration)",
    tools: ["Adobe Illustrator", "Large-Format Vector", "Print CMYK Pre-press", "Vertical Typography"],
    visualDetails: {
      composition: "1:4 extreme vertical banner with stacked optical anchors for distance viewing",
      typography: "Bold condensed display typography readable at vehicle approach speeds",
      colorPalette: "High-contrast community identity palette with bright warning accents"
    },
    technicalDetails: {
      dimensions: "1024 × 4128 px (Physical Scale: 0.8m × 3.2m Street Banner)",
      format: "WebP (Q85) / Master TIFF & JPEG 972 KB",
      medium: "Outdoor Large-Format Fabric & Vinyl Banner"
    }
  }
,
  {
    id: "paskas-brand-identity-system",
    slug: "paskas-brand-identity-system",
    number: "05",
    title: "PASKAS BAHAGIA — BRAND IDENTITY SYSTEM",
    category: "Graphic Design & Brand Systems",
    tagline: "98-Page Visual Identity Architecture, Geometry & Production Standards",
    shortIntro: "Complete 98-page visual identity system and production manual developed for the PASKAS Bahagia community within the PMMI Santri Media Team.",
    description: "An exhaustive 98-page master brand manual defining core visual identity architecture, geometric grid construction, strict clearspace rules, primary color governance, official typography pairings (Montserrat & Poppins), digital templates, and multi-product apparel standards. Created collaboratively within the PMMI Media Team.",
    image: assetPath("/assets/photography/Creative/graphic-design/paskas-brand-identity-system.webp"),
    width: 1754,
    height: 1240,
    aspectRatio: "1754/1240",
    orientation: "landscape",
    year: "2026",
    role: "Collaborative work — PMMI Media Team (Brand Identity System Contributor)",
    tools: [
      "Brand System Design",
      "Grid Geometry",
      "Poppler PDF Analysis",
      "Typography Governance",
      "Merchandise Production Standards"
    ],
    visualDetails: {
      composition: "Rigorous A4 landscape grid system balancing sacred geometry, clearspace margins, and bilingual technical specifications",
      typography: "Montserrat Bold for authoritative primary titles paired with Poppins Regular for body hierarchy",
      colorPalette: "Paskas Charcoal (#1A1A1A), Bahagia Gold (#D4AF37), and Pure White (#FFFFFF)"
    },
    technicalDetails: {
      dimensions: "1754 × 1240 px (150 DPI Master Spreads)",
      format: "A4 Landscape (98-Page PDF Manual)",
      medium: "Digital Brand Architecture & Print Standards",
      provenance: "Collaborative work — PMMI Media Team (Brand Identity System Contributor)"
    }
  }
];

// Accessors for Photography
export function getPhotographyWorks(): PhotographyWork[] {
  return photographyWorks;
}

export function getPhotographyWorkBySlug(slug: string): PhotographyWork | undefined {
  return photographyWorks.find((work) => work.slug === slug);
}

// Accessors for Videography
export function getVideographyWorks(): VideographyWork[] {
  return videographyWorks;
}

export function getVideographyWorkBySlug(slug: string): VideographyWork | undefined {
  return videographyWorks.find((work) => work.slug === slug);
}

// Accessors for Graphic Design
export function getGraphicDesignWorks(): GraphicDesignWork[] {
  return graphicDesignWorks;
}

export function getGraphicDesignWorkBySlug(slug: string): GraphicDesignWork | undefined {
  return graphicDesignWorks.find((work) => work.slug === slug);
}

// Accessors for Creative Code
export function getCreativeCodeWorks(): CreativeCodeWork[] {
  return creativeCodeWorks;
}

export function getCreativeCodeWorkBySlug(slug: string): CreativeCodeWork | undefined {
  return creativeCodeWorks.find((work) => work.slug === slug);
}

/** Aspect-appropriate poster fallback; never reuse the vertical poster for square/landscape work. */
export function getCreativeCodePoster(work: CreativeCodeWork): string | undefined {
  if (work.poster) return work.poster;
  if (work.width < work.height) {
    return assetPath("/assets/photography/Creative/creative%20code/creative-code-poster.webp");
  }
  if (work.width === work.height) {
    return assetPath("/assets/photography/Creative/creative%20code/dmz-bot-test-runner.webp");
  }
  return undefined;
}

// Backward Compatibility Aliases
export type CreativeWork = PhotographyWork;
export const creativeWorks = photographyWorks;
export function getAllCreativeWorks() {
  return photographyWorks;
}
export function getCreativeWorkBySlug(slug: string) {
  return photographyWorks.find((w) => w.slug === slug);
}
