import img1 from "./assets/18.jpg"
import img2 from "./assets/17.jpg"
import img3 from "./assets/16.jpg"
import img4 from "./assets/15.jpg"
import img5 from "./assets/600.jpg"
import img6 from "./assets/6002.jpg"
import img7 from "./assets/500.jpg"
import img8 from "./assets/600pro.jpg"
import img9 from "./assets/s26.jpg"
import img10 from "./assets/s25.jpg"
import img11 from "./assets/s24.jpg"
import img12 from "./assets/s23.jpg"

function Products() {
    return(
        <div id="products">
        <h1 className="text-[30px] tracking-widest font-mono text-center mt-[60px]">Our best selling phones</h1>
        <hr className="my-[40px] border-[1px] border-stone-800 w-[150px] ml-[685px]"/>
       <section className="">
           <h1 className="text-[30px] tracking-widest font-mono text-center mb-[100px]">Apple</h1>
           <div className="flex px-4 pb-3 gap-2 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:overflow-visible md:snap-none md:px-[50px] md:pb-0 ">
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img1} alt="" className="w-[350px] mb-[30px] pt-[]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Iphone 18 pro max</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">160,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img2} alt="" className="w-[330px] mb-[30px] mt-[20px]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Iphone 17 pro max</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">75,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img3} alt="" className="w-[320px] mb-[20px]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Iphone 16 pro max</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">60,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img4} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Iphone 15 pro max</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">50,000 EGP</p>
              </div>
           </div>
       </section>
       <section>
           <h1 className="text-[30px] tracking-widest font-mono text-center m-[100px]">Honor</h1>
           <div className="flex px-4 pb-3 gap-2 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:overflow-visible md:snap-none md:px-[50px] md:pb-0 ">
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img5} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Honor 600 lite</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">23,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img7} alt="" className="w-[350px] mb-[30px] " />
                <p className="text-stone-700 tracking-widest ml-[115px] font-mono">honor 500</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">27,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img6} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[115px] font-mono">Honor 600</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">30,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img8} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[80px] font-mono">Honor 600 pro</p>
                <p className="text-stone-500 tracking-widest ml-[110px] font-mono">55,000 EGP</p>
              </div>
           </div>
       </section>
       <section className="mb-[50px]">
           <h1 className="text-[30px] tracking-widest font-mono text-center m-[100px]">Samsung</h1>
           <div className="flex px-4 pb-3 gap-2 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:overflow-visible md:snap-none md:px-[50px] md:pb-0 ">
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img9} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[110px] font-mono">Samsung s26 ultra</p>
                <p className="text-stone-500 tracking-widest ml-[140px] font-mono">95,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img10} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[110px] font-mono">Samsung s25 ultra</p>
                <p className="text-stone-500 tracking-widest ml-[140px] font-mono">83,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img11} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[110px] font-mono">Samsung s24 ultra</p>
                <p className="text-stone-500 tracking-widest ml-[140px] font-mono">58,000 EGP</p>
              </div>
              <div className="snap-start shrink-0 basis-[70%] sm:basis-[45%] md:basis-auto md:shrink  ">
                <img src={img12} alt="" className="w-[350px] mb-[30px]" />
                <p className="text-stone-700 tracking-widest ml-[110px] font-mono">Samsung s23 ultra</p>
                <p className="text-stone-500 tracking-widest ml-[140px] font-mono">37,000 EGP</p>
              </div>
            
           </div>
       </section>
        </div>
    )
}

export default Products