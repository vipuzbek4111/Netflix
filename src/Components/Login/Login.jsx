import React from "react";
import background_banner from "../../assets/background_banner.jpg"

function Login() {
  return (
    <>
      <div
        className="h-screen px-[8%] py-5 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(#0000007e, #0000007e), url(${background_banner})`,
        }}
      >
        <img src="" alt="" />
        <div className="text-white w-full max-w-[450px] bg-black/75 rounded-[4px] p-[60px] mx-auto">
          <h1>Sign In</h1>
          <form action="">
            <input type="text" placeholder="Your name" className="w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium"/>
            <input type="email" placeholder="Email"  className="w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium"/>
            <input type="password" placeholder="Password"  className="w-full h-[50px] bg-[#333] text-white my-3 border-0 outline-none rounded-[4px] px-5 py-4 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium"/>
            <button className="w-full border-0 outline-none p-4 bg-[#e50914] text-white rounded-[4px] text-[16px] font-medium mt-5 cursor-pointer">Sign In</button>
          </form>
          <div>
            <div>
              <input type="checkbox" />
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
