function About() {
    return(
        <div id="about" className="text-center text-stone-700 text-[15px] mt-[100px] font-mono mx-[15px]">
         <p className="tracking-tight"> We began with a simple idea: technology should feel natural before it feels complex. We curate devices the way a person <br />chooses something they’ll carry every day—around the way you actually live. Every phone is chosen to fit comfortably in your hand, <br /> and seamlessly into your routine. Cleaner than most. Minimal, but never cold.</p>
         <button className="border-[1px] border-stone-400 mt-[30px] px-[30px] py-[10px] mb-[60px] tracking-widest hover:bg-stone-800 hover:text-white hover:border-stone-800 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">Our story</button>
         <hr className="border-1 border-stone-400"/>
        </div>
    )
}

export default About