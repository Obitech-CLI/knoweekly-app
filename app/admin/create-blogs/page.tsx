import { Admin } from "@/app/lib/admin";
import { AddForm } from "./Form";

export default async function Page() {
  await Admin();
  return (
    <main>
      <h1>create blog</h1>
      <AddForm />
    </main>
  );
}
