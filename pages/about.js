import Image from "next/image";
import Header from "../components/Header";
import Layout from "../components/Layout";
import Footer from "../components/Footer";

export default function About() {
    return (
        <Layout>
            <Header />
            <div className="flex flex-col items-center mt-24 pb-8">
            <Image 
                src="/MeganParadowskiheadshot.jpg"
                alt="Megan Paradowski"
                width={300}
                height={300}
            />
            <h1 className="mt-24 mb-12 font-display text-2xl">About FormaStudios</h1>
            <p className="font-serif max-w-1/2 mb-24">
                Founded by choreographer and creative technologist Megan Paradowski, <span className="font-display">FormaStudios</span> is a creative approach to clean, efficient web development. Megan is obsessed with beautiful code that anyone can understand, and she prides herself on communicating complex ideas simply.
                <br />
                <br />
                Megan has combined her background in backend software engineering at the Urban Outfitters headquarters, deployment management at a robotics company, and freelance frontend design and development to create <span className="font-display">Forma</span>: a full-service web agency that can create just about anything you can dream up. 
            </p>
            <Footer/>
            </div>
        </Layout>
    );
}
