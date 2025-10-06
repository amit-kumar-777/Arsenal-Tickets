import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import DraggableScrollContainer from "../pages/components/DraggableScrollContainer.jsx";
import TicketCard from "./components/TicketCard.jsx";

export default function Home() {
  return (
    <>
    {/* // backgroundImage */}
    <DraggableScrollContainer>
      <div className="flex w-max py-10">
        <TicketCard />
        {/* Add more cards as needed */}
      </div>
    </DraggableScrollContainer>
    </>
  );
}
