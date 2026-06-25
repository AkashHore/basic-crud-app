"use server";

import prisma from "@/lib/database/dbClient";
import { revalidatePath } from "next/cache";

export const deleteUser = async (uId: string) => {
  try {
    await prisma.userTable.delete({
      where: {
        userId: uId,
      },
    });

    revalidatePath("/");

    return {
      isSuccuss: true,
      messege: "User Deleted Successfully ✌️",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccuss: false,
      messege: "Could not Delete User 😟",
    };
  }
};
