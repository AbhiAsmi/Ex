import React from "react";
import Navbar from "./Component/Navbar";
import Landingpage from "./Component/Landingpae";
import Work from "./Component/Work";
import Bottom from "./Component/Bottom";
import LocomotiveScroll from 'locomotive-scroll';
import Over from "./Component/Over";
import Last from "./Component/Last";


const App=()=>{
const locomotiveScroll = new LocomotiveScroll();
  return(
<div className="w-full h-[150vh] sm:h-[270vh]">
  <Navbar/>
  <Landingpage/>
  <Work/>
  <Bottom/>
  <Over/>
  <Last/>
</div>  
  )
}
export default App;
