import { Project, BlogPost } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Fintech Mobile App',
    category: 'Mobile Development',
    description: 'A comprehensive banking solution for the modern user.',
    image: '/src/assets/images/project_mobile_app_1778984607324.png',
    tech: ['React Native', 'TypeScript', 'Node.js'],
    details: 'This project involved creating a high-performance banking application with real-time transaction tracking, biometric security, and complex financial data visualization. We utilized React Native for cross-platform efficiency and TypeScript for robust type safety.'
  },
  {
    id: '2',
    title: 'Analytics Dashboard',
    category: 'Web Application',
    description: 'Data-driven insights for enterprise-level decision making.',
    image: '/src/assets/images/project_dashboard_1778984623573.png',
    tech: ['React', 'D3.js', 'Tailwind CSS'],
    details: 'A sophisticated analytics platform that processes millions of data points to provide actionable insights. The dashboard features interactive charts built with D3.js and a highly responsive layout optimized for large screens.'
  },
  {
    id: '3',
    title: 'Luxury E-commerce',
    category: 'Web Application',
    description: 'A premium shopping experience for high-end jewelry.',
    image: '/src/assets/images/project_ecommerce_1778984639049.png',
    tech: ['Next.js', 'Shopify API', 'Motion'],
    details: 'Designed with a focus on elegance and minimalism, this e-commerce site provides a seamless path to purchase. It includes smooth transitions, parallax effects, and a custom checkout flow integrated with the Shopify API.'
  },
  {
    id: '4',
    title: 'Creative Brand Identity',
    category: 'Branding',
    description: 'A cohesive visual identity for a modern design studio.',
    image: 'https://picsum.photos/seed/design/800/600',
    tech: ['Adobe Suite', 'Brand Strategy'],
    details: 'Developed a complete brand ecosystem including logo design, color palette, and typography guidelines. The goal was to communicate innovation and creative excellence through a minimalist visual language.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Minimalist UI',
    excerpt: 'How less is becoming more in the world of modern interface design.',
    date: 'May 12, 2024',
    category: 'Design',
    image: 'https://picsum.photos/seed/minimal/800/600'
  },
  {
    id: '2',
    title: 'Optimizing React for Speed',
    excerpt: 'Techniques and patterns for building lighting-fast web applications.',
    date: 'May 05, 2024',
    category: 'Development',
    image: 'https://picsum.photos/seed/code/800/600'
  },
  {
    id: '3',
    title: 'Brand Storytelling in 2024',
    excerpt: 'Why your brand narrative is more important than your product features.',
    date: 'April 28, 2024',
    category: 'Marketing',
    image: 'https://picsum.photos/seed/story/800/600'
  },
  {
    id: '4',
    title: 'The Rise of Generative AI in Creative Apps',
    excerpt: 'Exploring how AI is reshaping the design workflow for modern creatives.',
    date: 'April 20, 2024',
    category: 'Technology',
    image: 'https://picsum.photos/seed/ai/800/600'
  }
];
