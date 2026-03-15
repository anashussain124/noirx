// Future Data Models. DO NOT BUILD UI YET.

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  benefits: string[];
  billingCycle: "monthly" | "yearly";
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  discountCode?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or HTML future
  authorId: string;
  publishedAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
}

// Config placeholders
export const futureTeamConfig: TeamMember[] = [];
export const futureMembershipConfig: MembershipPlan[] = [];
export const futureOffersConfig: Offer[] = [];
export const futureBlogConfig: BlogPost[] = [];
export const futureProductsConfig: Product[] = [];
