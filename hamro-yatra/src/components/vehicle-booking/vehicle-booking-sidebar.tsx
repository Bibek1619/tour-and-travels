"use client";

import { useState } from "react";
import { Phone, Mail, CalendarDays, Send, MessageCircle } from "lucide-react";
import VehicleBookingModal from "@/components/vehicle-booking/vehicle-booking-modal";

interface VehicleBookingSidebarProps {
  vehicleName: string;
  vehicleId: string;
}

export default function VehicleBookingSidebar({
  vehicleName,
  vehicleId,
}: VehicleBookingSidebarProps) {
  const [modal, setModal] = useState<"booking" | "enquiry" | null>(null);

  const whatsappMessage = encodeURIComponent(
    `Hi! I would like to inquire about booking ${vehicleName || "a vehicle"} with driver.`
  );
  const whatsappLabel = `Vehicle Booking Sidebar: ${vehicleName || "Vehicle"}`;

  return (
    <aside className="lg:sticky lg:top-24">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
            Available for Booking
          </span>
        </div>

        <div className="p-5 space-y-2.5">
          <button
            onClick={() => setModal("booking")}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1D7447] hover:bg-[#145634] text-white text-sm font-medium py-2.5 rounded-lg transition-colors cursor-pointer shadow-md shadow-[#1D7447]/15"
          >
            <CalendarDays className="w-4 h-4" />
            Book Vehicle
          </button>
          <button
            onClick={() => setModal("enquiry")}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-[#1D7447] text-sm font-medium py-2.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Make Enquiry
          </button>
          <a
            href={`https://wa.me/9779856006671?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-label={whatsappLabel}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold py-2.5 rounded-lg transition-all shadow-md shadow-green-600/20 active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            Message on WhatsApp
          </a>

          <div className="space-y-2.5 text-sm pt-3 border-t border-gray-100">
            <a
              href="tel:+9779856006671"
              className="flex items-center gap-2 text-gray-600 hover:text-[#1D7447] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1D7447] shrink-0" />
              +977 9856006671
            </a>
            <a
              href="mailto:hamroyatraadventure@gmail.com"
              className="flex items-center gap-2 text-gray-600 hover:text-[#1D7447] transition-colors truncate"
            >
              <Mail className="w-4 h-4 text-[#1D7447] shrink-0" />
              <span className="truncate">hamroyatraadventure@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {modal === "booking" && (
        <VehicleBookingModal
          mode="booking"
          vehicleName={vehicleName}
          vehicleId={vehicleId}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "enquiry" && (
        <VehicleBookingModal
          mode="enquiry"
          vehicleName={vehicleName}
          vehicleId={vehicleId}
          onClose={() => setModal(null)}
        />
      )}
    </aside>
  );
}