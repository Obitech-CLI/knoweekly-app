"use client";

import { CloudOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useErrorModal, useSuccessModal } from "../contexts/feedbackContext";

export default function NetworkListener() {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);

  const { setErrorMsg } = useErrorModal();
  const { setSuccessMsg } = useSuccessModal();

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOffline = () => {
      setIsOnline(false);
      setErrorMsg("no internet connection");
    };

    const handleOnline = () => {
      setIsOnline(true);
      setSuccessMsg("internet connection restored");
      router.refresh();
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [router]);

  return null;
}

export function PageDisconnected() {
  return (
    <div className="disconnected">
      <CloudOff size={100} />
      <p>something went wrong. please check your connection and try again</p>
    </div>
  );
}
