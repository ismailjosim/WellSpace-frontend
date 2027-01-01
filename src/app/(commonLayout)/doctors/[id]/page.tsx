import { redirect } from "next/navigation";

const DoctorDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  redirect(`/consultation/doctor/${id}`);
};

export default DoctorDetailsPage;
