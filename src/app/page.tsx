import UserCard from "@/components/UserCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Basic CRUD",
  description: "Home page of Basic CRUD App",
};

const page = () => {
  return (
    <section className="grid grid-cols-1 place-items-center gap-8 pt-22 pb-8 md:grid-cols-2 lg:grid-cols-3">
      <UserCard />
      <UserCard />
      <UserCard />
      <UserCard />
      <UserCard />
    </section>
  );
};

export default page;
