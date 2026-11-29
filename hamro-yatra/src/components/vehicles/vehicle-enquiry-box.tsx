"use client";

import { useState } from "react";
import { CalendarDays, Mail, Phone, Send, MessageCircle } from "lucide-react";
import VehicleBookingModal from "@/components/vehicle-booking/vehicle-booking-modal";

interface VehicleEnquiryBoxProps {
  vehicleName: string;
  vehicleId: string;
  routeName?: string;
}

export default function VehicleEnquiryBox({
  vehicleName,
  vehicleId,
  routeName,
}: VehicleEnquiryBoxProps) {
  const [modal, setModal] = useState<"booking" | "enquiry" | null>(null);

  const displayTarget = routeName ? `${routeName} Scorpio hire` : (vehicleName || "Scorpio hire");
  const whatsappMessage = encodeURIComponent(
    `Hi! I would like to inquire about booking ${displayTarget} with driver.`
  );
  const whatsappLabel = routeName
    ? `Vehicle Route Enquiry: ${routeName}`
    : `Vehicle Enquiry: ${vehicleName || "Vehicle"}`;

  return (
    <div className="flex max-w-2xl flex-wrap gap-2">
      <button
        onClick={() => setModal("booking")}
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1D7447] hover:bg-[#145634] px-4 text-sm font-medium text-white transition-colors cursor-pointer shadow-sm"
      >
        <CalendarDays className="h-4 w-4" />
        Book Vehicle
      </button>
      <button
        onClick={() => setModal("enquiry")}
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1D7447] hover:bg-[#145634] px-4 text-sm font-medium text-white transition-colors cursor-pointer shadow-sm"
      >
        <Send className="h-4 w-4" />
        Make Enquiry
      </button>
      <a
        href={`https://wa.me/9779856006671?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        data-whatsapp-label={whatsappLabel}
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20ba59] px-4 text-sm font-bold text-white transition-all shadow-sm active:scale-95"
      >
        <MessageCircle className="h-4 w-4 fill-white/20" />
        Message on WhatsApp
      </a>
      <a
        href="tel:+9779856006671"
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-50 px-4 text-sm text-gray-700 transition-colors hover:bg-emerald-100 border border-emerald-100"
      >
        <Phone className="h-4 w-4 text-[#1D7447]" />
        +977 9856006671
      </a>
      <a
        href="mailto:hamroyatraadventure@gmail.com"
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-50 px-4 text-sm text-gray-700 transition-colors hover:bg-emerald-100 border border-emerald-100"
      >
        <Mail className="h-4 w-4 text-[#1D7447]" />
        hamroyatraadventure@gmail.com
      </a>

      {modal === "booking" ? (
        <VehicleBookingModal
          mode="booking"
          vehicleName={vehicleName}
          vehicleId={vehicleId}
          onClose={() => setModal(null)}
        />
      ) : null}
      {modal === "enquiry" ? (
        <VehicleBookingModal
          mode="enquiry"
          vehicleName={vehicleName}
          vehicleId={vehicleId}
          onClose={() => setModal(null)}
        />
      ) : null}
    </div>
  );
}