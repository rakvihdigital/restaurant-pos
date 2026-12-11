"use client";

import React from "react";
import { useParams } from "next/navigation";
import { QrTableOrderingView } from "@/components/qr/QrTableOrderingView";

export default function TableQrOrderPage() {
  const params = useParams<{ tableId: string }>();
  const tableId = typeof params?.tableId === "string" ? decodeURIComponent(params.tableId) : undefined;
  return <QrTableOrderingView initialTableId={tableId} />;
}
