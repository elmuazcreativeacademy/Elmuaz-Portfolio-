// To update your portfolio manually:
// 1. Place your new images in the public folder (e.g., /public/projects/my-new-project.jpg)
// 2. Add a new entry to the projects array below.
// 3. Set the imageUrl property to point to the new image (e.g., "/projects/my-new-project.jpg")

export const projects = [
  {
    id: "9",
    title: "Brand Identity Logo",
    category: "Brand Identity",
    description: "Professional brand identity design and logo.",
    imageUrl: "https://i.ibb.co/20gbS5YY/file-00000000b3d87243893eb319782d930a.png",
    objectFit: "contain",
    bgColor: "bg-white dark:bg-slate-800"
  },
  {
    id: "8",
    title: "Corporate Business Flyer",
    category: "Graphic Design",
    description: "Professional corporate business flyer design.",
    imageUrl: "https://i.ibb.co/5Wc6Rvk9/1782390346672.png",
    objectFit: "contain",
    bgColor: "bg-white dark:bg-slate-800"
  },
  {
    id: "7",
    title: "Organic Honey Business Flyer",
    category: "Graphic Design",
    description: "Modern, clean, and organic flyer design for a honey business.",
    imageUrl: "https://i.ibb.co/B5XwvLdz/Cream-Yellow-and-Green-Modern-Organic-Honey-Flyer.png",
    objectFit: "contain",
    bgColor: "bg-white dark:bg-slate-800"
  },
  {
    id: "1",
    title: "EcoBrand Identity",
    category: "Graphic Design",
    description: "Complete corporate identity for a sustainable energy company including logo, business cards, and letterhead.",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: "2",
    title: "TechFlow E-Commerce",
    category: "Web Dev",
    description: "Modern, high-converting e-commerce website for a premium technology retailer with a dark mode interface.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: "4",
    title: "FinTech Explainer",
    category: "Motion Graphics",
    description: "Sleek whiteboard and infographic animation explaining complex financial concepts for a mobile app.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: "5",
    title: "School Management Dashboard",
    category: "Web Dev",
    description: "Intuitive dashboard interface designed for school administrators to manage students, staff, and curriculum.",
    imageUrl: "https://i.ibb.co/fzcmRdtq/file-00000000370c81f4aef2069c2ab4003c.png",
    objectFit: "contain",
    bgColor: "bg-white dark:bg-slate-800"
  },
  {
    id: "6",
    title: "Fresh Bites Packaging",
    category: "Graphic Design",
    description: "Vibrant and eye-catching packaging design for a new line of healthy organic snacks.",
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800&h=600",
  }
];

export const services = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    icon: "PenTool",
    items: [
      "Poster Design",
      "Flyer Design",
      "Banner Design",
      "Logo Design",
      "Social Media Design",
      "Business Card Design",
      "Letterhead Design",
      "Packaging Design",
      "Sticker Design",
      "Business Price List Flyer",
    ]
  },
  {
    id: "video-production",
    title: "Video Production",
    icon: "Video",
    items: [
      "Video Editing",
      "Advert Videos",
      "Whiteboard Animation Videos",
      "Educational Kids Videos",
      "Slideshows",
      "Motion Graphics",
      "Cartoon Videos",
    ]
  },
  {
    id: "web-digital",
    title: "Web & Digital Solutions",
    icon: "Globe",
    items: [
      "Website Design",
      "Website Development",
      "Mobile App Design",
      "Landing Pages",
      "School Management Systems",
      "Business Websites",
      "E-Commerce Websites",
    ]
  }
];

export const features = [
  { title: "Professional Quality", icon: "Award", description: "Delivering industry-standard visual experiences." },
  { title: "Fast Delivery", icon: "Clock", description: "Meeting deadlines without compromising excellence." },
  { title: "Affordable Pricing", icon: "Tag", description: "Premium services that respect your budget." },
  { title: "Creative Concepts", icon: "Lightbulb", description: "Unique ideas tailored to your brand identity." },
  { title: "Modern Designs", icon: "MonitorSmartphone", description: "Forward-thinking aesthetics and interfaces." },
  { title: "Reliable Support", icon: "Headphones", description: "Always here to assist with your creative needs." },
  { title: "Client Satisfaction", icon: "Smile", description: "Your happiness is our ultimate priority." },
  { title: "Unlimited Creativity", icon: "Sparkles", description: "Pushing boundaries to achieve the extraordinary." },
];

export const processSteps = [
  { step: 1, title: "Consultation", description: "We discuss your vision, goals, and requirements." },
  { step: 2, title: "Planning", description: "Crafting a strategic roadmap for the project." },
  { step: 3, title: "Design & Development", description: "Bringing concepts to life through creative execution." },
  { step: 4, title: "Revision", description: "Refining the work based on your valuable feedback." },
  { step: 5, title: "Delivery", description: "Finalizing and handing over the completed project." },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "CEO, TechInnovate",
    text: "Elmuaz Design Services totally transformed our brand identity. The logo and website they designed are world-class."
  },
  {
    id: 2,
    name: "David Okafor",
    role: "Marketing Director",
    text: "The motion graphics video they produced for our latest campaign was incredible. We saw an immediate increase in engagement."
  },
  {
    id: 3,
    name: "Grace Emmanuel",
    role: "School Administrator",
    text: "Excellent service! They built our school management system efficiently and it's so easy for our staff to use."
  }
];
