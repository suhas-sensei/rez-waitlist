"use client";

import { useState, useEffect } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Hero() {
  const { address } = useAccount();
  const { data: session } = useSession();

  const [discord, setDiscord] = useState("");
  const [telegram, setTelegram] = useState("");
  const [volume, setVolume] = useState("");
  const [cex, setCex] = useState("");
  const [dex, setDex] = useState("");
  const [referral, setReferral] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disclaimer, setDisclaimer] = useState(false);
  const [twitterLoading, setTwitterLoading] = useState(false);
  const [referredBy, setReferredBy] = useState("");
  const [referrals, setReferrals] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setReferredBy(ref);
  }, []);

  const twitterHandle = (session?.user as { username?: string })?.username
    || session?.user?.name
    || null;

  const referralLink = typeof window !== "undefined" && address
    ? `${window.location.origin}?ref=${address}`
    : "";

  async function fetchReferrals() {
    if (!address) return;
    try {
      const res = await fetch(`/api/referrals?wallet=${address}`);
      const data = await res.json();
      setReferrals(data.referrals || []);
    } catch { /* ignore */ }
  }

  async function handleSubmit() {
    if (!address) return alert("Connect your wallet first.");
    if (!disclaimer) return alert("Please accept the disclaimer to proceed.");
    setLoading(true);
    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet: address,
          twitter: twitterHandle || "",
          discord,
          telegram,
          volume,
          cex,
          dex,
          referral,
          referred_by: referredBy,
        }),
      });
      setSubmitted(true);
      fetchReferrals();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="absolute inset-x-0 bottom-0 top-16 z-30 overflow-y-auto scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex justify-center pt-[3%] max-[660px]:pt-[10%] pb-6 px-6 max-[660px]:px-9">
        <div style={{
          width: "100%",
          maxWidth: 520,
          background: "rgba(255,255,255,0.78)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.9)",
          borderRadius: 20,
          padding: "28px 26px 24px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.9) inset",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          height: "fit-content",
        }}>

          

      
          <p className="text-[22px] max-[660px]:text-[16px] max-[400px]:text-[13px]" style={{ fontWeight: 700, color: "rgba(0,0,0,0.4)", letterSpacing: "0.03em", marginBottom: 6 }}>Your personal quant for perps</p>
          <p className="text-[42px] max-[660px]:text-[32px] max-[400px]:text-[26px]" style={{ fontWeight: 900, color: "#111", lineHeight: 1.1, marginBottom: 10 }}>Rez Waitlist</p>
          <p className="text-[17px] max-[660px]:text-[14px] max-[400px]:text-[12px]" style={{ color: "rgba(0,0,0,0.4)", lineHeight: 1.6, marginBottom: 20 }}>
            Private mainnet is live. Join waitlist for early access and updates.
          </p>

          <div style={{ height: 1, background: "rgba(0,0,0,0.08)", marginBottom: 16 }} />

          {submitted ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <p style={{ fontSize: 28, fontWeight: 800, color: "#111", marginBottom: 4 }}>Refer &amp; Earn</p>
              <p style={{ fontSize: 15, color: "rgba(0,0,0,0.4)", marginBottom: 20 }}>for each friend that you invite</p>

              <p style={{ fontSize: 13, color: "rgba(0,0,0,0.4)", marginBottom: 12 }}>How it works:</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg width="20" height="20" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                  <p style={{ fontSize: 14, color: "#111" }}>Share your invite link</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg width="20" height="20" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>
                  <p style={{ fontSize: 14, color: "#111" }}>Your friend joins the waitlist</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg width="20" height="20" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <p style={{ fontSize: 14, color: "#111" }}>Earn rewards tierwise and a percent of your refered friend's profit</p>
                </div>
              </div>

              <p style={{ fontSize: 13, color: "rgba(0,0,0,0.4)", marginBottom: 8 }}>Your invite link:</p>

              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 14px", borderRadius: 12, background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.06)", marginBottom: 20 }}>
                <svg width="16" height="16" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></svg>
                <p style={{ flex: 1, fontSize: 13, color: "rgba(0,0,0,0.5)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{referralLink}</p>
                <button
                  onClick={() => { navigator.clipboard.writeText(referralLink); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                  style={{ padding: "6px 16px", borderRadius: 8, border: "none", background: "#111", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}
                >
                  {copied ? "Copied!" : "Copy Link"}
                </button>
              </div>

              <div style={{ height: 1, background: "rgba(0,0,0,0.08)", marginBottom: 16 }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#111", textTransform: "uppercase", letterSpacing: "0.1em" }}>Your Referrals</p>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{referrals.length}</span>
              </div>
              {referrals.length === 0 ? (
                <p style={{ fontSize: 13, color: "rgba(0,0,0,0.35)" }}>No referrals yet — share your link above</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {referrals.map((addr, i) => (
                    <div key={i} style={{ ...rowStyle, cursor: "default", padding: "10px 14px" }}>
                      <span style={{ fontSize: 13, color: "#111", fontFamily: "monospace" }}>{addr.slice(0, 6)}...{addr.slice(-4)}</span>
                      <span style={{ fontSize: 11, color: "rgba(0,0,0,0.3)" }}>#{i + 1}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* 01 IDENTITY */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>

                {/* Wallet */}
                <div style={rowStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={iconBox}>
                      <svg width="18" height="18" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" viewBox="0 0 24 24">
                        <rect x="2" y="7" width="20" height="14" rx="2" />
                        <path d="M2 10V7a2 2 0 012-2h14a2 2 0 012 2v3" />
                        <circle cx="16" cy="14" r="0.8" fill="rgba(0,0,0,0.5)" stroke="none" />
                      </svg>
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <p className="text-[17px] max-[600px]:text-[14px] max-[400px]:text-[13px]" style={{ fontWeight: 600, color: "#111", lineHeight: 1.3 }}>Wallet</p>
                      <p className="text-[15px] max-[400px]:text-[12px]" style={{ color: "rgba(0,0,0,0.4)", marginTop: 2 }}>{address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "Connect to verify identity"}</p>
                    </div>
                  </div>
                  <div style={{ position: "relative" }}>
                    <ConnectButton.Custom>
                      {({ openConnectModal, openAccountModal, mounted }) => {
                        if (!mounted) return null;
                        return (
                          <button
                            onClick={address ? openAccountModal : openConnectModal}
                            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, color: "rgba(0,0,0,0.25)", fontSize: 12, fontFamily: "inherit" }}
                          >
                            <span className="max-[385px]:hidden">{address ? "Connected" : "Required"}</span>
                            {address
                              ? <svg className="min-[386px]:hidden" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                              : <svg className="min-[386px]:hidden" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 8v4m0 4h.01" /></svg>
                            }
                            <svg className="max-[385px]:hidden" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                          </button>
                        );
                      }}
                    </ConnectButton.Custom>
                  </div>
                </div>

                {/* Twitter */}
                <button style={rowStyle} onClick={async () => { if (twitterHandle) { signOut({ redirect: false }); } else { setTwitterLoading(true); await signIn("twitter"); setTwitterLoading(false); } }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={iconBox}>
                      <svg width="16" height="16" fill="rgba(0,0,0,0.5)" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <p className="text-[17px] max-[600px]:text-[14px] max-[400px]:text-[13px]" style={{ fontWeight: 600, color: "#111", lineHeight: 1.3 }}>Twitter / X</p>
                      <p className="text-[15px] max-[400px]:text-[12px]" style={{ color: "rgba(0,0,0,0.4)", marginTop: 2 }}>{twitterHandle ? `@${twitterHandle}` : "Connect @handle"}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: "rgba(0,0,0,0.25)", fontSize: 12 }}>
                    {twitterLoading
                      ? <svg className="animate-spin" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" strokeDasharray="28" strokeDashoffset="10" /></svg>
                      : <>
                          <span className="max-[385px]:hidden">{twitterHandle ? "Connected" : "Connect"}</span>
                          {twitterHandle
                            ? <svg className="min-[386px]:hidden" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                            : <svg className="min-[386px]:hidden" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                          }
                          <svg className="max-[385px]:hidden" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                        </>
                    }
                  </div>
                </button>

                {/* Discord + Telegram */}
                <div className="flex max-[500px]:flex-col gap-2">
                  <div style={{ flex: 1 }}>
                    
                    <div style={{ ...rowStyle, cursor: "default" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
                        <div style={{ ...iconBox, background: "rgba(88,101,242,0.12)", flexShrink: 0 }}>
                          <svg width="16" height="16" fill="rgba(88,101,242,0.8)" viewBox="0 0 24 24">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                          </svg>
                        </div>
                        <input
                          type="text"
                          placeholder="@handle"
                          value={discord}
                          onChange={e => setDiscord(e.target.value)}
                          style={{ ...inlineInput, width: "100%" }}
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ flex: 1 }}>
                    
                    <div style={{ ...rowStyle, cursor: "default" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
                        <div style={{ ...iconBox, background: "rgba(34,158,217,0.12)", flexShrink: 0 }}>
                          <svg width="16" height="16" fill="rgba(34,158,217,0.8)" viewBox="0 0 24 24">
                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                          </svg>
                        </div>
                        <input
                          type="text"
                          placeholder="@handle"
                          value={telegram}
                          onChange={e => setTelegram(e.target.value)}
                          style={{ ...inlineInput, width: "100%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ height: 1, background: "rgba(0,0,0,0.08)", marginBottom: 16 }} />

         
             

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                <div>
                  <label className="text-[15px] max-[415px]:text-[11px]" style={{ color: "rgba(0,0,0,0.55)", textTransform: "uppercase", marginBottom: 6, display: "block" }}>AVG MONTHLY PERPS VOLUME</label>
                  <div style={{ position: "relative" }}>
                    <select style={fieldInput} value={volume} onChange={e => setVolume(e.target.value)}>
                      <option value="">Select range</option>
                      <option>$0 – $1M</option>
                      <option>$1M – $3M</option>
                      <option>$3M – $5M</option>
                      <option>$5M – $10M</option>
                      <option>$10M – $25M</option>
                      <option>$25M+</option>
                    </select>
                    <svg style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="14" height="14" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
               
                <div>
                  <label className="text-[15px] max-[415px]:text-[11px]" style={{ color: "rgba(0,0,0,0.55)", textTransform: "uppercase", marginBottom: 6, display: "block" }}>PRIMARY DECENTRALISED EXCHANGE</label>
                  <input type="text" placeholder="Hyperliquid, dYdX, GMX..." style={fieldInput} value={dex} onChange={e => setDex(e.target.value)} />
                </div>

           

                <div>
                  <label className="text-[15px] max-[415px]:text-[11px]" style={{ color: "rgba(0,0,0,0.55)", textTransform: "uppercase", marginBottom: 6, display: "block" }}>WHO SHOULD WE ONBOARD?</label>
                  <input type="text" placeholder="@twitter handle of someone who should be on Rez" style={fieldInput} value={referral} onChange={e => setReferral(e.target.value)} />
                </div>

                {/* Disclaimer */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 6 }}>
                  <input
                    type="checkbox"
                    id="disclaimer"
                    checked={disclaimer}
                    onChange={e => setDisclaimer(e.target.checked)}
                    style={{ marginTop: 5, cursor: "pointer", flexShrink: 0, accentColor: "#111" }}
                  />
                  <label htmlFor="disclaimer" style={{ fontSize: 14.5, color: "rgba(0,0,0,0.45)", lineHeight: 1.5, cursor: "pointer" }}>
                    I understand that this application is in beta &amp; un-audited, interactions come with financial risks, I wish to proceed.
                  </label>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  width: "100%", padding: "13px 0", borderRadius: 12, border: "none",
                  background: loading ? "rgba(0,0,0,0.4)" : "#111", color: "#fff", fontWeight: 600, fontSize: 14,
                  cursor: loading ? "not-allowed" : "pointer", letterSpacing: 0.1,
                  fontFamily: "inherit",
                }}
              >
                {loading ? "Submitting..." : "Request Access →"}
              </button>
              <p style={{ textAlign: "center", fontSize: 12, color: "#111", marginTop: 10, lineHeight: 1.5 }}>
                Access granted manually, every submission is reviewed by the team. Please be patient.
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "12px 14px", borderRadius: 12,
  background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.06)",
  cursor: "pointer", width: "100%", textAlign: "left",
};

const iconBox: React.CSSProperties = {
  width: 40, height: 40, borderRadius: 10,
  background: "rgba(0,0,0,0.06)",
  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
};


const inlineInput: React.CSSProperties = {
  background: "transparent", border: "none", outline: "none",
  fontSize: 15, color: "rgba(0,0,0,0.4)", width: "100%",
  fontFamily: "inherit", marginTop: 2,
};

const fieldLabel: React.CSSProperties = {
  display: "block", fontSize: 15, letterSpacing: "0.1em",
  color: "rgba(0,0,0,0.35)", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit",
};

const fieldInput: React.CSSProperties = {
  width: "100%", padding: "13px 16px", borderRadius: 10,
  background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.08)",
  fontSize: 14, color: "#111", outline: "none", fontFamily: "inherit",
  appearance: "none",
};
