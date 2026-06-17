// import React from "react";
import { MdDashboard } from "react-icons/md";
import { FaRegPenToSquare } from "react-icons/fa6";
import { IoNotificationsOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Navbar() {
	const navigate = useNavigate();
	return (
		<>
			<div className='h-24 shadow-md flex justify-between items-center px-10'>
				<div className='flex gap-10 items-center '>
					<h1
						className='text-3xl font-bold cursor-pointer'
						onClick={() => navigate("/")}>
						Medium
					</h1>
					<div className='flex gap-4 items-center justify-center bg-gray-100 py-3 px-4 rounded-full'>
						<FiSearch className='text-2xl text-gray-500' />
						<input
							className='bg-gray-100 outline-none'
							type='text'
							placeholder='Search'
						/>
					</div>
				</div>
				<div className='flex gap-8 items-center'>
					<div className='flex gap-1 items-center justify-between bg-black text-white py-3 px-5 rounded-4xl cursor-pointer'>
						<MdDashboard className='text-3xl' />
						<span className='text-xl font-semibold'>Get app</span>
					</div>
					<div className='flex gap-2 items-center justify-between bg-white text-gray-500 py-3 px-4 rounded-4xl hover:text-black cursor-pointer'>
						<FaRegPenToSquare className='text-2xl' />
						<span className='text-xl'>Write</span>
					</div>
					<div className='flex items-center justify-between bg-white text-gray-500  hover:text-black cursor-pointer'>
						<IoNotificationsOutline className='text-4xl' />
					</div>
					<div className='flex w-10 h-10 items-center justify-center rounded-full bg-gray-400 text-gray-500 hover:text-black cursor-pointer'>
						<div className='text-xl text-black'> M </div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Navbar;
