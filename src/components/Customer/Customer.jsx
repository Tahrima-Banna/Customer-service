import React from 'react';
import calImg from '../../assets/calender.png'

const Customer = ({customer,handleAdd}) => {
  
    return (
        <div className="card bg-base-100 w-full md:w-[460px] shadow-sm"
         onClick={() => handleAdd(customer) }
        >
  <div className="card-body ">
  <div className="flex justify-between items-center">
    <h2 className="card-title">{customer.title}</h2>


    <button
      className={`flex items-center border-0 rounded-full px-3 py-1 ${
        customer.status === "Open"
          ? "bg-green-100"
          : customer.status === "In Process"
          ? "bg-amber-100"
          : "bg-[#F8F3B9]"
      }`}
    >
      <span
        className={`h-6 w-6 rounded-full mr-2 ${
          customer.status === "Open"
            ? "bg-green-500"
            : customer.status === "In Process"
            ? "bg-amber-500"
            : "bg-[#FEBB03]"
        }`}
      ></span>
      <span
        className={`text-sm font-medium ${
          customer.status === "Open"
            ? "text-green-500"
            : customer.status === "In Process"
            ? "text-amber-500"
            : "text-[#FEBB03]"
        }`}
      >
        {customer.status}
      </span>
    </button>
  </div>

  <p>
    {customer.description}
  </p>

  <div className="flex justify-between">
  
   <div>
      <span className='font-medium text-gray-500'>#{customer.id}</span>
    <span
  className={`px-3 py-1 rounded-full text-sm font-medium ${
    customer.priority.includes("High") ? "text-red-500" :
    customer.priority.includes("Medium") ? "text-yellow-500" :
    customer.priority.includes("Low") ? "text-green-500" :
    customer.priority.includes("Critical") ? "text-purple-500" :
    "text-gray-500"
  }`}
>
  {customer.priority}
</span>
   </div>
   <div className='flex'>
    <span className='text-gray-500 font-medium mr-2'>{customer.customer}</span>
    <span className='text-gray-500 font-medium flex items-center'><img className='h-3 w-3 mr-2' src={calImg}/>{customer.createdAt}</span>
   </div>
</div>

</div>

</div>
    );
};

export default Customer;