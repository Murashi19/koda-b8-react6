import { useParams } from "react-router-dom";
import { articles } from "../data/artikel";
import Navbar from "../components/Navbar";
import { PiHandsClapping, PiChatCircle, PiRepeat } from "react-icons/pi";

function Detail() {
	const { slug } = useParams();

	const article = articles.find((item) => item.slug === slug);

	if (!article) {
		return <h1>Artikel tidak ditemukan</h1>;
	}
	return (
		<>
			<Navbar className='fixed' />
			<header className='w-full h-20 flex px-20 py-5 shadow-sm'>
				<h1 className='text-2xl font-medium'>Fazztrack</h1>
			</header>
			<div className='w-full h-screen flex justify-between'>
				<aside className='w-100 h-full flex px-20 py-5 flex-col gap-5'>
					<div className='w-20 h-20 bg-gray-200'></div>
					<p className='text-md font-medium text-gray-500'>Belajar menjadi software engineer secara online/remote selama 3–6 bulan sampai diterima kerja, tanpa bayar di depan (ISA)</p>
				</aside>
				<section className='w-full h-full flex justify-start py-5 flex-col gap-10'>
					<div className='w-full h-full flex flex-col gap-10'>
						<h1 className='text-6xl leading-normal font-bold'>{article.title}</h1>
						<div className='flex gap-5 mb-5'>
							<div className='flex w-10 h-10 items-center justify-center rounded-full bg-gray-400 text-gray-500 hover:text-black cursor-pointer'>
								<div className='text-xl text-black'> {article.username.charAt(0).toUpperCase()} </div>
							</div>
							<span className='flex items-center text-xl'>{article.username}</span>
							<button
								className='border border-black rounded-full py-2 px-3 font-medium cursor-pointer '
								type='button'>
								Follow
							</button>
							<time className='flex text-center items-center text-gray-500 font-medium '>{article.readTime}</time>
							<span className='flex text-center items-center text-gray-500 font-medium'>.</span>
							<span className='flex text-center items-center text-gray-500 font-medium '>{article.publishedAt}</span>
						</div>
						<div className='flex justify-between items-center gap-5'>
							<div className='flex gap-15 items-center text-gray-500 text-3xl'>
								<PiHandsClapping />
								<PiChatCircle />
								<PiRepeat />
							</div>
						</div>
					</div>
					<article className='max-w-4xl leading-8 text-lg whitespace-pre-line'>{article.body}</article>
				</section>
			</div>
		</>
	);
}

export default Detail;
