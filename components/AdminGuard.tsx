"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (!session?.user?.email) {
      router.push("/");
      return;
    }

    axios.get(`http://localhost:5090/api/users/check-admin/${session.user.email}`)
      .then(res => {
        if (res.data === true) {
          setIsAdmin(true);
        } else {
          router.push("/");
        }
      })
      .catch(() => router.push("/"))
      .finally(() => setChecking(false));
  }, [session, status, router]);

  if (checking) return <div className="p-8">Loading Admin Access...</div>;
  if (!isAdmin) return null;

  return <>{children}</>;
}
