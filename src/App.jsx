

import { Suspense, useState,useEffect } from 'react'
import './App.css'
  import { ToastContainer, toast } from 'react-toastify';
import AvailableData from './components/Available/AvailableData'
import Banner from './components/Banner/Banner'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'


// const fetchData=async()=>{
//   const res = await fetch('/customer.json')
//   return res.json();
// }

// const customerPromise= fetchData();

function App() {
  const [process,setProcess]=useState(0)
   const [ticket,setTicket]=useState([])
   const [complete, setComplete]=useState(0)
   const [remove, setRemove]=useState([])
   const [customers, setCustomers] = useState([]);

   useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/customer.json');
        const data = await res.json();
        setCustomers(data);
      } catch (err) {
        console.error('Failed to fetch customers', err);
      }
    };
    fetchData();
  }, []);

 const handleAdd = (p) => {
    setProcess((prev) => prev + 1);
    toast('Request in process');
    setTicket((prev) => [...prev, p]);
  };

//   const handlCom = (c) => {

//     if(process===0){
//         setProcess(0)
//     }else{
//       setProcess(process - 1); 
//     }
  
//   setComplete(complete + 1);
//     toast("Request in process")
//     const filertPlayer= ticket.filter(cus=>cus.id!==c.id)
//     setTicket(filertPlayer)
    
//   setRemove([...remove,c]);
// };

 const handlCom = (c) => {
    // update process safely
    setProcess((prev) => (prev > 0 ? prev - 1 : 0));
    setComplete((prev) => prev + 1);
    toast('Request completed');

    // remove from ticket
    setTicket((prev) => prev.filter((t) => t.id !== c.id));

    // ALSO remove from customers list (so original card disappears)
    setCustomers((prev) => prev.filter((cust) => cust.id !== c.id));

    // keep track in remove if you need it elsewhere
    setRemove((prev) => [...prev, c]);
  };

  const handleRemove = (id) => {
  setRemove((prev) => prev.filter((r) => r.id !== id));
};


  return (
  
    <>
  <Navbar></Navbar>
  <Banner process={process} complete={complete}></Banner>
  <Suspense fallback={<span className="loading loading-dots loading-xl"></span>
}>
  <AvailableData customers={customers} ticket={ticket} handleAdd={handleAdd} handlCom={handlCom} remove={remove} handleRemove={handleRemove}></AvailableData>

  </Suspense>
    <Footer></Footer>
    <ToastContainer/>
    </>
  )
}

export default App
