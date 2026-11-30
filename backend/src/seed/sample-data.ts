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

/** Development convenience: one programme with the January 2027 cohort and an application form. */
export async function seedSampleTraining(prisma: PrismaClient): Promise<boolean> {
  if ((await prisma.programme.count()) > 0) return false;
  const programme = await prisma.programme.create({
    data: {
      name: 'Full-Stack Web Development',
      slug: 'fullstack-web-development',
      summary: 'Become job-ready in 12 weeks.',
      description: 'Hands-on training in modern web development with real projects and mentorship.',
      deliveryMode: 'HYBRID',
      durationLabel: '12 weeks',
      feeAmount: '250000.00',
      status: PublishStatus.PUBLISHED,
      publishedAt: new Date(),
      applicationSchema: {
        fields: [
          { key: 'highestQualification', label: 'Highest qualification', type: 'select', required: true,
            options: ['Secondary school', 'OND/NCE', 'HND/BSc', 'Postgraduate'] },
          { key: 'experience', label: 'Programming experience', type: 'select', options: ['None', 'Some', 'Experienced'] },
          { key: 'hasLaptop', label: 'Do you have a laptop?', type: 'boolean', required: true },
          { key: 'motivation', label: 'Why do you want to join?', type: 'textarea', required: true, maxLength: 1000 },
        ],
      },
    },
  });
  await prisma.cohort.create({
    data: {
      programmeId: programme.id, code: '2027-JAN', name: 'January 2027 Cohort',
      startDate: new Date('2027-01-18'), endDate: new Date('2027-04-09'),
      capacity: 30, status: 'OPEN', waitlistEnabled: true,
    },
  });
  return true;
}
