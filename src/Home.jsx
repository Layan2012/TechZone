import bg from "./assets/bg3.webp"
import bg2 from "./assets/bg2.jpg"

function Home() {
    return(
        <div id="home" className="min-h-[643px] bg-cover flex flex-col justify-center px-20 text-white text-center bg-left bg-[image:var(--mobile-bg)] md:bg-[image:var(--desktop-bg)] " style={{"--desktop-bg":`url(${bg})`, "--mobile-bg":`url(${bg2})` }}>
            <p className="tracking-widest font-[15px] text-xl text-black md:text-white ">Your portal to the future </p>
            <h1 className="tracking-widest font-normal text-black text-3xl my-8 font-mono md:text-5xl md:text-white">Smartphones and tech <br /> built just for you</h1>
            <button className="tracking-widest font-[10px] text-2xl border-[1px] md:border-white border-black  text-black md:text-white w-[170px] h-[60px] my-5 md:ml-[610px] ml-[20px]  hover:bg-white/20 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer "><a href="" >Shop now</a></button>
        </div>
    )
}

export default Home 