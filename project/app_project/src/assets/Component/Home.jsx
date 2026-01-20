import React from "react";
import {Settings,Bolt,Zap} from "lucide-react"

function Home() {
    return (
        <div>
            <div className="h-70 max-w-4xl mx-auto rounded-lg shadow-lg bg-gradient-to-r from-blue-100 to-purple-100 p-8 flex flex-col justify-center items-center text-center">
                <div className="max-w-md mx-auto">
                     {/* style={{ backgroundImage: `url(/davies-designs-studio-f5_lfi2S-d4-unsplash.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }} */}
                    <h1 className="font-bold text-2xl md:text-4xl mb-4">Welcome to our website</h1>
                    <p className="mb-6 text-lg">Build responsive layouts with Tailwind CSS</p>
                </div>
                <button className="text-white bg-black rounded-lg px-6 py-3 text-xl hover:bg-gray-800 transition">Get started</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 px-4">
                <div className="bg-gray-200 text-gray-500 shadow rounded-lg p-6">

<Settings className="ml-50"/>

                    <h1 className="font-bold text-2xl italic mb-4 text-center">Responsive Design</h1>
                    <p className="text-center">
                        <strong>Learn how to create layouts</strong><br />
                        <strong>that look great on any device</strong>
                    </p>
                </div>
                <div className="bg-gray-200 text-gray-500 shadow rounded-lg p-6">
              <Zap  className="ml-50"/>
                    <h1 className="font-bold text-2xl italic mb-4 text-center">Customizable</h1>
                    <p className="text-center">
                        <strong>Easily customize your designs</strong><br />
                        <strong>with utility-based classes</strong>
                    </p>
                </div>
                <div className="bg-gray-200 text-gray-500 shadow rounded-lg p-6">
                      <Bolt className="ml-50"/>
                    <h1 className="font-bold text-2xl italic mb-4 text-center">Fast to Build</h1>
                    <p className="text-center">
                        <strong>Quickly develop websites</strong><br />
                        <strong>with Tailwind CSS</strong>
                    </p>
                </div>
            </div>
            <section id="about" className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4">
<h2 className="text-4xl font-bold text-gray-800 mb-12">About Us</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl">
          We are committed to delivering exceptional digital solutions that transform businesses and exceed expectations. With years of expertise and a dedicated team, we bring your vision to life.
        </p>

             

             
                <div className="w-150 h-90 ml-1 mx-auto px-4 bg-gray-200 rounded-lg p-8">
                    <h2 className="text-4xl font-bold text-gray-800 text-center mb-8">Our Services</h2>
                    <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                        This is a new section added to the Home component. You can customize the content as needed.
                    </p>
                </div>
                <div className="w-150 h-90 ml-160 -mt-90 mx-auto px-4 bg-gray-200 rounded-lg p-8">
                    <h2 className="text-4xl font-bold text-gray-800 text-center mb-8">Our Services</h2>
                    <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                        This is a new section added to the Home component. You can customize the content as needed.
                    </p>
                    <button className="text-white bg-black px-6 py-3 text-xl hover:bg-gray-80 transition">Learn More</button>
                </div>
            </div>
            
            </section>
           
        </div>
    );
}

export default Home;