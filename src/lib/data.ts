export interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  hoverImage?: string;
}

export const fragranceProducts: Product[] = [
  {
    id: 1,
    name: "M4 Eau de Parfum",
    price: "AED 695.00",
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=800&fit=crop",
  },
  {
    id: 2,
    name: "M7 Eau de Parfum",
    price: "AED 695.00",
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop",
  },
  {
    id: 3,
    name: "M6 Eau de Parfum",
    price: "AED 695.00",
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&h=800&fit=crop",
  },
  {
    id: 4,
    name: "M5 Eau de Parfum",
    price: "AED 695.00",
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1592342728662-e69b90b05c0d?w=600&h=800&fit=crop",
  },
];

export const jewelleryProducts: Product[] = [
  {
    id: 5,
    name: "Snake and Pearls Necklace",
    price: "AED 2,300.00",
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
  },
  {
    id: 6,
    name: "Sunshine Studs",
    price: "AED 10,900.00",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
  },
  {
    id: 7,
    name: "Luminous Luxe Studs",
    price: "AED 7,900.00",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=800&fit=crop",
  },
  {
    id: 8,
    name: "Edgy Glamour Earrings",
    price: "AED 19,000.00",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=800&fit=crop",
  },
];

export const hauteCoutureCollections = [
  {
    id: 1,
    name: "Pre-Fall 2024",
    season: "Fall/Winter 2023",
    description: "An exquisite collection showcasing intricate beadwork and luxurious fabrics.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1200&h=1600&fit=crop",
  },
  {
    id: 2,
    name: "Spring-Summer 2024",
    season: "Spring/Summer 2023",
    description: "Light, ethereal designs perfect for the warmer seasons.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&h=1600&fit=crop",
  },
  {
    id: 3,
    name: "Menswear Collection",
    season: "Fall/Winter 2022",
    description: "Sophisticated menswear with attention to detail and craftsmanship.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=1600&fit=crop",
  },
];

export const bridalCollections = [
  {
    id: 1,
    name: "Bridal 2024",
    collection: "Winter Collection",
    description: "Timeless elegance meets modern sophistication in this stunning bridal collection.",
    image: "https://www.edelalon.com/blog/wp-content/uploads/2020/07/michaelcinco_1.jpg",
  },
  {
    id: 2,
    name: "Spring Bridal",
    collection: "Spring Collection",
    description: "Delicate and romantic designs for the spring bride.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&h=1600&fit=crop",
  },
];