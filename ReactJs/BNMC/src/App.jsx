// import './App.css'
// import Home from './Home'
// import './assets/css/style.css'

// function App() {

//   return (
//         <>
//          <Home/>

//     </>
//   )
// }

// export default App


// src/App.jsx
import React from "react";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import MainNavbar from "./components/MainNavbar";
import HeroSection from "./components/HeroSection";
import NoticeStrip from "./components/NoticeStrip";
import AboutSection from "./components/AboutSection";
import MentorsSection from "./components/MentorsSection";
import PrincipalMessage from "./components/PrincipalMessage";
import Associations from "./components/Associations";
import StudentInfoSystem from "./components/StudentInfoSystem";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import GallerySection from "./components/GallerySection";
import FooterSection from "./components/FooterSection";
import FloatingButtons from "./components/FloatingButtons";
import Home from "./components/Home";
import { LoginAdmin } from "./components/LoginAdmin";

import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Contact from "./components/Contact";
// import swiperSlider from "./components/SwiperSlider";
const App = () => {

  // const person = [
  //   {
  //     name: 'vijay',
  //     branch: 'CSE',
  //     age: '20',
  //   },
  //   {
  //     name: 'Amir',
  //     branch: 'CSE',
  //     age: '22',
  //   },
  //   {
  //     name: 'Shanasha',
  //     branch: 'CSE',
  //     age: '23',
  //   },]

  // const ch = () => {
  //   window.alert('Hello how are you')
  // }
  return (

    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/LoginAdmin" element={<LoginAdmin />}></Route>
          <Route path="/AboutSection" element={<AboutSection/>}></Route>
        </Routes>
      </BrowserRouter>

      <div className="container-fluid">
        {/* click karne par execute hoga */}
        {/* <button onClick={ch}>Click here</button>  */}
        {/* <button onMouseOver={ch}>Click</button> */}
        {/* <button onMouseOut={ch}>Click</button> */}
        {/* <button onMouseOver={ch}>Click</button> */}
        {/* <button onMouseDown={() => window.alert('Hii')}>Click</button> */}



        {/* auto execute karta hai jaise hi page load hota hai  */}
        {/* <button onClick={ch()}>Click here</button>  */}
{/* 
        <Home /*name="vijay kumar"*/ /*details={person}*/ /> */}
        <TopBar />
        <Header />
        <MainNavbar />
        <HeroSection />
        <NoticeStrip />
        <AboutSection />
        <MentorsSection />
        <PrincipalMessage />
        <Associations />
        <StudentInfoSystem />
        <StatsSection />
        <Testimonials />
        <GallerySection />
        <FooterSection />
        <FloatingButtons />
<Contact/>
      </div>
    </>  
// {/* <>
// <AboutSection/>
// </> */}
  );
};

export default App;
