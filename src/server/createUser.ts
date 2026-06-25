"use server";

import prisma from "@/lib/database/dbClient";
import { FormType } from "@/lib/zodSchema";
import { revalidatePath } from "next/cache";

export const createUser = async (cuData: FormType) => {
  try {
    await prisma.userTable.create({
      data: cuData,
    });

    revalidatePath("/");

    return {
      isSuccuss: true,
      messege: "User Created Successfully ✌️",
    };
  } catch (error) {
    console.log(error);

    return {
      isSuccuss: false,
      messege: "User Creation Failed 😟",
    };
  }
};
