import React from "react";
import TopBar from "./components/TopBar";
import HeaderSection from "./components/HeaderSection";
import MainNavbar from "./components/MainNavbar";
import HeroSection from "./components/HeroSection";
import NoticeStrip from "./components/NoticeStrip";
import AboutSection from "./components/AboutSection";
import MentorsSection from "./components/MentorsSection";
import PrincipalMessage from "./components/PrincipalMessage";
import AssociationsSection from "./components/AssociationsSection";
import StudentInfoSystem from "./components/StudentInfoSystem";
import StatisticsSection from "./components/StatisticsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
// Custom CSS
import "./assets/css/style.css";


const App = () => {
  return (
    <div className="container-fluid">
      <TopBar />
      <HeaderSection />
      <MainNavbar />
      <HeroSection />
      <NoticeStrip />
      <AboutSection />
      <MentorsSection />
      <PrincipalMessage />
      <AssociationsSection />
      <StudentInfoSystem />
      <StatisticsSection />
      <TestimonialsSection />
      <GallerySection />
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
