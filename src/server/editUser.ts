"use server";

import prisma from "@/lib/database/dbClient";
import { FormType } from "@/lib/zodSchema";
import { revalidatePath } from "next/cache";

export const editUser = async (uId: string, cuData: FormType) => {
  try {
    await prisma.userTable.update({
      data: cuData,
      where: {
        userId: uId,
      },
    });

    revalidatePath("/");

    return {
      isSuccuss: true,
      messege: "User Updated Successfully ✌️",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccuss: false,
      messege: "User Updation Failed 😟",
    };
  }
};
