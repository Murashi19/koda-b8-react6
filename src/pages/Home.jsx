import { useNavigate } from "react-router-dom";
import { articles } from "../data/artikel.js";
import Navbar from "../components/Navbar.jsx";

import { PiHandsClapping, PiChatCircle, PiRepeat, PiBookmarkSimple, PiDotsThree } from "react-icons/pi";

function Home() {
	const navigate = useNavigate();

	return (
		<>
			<Navbar />

			<div className='flex flex-col'>
				{articles.map((article) => (
					<div
						key={article.id}
						onClick={() => navigate(`/detail/${article.username}/${article.slug}`)}
						className='flex gap-10 px-20 py-20 cursor-pointer hover:bg-gray-50 border-b'>
						{/* Content Artikel */}
						<div className='w-1/2 flex flex-col gap-5'>
							<div className='flex gap-5 items-center'>
								{/* Profile */}
								<div className='flex w-10 h-10 items-center justify-center rounded-full bg-gray-400'>
									<div className='text-xl text-black'>{article.username[0].toUpperCase()}</div>
								</div>

								<span>{article.username}</span>
							</div>

							{/* Title */}
							<h1 className='text-3xl leading-normal font-bold'>{article.title}</h1>

							{/* Preview Body */}
							<p className='text-md font-medium text-gray-500 mb-5'>{article.body.substring(0, 150)}...</p>

							{/* Action */}
							<div className='flex justify-between items-center'>
								<div className='flex gap-15 items-center text-gray-500 text-3xl'>
									<PiHandsClapping className='hover:text-black' />
									<PiChatCircle className='hover:text-black' />
									<PiRepeat className='hover:text-black' />
								</div>

								<div className='flex gap-10 items-center text-gray-500 text-3xl'>
									<PiBookmarkSimple className='hover:text-black' />
									<PiDotsThree className='hover:text-black' />
								</div>
							</div>
						</div>

						{/* Foto Artikel */}
						<div className='w-1/3 bg-white flex justify-start items-center py-5 px-5'>
							<img
								className='w-max h-max'
								src='/src/assets/content-artikel.png'
								alt={article.title}
							/>
						</div>
					</div>
				))}
			</div>
		</>
	);
}

export default Home;
