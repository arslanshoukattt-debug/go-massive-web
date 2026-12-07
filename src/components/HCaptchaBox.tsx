"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/* The hCaptcha "I am human" box, shared by every form on the site.
 * Loads hCaptcha's script once, renders the box, and passes the token to
 * onToken ("" when it expires). Call reset() through the ref after a failed
 * send so the visitor can tick it again. Renders nothing without a sitekey. */

export const HCAPTCHA_SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY;

type HCaptcha = {
  render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void }) => string;
  reset: (id?: string) => void;
};
type Win = { hcaptcha?: HCaptcha; gmCaptchaQueue?: (() => void)[]; gmCaptchaLoad?: () => void };

export type HCaptchaHandle = { reset: () => void };

export const HCaptchaBox = forwardRef<HCaptchaHandle, { onToken: (token: string) => void; className?: string }>(
  function HCaptchaBox({ onToken, className }, ref) {
    const box = useRef<HTMLDivElement>(null);
    const widget = useRef<string | null>(null);
    const latest = useRef(onToken);
    useEffect(() => { latest.current = onToken; }, [onToken]);

    useImperativeHandle(ref, () => ({
      reset: () => {
        (window as unknown as Win).hcaptcha?.reset(widget.current ?? undefined);
        latest.current("");
      },
    }));

    useEffect(() => {
      if (!HCAPTCHA_SITEKEY) return;
      const w = window as unknown as Win;
      const mount = () => {
        if (box.current && w.hcaptcha && widget.current === null) {
          widget.current = w.hcaptcha.render(box.current, {
            sitekey: HCAPTCHA_SITEKEY,
            callback: (t) => latest.current(t),
            "expired-callback": () => latest.current(""),
          });
        }
      };
      if (w.hcaptcha) return mount();
      // Several forms may wait for the script at once: queue them all.
      (w.gmCaptchaQueue ??= []).push(mount);
      w.gmCaptchaLoad = () => w.gmCaptchaQueue?.splice(0).forEach((fn) => fn());
      if (!document.getElementById("hcaptcha-api")) {
        const s = document.createElement("script");
        s.id = "hcaptcha-api";
        s.src = "https://js.hcaptcha.com/1/api.js?render=explicit&onload=gmCaptchaLoad";
        s.async = true;
        document.head.appendChild(s);
      }
    }, []);

    return <div ref={box} className={className} />;
  },
);
