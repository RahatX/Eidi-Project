"use client";
import React, { useEffect, useRef, useState } from "react";
import { LogIn, X, CheckCircle2, Clock } from "lucide-react";
import gsap from "gsap";

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (name: string, userId: string) => void;
}

const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{
    name: string;
    enteredAt: string;
    userId: string;
  } | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" },
      );
      gsap.fromTo(
        modalRef.current,
        { scale: 0.8, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" },
      );
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      if (response.ok) {
        const result = await response.json();
        setSuccessData({
          name: result.data.name,
          userId: result.id,
          enteredAt: new Date(result.data.enteredAt).toLocaleString("bn-BD", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        });

        // Success animation
        gsap.to(".modal-content", {
          opacity: 0,
          y: -20,
          duration: 0.3,
          onComplete: () => {
            gsap.fromTo(
              ".success-content",
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
            );
          },
        });
      } else {
        const data = await response.json();
        alert(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Error saving name:", error);
      alert("Failed to connect to database");
    } finally {
      setLoading(false);
    }
  };

  const handleFinalEnter = () => {
    gsap.to(modalRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        if (successData) {
          onSuccess(successData.name, successData.userId);
        }
      },
    });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
  };

  const handleClose = () => {
    gsap.to(modalRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: onClose,
    });
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md cursor-pointer"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden bg-zinc-900/80 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl cursor-default"
      >
        {/* Glow Effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/20 blur-[80px] rounded-full" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-500/20 blur-[80px] rounded-full" />

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/10"
        >
          <X size={20} />
        </button>

        <div className="p-8 relative z-10">
          {!successData ? (
            <div className="modal-content space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white mb-2">স্বাগতম!</h2>
                <p className="text-white/60">আপনার নাম দিয়ে যোগ দিন</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative group">
                  <input
                    autoFocus
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="আপনার নাম"
                    className="w-full bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-white/30 transition-all text-lg placeholder:text-white/20"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500/0 via-purple-500/0 to-purple-500/0 group-focus-within:from-purple-500/5 group-focus-within:via-emerald-500/5 group-focus-within:to-purple-500/5 pointer-events-none transition-all duration-500" />
                </div>

                <button
                  type="submit"
                  disabled={loading || !name.trim()}
                  className="w-full bg-white text-black font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      প্রবেশ করুন <LogIn size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="success-content text-center space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                  <CheckCircle2 size={48} />
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  অসাধারণ, {successData.name}!
                </h2>
                <p className="text-white/60 text-lg">
                  আপনি সফলভাবে যুক্ত হয়েছেন
                </p>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center justify-center gap-3 text-emerald-400">
                <Clock size={18} />
                <span className="text-sm font-medium">
                  Entered At: {successData.enteredAt}
                </span>
              </div>

              <button
                onClick={handleFinalEnter}
                className="w-full bg-white text-black font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all duration-300 transform active:scale-[0.98]"
              >
                ভিতরে যান
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserModal;
