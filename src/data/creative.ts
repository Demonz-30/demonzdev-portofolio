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
{
    id: "pouch-studio-cutout",
    slug: "pouch-studio-cutout",
    number: "17",
    title: "DEMONZ COFFEE // STUDIO POUCH CUTOUT",
    category: "Commercial Product",
    tagline: "Sealed Robusta Pouch on a Clean Neutral Surface",
    shortIntro: "Studio product photograph of the sealed black Demonz Coffee Robusta pouch standing upright against a light neutral surface.",
    description: "A direct commercial product study documenting the finished stand-up pouch: matte black packaging, origin label typography, and the signature coffee splash graphic photographed upright under even studio light.",
    image: assetPath("/assets/photography/Creative/fotografi/pouch-studio-cutout.webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Product Photography & Packaging Documentation",
    tools: ["Product Photography", "Packaging Detail", "Studio Lighting", "Commercial Composition"],
    visualDetails: {
      composition: "Vertically centered stand-up pouch filling the frame edge-to-edge",
      lighting: "Even soft studio light with gentle falloff on a pale neutral backdrop",
      colorPalette: "Matte black pouch, warm roast amber graphic, and light grey surface"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "900 × 1600 px",
      format: "WebP (900 × 1600 px)"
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
{
    id: "coffee-box-handheld",
    slug: "coffee-box-handheld",
    number: "19",
    title: "DEMONZ COFFEE // KRAFT BOX HANDHELD",
    category: "Commercial Product",
    tagline: "Branded Kraft Packaging Box Presented Outdoors",
    shortIntro: "Handheld product documentation of the brown kraft Demonz Coffee packaging box with circular brand sticker.",
    description: "Outdoor product detail showing the physical kraft packaging box held in one hand. The circular Demonz Coffee Co. sticker, clean box edges, and printed preparation surface establish the tactile brand collateral.",
    image: assetPath("/assets/photography/Creative/fotografi/coffee-box-handheld.webp"),
    width: 1200,
    height: 1600,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Packaging & Brand Collateral Photography",
    tools: ["Packaging Photography", "Handheld Product Shot", "Natural Daylight", "Brand Collateral"],
    visualDetails: {
      composition: "Diagonally tilted box held in the lower-left foreground against open concrete",
      lighting: "Bright diffused outdoor daylight with soft contact shadows",
      colorPalette: "Natural kraft brown, black circular sticker, and cool grey concrete"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1200 × 1600 px",
      format: "WebP (1200 × 1600 px)"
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
{
    id: "packaging-workbench-session",
    slug: "packaging-workbench-session",
    number: "24",
    title: "PACKAGING WORKBENCH // PRODUCTION SESSION",
    category: "Craft & Process Photography",
    tagline: "Behind-the-Scenes Packaging Table and Laptop Workspace",
    shortIntro: "Documentary photograph of a Demonz Coffee packaging workbench with printed cards, pouch stock, and an active laptop session.",
    description: "Process documentation capturing the physical packaging workflow: stacks of marked coffee pouches, printed promotional cards, and a laptop used during preparation, with a hand arranging items on the table.",
    image: assetPath("/assets/photography/Creative/fotografi/packaging-workbench.webp"),
    width: 1200,
    height: 1600,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Production Documentation & Behind-the-Scenes",
    tools: ["Process Documentation", "Available Light", "Workplace Storytelling", "Packaging Detail"],
    visualDetails: {
      composition: "Elevated downward angle across a cluttered worktable with layered packaging materials",
      lighting: "Mixed indoor ambient light with window spill across printed sheets",
      colorPalette: "Kraft paper beige, matte black pouches, and cool desk tones"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1200 × 1600 px",
      format: "WebP (1200 × 1600 px)"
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
{
    id: "pouch-on-weathered-stone",
    slug: "pouch-on-weathered-stone",
    number: "26",
    title: "POUCH ON WEATHERED STONE",
    category: "Commercial Product",
    tagline: "Outdoor Product Still Life on Textured Stone",
    shortIntro: "Commercial still life of the sealed Demonz Coffee pouch resting on a weathered outdoor stone surface.",
    description: "A textural product study placing the black stand-up pouch on rough, aged stone. Diffused outdoor light reveals the pouch seal, label print, and the tactile contrast between matte packaging and weathered mineral surface.",
    image: assetPath("/assets/photography/Creative/fotografi/pouch-on-weathered-stone.webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Commercial Product Photography",
    tools: ["Product Staging", "Natural Light", "Texture Contrast", "Selective Focus"],
    visualDetails: {
      composition: "Centered vertical pouch framed by dark stone edges and shallow depth",
      lighting: "Soft overcast daylight with gentle highlights along the pouch seal",
      colorPalette: "Charcoal stone, matte black packaging, and warm amber splash accent"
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
{
    id: "brew-and-pouch-still-life",
    slug: "brew-and-pouch-still-life",
    number: "28",
    title: "MANUAL BREW & POUCH // TABLE STUDY",
    category: "Commercial Product",
    tagline: "Coffee Pouch Paired with a Glass of Brewed Coffee",
    shortIntro: "Tabletop product composition pairing the Demonz Coffee pouch with a clear glass of brewed black coffee on a saucer.",
    description: "A café-style still life pairing packaged coffee with the served beverage. The glass of brewed coffee sits on a saucer in the foreground while the branded pouch stands behind it against a warm indoor backdrop.",
    image: assetPath("/assets/photography/Creative/fotografi/brew-and-pouch-still-life.webp"),
    width: 900,
    height: 1600,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Commercial Still Life & Beverage Pairing",
    tools: ["Still Life", "Tabletop Styling", "Indoor Natural Light", "Product Pairing"],
    visualDetails: {
      composition: "Vertical tabletop arrangement with beverage foreground and pouch anchored behind",
      lighting: "Soft window light with warm reflections in the glass and pouch",
      colorPalette: "Deep coffee brown, matte black, muted red tabletop, and cream tones"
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
{
    id: "rooftop-coffee-still-life",
    slug: "rooftop-coffee-still-life",
    number: "30",
    title: "ROOFTOP COFFEE // TERRACOTTA STILL LIFE",
    category: "Commercial Product",
    tagline: "Outdoor Pouch and Beans on Sunlit Roof Tiles",
    shortIntro: "Outdoor commercial still life arranging the Demonz Coffee pouch and roasted beans across weathered terracotta roof tiles.",
    description: "A sunlit product study using aged terracotta roof tiles as a textural stage. The black pouch and scattered roasted coffee beans are framed under warm directional daylight, emphasizing craft and origin.",
    image: assetPath("/assets/photography/Creative/fotografi/rooftop-coffee-still-life.webp"),
    width: 1200,
    height: 1600,
    aspectRatio: "3/4",
    orientation: "portrait",
    year: "2026",
    role: "Commercial Product & Environmental Staging",
    tools: ["Outdoor Product Staging", "Natural Sunlight", "Material Texture", "Editorial Composition"],
    visualDetails: {
      composition: "High-angle view across repeating roof tiles with pouch and scattered beans",
      lighting: "Warm directional daylight casting defined tile shadows",
      colorPalette: "Weathered terracotta orange, matte black packaging, and roasted bean browns"
    },
    technicalDetails: {
      camera: "Not available",
      lens: "Not available",
      settings: "Not available",
      dimensions: "1200 × 1600 px",
      format: "WebP (1200 × 1600 px)"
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
  },
{
    id: "minsoc-matchday-player-portrait",
    slug: "minsoc-matchday-player-portrait",
    number: "34",
    title: "MINSOC // MATCHDAY PLAYER PORTRAIT",
    category: "Sports & Event Documentary",
    tagline: "Full-Body Matchday Portrait on the Pitch",
    shortIntro: "Vertical portrait of a MINSOC player in white-black kit pausing with the ball on the green futsal pitch.",
    description: "A full-body matchday portrait captured with a 210mm telephoto from the touchline. The player stands composed with the ball at his feet while the goal net and perimeter fencing layer the background into soft depth.",
    image: assetPath("/assets/photography/gallery/minsoc-matchday-player-portrait.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Sports Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Sports Capture", "Vertical Framing"],
    visualDetails: {
      composition: "Centered full-body vertical portrait with the ball anchoring the lower third and goal net behind",
      lighting: "Even outdoor stadium daylight with soft fill on the kit and pitch",
      colorPalette: "Vibrant turf green, crisp black-white kit, and muted urban background tones"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "210mm • f/6.3 • 1/125s • ISO 100",
      dimensions: "3265 × 5803 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "minsoc-matchday-strike",
    slug: "minsoc-matchday-strike",
    number: "35",
    title: "MINSOC // MATCHDAY STRIKE",
    category: "Sports & Event Documentary",
    tagline: "Frozen Ball Contact Against a Dark Backdrop",
    shortIntro: "Action frame isolating a MINSOC player mid-strike with arms extended for balance as the ball leaves the foot.",
    description: "Captured at the peak moment of a strike during the MINSOC 29/11/26 matchday. The dark perimeter wall behind the pitch isolates the illuminated player and ball, turning a fast sports action into a graphic silhouette study.",
    image: assetPath("/assets/photography/gallery/minsoc-matchday-strike.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Sports Action & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "High-Speed Freeze", "Peak-Action Framing"],
    visualDetails: {
      composition: "Off-center vertical action frame with extended arms creating diagonal balance across the dark backdrop",
      lighting: "Directional afternoon sun on the player contrasting against shaded wall",
      colorPalette: "Luminous jersey whites, deep shadow charcoal, and saturated pitch green"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "210mm • f/6.3 • 1/100s • ISO 100",
      dimensions: "3376 × 6000 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "minsoc-goal-area-action",
    slug: "minsoc-goal-area-action",
    number: "36",
    title: "MINSOC // GOAL AREA ACTION",
    category: "Sports & Event Documentary",
    tagline: "Wide-Frame Match Action Around the Goal Mouth",
    shortIntro: "Landscape match frame showing MINSOC players converging around the goal area during active play.",
    description: "Documenting the flow of a matchday game from a wide telephoto perspective. Players in contrasting dark-yellow and white kits track the ball near the goal while event perimeter signage sets the tournament context.",
    image: assetPath("/assets/photography/gallery/minsoc-goal-area-action.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Sports Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Wide Action Framing", "Tournament Coverage"],
    visualDetails: {
      composition: "Horizontal wide frame with players distributed across the goal mouth and event backdrop",
      lighting: "Diffused afternoon daylight across the full pitch",
      colorPalette: "Turf green, crimson signage, and contrasting dark-yellow and white kits"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "158mm • f/6.3 • 1/250s • ISO 500",
      dimensions: "6530 × 3674 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "minsoc-attacking-touch",
    slug: "minsoc-attacking-touch",
    number: "37",
    title: "MINSOC // ATTACKING TOUCH",
    category: "Sports & Event Documentary",
    tagline: "Controlled Ball Strike with Defender Pressure",
    shortIntro: "Vertical action capture of a MINSOC attacker leaning into a controlled strike on the run.",
    description: "A fast shutter frame freezing a player in white-blue kit during an attacking sequence. The telephoto compression tightens the athletic posture against the green pitch and sidelines.",
    image: assetPath("/assets/photography/gallery/minsoc-attacking-touch.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Sports Action & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "High-Speed Freeze", "Dynamic Pose Capture"],
    visualDetails: {
      composition: "Vertical action framing with the striking leg and ball anchoring the lower left",
      lighting: "Bright outdoor daylight with crisp shadow separation",
      colorPalette: "Fresh pitch green, clean white-blue kit, and dark stationary accents"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "205mm • f/6.3 • 1/500s • ISO 1000",
      dimensions: "2378 × 4227 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "minsoc-keeper-duo-portrait",
    slug: "minsoc-keeper-duo-portrait",
    number: "38",
    title: "MINSOC // KEEPER & TEAMMATE PORTRAIT",
    category: "Sports & Event Documentary",
    tagline: "Two-Player Matchday Portrait in Red and Pink Kits",
    shortIntro: "Vertical portrait of two MINSOC players standing together after play, one wearing goalkeeper gloves.",
    description: "A relaxed two-player portrait in front of the futsal court. The red and pink keeper kits contrast against the green pitch while the players face the camera with an arm-around posture.",
    image: assetPath("/assets/photography/gallery/minsoc-keeper-duo-portrait.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Sports Portrait & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Natural Light Portrait", "Team Documentation"],
    visualDetails: {
      composition: "Centered vertical duo portrait with even spacing and full-body framing",
      lighting: "Soft overcast daylight with even facial illumination",
      colorPalette: "Crimson red, pink patterned jersey, and calm turf green"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "55mm • f/4.5 • 1/500s • ISO 500",
      dimensions: "3376 × 6000 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "minsoc-jersey-50-profile",
    slug: "minsoc-jersey-50-profile",
    number: "39",
    title: "MINSOC // JERSEY 50 PROFILE",
    category: "Sports & Event Documentary",
    tagline: "Three-Quarter Profile of a Player in Yellow Kit",
    shortIntro: "Vertical sideline profile of a MINSOC player wearing jersey 50, looking across the field.",
    description: "An observational sideline frame capturing a player mid-turn in yellow jersey 50. The telephoto isolates the subject against a soft green-tree background, emphasizing kit texture and numeral detail.",
    image: assetPath("/assets/photography/gallery/minsoc-jersey-50-profile.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Sports Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Isolation", "Sideline Observation"],
    visualDetails: {
      composition: "Vertical three-quarter profile with jersey number and extended arm leading toward frame edge",
      lighting: "Open shade daylight with soft rim separation on the shoulder",
      colorPalette: "Warm yellow jersey, deep black shorts, and lush backdrop greens"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "149mm • f/5.6 • 1/500s • ISO 1000",
      dimensions: "2296 × 4081 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "minsoc-team-bench-break",
    slug: "minsoc-team-bench-break",
    number: "40",
    title: "MINSOC // TEAM BENCH BREAK",
    category: "Sports & Event Documentary",
    tagline: "Team Rest Moment Along the Sideline Bench",
    shortIntro: "Landscape documentary frame of a MINSOC squad resting together along the sideline wall.",
    description: "A behind-the-play documentary moment showing the team seated in a row during a break. The wide framing preserves the full group, the court edge, and the quiet rhythm between matches.",
    image: assetPath("/assets/photography/gallery/minsoc-team-bench-break.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Sports Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Environmental Group Framing", "Sideline Documentary"],
    visualDetails: {
      composition: "Horizontal line-up across the lower half with negative wall space above",
      lighting: "Even daylight with soft shadow along the wall",
      colorPalette: "Yellow and cyan jerseys against a neutral grey wall and green turf"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "152mm • f/5.6 • 1/500s • ISO 250",
      dimensions: "6000 × 3376 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "ironayan-children-gathering",
    slug: "ironayan-children-gathering",
    number: "41",
    title: "IRONAYAN // CHILDREN’S GATHERING",
    category: "Community & Religious Documentary",
    tagline: "Young Participants in Candid Indoor Play",
    shortIntro: "Candid documentary frame of children gathered in front of the mosque’s patterned glass doors and calligraphy wall.",
    description: "A human-interest documentary capture during the IRONAYAN community program. Children stand in the foreground against bright glass doors and traditional calligraphy, documenting the communal and intergenerational atmosphere.",
    image: assetPath("/assets/photography/gallery/ironayan-children-gathering.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Community Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Available Light Documentary", "Candid Framing"],
    visualDetails: {
      composition: "Horizontal candid frame with children distributed across foreground depth and doorway geometry behind",
      lighting: "Soft interior ambient light balanced with daylight from the glazed doors",
      colorPalette: "Warm skin tones, navy and yellow clothing, and calm cream architecture"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8",
      settings: "50mm • f/1.8 • 1/30s • ISO 1000",
      dimensions: "5768 × 3245 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "ironayan-welcome-handshake",
    slug: "ironayan-welcome-handshake",
    number: "42",
    title: "IRONAYAN // WELCOME HANDSHAKE",
    category: "Community & Religious Documentary",
    tagline: "Intergenerational Greeting at the Mosque Entrance",
    shortIntro: "Documentary frame of women exchanging a warm handshake at the IRONAYAN community entrance.",
    description: "Captured in the natural flow of arrival, this frame focuses on the handshake between two participants. Purple, orange, and grey hijab tones layer the composition against the bright architectural glazing.",
    image: assetPath("/assets/photography/gallery/ironayan-welcome-handshake.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Community Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Environmental Portrait", "Candid Event Coverage"],
    visualDetails: {
      composition: "Horizontal mid-shot with the handshake at center and layered figures deepening the frame",
      lighting: "Soft diffused entrance light with gentle backlight from the windows",
      colorPalette: "Plum purple, warm orange, slate grey, and bright daylight whites"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8",
      settings: "50mm • f/1.8 • 1/60s • ISO 2000",
      dimensions: "5837 × 3284 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "ironayan-evening-sharing",
    slug: "ironayan-evening-sharing",
    number: "43",
    title: "IRONAYAN // EVENING SHARING",
    category: "Community & Religious Documentary",
    tagline: "Smiling Exchange Between Two Participants at Night",
    shortIntro: "Vertical documentary portrait of two women sharing a light moment with food boxes outdoors at night.",
    description: "A candid nighttime frame from the IRONAYAN gathering. One participant smiles broadly while holding a food box, while the companion beside her turns in conversation, illuminated by warm event lighting against the dark courtyard.",
    image: assetPath("/assets/photography/gallery/ironayan-evening-sharing.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Community Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Low-Light Prime Capture", "Candid Portraiture"],
    visualDetails: {
      composition: "Vertical medium portrait with two figures forming a diagonal conversational line",
      lighting: "Warm artificial event light against a deep night background",
      colorPalette: "Blue patterned hijab, black attire, ivory food boxes, and deep night shadows"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8",
      settings: "50mm • f/2.0 • 1/100s • ISO 1000",
      dimensions: "3376 × 6000 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "ironayan-speaker-address",
    slug: "ironayan-speaker-address",
    number: "44",
    title: "IRONAYAN // SPEAKER ADDRESS",
    category: "Community & Religious Documentary",
    tagline: "Vertical Portrait of a Speaker with Handheld Microphone",
    shortIntro: "Vertical portrait of a woman in a maroon hijab speaking into a handheld microphone during the program.",
    description: "An attentive speaker portrait from the IRONAYAN event. Shot with a telephoto lens from across the room, the frame isolates the expressive gesture and microphone against a clean pale wall.",
    image: assetPath("/assets/photography/gallery/ironayan-speaker-address.webp"),
    width: 1080,
    height: 1920,
    aspectRatio: "9/16",
    orientation: "portrait",
    year: "2026",
    role: "Community Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Event Portrait", "Vertical Composition"],
    visualDetails: {
      composition: "Centered vertical seated portrait with the microphone leading toward the speaker’s expression",
      lighting: "Soft interior ambient light with clean even exposure on the face",
      colorPalette: "Deep maroon hijab, patterned red-brown dress, and soft off-white wall"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "145mm • f/5.6 • 1/30s • ISO 2000",
      dimensions: "2532 × 4500 px (Native Master)",
      format: "WebP (1080 × 1920 px Optimized)"
    }
  },
{
    id: "ironayan-community-circle",
    slug: "ironayan-community-circle",
    number: "45",
    title: "IRONAYAN // COMMUNITY CIRCLE",
    category: "Community & Religious Documentary",
    tagline: "Intergenerational Study Circle on the Mosque Floor",
    shortIntro: "Landscape documentary frame of men and children seated together in a study circle inside the mosque.",
    description: "A wide observational frame preserving the full gathering in the mosque interior. Participants sit along the green carpet while children rest in the front row, capturing the shared spatial rhythm of the program.",
    image: assetPath("/assets/photography/gallery/ironayan-community-circle.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Community Documentary & Event Photography",
    tools: ["Sony ILCE-6000", "YN50mm f/1.8 Prime", "Environmental Group Framing", "Available Light Interior"],
    visualDetails: {
      composition: "Horizontal mid-wide frame with seated rows arranged along the blue wall and green carpet",
      lighting: "Even fluorescent interior light across the room",
      colorPalette: "Mosque green carpet, cobalt blue trim, and earth-toned clothing"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "YN50mm f/1.8",
      settings: "50mm • f/2.0 • 1/60s • ISO 800",
      dimensions: "5908 × 3324 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "ironayan-smiling-participant",
    slug: "ironayan-smiling-participant",
    number: "46",
    title: "IRONAYAN // SMILING PARTICIPANT",
    category: "Community & Religious Documentary",
    tagline: "Candid Smile in Tight Environmental Portrait",
    shortIntro: "Warm landscape portrait of a smiling participant during the IRONAYAN community session.",
    description: "A close human-interest portrait capturing an unguarded smile in the middle of the gathering. The telephoto lens compresses the background into soft vertical folds, keeping attention on expression and warmth.",
    image: assetPath("/assets/photography/gallery/ironayan-smiling-participant.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Community Portraiture & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Portrait", "Candid Expression Capture"],
    visualDetails: {
      composition: "Horizontal close portrait with the face placed near the left third and background framing",
      lighting: "Soft ambient interior light with natural contrast on the smile",
      colorPalette: "Deep navy shirt, warm skin tones, and muted grey-white background"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "130mm • f/5.6 • 1/60s • ISO 4000",
      dimensions: "6000 × 3376 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
    }
  },
{
    id: "ironayan-participant-portrait",
    slug: "ironayan-participant-portrait",
    number: "47",
    title: "IRONAYAN // PARTICIPANT PORTRAIT",
    category: "Community & Religious Documentary",
    tagline: "Two Smiling Participants Before the Calligraphy Wall",
    shortIntro: "Landscape portrait of two smiling women in patterned and mauve hijabs during the IRONAYAN gathering.",
    description: "A paired participant portrait taken near the mosque’s geometric calligraphy panel. The two subjects face the camera with relaxed expressions while a third figure and window light add depth behind them.",
    image: assetPath("/assets/photography/gallery/ironayan-participant-portrait.webp"),
    width: 1920,
    height: 1080,
    aspectRatio: "16/9",
    orientation: "landscape",
    year: "2026",
    role: "Community Portraiture & Event Photography",
    tools: ["Sony ILCE-6000", "E 55-210mm F4.5-6.3 OSS", "Telephoto Portrait", "Event Portraiture"],
    visualDetails: {
      composition: "Horizontal two-subject portrait with calligraphy panel framing the upper background",
      lighting: "Soft ambient interior light with gentle directional falloff",
      colorPalette: "Mauve, brown geometric, and soft yellow hijab accents against ivory wall"
    },
    technicalDetails: {
      camera: "Sony ILCE-6000",
      lens: "E 55-210mm F4.5-6.3 OSS",
      settings: "210mm • f/6.3 • 1/60s • ISO 4000",
      dimensions: "6000 × 3376 px (Native Master)",
      format: "WebP (1920 × 1080 px Optimized)"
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
