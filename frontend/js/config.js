// ============================================================================
// CENTRALIZED BUSINESS CONFIGURATION & PLACEHOLDERS (Plain JavaScript)
// Edit values in this file to update branding, contact details, stats,
// testimonials, address, map embed, and form endpoints across all pages.
// ============================================================================

window.ShivShaktiConfig = (() => {
  const SITE_CONFIG = {
    brandName: "Shiv Shakti Enterprise",
    brandTagline: "Furniture Contractor & Complete Furniture Solutions",
    ownerName: "Jay Jadvani",
    logoSrc: "assets/brand/logo@2x.png",

    phoneDisplay: "+91 98253 97128",
    phoneTel: "tel:+919825397128",
    whatsappNumber: "919825397128",
    defaultWhatsAppMessage:
      "Hello Shiv Shakti Enterprise, I would like to enquire about your furniture services.",

    email: "shivshaktienterprise2101@gmail.com",
    emailMailto: "mailto:shivshaktienterprise2101@gmail.com",

    aboutText:
      "Shiv Shakti Enterprise is a professional furniture contracting business providing complete furniture solutions for residential and commercial spaces. We specialize in designing, manufacturing and installing customized furniture according to clients' requirements.",

    // PLACEHOLDERS — Replace with your exact workshop / showroom details
    city: "Ahmedabad",
    fullAddress: "Ahmedabad, Gujarat",
    googleMapEmbedUrl:
      "https://www.google.com/maps?q=Ahmedabad,Gujarat,India&output=embed",

    businessHours: [
      { day: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
      { day: "Sunday", hours: "By Appointment Only" },
    ],

    socialLinks: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      youtube: "https://youtube.com/",
    },

    // CONTACT FORM ENDPOINTS (for pure static HTML/CSS/JS)
    // Set web3FormsKey (from https://web3forms.com/) OR formspreeUrl OR backendUrl
    formConfig: {
      web3FormsKey: "", // Paste your Web3Forms Access Key here
      formspreeUrl: "", // Or paste https://formspree.io/f/your_form_id
      backendUrl:
        window.location.protocol === "file:"
          ? "http://localhost:5000"
          : window.location.hostname === "localhost" ||
              window.location.hostname === "127.0.0.1"
            ? window.location.port === "5000"
              ? window.location.origin
              : "http://localhost:5000"
            : window.location.origin,
    },
  };

  const STATS = [
    { value: "250+", label: "Projects Completed" },
    { value: "200+", label: "Happy Clients" },
    { value: "40+", label: "Years of Experience" },
    { value: "100%", label: "Custom Designs" },
  ];

  const TESTIMONIALS = [
    {
      id: "t1",
      name: "Rajesh Patel",
      role: "Homeowner — 3 BHK Residence",
      location: "Ahmedabad",
      projectType: "Residential",
      quote:
        "Jay Jadvani and the Shiv Shakti Enterprise team executed our modular kitchen, master wardrobes, and living room TV unit with impeccable finish and zero delays.",
      rating: 5,
    },
    {
      id: "t2",
      name: "Meera Shah",
      role: "Founder — Brew & Grain Cafe",
      location: "Ahmedabad",
      projectType: "Commercial",
      quote:
        "From custom solid-wood cafe tables to our service counter and wall paneling, their craftsmanship gave our cafe a warm, upscale atmosphere that customers compliment daily.",
      rating: 5,
    },
    {
      id: "t3",
      name: "Vikram Desai",
      role: "Director — FinEdge Advisory",
      location: "Ahmedabad",
      projectType: "Commercial",
      quote:
        "We hired Shiv Shakti Enterprise for our 24-seat office workstations, executive cabin, and reception desk. Clean wiring management, sturdy hardware, and delivered right on schedule.",
      rating: 5,
    },
    {
      id: "t4",
      name: "Neha & Amit Joshi",
      role: "Homeowners — Duplex Villa",
      location: "Ahmedabad",
      projectType: "Residential",
      quote:
        "Every inch of storage in our bedrooms and kitchen was tailored to our family's daily routine. Transparent pricing and genuinely trustworthy workmanship.",
      rating: 5,
    },
  ];

  const PROCESS_STEPS = [
    {
      step: "01",
      title: "Consultation",
      description:
        "Site visit, exact measurements, lifestyle or business workflow understanding, and transparent estimate.",
    },
    {
      step: "02",
      title: "Design",
      description:
        "Space-optimized layouts, material & veneer selection, hardware planning, and practical ergonomic detailing.",
    },
    {
      step: "03",
      title: "Manufacturing",
      description:
        "Precision fabrication using seasoned timber, commercial-grade ply, and branded soft-close hardware.",
    },
    {
      step: "04",
      title: "Installation",
      description:
        "Clean on-site fitting, final alignment checks, polishing, and timely handover ready for daily use.",
    },
  ];

  function buildWhatsAppUrl(message = SITE_CONFIG.defaultWhatsAppMessage) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  }

  return {
    SITE_CONFIG,
    STATS,
    TESTIMONIALS,
    PROCESS_STEPS,
    buildWhatsAppUrl,
  };
})();
