import React from 'react'
import { Home, Search, Tv, Film, Zap, UserCircle } from "lucide-react";
import { Activity } from "lucide-react";
import HeroSlider from './HeroSlider';
// import SliderV from './SliderV';
const MainContent = () => {
    return (
        <div className="row mt-3">
           <div className="col-sm-12">
             <div className="row">
                <div className="col-sm-1 ps-5">
                <Home size={18} className='text-white' />
                <br /><br />
                <Search size={18} className='text-white' />
                <br /><br />
                <Tv size={18} className='text-white' />
                <br /><br />
                <Film size={18} className='text-white' />
                <br /><br />
                <Activity
                    size={18}
                    strokeWidth={2}
                    color="#ffffffcc"
                />
                <br /><br />
                <Zap size={18} className='text-white' />
                <br /><br />
                <UserCircle size={18} className='text-white' />
            </div>
            <div className="col-sm-11">
                {/* <SliderV/> */}
                <HeroSlider/>
            </div>
             </div>
           </div>
        </div>
    )
}

export default MainContent