import MentorProfilePage from "@/components/mentor/MentorProfilePage";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <MentorProfilePage mentorId={id} />;
}