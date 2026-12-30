import Footer from "../components/Footer";
import Header from "../components/Header";
import Layout from "../components/Layout";

const services = [
    {
        id: "01",
        title: "Shopify/Squarespace Portfolio and E-Commerce Websites",
        description: "New, fully-customized Shopify and Squarespace websites can be designed, developed, and launched within two weeks, pending availability. All FormaStudios projects feature custom layout creation and code injection, so that your site is unlike any other. Website maintenance and future updates are billed hourly upon request.",
        bulletPoints: {
            title: "How We Work:",
            collection: [
                {
                    title: "Consultation",
                    description: "We will have a thorough discussion about what you're envisioning, your brand, and any assets you have for the website. We will also go through website references together to determine what you like and don't like prior to the design stage."
                },
                {
                    title: "Feedback Rounds",
                    description: "You will have the opportunity to give several rounds of feedback on the finished design to ensure your vision is met."
                },
                {
                    title: "Polished Website",
                    description: "The client will leave with a Shopify or Squarespace website they can't wait to show off to the world. The website can be transferred directly to the client so that they can self-manage their content on the Shopify/Squarespace platform, or Forma can manage the site and offer future updates at an hourly rate."
                },
                {
                    title: "Site Overview",
                    description: "We will walk through your new website together to discuss how to make changes, manage products, view relevant analytics, etc. You will leave the site overview with documentation outlining everything we discussed for you to reference. "
                }
            ]
        },
        examples: ["/dalma.mov", "/rosanna.mov", "/catherine.mov"]
    },
    {
        id: "02",
        title: "Next.js Custom Website Development",
        description: "FormaStudios develops robust web applications with unique features using Next.js, Javascript, AWS, Vercel, and other technologies. We are well versed in web hosting, SSL, large datasets, and SEO. This is a great option for clients that need a standout page for a product, an immersive event, ticketing, an art experience, etc.",
        examples: ["/settling.mov", "/welldone.mov"],
    },
    {
        id: "03",
        title: "Web Design",
        description: "FormaStudios designs innovative websites that are unlike any online templates.",
        bulletPoints: {
            title: "Deliverables:",
            collection: [
                {
                    title: "Figma Website Prototype",
                    description: "Clients leave with a polished website prototype ready to transition into the development stage or to be transferred to another development studio."
                }
            ]
        }
        
    },
    {
        id: "04",
        title: "Pre-Packaged Website Templates",
        description: "Choose from a list of our pre-existing templates to have your site up and running within days.",
        examples: ["/empara.mov"],
    },
    {
        id: "05",
        title: "Choose Your Own Adventure",
        description: "Have an idea? Reach out! We'd love to help you bring it to life."
    }

]

export default function Services() {
    return (
        <Layout>
            <Header/>
            <div className="flex flex-col items-center mt-24 pb-8">
                <h1 className="mt-24 mb-12 font-display text-2xl">Our Services: FormaStudios</h1>
                <div className="max-w-1/2 mb-24">
                    <p></p>
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="py-16"
                        >
                            <div className="text-sm font-serif">{service.id}</div>
                            <h2 className="text-xl font-display pb-4">{service.title}</h2>
                            <p className="text-[0.95rem] font-serif">{service.description}</p>
                            {service.examples && (
                                <div className="flex flex-wrap gap-6 my-8">
                                    {service.examples.map((example, index) => (
                                        <video
                                            key={index}
                                            src={example}
                                            muted
                                            playsInline
                                            loop
                                            autoPlay
                                            preload="auto"
                                            className="w-56 object-cover"
                                        />
                                    ))}
                                </div>
                            )}
                            {service.bulletPoints && (
                                <div className="pl-8">
                                <h3 className="text-lg font-display pt-4 pb-2">{service.bulletPoints.title}</h3>
                                {service.bulletPoints.collection.map((item) => (
                                    <div key={'collection_' + index}>
                                        <h4 className="text-xs w-fit py-1 uppercase w-full font-bold py-2">{item.title}</h4>
                                        <p className="text-[0.95rem] font-serif">{item.description}</p>
                                    </div>
                                ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <Footer />
            </div>
        </Layout>
    )
}