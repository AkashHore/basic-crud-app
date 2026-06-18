import { PenLineIcon } from "lucide-react";
import DeleteButton from "./DeleteButton";
import { Button } from "./shadcnui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./shadcnui/card";

const UserCard = () => {
  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle className="text-center text-2xl">Akash Hore</CardTitle>
        <CardDescription className="text-center text-lg">
          akasahhore@gmail.com
        </CardDescription>
      </CardHeader>

      <CardFooter className="grid grid-cols-2 gap-4">
        <DeleteButton />

        <Button
          type="button"
          variant={"outline"}
          size={"lg"}
          className="">
          <PenLineIcon /> Edit
        </Button>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
