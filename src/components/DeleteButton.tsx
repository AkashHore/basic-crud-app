"use client";

import { LoaderIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "./shadcnui/button";

const DeleteButton = () => {
  const [loading, setLoading] = useState(false);

  const deleteHandler = async () => {
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    setLoading(false);
  };

  return (
    <Button
      type="button"
      variant={"destructive"}
      size={"lg"}
      className=""
      disabled={loading}
      onClick={deleteHandler}>
      {loading ?
        <>
          <LoaderIcon className="animate-spin" /> Deleting..
        </>
      : <>
          <Trash2Icon /> Delete
        </>
      }
    </Button>
  );
};

export default DeleteButton;
