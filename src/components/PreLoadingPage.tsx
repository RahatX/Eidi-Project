"use client";
import Lottie from "lottie-react";
import EidWishAnimation from "../../public/lottie/Eid_Mubarak.json";
import TextType from "./TextType";
import { LogIn } from "lucide-react";
import { useState } from "react";
import UserModal from "./UserModal";
import EidiSection from "./EidiSection";
import ThankYouPage from "./ThankYouPage";

const PreLoadingPage = () => {
  const [userEntered, setUserEntered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showEidi, setShowEidi] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: "", id: "" });

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleSuccess = (name: string, id: string) => {
    setUserInfo({ name, id });
    setModalOpen(false);
    setShowEidi(true);
  };

  const handleEidiSent = () => {
    setShowEidi(false);
    setShowThankYou(true);
  };

  const handleThankYouFinish = () => {
    setShowThankYou(false);
    setUserEntered(true);
  };

  return (
    <div
      className={`bg-black h-dvh w-full overflow-x-hidden overflow-y-auto relative flex items-center justify-center transition-opacity duration-1000 ${userEntered ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {!showEidi && !showThankYou ? (
        <div className="w-full h-full flex flex-col items-center justify-between py-10 md:py-20 px-6 max-w-7xl mx-auto">
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-4 md:gap-12">
            <div className="w-full flex items-center justify-center min-h-40 md:min-h-72">
              <TextType
                text={[
                  "আসসালামু আলাইকুম 😊",
                  "ঈদ মোবারক 🌙",
                  "ঈদের আনন্দ ছড়িয়ে পড়ুক চারদিকে ❤️",
                ]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor
                className="text-white text-3xl md:text-6xl font-bold text-center leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                cursorCharacter="_"
                deletingSpeed={50}
                cursorBlinkDuration={0.5}
              />
            </div>

            <div className="w-full flex items-center justify-center transform hover:scale-105 transition-transform duration-700">
              <Lottie
                animationData={EidWishAnimation}
                loop
                autoPlay
                style={{ width: "95%", maxWidth: "450px" }}
              />
            </div>
          </div>

          <div className="w-full flex justify-center mt-auto">
            <button
              onClick={handleOpenModal}
              className="group relative flex items-center justify-center bg-white text-black font-bold px-8 md:px-12 py-3 md:py-4 rounded-full gap-3 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.35)] hover:bg-zinc-100 transition-all duration-500 scale-100 md:scale-110 active:scale-95"
            >
              <span className="text-sm md:text-base">প্রবেশ করুন</span>
              <LogIn
                className="group-hover:translate-x-1 transition-transform duration-300"
                size={20}
              />
              <div className="absolute -inset-1 bg-white opacity-10 blur-xl rounded-full group-hover:opacity-30 transition-opacity pointer-events-none" />
            </button>
          </div>
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none -z-10" />
        </div>
      ) : showThankYou ? (
        <ThankYouPage onFinish={handleThankYouFinish} />
      ) : (
        <EidiSection
          userId={userInfo.id}
          userName={userInfo.name}
          onSent={handleEidiSent}
        />
      )}

      <UserModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </div>
  );
};
export default PreLoadingPage;
