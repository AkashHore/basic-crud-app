import { UserTable } from "@generated/prisma/client";
import { PenLineIcon } from "lucide-react";
import Link from "next/link";
import DeleteButton from "./DeleteButton";
import { buttonVariants } from "./shadcnui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./shadcnui/card";

type UserCardProps = {
  ucData: UserTable;
};

const UserCard = ({ ucData }: UserCardProps) => {
  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          {ucData.userName}
        </CardTitle>
        <CardDescription className="text-center text-lg">
          {ucData.userEmail}
        </CardDescription>
      </CardHeader>

      <CardFooter className="grid grid-cols-2 gap-4">
        <DeleteButton userId={ucData.userId} />

        <Link
          href={`/${ucData.userId}`}
          className={buttonVariants({ variant: "outline", size: "lg" })}>
          <PenLineIcon /> Edit
        </Link>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
