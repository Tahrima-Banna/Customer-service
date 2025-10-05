import React from 'react';
import bgImg from '../../assets/vector1.png'
import bgImge from '../../assets/vector2.png'
const Banner = ({process,complete}) => {
    return (
    <div className="bg-[#F5F5F5]">
      <div className="w-11/12 mx-auto">
        <div className="flex flex-col md:flex-row py-[80px] mx-4 gap-8">
          
            
      <div
            className="w-1/2 py-3 md:py-20 px-2 md:px-10 text-center rounded-xl relative overflow-hidden text-white"
            style={{
              backgroundImage: `url(${bgImg}), url(${bgImge}), linear-gradient(to right, #632EE3, #9F62F2)`,
               backgroundPosition: "left center, right center, center",
                backgroundSize: "auto 100%, auto 100%, cover",
                backgroundRepeat: "no-repeat, no-repeat, no-repeat"
            }}
          >
            <p className="text-lg font-medium opacity-90">In-Progress</p>
            <h2 className="mt-2 text-2xl font-bold">{process}</h2>
          </div>

         
           <div
            className="w-1/2 py-3 md:py-20 px-2 md:px-10 text-center rounded-xl relative overflow-hidden text-white bg-amber-700"
            style={{
              backgroundImage: `url(${bgImg}), url(${bgImge}), linear-gradient(to right, #54CF68, #00827B)`,
               backgroundPosition: "left center, right center, center",
                backgroundSize: "auto 100%, auto 100%, cover",
                backgroundRepeat: "no-repeat, no-repeat, no-repeat"
            }}
          >
            <p className="text-lg font-medium opacity-90">Resolved</p>
            <h2 className="mt-2 text-2xl font-bold">{complete}</h2>
          </div>

        </div>
        
      </div>
    </div>
    );
};

export default Banner;