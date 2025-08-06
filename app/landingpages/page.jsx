import React from 'react';
import Header from '../components/Header';


const Landing = () => {

    return (
        <>
            <Header />
            <div className="min-h-screen bg-green-50 pt-28 px-0 sm:px-0 lg:px-0">
                {/* section 1 */}
                <div
                    className="relative min-h-[70vh] flex items-center justify-center bg-[url('/img.jpg')] bg-cover bg-center bg-opacity-60 "
                    style={{ backgroundImage: "url('/img.jpg')", opacity: "50" }}
                >
                    <div className="absolute inset-0 bg-opacity-60 opacity-50 bg-black"></div>

                    {/* Content */}
                    <div className="relative z-10 text-left text-white space-y-6 p-8  ">

                        {/* Title */}
                        <div className="flex items-center space-x-4">
                            <span className="text-5xl">🏪</span>
                            <span className="text-4xl font-extrabold">恒发超市</span>
                        </div>

                        <div className="text-2xl font-bold text-green-400">Hung Vuong Food Market</div>

                        <div className="flex flex-wrap gap-4 mt-4">
                            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow">新鲜优质</button>
                            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow">天天低价</button>
                            <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded shadow">每周特惠</button>
                        </div>

                        {/* Description Box */}
                        <div className="mt-6 bg-black bg-opacity-70 rounded-lg border-l-4 border-green-400 p-4 text-base">
                            恒发超市成立于2004年，用心经营19年，致力于打造最懂亚洲商品的超市。十几年来一直坚持品质第一、服务第一、顾客第一的经营宗旨，天天新鲜，日日低价的服务理念。<br />
                            超市以经营生鲜农产品（包括蔬菜、水果、肉类、水产、家禽、干货等）、食品和加工食品为主，同时经营进口食品和其他各种品牌的日用品百货。
                        </div>
                    </div>
                </div>

                {/* section 2 heading */}
                <div className="max-w-4xl mx-auto px-0 py-2">
                    <div className="mt-6 bg-opacity-70 rounded-lg border-l-4 border-green-400 p-4 text-base text-green-400">
                        食品和其他各种品牌的日用品百货。
                        <p >Hung Vuong Markets in USA</p>
                    </div>
                </div>

                {/* section 3 cards */}
                <div>
                    
                </div>

            </div>
        </>
    );

}


export default Landing;