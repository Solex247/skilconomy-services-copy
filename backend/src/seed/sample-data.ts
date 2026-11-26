import type { PrismaClient } from '../generated/prisma/client.js';
import { PricingModel, PublishStatus } from '../generated/prisma/enums.js';

/** Development convenience (SEED_SAMPLE_DATA=true). Never run against production data. */
export async function seedSampleCatalogue(prisma: PrismaClient): Promise<boolean> {
  if ((await prisma.service.count()) > 0) return false;

  const web = await prisma.serviceCategory.create({
    data: { name: 'Web & Mobile', slug: 'web-and-mobile', description: 'Websites, web apps and mobile apps', sortOrder: 1 },
  });
  const data = await prisma.serviceCategory.create({
    data: { name: 'Data & Automation', slug: 'data-and-automation', description: 'Dashboards, reporting and workflow automation', sortOrder: 2 },
  });

  const published = { status: PublishStatus.PUBLISHED, publishedAt: new Date() };
  await prisma.service.createMany({
    data: [
      {
        categoryId: web.id, name: 'Business Website', slug: 'business-website', sortOrder: 1,
        summary: 'A fast, mobile-first website for your business.',
        description: 'Design and build of a responsive marketing website with a contact form and basic SEO.',
        pricingModel: PricingModel.STARTING_FROM, priceAmount: '350000.00',
        highlights: { deliverables: ['Up to 8 pages', 'Contact form', 'Basic SEO setup'], availability: 'Starts within 2 weeks' },
        ...published,
      },
      {
        categoryId: web.id, name: 'Custom Web Application', slug: 'custom-web-application', sortOrder: 2,
        summary: 'Tailor-made web software for your operations.',
        description: 'Discovery, design, development and deployment of a custom web application.',
        pricingModel: PricingModel.CONTACT_FOR_QUOTE,
        ...published,
      },
      {
        categoryId: data.id, name: 'Reporting Dashboard', slug: 'reporting-dashboard', sortOrder: 1,
        summary: 'See your key numbers in one place.',
        description: 'Connect your data sources and get a live dashboard with the metrics that matter.',
        pricingModel: PricingModel.FIXED, priceAmount: '200000.00',
        ...published,
      },
      {
        categoryId: data.id, name: 'Workflow Automation (coming soon)', slug: 'workflow-automation', sortOrder: 2,
        summary: 'Draft service, not visible to the public.',
        description: 'Draft.', pricingModel: PricingModel.CONTACT_FOR_QUOTE,
      },
    ],
  });
  return true;
}
