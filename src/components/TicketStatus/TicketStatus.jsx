import React from 'react';


const TicketStatus = ({tickets,handlCom}) => {
    return (
        <div>
           
       <div className="card bg-white w-full md:w-96 mb-4">
  <div className="card-body">
    <h2 className="card-title font-bold text-xl">{tickets.title}</h2>
   <button className="btn w-[100px] md:w-full bg-green-600 text-white font-bold text-xl" onClick={()=>
     handlCom(tickets)
    }>Complete</button>
    
  </div>
</div>
  </div>

            
       
    );
};

export default TicketStatus;