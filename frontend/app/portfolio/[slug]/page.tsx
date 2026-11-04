import { redirect } from "next/navigation";

export default async function RootCaseStudyRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/services/portfolio/${slug}`);
}
