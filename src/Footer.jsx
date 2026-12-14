function Footer() {
    return(
        <section id="contact" className="bg-black pb-[70px]">
        <div className="flex flex-col  pl-[50px] justify-between pr-[40px] md:flex-row ">
            <div className="shop">
                <h6 className="text-white mt-[50px] font-mono mb-[20px] tracking-widest">Shop</h6>
                <ul>
                    <li className="text-stone-400 font-mono mb-[10px] tracking-widest">All products</li>
                    <li className="text-stone-400 font-mono mb-[10px] tracking-widest">Apple</li>
                    <li className="text-stone-400 font-mono mb-[10px] tracking-widest">Honor</li>
                    <li className="text-stone-400 font-mono mb-[10px] tracking-widest">Samsung</li>
                </ul>
            </div>
            <div className="info">
                <h6 className="text-white mt-[50px] font-mono mb-[20px] tracking-widest">Information</h6>
                <ul>
                    <li className="text-stone-400 font-mono mb-[10px]">Shipping policy</li>
                    <li className="text-stone-400 font-mono mb-[10px]">Return & exchange policy</li>
                    <li className="text-stone-400 font-mono mb-[10px]">Privacy policy</li>
                    <li className="text-stone-400 font-mono mb-[10px]">Terms and conditions</li>
                </ul>
            </div>
            <div className="links">
                <h6 className="text-white mt-[50px] font-mono mb-[20px] tracking-widest"> Quick links</h6>
                <ul>
                    <li className="text-stone-400 font-mono mb-[10px]">Home</li>
                    <li className="text-stone-400 font-mono mb-[10px]">About</li>
                    <li className="text-stone-400 font-mono mb-[10px]">Products</li>
                    <li className="text-stone-400 font-mono mb-[10px]">Contact</li>
                </ul>
            </div>
            <div className="mb-[50px]">
                <h6 className="text-white mt-[50px] font-mono mb-[20px] tracking-widest">Newsletter</h6>
                <p className="text-stone-400 font-mono mb-[20px]">Sign up to our newsletter to receive <br />exclusive offers.</p>
                <input type="email" placeholder="E-mail" className="bg-black placeholder-stone-400 border-[1px] border-stone-400 pl-[20px] pr-[40px] py-[10px]"/>
                <br />
                <button className="text-black font-[15px] bg-white tracking-widest mt-[20px] px-[30px] py-[10px] hover:bg-stone-300 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">Subscribe</button>
            </div>

        </div>
            <div className="text-stone-400 ml-[40px] flex gap-[30px]">
                <i class="fa-brands fa-facebook-f"></i>
                <i class="fa-brands fa-instagram"></i>
                <i class="fa-brands fa-pinterest-p"></i>
                <i class="fa-brands fa-linkedin-in"></i>
            </div>

            <p className="text-stone-400 text-[15px] mt-[50px] ml-[40px] font-mono">@2026 - TechZone</p>
        </section>
    )
}
export default Footer