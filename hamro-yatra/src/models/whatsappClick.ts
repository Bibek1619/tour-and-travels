import mongoose, { Schema, type Document } from "mongoose";

export interface IWhatsappClick extends Document {
  page: string;
  label?: string;
  href?: string;
  phoneNumber: string;
  userAgent?: string;
  referrer?: string;
  createdAt: Date;
  updatedAt: Date;
}

const WhatsappClickSchema = new Schema<IWhatsappClick>(
  {
    page: { type: String, default: "/" },
    label: { type: String, default: "WhatsApp Link" },
    href: { type: String, default: "https://wa.me/9779856006671" },
    phoneNumber: { type: String, default: "9856006671" },
    userAgent: { type: String, default: "" },
    referrer: { type: String, default: "" },
  },
  { timestamps: true }
);

// Optimize indexes for dashboard queries
WhatsappClickSchema.index({ createdAt: -1 });
WhatsappClickSchema.index({ page: 1, createdAt: -1 });

export const WhatsappClick =
  mongoose.models.WhatsappClick ||
  mongoose.model<IWhatsappClick>("WhatsappClick", WhatsappClickSchema);
