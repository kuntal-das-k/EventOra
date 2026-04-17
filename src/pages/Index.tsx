import { useState } from "react";
import Landing from "./Landing";
import AttendeeDashboard from "./AttendeeDashboard";
import OrganizerDashboard from "./OrganizerDashboard";
import SponsorDashboard from "./SponsorDashboard";
import Navbar from "../components/Navbar";

type Page = "landing" | "attendee" | "organizer" | "sponsor";

export default function Index() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  const handleNavigate = (page: string) => {
    const validPages: Page[] = ["landing", "attendee", "organizer", "sponsor"];
    if (validPages.includes(page as Page)) {
      setCurrentPage(page as Page);
    }
  };

  console.log("[EventOra] Navigating to page:", currentPage);

  return (
    <div data-cmp="Index" className="min-h-screen bg-background">
      {currentPage === "landing" && (
        <>
          <Navbar
            onNavigate={handleNavigate}
            currentPage={currentPage}
          />
          <Landing onNavigate={handleNavigate} />
        </>
      )}
      {currentPage === "attendee" && (
        <AttendeeDashboard onNavigate={handleNavigate} />
      )}
      {currentPage === "organizer" && (
        <OrganizerDashboard onNavigate={handleNavigate} />
      )}
      {currentPage === "sponsor" && (
        <SponsorDashboard onNavigate={handleNavigate} />
      )}
    </div>
  );
}
