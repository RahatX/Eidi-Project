"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Coins,
  XCircle,
  Sparkles,
  MessageSquareHeart,
  QrCode,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";

interface EidiSectionProps {
  userId: string;
  userName: string;
  onSent: () => void;
}

const EidiSection: React.FC<EidiSectionProps> = ({
  userId,
  userName,
  onSent,
}) => {
  const [showNoModal, setShowNoModal] = useState(false);
  const [randomMessage, setRandomMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const qrCardRef = useRef<HTMLDivElement>(null);
  const disabled = true;

  const messages = [
    "আরে! কিপ্টেমি কইরেন না, এই খুশিতে কিছু সালামি তো দিতেই হয়! 😜",
    "সালামি ছাড়া ভেতরে যাওয়ার অনুমতি নাই! নিয়ম মানে নিয়ম। 🛑",
    "আপনার পকেট কি ফুটো? একটা টাকাও নাই? সালামি দেন জলদি! 💸",
    "সালামি না দিলে বিরিয়ানি কপালে জুটবে না কিন্তু! ভেবে দেখেন। 🍛",
    "চুপচাপ 'Send Money' তে ক্লিক করেন, কারো সাথে শেয়ার করবো না। 🤫",
    "আপনি কি জানেন? সালামি দিলে সওয়াব আর না দিলে কিপ্টে অপবাদ পাওয়া যায়! 😅",
  ];

  const [showProofModal, setShowProofModal] = useState(false);
  const [proofImage, setProofImage] = useState<string | null>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      sectionRef.current,
      { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" },
    );

    // Smooth floating animation
    gsap.to(qrCardRef.current, {
      y: -15,
      rotate: 1,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const handleSentEidi = async () => {
    if (!proofImage) {
      setShowProofModal(true);
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/user/eidi", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, eidiStatus: "sent", proof: proofImage }),
      });

      gsap.to(sectionRef.current, {
        opacity: 0,
        y: -20,
        scale: 0.95,
        duration: 0.5,
        ease: "power2.in",
        onComplete: onSent,
      });
    } catch (error) {
      console.error("Eidi Sent Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNoEidi = () => {
    setRandomMessage(messages[Math.floor(Math.random() * messages.length)]);
    setShowNoModal(true);
  };

  return (
    <>
      <div
        ref={sectionRef}
        className="max-w-5xl w-full mx-auto bg-zinc-900/40 backdrop-blur-3xl border border-white/10 rounded-[32px] md:rounded-[48px] p-6 md:p-16 shadow-2xl relative max-h-[85dvh]"
      >
        {/* Refined Ambient Glows */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-600/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Content Column */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-purple-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <Sparkles size={12} className="animate-pulse" />
                Eid Mubarak
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                ঈদের দিন <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-white to-emerald-400">
                  সালামি দিন
                </span>
              </h2>

              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                প্রিয় <span className="text-white font-bold">{userName}</span>,
                ঈদের আনন্দ আরও বাড়িয়ে তুলতে সালামি দিয়ে পাশে থাকুন। ✨
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={handleSentEidi}
                disabled={loading}
                className="group relative w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-emerald-500 rounded-2xl blur-md opacity-20 group-hover:opacity-60 transition-opacity" />
                <div className="relative bg-white text-black font-black py-4 px-8 rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-100 transition-all active:scale-[0.97] shadow-lg">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <Coins size={18} /> পাঠিয়েছি{" "}
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </div>
              </button>

              <button
                onClick={handleNoEidi}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/5 text-zinc-500 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-white/5 hover:text-white transition-all active:scale-[0.97]"
              >
                <XCircle size={18} /> দিবো না
              </button>
            </div>
          </div>

          {/* Right QR Card Column */}
          <div className="shrink-0 w-full max-w-[340px] lg:max-w-[380px]">
            <div
              ref={qrCardRef}
              className="relative group p-[2px] rounded-[42px] bg-linear-to-br from-white/20 via-white/5 to-white/20 shadow-2xl hover:scale-[1.02] transition-transform duration-500"
            >
              <div className="relative bg-zinc-950 rounded-[40px] p-6 md:p-8 overflow-hidden">
                {/* Background Decorative Elements */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />

                <div className="relative mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-400">
                      <QrCode size={16} />
                    </div>
                    <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">
                      Scan & Pay
                    </span>
                  </div>
                  <div className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] text-emerald-400 font-bold uppercase tracking-widest animate-pulse">
                    Live
                  </div>
                </div>

                <div className="relative w-full aspect-square bg-white rounded-[32px] p-4 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] group/qr overflow-hidden">
                  <Image
                    src="/Image/QRCode.jpeg"
                    alt="Eidi QR Code"
                    fill
                    className="rounded-[24px] transition-all duration-700 p-2 object-contain"
                  />
                  <div className="absolute inset-0 bg-linear-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>

                <div className="mt-8 text-center">
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em] mb-1">
                    Payment Method
                  </div>
                  <div className="text-zinc-200 text-sm font-medium tracking-widest">
                    BKASH • NAGAD
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proof Submission Modal */}
      {showProofModal && (
        <div className="fixed inset-0 z-200 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto select-none">
          <div className="max-w-md w-full bg-zinc-900 border border-white/10 rounded-[32px] p-6 sm:p-8 text-center space-y-6 shadow-2xl animate-in fade-in zoom-in duration-300 my-auto">
            <div className="flex justify-center">
              <Image
                src="/Image/proman-dao.png"
                alt="প্রমাণ দাও"
                width={120}
                height={120}
                priority
                unoptimized
                className="rounded-2xl object-contain w-full h-auto"
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-zinc-400">
                সালামি পাঠিয়েছেন? তাহলে স্ক্রিনশটটা আপলোড করুন।
              </p>
            </div>

            <div className="relative group">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="proof-upload"
              />
              <label
                htmlFor="proof-upload"
                className={`w-full flex flex-col items-center justify-center gap-4 p-8 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
                  proofImage
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-white/10 hover:border-purple-500/50 bg-white/5"
                }`}
              >
                {proofImage ? (
                  <div className="space-y-3">
                    <Image
                      src={proofImage}
                      alt="Proof Preview"
                      width={160}
                      height={160}
                      className="rounded-lg object-contain h-40 w-40 mx-auto"
                    />
                    <span className="block text-emerald-400 text-xs font-bold uppercase tracking-widest text-center">
                      Image Selected
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                      <Sparkles size={24} className="animate-pulse" />
                    </div>
                    <span className="text-zinc-500 text-sm">
                      Tap to select screenshot
                    </span>
                  </>
                )}
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowProofModal(false)}
                className="w-full bg-white/5 text-zinc-400 font-bold py-4 rounded-xl hover:bg-white/10 transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSentEidi}
                disabled={!proofImage || loading}
                className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-zinc-200 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Force Eidi Modal */}
      {showNoModal && (
        <div className="fixed inset-0 z-200 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-6 overflow-y-auto select-none">
          <div className="max-w-xs w-full bg-zinc-900 border border-white/10 rounded-[32px] p-8 text-center space-y-6 shadow-2xl animate-in fade-in zoom-in duration-300 my-auto">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center text-red-400 animate-bounce">
                <MessageSquareHeart size={32} />
              </div>
            </div>
            <p className="text-lg text-white font-bold leading-relaxed">
              {randomMessage}
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setShowNoModal(false)}
                className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-zinc-200 transition-all active:scale-95 shadow-lg"
              >
                আচ্ছা বাবা দিতাছি! 😅
              </button>
              <button
                className={`w-full bg-white text-black font-black py-4 rounded-xl hover:bg-zinc-200 transition-all active:scale-95 shadow-lg uppercase cursor-not-allowed ${disabled ? "opacity-50" : "opacity-100"}`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EidiSection;
