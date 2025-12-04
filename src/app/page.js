import Image from "next/image";
import { Nav } from "./componets/Nav";
import StandingsPage from "./standings/StandingsPage";

export default function Home() {
  return (
   <>
  <Nav />
  <StandingsPage />
   </>
  );
}
