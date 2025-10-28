import { useState } from "react";
import Head from "next/head";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import CircleButton from "../components/CircleButton";
import ChatDock from "../components/ChatDock";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"Daily" | "Travel">("Daily");

  const handleGetOutfit = () => {
    console.log("Get Outfit (Daily)");
    // TODO: Implement actual outfit generation API call
  };

  const handleSendChat = (message: string) => {
    console.log("[chat]", message);
    // TODO: Implement actual chat API call
  };

  return (
    <>
      <Head>
        <title>AIOutfit - AI-Powered Outfit Recommendations</title>
        <meta
          name="description"
          content="Get personalized outfit recommendations powered by AI"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white">
        <Header />

        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Tab Switcher */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-md">
              <Tabs active={activeTab} onChange={setActiveTab} />
            </div>
          </div>

          {/* Content based on active tab */}
          {activeTab === "Daily" && (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
              <CircleButton
                label="Get Outfit"
                onClick={handleGetOutfit}
                ariaLabel="Get daily outfit recommendation"
              />
              <p className="mt-6 text-gray-600 text-center max-w-md">
                Click the button above to get your personalized daily outfit
                recommendation
              </p>
            </div>
          )}

          {activeTab === "Travel" && (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Travel Outfits
                </h2>
                <p className="text-gray-600 mb-6">
                  Coming soon! Travel outfit recommendations will be available
                  here.
                </p>
                <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-gray-400 text-sm">🚀</span>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Fixed Chat Dock */}
        <ChatDock onSend={handleSendChat} />
      </div>
    </>
  );
}
