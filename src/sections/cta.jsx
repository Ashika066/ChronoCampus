import ctaBg from "../assets/images/cta.png";

const CTASection = () => (
  <section 
    className="flex flex-col items-center overflow-hidden py-10 bg-cover bg-center w-full bg-gradient-to-r from-[#f0f3fa] via-[#FFFCF9] to-[#FFF2F8]
    "
    //   style={{
    //     backgroundImage: `linear-gradient(rgba(255,255,255,0.2), rgba(255,255,255,0.2)), url(${ctaBg})`,
    //   }}
>
    <h2 className="text-4xl text-gray-600 font-bold text-center mb-2">
      Transform Your College Management Today
    </h2>
    <p className="text-center text-lg text-gray-400 font-semibold mb-12">
      Join numerous institutions that are thriving with ChronoCampus.
    </p>
    <button className="px-10 py-4 rounded-full bg-[#F8D7DA] shadow-sm hover:bg-[#F3C2C6] transition text-gray-600 font-semibold text-xl animate-bounce">
      Get Started
    </button>
  </section>
);

export default CTASection;
