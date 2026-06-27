"use client";

import { formSchema, FormType } from "@/lib/zodSchema";
import { createUser } from "@/server/createUser";
import { editUser } from "@/server/editUser";
import { UserTable } from "@generated/prisma/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderIcon, UserPenIcon, UserPlusIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button } from "./shadcnui/button";
import { CardContent, CardFooter } from "./shadcnui/card";
import { Field, FieldError, FieldLabel } from "./shadcnui/field";
import { Input } from "./shadcnui/input";

type UserFormProps = {
  editData: UserTable;
};

const UserForm = ({ editData }: UserFormProps) => {
  const { push } = useRouter();

  const pathname = usePathname();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, isDirty },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: editData.userName,
      userEmail: editData.userEmail,
    },
    mode: "all",
  });

  const formhandller = async (cuData: FormType) => {
    await new Promise((r) => setTimeout(r, 1000));

    if (pathname === "/create") {
      const { isSuccuss, messege } = await createUser(cuData);

      if (isSuccuss) {
        reset();

        toast.success(messege);

        push("/");
      } else {
        toast.error(messege);
      }
    } else {
      const { isSuccuss, messege } = await editUser(editData.userId, cuData);

      if (isSuccuss) {
        reset();

        toast.success(messege);

        push("/");
      } else {
        toast.error(messege);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(formhandller)}
      className=""
      noValidate>
      <CardContent className="grid gap-2 pb-4">
        <Controller
          name="userName"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Name</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your name"
                autoComplete="name"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="userEmail"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="Enter your email"
                autoComplete="email"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </CardContent>

      <CardFooter>
        {pathname === "/create" ?
          <Button
            type="submit"
            className={"w-full"}
            disabled={isSubmitting}>
            {isSubmitting ?
              <>
                <LoaderIcon className="animate-spin" /> Creating..
              </>
            : <>
                <UserPlusIcon /> Create
              </>
            }
          </Button>
        : <Button
            type="submit"
            className={"w-full"}
            disabled={isSubmitting || !isDirty}>
            {isSubmitting ?
              <>
                <LoaderIcon className="animate-spin" /> Updating..
              </>
            : <>
                <UserPenIcon /> Update
              </>
            }
          </Button>
        }
      </CardFooter>
    </form>
  );
};

export default UserForm;
