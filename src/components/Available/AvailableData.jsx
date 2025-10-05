
import Customer from '../Customer/Customer'
import TicketStatus from '../TicketStatus/TicketStatus';
import Remove from '../Resolved/Remove';


const AvailableData = ({customers,handleAdd,ticket,handlCom,remove,handleRemove}) =>{
     
     
    return (
        <div className="bg-[#F5F5F5]">
           
            <div className='w-11/12 mx-auto flex flex-col md:flex-row gap-5 pb-16'>
               
               <div className='mx-4'>
                <h1 className='font-bold text-3xl py-7'>Customer Tickets</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                 {
                customers.map(customer=><Customer key={customer.id} customer={customer} ticket={ticket} handleAdd={handleAdd}></Customer>)
              }
              </div>
               </div>
              <div>
                <div>
                  <h1 className='font-bold text-3xl py-7'>Task Status</h1>
                  {
                    ticket.map(tickets=><TicketStatus key={tickets.id} tickets={tickets} handlCom={handlCom}></TicketStatus>)
                  }
                </div>
                <div>
                  <h1 className='font-bold text-2xl mb-3'>Resolved status</h1>
                  
                  <div>
             {remove.length === 0 ? (
             <p>No resolved tasks yet.</p> ) : (
                   remove.map((r) => (<Remove key={r.id} removes={r} handleRemove={handleRemove} />

                   ))
                )}
</div>

                  
                </div>
              </div>
            </div>
            
        </div>
    );
};

export default AvailableData;