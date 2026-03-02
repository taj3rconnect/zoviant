const WP_URL = process.env.NEXT_PUBLIC_WP_URL ?? 'https://cms.zoviant.com';

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
    author?: Array<{ name: string; avatar_urls?: Record<string, string> }>;
  };
  yoast_head_json?: {
    og_description?: string;
    og_image?: Array<{ url: string }>;
  };
}

export interface WPPortfolioItem {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  acf?: {
    client?: string;
    services?: string;
    year?: string;
    url?: string;
    tech_stack?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
  };
}

export interface WPTestimonial {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  acf?: {
    role?: string;
    company?: string;
    rating?: number;
    avatar?: string;
  };
}

async function fetchWP<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${WP_URL}/wp-json/wp/v2${path}`, {
    next: { revalidate: 3600 },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`WP API error ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getPosts(page = 1): Promise<WPPost[]> {
  try {
    return await fetchWP<WPPost[]>(
      `/posts?_embed&per_page=12&page=${page}&status=publish`
    );
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<WPPost | null> {
  try {
    const posts = await fetchWP<WPPost[]>(
      `/posts?_embed&slug=${encodeURIComponent(slug)}&status=publish`
    );
    return posts[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const posts = await fetchWP<WPPost[]>(
      '/posts?per_page=100&status=publish&_fields=slug'
    );
    return posts.map((p) => p.slug);
  } catch {
    return [];
  }
}

export async function getPortfolio(): Promise<WPPortfolioItem[]> {
  try {
    return await fetchWP<WPPortfolioItem[]>(
      '/portfolio?_embed&per_page=100&status=publish'
    );
  } catch {
    return [];
  }
}

export async function getPortfolioItem(
  slug: string
): Promise<WPPortfolioItem | null> {
  try {
    const items = await fetchWP<WPPortfolioItem[]>(
      `/portfolio?_embed&slug=${encodeURIComponent(slug)}&status=publish`
    );
    return items[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllPortfolioSlugs(): Promise<string[]> {
  try {
    const items = await fetchWP<WPPortfolioItem[]>(
      '/portfolio?per_page=100&status=publish&_fields=slug'
    );
    return items.map((i) => i.slug);
  } catch {
    return [];
  }
}

export async function getTestimonials(): Promise<WPTestimonial[]> {
  try {
    return await fetchWP<WPTestimonial[]>(
      '/testimonial?per_page=20&status=publish'
    );
  } catch {
    return [];
  }
}
