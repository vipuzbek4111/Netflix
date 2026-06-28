import React from "react";
import youtube_icon from "../../assets/youtube_icon.png";
import instagram_icon from "../../assets/instagram_icon.png";
import facebook_icon from "../../assets/facebook_icon.png";
import twitter_icon from "../../assets/twitter_icon.png";
import { Link } from "react-router-dom";

function Footer() {
  return <>
    
        <footer className="p-[30px_4%] max-w-[1000px] mx-auto">
            <div className="flex gap-5 my-10">
                <img src={youtube_icon} alt="" className="w-[30px] cursor-pointer"/>
                <img src={instagram_icon} alt="" className="w-[30px] cursor-pointer"/>
                <img src={facebook_icon} alt="" className="w-[30px] cursor-pointer"/>
                <img src={twitter_icon} alt="" className="w-[30px] cursor-pointer"/>
            </div>
            <ul className="text-white grid grid-cols-4 gap-4">
                <li>
                    <Link to='audio-description'>Audio Description</Link>
                </li>

                 <li>
                    <Link to='audio-description'>Investor Relations</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Legal Notices</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Help Centre</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Jobs</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Cookie Preferences</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Gift Cards</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Terms of Use</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Corporate Information</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Media Centre</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Privacy</Link>
                </li>
                 <li>
                    <Link to='audio-description'>Contact Us</Link>
                </li>
            </ul>
        </footer>
    
  </>;
}

export default Footer;
