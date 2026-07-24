import Navbar from "@/components/layouts/Navbar";
import { Protected } from "@/components/auth/protected";

export default function Home() {
  return (
    <>
      <Protected>
        <Navbar />

        <main>หน้าแรก</main>
      </Protected>
    </>
  );
}
