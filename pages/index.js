import Layout from "../components/Layout";
import ScrollContainer from "../components/ScrollContainer";
import Timestamp from "../components/Timestamp";
import Header from "../components/Header";

export default function Home() {
    return (
        <Layout>
            {/* Invisible scroll space */}
            <div style={{ }} />

            {/* Fixed visual layout */}
            <div className="fixed inset-0 p-8 flex flex-col">

                {/* Header */}
                <Header />

                {/* Number section */}
                <div className="flex-1 min-h-0">
                    <ScrollContainer />
                </div>

                {/* Footer */}
                <div className="flex text-sm font-serif justify-between w-full">
                    <div className="flex flex-col">
                        <div className="font-display uppercase text-xs">
                            Contact
                        </div>
                        <div>Email</div>
                    </div>

                    <div className="flex flex-col">
                        <Timestamp />
                        <>Los Angeles, CA</>
                    </div>
                </div>

            </div>
        </Layout>
    );
}
