import { Card, CardHeader, CardTitle } from "@/components/shadcnui/card";
import { Separator } from "@/components/shadcnui/separator";
import UserForm from "@/components/UserForm";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update - Basic CRUD",
  description: "Update page of Basic CRUD App",
};

type EditPageProps = {
  params: Promise<{ uId: string }>;
};

const page = async ({ params }: EditPageProps) => {
  const { uId } = await params;

  const user = await prisma.userTable.findUniqueOrThrow({
    where: {
      userId: uId,
    },
  });

  return (
    <section className="grid h-dvh place-items-center">
      <Card className="w-xs">
        <CardHeader>
          <CardTitle className="text-center text-lg">Update User</CardTitle>
        </CardHeader>

        <Separator />

        <UserForm editData={user} />
      </Card>
    </section>
  );
};

export default page;
