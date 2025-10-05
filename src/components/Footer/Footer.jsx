import React from 'react';
import xImg from '../../assets/x.png'
import inImg from '../../assets/in.png'
import emImg from '../../assets/em.png'
import fbImg from '../../assets/fb.png'


const Footer = () => {
    return (
        <div className='bg-[#1E1E1E]'>
           <div className='w-11/12 mx-auto'>
              <div className='flex flex-col md:flex-row mx-8 py-[20px] md:py-[60px] gap-24'>
                <div className='flex flex-col w-[200px] md:w-[510px]'>
                 <h1 className='font-bold text-2xl text-white'>CS — Ticket System</h1>
                 <p className='text-[#A1A1AA] py-3'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className='w-[200px] md:w-[350px]'>
                    <h1 className='font-semibold text-xl text-white'>Company</h1>
                    <ul className='text-[#A1A1AA] py-3'>
                        <li className='py-3'>About Us</li>
                        <li className='py-3'>Our Mission</li>
                        <li className='py-3'>Contact Saled</li>
                    </ul>
                </div>
                <div className=' w-[200px]md:w-[350px]'>
                    <h1 className='font-semibold text-xl text-white'>Services</h1>
                    <ul className='text-[#A1A1AA] py-3'>
                        <li className='py-3'>Products & Services</li>
                        <li className='py-3'>Customer Stories</li>
                        <li className='py-3'>Download Apps</li>
                    </ul>
                </div>
                <div className='w-[200px]md:w-[350px]'>
                    <h1 className='font-semibold text-xl text-white'>Information</h1>
                    <ul className='text-[#A1A1AA] py-3'>
                        <li className='py-3'>Privacy Policy</li>
                        <li className='py-3'>Terms & Conditions</li>
                        <li className='py-3'>Join Us</li>
                    </ul>
                </div>
                <div className=' w-[200px] md:w-[390px]'>
                    <h1 className='font-semibold text-xl text-white'>Social Links</h1>
                    <ul className='text-[#A1A1AA] py-3'>
                        <li className='py-3 flex'><img src={xImg} alt='x'/><span className='ml-2'>@CS — Ticket System</span></li>
                        <li className='py-3 flex'><img src={inImg} alt='x'/><span className='ml-2'>@CS — Ticket System</span></li>
                        <li className='py-3 flex'><img src={fbImg} alt='x'/><span className='ml-2'>@CS — Ticket System</span></li>
                        <li className='py-3 flex'><img src={emImg} alt='x'/><span className='ml-2'>@CS — Ticket System</span></li>
                    </ul>
                </div>
              </div>
              <div className='border-t-1 border-[#A1A1AA]'>
                <p className='text-white text-center py-4'>&#169;2025 CS — Ticket System. All rights reserved.</p>
              </div>
           </div>
        </div>
    );
};

export default Footer;