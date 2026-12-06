"use client";
import { useParams } from "next/navigation";
import ManagementPage from "../ManagementPage";

const allowed = ["products","orders","customers","inventory","coupons","payments","reviews","reports","notification","bill-settings"];

export default function DynamicAdminSection() {
  const params = useParams();
  const section = params.section;
  if (!allowed.includes(section)) {
    return <main style={{padding:40}}>Admin section not found.</main>;
  }
  return <ManagementPage module={section} />;
}
