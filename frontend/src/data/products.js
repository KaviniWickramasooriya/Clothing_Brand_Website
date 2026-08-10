export const products = [
  {
    id: 1, name: "The Heritage Overcoat", price: 1250.00, category: "Outerwear",
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Onyx", "Charcoal"],
    images: ["https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"],
    description: "Crafted from premium Italian wool, this overcoat offers a timeless silhouette.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 2, name: "Silk Evening Gown", price: 2100.00, category: "Dresses",
    sizes: ["XS", "S", "M", "L"], colors: ["Champagne", "Onyx"],
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"],
    description: "Flowing pure silk gown designed for ultimate elegance.", care: "Hand wash cold. Lay flat to dry.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 3, name: "Tailored Wool Trousers", price: 450.00, category: "Bottoms",
    sizes: ["S", "M", "L", "XL"], colors: ["Onyx", "Charcoal"],
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80"],
    description: "Impeccably tailored with a high waist and straight leg.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 4, name: "Cashmere Crewneck", price: 680.00, category: "Knitwear",
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Champagne-light", "Onyx"],
    // FIXED: Replaced broken Unsplash links with 100% reliable knitwear images
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cda3a00?auto=format&fit=crop&w=800&q=80", 
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultra-soft Mongolian cashmere for luxurious everyday wear.", care: "Hand wash cold.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 5, name: "Minimalist Linen Shirt", price: 320.00, category: "Tops",
    sizes: ["XS", "S", "M", "L"], colors: ["Champagne-light", "Onyx"],
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80"],
    description: "Breathable European linen with a relaxed, elegant fit.", care: "Machine wash cold.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 6, name: "Structured Blazer", price: 890.00, category: "Outerwear",
    sizes: ["S", "M", "L", "XL"], colors: ["Charcoal", "Onyx"],
    images: ["https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"],
    description: "Sharp shoulders and a nipped waist define this modern classic.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 7, name: "Silk Charmeuse Scarf", price: 280.00, category: "Accessories",
    sizes: ["One Size"], colors: ["Champagne", "Onyx"],
    images: ["https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"],
    description: "Hand-rolled edges and a lustrous finish, perfect for draping.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 8, name: "Leather Driving Gloves", price: 340.00, category: "Accessories",
    sizes: ["S", "M", "L"], colors: ["Onyx", "Charcoal"],
    images: ["https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80"],
    description: "Perforated Italian lambskin for a classic automotive silhouette.", care: "Wipe with damp cloth.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 9, name: "Satin Midi Slip Dress", price: 980.00, category: "Dresses",
    sizes: ["XS", "S", "M", "L"], colors: ["Champagne-light", "Onyx"],
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"],
    description: "Bias-cut satin that skims the body, featuring delicate cowl neck.", care: "Hand wash cold.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 10, name: "Double-Breasted Wool Coat", price: 1650.00, category: "Outerwear",
    sizes: ["S", "M", "L", "XL"], colors: ["Charcoal", "Onyx"],
    images: ["https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"],
    description: "An architectural statement piece crafted from heavy melton wool.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 11, name: "Ribbed Knit Turtleneck", price: 320.00, category: "Knitwear",
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["Onyx", "Champagne-light"],
    // FIXED: Replaced broken Unsplash links with 100% reliable turtleneck images
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", 
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Fine-gauge merino wool with a sculptural ribbed texture.", care: "Hand wash cold.", shipping: "Complimentary shipping on all orders over $500."
  },
  {
    id: 12, name: "High-Waisted Wide-Leg Pants", price: 520.00, category: "Bottoms",
    sizes: ["XS", "S", "M", "L"], colors: ["Onyx", "Charcoal"],
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80"],
    description: "Fluid wide-leg trousers that offer unparalleled movement and grace.", care: "Dry clean only.", shipping: "Complimentary shipping on all orders over $500."
  }
];