// ==============================================================================
// LIGHTING PHYSICS MANIFEST
// ==============================================================================
export const LIGHTING_PHYSICS_MANIFEST: Record<string, string> = {
  "rembrandt_lighting_classic": "Classic 45/45 setup, distinctive triangle of light on the cheek, rich depth.",
  "butterfly_paramount_lighting": "Symmetrical high-angle key, clean shadow under the nose, high-fashion standard.",
  "clamshell_beauty_lighting": "Over/under dual-source lighting, shadowless skin rendering with dual catchlights.",
  "split_lighting_high_drama": "90 degree key light, total shadow on one side of the face for extreme contrast.",
  "loop_lighting_portrait": "Key at 30-45 degrees, creates small nose shadow loop, natural three-dimensionality.",
  "underkicker_jawline_rim": "Low-angle rim light from below (kicker), defining jawline and chin with photonic bounce.",
  "kicker_rim_camera_left": "High-intensity side rim light to separate subject from background, hard edge.",
  "kicker_rim_camera_right": "High-intensity side rim light (right), defines shoulder and profile silhouette.",
  "hair_light_overhead_rim": "Dedicated top rim light for hair texture and background separation.",
  "dramatic_studio_lighting_camera_left": "Single-source spotlight directly overhead shining down. Photonic interaction treated as pure optical variable.",
  "intense_direct_overhead_spotlight": "Intense, direct, single-source overhead light, hard flash luminosity with harsh shadows.",
  "on_camera_popup_flash_5500K": "Hard on-axis flash, inverse-square falloff, harsh catch-lights, clinical exposure.",
  "off_camera_strobe_45_left_5600K": "45° camera-left hard strobe, sharp single shadow, high-contrast editorial.",
  "ring_flash_on_axis_5500K": "Flat fill, signature ring catch-light, zero shadow, iconic fashion look.",
  "bare_bulb_handheld_flash_5400K": "Omnidirectional scatter, wrap-around hard light, raw snapshot aesthetic.",
  "softbox_large_octagonal_5600K": "Broad soft wrap, graduated shadow edge, commercial beauty standard.",
  "softbox_strip_narrow_5600K": "Directional wrap, controlled spill, narrow photonic beam for rimming.",
  "beauty_dish_silver_5500K": "Punchy skin texture, specular punch, mid-shadow transition.",
  "beauty_dish_white_5500K": "Softer punch, less specular than silver dish, creamy mid-tones.",
  "parabolic_reflector_deep_5600K": "Focused hard spot, specular column, long throw, intense beam density.",
  "fresnel_spotlight_5600K": "Variable hard/soft with grid, theatrical control, cinematic key.",
  "hmi_daylight_5600K": "Parallel near-zero falloff, hard cinema key, high-power photonic energy.",
  "led_panel_bicolor_variable_K": "Variable colour temp, soft even field, low shadow density.",
  "tungsten_open_face_3200K": "Warm hard directional, high CRI warmth, incandescent glow.",
  "tungsten_softbox_3200K": "Warm soft wrap, low colour temp, tungsten-balanced cinematic look.",
  "candle_practical_1800K": "Extreme warm point source, 1800K, hard short falloff, flicker-constant simulation.",
  "neon_tube_practical_variable": "Coloured ambient wash, hum artefact, retro-industrial cyberpunk glow.",
  "fluorescent_overhead_bank_4000K": "Flat overhead fill, green-shift potential, commercial office flat-lighting.",
  "window_natural_daylight_5600K": "Soft directional side fill, rolling gradient shadow, organic diffusion.",
  "window_overcast_diffused_6500K": "Flat cool fill, near-zero contrast, even skin tone rendering.",
  "skylight_open_shade_7000K": "Cool blue fill from open sky, subtle specular in shadows.",
  "bounce_silver_reflector_fill": "Specular bounce fill, 0.7 ratio to key, punchy fill-light.",
  "bounce_white_card_fill": "Soft matte bounce fill, 0.3–0.5 ratio, subtle shadow lift.",
  "shadow_razor_hard_zero_penumbra": "Jet-black drop shadows, zero feather, contact print hard-light aesthetics.",
  "teal_orange_hollywood_grade": "Complementary teal shadow / orange skin grade, cinematic standard.",
  "cross_process_e6_in_c41": "Slide film cross-processed — cyan shadows, yellow highlights.",
  "bleach_bypass_silver_retention": "Increased contrast, desaturated, gritty silver overlay look.",
};

// ==============================================================================
// LIGHTING PRESETS MANIFEST (UI PRESETS)
// ==============================================================================
export const LIGHTING_PRESETS: Record<string, { label: string, icon: string, description: string, settings: any }> = {
  "REMBRANDT": {
    label: "REMBRANDT",
    icon: "person",
    description: "Classic 45/45 portrait lighting with the signature cheek triangle.",
    settings: {
      keyPhysics: "rembrandt_lighting_classic",
      intensity: 75,
      kelvins: 5400,
      stylingChoice: "PETER_LINDBERGH",
      rtSource: "SINGLE_CONICAL_SPOTLIGHT"
    }
  },
  "BUTTERFLY": {
    label: "BUTTERFLY",
    icon: "face",
    description: "High-fashion Paramount lighting with symmetrical nose shadows.",
    settings: {
      keyPhysics: "butterfly_paramount_lighting",
      intensity: 85,
      kelvins: 5600,
      stylingChoice: "MERT_AND_MARCUS",
      rtSource: "AREA_LIGHT_SOFT_PANEL"
    }
  },
  "UNDERKICKER": {
    label: "UNDERKICKER",
    icon: "expand_less",
    description: "Low-angle rim light to define jawline and profile.",
    settings: {
      keyPhysics: "underkicker_jawline_rim",
      intensity: 90,
      kelvins: 6200,
      stylingChoice: "STEVEN_KLEIN",
      rtSource: "SINGLE_CONICAL_SPOTLIGHT"
    }
  },
  "DRAMATIC_STUDIO": {
    label: "STUDIO",
    icon: "wb_incandescent",
    description: "Single overhead spotlight for intense, high-contrast studio looks.",
    settings: {
      keyPhysics: "dramatic_studio_lighting_camera_left",
      intensity: 100,
      kelvins: 4800,
      stylingChoice: "GREGORY_CREWDSON",
      rtSource: "SINGLE_CONICAL_SPOTLIGHT"
    }
  },
  "SPLIT": {
    label: "SPLIT",
    icon: "hdr_strong",
    description: "90-degree key lighting for maximum dramatic tension.",
    settings: {
      keyPhysics: "split_lighting_high_drama",
      intensity: 80,
      kelvins: 4200,
      stylingChoice: "NADIA_LEE_COHEN",
      rtSource: "SINGLE_CONICAL_SPOTLIGHT"
    }
  },
  "CLAMSHELL": {
    label: "CLAMSHELL",
    icon: "auto_awesome",
    description: "Dual-source over/under beauty lighting for smooth skin rendering.",
    settings: {
      keyPhysics: "clamshell_beauty_lighting",
      intensity: 65,
      kelvins: 5600,
      stylingChoice: "TIM_WALKER",
      rtSource: "AREA_LIGHT_SOFT_PANEL"
    }
  },
  "LOOP": {
    label: "LOOP",
    icon: "refresh",
    description: "Classic loop lighting for natural 3D depth and soft shadows.",
    settings: {
      keyPhysics: "loop_lighting_portrait",
      intensity: 70,
      kelvins: 5500,
      stylingChoice: "ANNIE_LEIBOVITZ",
      rtSource: "AREA_LIGHT_SOFT_PANEL"
    }
  }
};

// ==============================================================================
// PHOTONIC ENERGY MANIFEST
// ==============================================================================
export const PHOTONIC_ENERGY_MANIFEST: Record<string, string> = {
  "MICROFACET_DISTRIBUTION": "GGX/Trowbridge-Reitz — physically based rough surface model.",
  "LAMBERTIAN_DIFFUSE": "Perfectly diffuse matte surface — equal scattering all directions.",
  "OREN_NAYAR_ROUGH_DIFFUSE": "Rough diffuse — accounts for retroreflection on textured surfaces.",
  "COOK_TORRANCE_SPECULAR": "Classic physically-based specular model — energy conserving.",
  "SUBSURFACE_SCATTERING": "Light penetrates surface — skin, wax, translucent tissue simulation.",
  "EPIDERMAL_TRANSLUCENCY_PASS": "Dermal layer light scatter — subsurface skin glow and health.",
  "RAY_MARCHING_VOLUMETRIC": "Volume rendering — smoke, fog, god-rays, atmosphere density.",
  "RIM_LIGHT_SCATTERING_PASS": "Backlit rim scatter — glowing edge separation on skin/hair.",
  "ENERGY_CONSERVATION_COMPLIANT": "Total output energy ≤ input — no phantom photonic emission.",
  "THINFILM_INTERFERENCE": "Soap-bubble iridescence — nanometre thin film diffraction.",
  "SKIN_DONNER_JENSEN_SSS": "Dipole/multipole SSS — dermal and epidermal layers for skin physics.",
  "HALATION_CINESTILL_RED_BLEED": "Red channel bleed halo around bright sources — Cinestill character.",
};

// ==============================================================================
// RAY TRACING PHOTOMETRY MANIFEST
// ==============================================================================
export const RAY_TRACING_MANIFEST = {
  "light_sources": {
    "SINGLE_CONICAL_SPOTLIGHT": "Hard directional cone, high contrast focused beam.",
    "OMNIDIRECTIONAL_POINT_SOURCE": "Unbounded spherical emission from a single point source.",
    "AREA_LIGHT_SOFT_PANEL": "Rectangular emission surface, soft shadow wrap and broad fill.",
    "PARALLEL_DIRECTIONAL_SUN": "Infinite distance simulation, parallel rays with zero falloff.",
    "BOWL_REFLECTOR_PHOTONIC": "Curved reflector simulation for broad, punchy beam distribution.",
  },
  "falloff": {
    "AGGRESSIVE_INVERSE_SQUARE": "Physically accurate, rapid light decay over distance.",
    "LINEAR_ATTENUATION": "Stylized slow decay for constant illumination across depth.",
    "ZERO_FALLOFF_ORTHOGRAPHIC": "No decay over distance — laboratory condition light.",
    "CUSTOM_GAUSSIAN_DECAY": "Soft-edged beam falloff for organic lighting looks.",
  },
  "bounce_logic": {
    "INFINITE_RECURSIVE_REFLECTION": "Full path tracing, hall of mirrors effect for specular surfaces.",
    "SINGLE_BOUNCE_GLOBAL_ILLUMINATION": "Fast GI, one bounce environment scatter for realistic fill.",
    "DIRECT_ILLUMINATION_ONLY": "No bounce, pitch black deep shadows, maximum contrast.",
    "MULTIPLE_BOUNCE_DIFFUSE": "High-fidelity GI for soft, realistic ambient occlusion.",
  }
};

// ==============================================================================
// HARDWARE MANIFEST — CAMERA BODIES
// ==============================================================================
export const CAMERA_BODY_MANIFEST: Record<string, string> = {
  "Canon EOS 5D Mark IV": "36×24mm CMOS, 30.4MP, DIGIC 7, Dual Pixel AF.",
  "Canon EOS R5": "45MP BSI CMOS, IBIS, 8K RAW video capability.",
  "Sony A7R V": "61MP BSI Exmor R, AI-AF for precision focusing.",
  "Sony A1": "50.1MP Stacked CMOS, high-speed readout for flash sync.",
  "Nikon D850": "45.7MP BSI CMOS, 153pt AF, clean low ISO rendering.",
  "Nikon Z9": "Stacked CMOS, no mechanical shutter, high-speed photonic capture.",
  "Hasselblad X2D 100C": "100MP BSI, 5-axis IBIS, Hasselblad Natural Colour Solution.",
  "Phase One IQ4 150MP": "150MP CMOS back, 16-bit RAW, extreme dynamic range.",
  "Fujifilm GFX 100S": "102MP BSI CMOS, IBIS, superb Fujifilm film simulations.",
  "Leica M11": "60MP BSI, timeless rangefinder, manual focus aesthetic.",
  "35mm Film — Kodak Portra 400": "Natural skin tones, fine grain, wide latitude.",
  "35mm Film — Cinestill 800T": "Tungsten-balanced, halation glow, cinema look.",
  "Polaroid SX-70": "Folding SLR instant, legendary soft focus rendering.",
  "ARRI Alexa 35": "4.6K ALEV 4 sensor, legendary skin tone, cinema standard.",
  "RED MONSTRO 8K VV": "8K full frame, clinical highlight roll-off and texture.",
};

// ==============================================================================
// HARDWARE MANIFEST — LENSES
// ==============================================================================
export const LENS_MANIFEST: Record<string, string> = {
  "Canon EF 100mm f/2.8L Macro": "Clinically sharp close-up, L-series photonic path.",
  "Canon EF 85mm f/1.2L II USM": "Legendary subject isolation, creamy bokeh rendering.",
  "Sony FE 50mm f/1.2 GM": "Perfect 50mm — sharp, small, beautiful rendering.",
  "Sony FE 35mm f/1.4 GM": "Sharp environmental prime with zero chromatic aberration.",
  "Zeiss Otus 85mm f/1.4": "Near-perfect optical resolution, clinical clarity.",
  "Zeiss 50mm Planar T*": "Iconic micro-contrast and 3D pop.",
  "Helios 44-2 58mm f/2": "Soviet swirly bokeh character, vintage flare.",
  "Meyer-Optik Trioplan 100mm": "Soap bubble OOF circles, dreamy rendering.",
  "ARRI Signature Prime 65mm": "Cinema prime, warm bokeh, natural skin flattery.",
  "Cooke S7/i 75mm T2.0": "Organic warmth, the legendary 'Cooke Look'.",
  "Atlas Orion 65mm T2 Anamorphic": "1.5× squeeze, horizontal flare, oval bokeh.",
};

// ==============================================================================
// APERTURE MANIFEST
// ==============================================================================
export const APERTURE_MANIFEST: Record<string, string> = {
  "f/0.95": "Hyper-fast, dream-like isolation, extreme photonic throughput.",
  "f/1.2": "Razor-thin DOF, character bokeh wide open.",
  "f/1.4": "Classic fast portrait aperture, beautiful separation.",
  "f/1.8": "Excellent sharpness/bokeh balance for all-rounders.",
  "f/2.8": "Standard fast zoom maximum, technical sharpness.",
  "f/4.0": "Deep DOF while maintaining some background blur.",
  "f/5.6": "Landscape/studio standard for optical peak.",
  "f/8.0": "Classic studio aperture, full face and hair sharp.",
  "f/11": "Maximum sharpness zone for most lenses before diffraction.",
  "f/16": "Deep focus for macro and landscape work.",
};

export const ENVIRONMENT_MANIFEST: Record<string, string[]> = {
  "STUDIO_DARKNESS": ["STUDIO", "SINGLE_LIGHT_SOURCE", "TOTAL_DARKNESS", "MIRRORED_WALLS"],
  "MINIMALIST_VOID": ["PURE_BLACK_VOID", "ZERO_REFLECTANCE", "INFINITY_COVE"],
  "CYBERNETIC_LAB": ["GLOWING_CIRCUITS", "COLD_METAL", "HOLOGRAPHIC_INTERFACE", "BLUE_ATMOSPHERE"],
  "NEON_ALLEYWAY": ["WET_ASPHALT", "NEON_GLOW", "FLICKERING_SIGNS", "STEAM_VENTS"],
  "BRUTALIST_CONCRETE": ["RAW_CONCRETE_WALLS", "STARK_GEOMETRY", "HARSH_SHADOWS", "INDUSTRIAL"],
  "ART_GALLERY_WHITE": ["WHITE_CUBE", "TRACK_LIGHTING_SPOTLIGHTS", "MINIMALIST", "ECHO_CHAMBER"],
  "HAZY_LOFT": ["VOLUMETRIC_FOG", "INDUSTRIAL_LOFT", "EXPOSED_BRICK", "DUST_PARTICLES"],
  "ELEGANT_PARLOR": ["SOFT_VELVET_CURTAINS", "ORNATE_MOLDING", "WARM_BOUNCE", "MAHOGANY"],
  "DESERT_MIDDAY": ["HARSH_SUN", "SAND_DUNES", "HEAT_HAZE", "ENDLESS_HORIZON"],
  "FOREST_TWILIGHT": ["DEEP_GREEN", "MOSS_TEXTURE", "DAPPLED_LIGHT", "RAYLEIGH_SCATTERING"]
};

export const CINEMA_LOG_MANIFEST: Record<string, string> = {
  "NEUTRAL": "Standard linear response, ready for creative grading.",
  "ARRI_LogC4_AWG4": "ARRI LogC4 with AWG4 — ultimate dynamic range.",
  "Sony_SLog3_SGamut3": "Sony S-Log3 / S-Gamut3.Cine for cinematic grade.",
  "REDLogFilm_RWG": "RED Log Film with REDWideGamutRGB.",
  "Canon_CLog3": "Canon C-Log 3 — high-latitude midtone bias.",
  "Panavision_PVLog": "Panavision proprietary log profile for ultra-film look."
};

export const COLOR_SPACE_MANIFEST: Record<string, string> = {
  "ACEScg": "Academy Color Encoding — linear scene-referred standard.",
  "DCI_P3": "Digital Cinema Initiative P3 — theatrical projection standard.",
  "Rec_709_Broadcast": "ITU-R BT.709 — HD broadcast delivery standard.",
  "Rec_2020_HDR": "ITU-R BT.2020 — UHD/HDR wide colour gamut standard.",
  "Adobe_RGB_1998": "Wide gamut for professional print and display."
};

export const EMULSION_MANIFEST: Record<string, string> = {
  "digital_sensor_clean": "Zero grain, pure digital signal, maximum clarity.",
  "kodak_vision3_500T": "Tungsten-balanced cinema negative, organic grain.",
  "kodak_tri_x_400": "Classic B&W, punchy contrast, distinctive grain structure.",
  "fujifilm_velvia_50": "Ultra-saturated slide film, vibrant greens and blues.",
  "cinestill_800T_halation": "Cinestill 800T red halation glow, nocturnal cinema.",
  "technicolor_3_strip": "Three-strip dye transfer saturation, golden-age look.",
  "bleach_bypass": "Silver retention, elevated contrast, desaturated tones.",
  "tintype_wet_plate": "19th-century chemical aesthetic, edge darkening."
};

export const ABERRATION_MANIFEST: Record<string, string> = {
  "NONE": "Perfectly corrected optical path, zero distortion.",
  "ANAMORPHIC_BLUE_STREAK": "Horizontal blue lens streak, oval bokeh, cinema stretch.",
  "LONGITUDINAL_CHROMATIC": "Colour fringing purple/green on high-contrast edges.",
  "CAT_EYE_VIGNETTING": "Elliptical bokeh at frame edges, vintage character.",
  "BARREL_DISTORTION": "Wide-angle curved lines, fish-eye aesthetic.",
  "LENS_FLARE_JARE_ABRAMS": "Aggressive blue horizontal flares and anamorphic glare."
};

export const COATING_MANIFEST: Record<string, string> = {
  "MULTI_COATED_MODERN": "Multi-layer SMC/T* — clean contrast, low flare.",
  "SINGLE_COATED_VINTAGE": "Single-layer MgF2 — warm ghosting, lower contrast.",
  "UNCOATED_BLOOMING": "No coating — extreme halation, bloom, low contrast flare.",
  "NANO_COATING_CRYSTAL": "Modern nano-crystal coat for zero internal reflection."
};

export const PARTICULATE_MANIFEST: Record<string, string> = {
  "CLEAR_ATMOSPHERE": "Zero particulate interference, maximum visibility.",
  "MIE_SCATTERING_FOG": "Mie scatter — water droplet fog, soft volumetric light.",
  "RAYLEIGH_SCATTERING": "Rayleigh scatter — blue depth at twilight, atmospheric haze.",
  "DUST_PARTICLES_FLOATING": "Suspended dust specks catching the light beams.",
  "SMOKE_DENSE_HAZE": "Thick smoke or dry ice haze for dramatic light shafts."
};

export const WIND_MANIFEST: Record<string, string> = {
  "wind_velocity_zero": "0 m/s — absolute stillness.",
  "wind_velocity_low": "1–3 m/s — slight laminar movement of hair/fabric.",
  "WIND_VELOCITY_HIGH": "8–12 m/s — turbulent fabric billow, intense energy.",
  "WIND_VELOCITY_GALE": "20 m/s — extreme motion, structural vibration simulation."
};

export const STYLING_MANIFEST: Record<string, string> = {
  "NEUTRAL_STUDIO": "Realistic professional studio lighting, standard editorial.",
  "HELMUT_NEWTON": "High-fashion power poses, strong angular framing, high-contrast B&W.",
  "STEVEN_KLEIN": "Dark theatrical tension, edgy editorial styling, high-gloss skin.",
  "GUY_BOURDIN": "Artistic narrative framing, bold saturated colors, surreal compositions.",
  "TIM_WALKER": "Whimsical fantasy settings, surreal romantic lighting, pastel tones.",
  "NADIA_LEE_COHEN": "Lynchian cinematic aesthetic, 1970s retro glam, satirical edge.",
  "PETER_LINDBERGH": "Supermodel-era candid portraiture, dramatic B&W, raw emotion.",
  "ANNIE_LEIBOVITZ": "Narrative cinematic exposure, environmental color, group portraiture.",
  "GREGORY_CREWDSON": "Small-town surrealism, elaborate cinematic lighting, eerie twilight.",
  "MERT_AND_MARCUS": "Hyper-polished digital perfection, saturated, powerful lighting.",
  "BRUCE_WEBER": "Americana, soft natural light, relaxed environmental portraiture.",
  "PAOLO_ROVERSI": "Ethereal, soft-focus, painting-like light, long exposures."
};
