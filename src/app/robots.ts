import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/add-recipe', '/manage-recipes', '/api/'],
    },
    sitemap: 'https://yummyshare.com/sitemap.xml',
  };
}
