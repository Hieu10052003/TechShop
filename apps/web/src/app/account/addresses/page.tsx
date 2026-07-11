"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Plus,
  Edit3,
  Trash2,
  Star,
  Phone,
  User,
  Building2,
  Check,
  X,
} from "lucide-react";
import { Container } from "@/components/shared";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Button } from "@/components/ui/button";

interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  ward: string;
  district: string;
  city: string;
  label: string; // "Nhà riêng" | "Công ty"
  isDefault: boolean;
}

const INITIAL: Address[] = [
  {
    id: "1",
    fullName: "Nguyễn Văn A",
    phone: "0987654321",
    street: "Số 12 Nguyễn Huệ, Tầng 5",
    ward: "Phường Bến Nghé",
    district: "Quận 1",
    city: "TP. Hồ Chí Minh",
    label: "Nhà riêng",
    isDefault: true,
  },
  {
    id: "2",
    fullName: "Nguyễn Văn A",
    phone: "0987654321",
    street: "Tầng 8, Tòa nhà Bitexco Financial Tower",
    ward: "Phường Bến Nghé",
    district: "Quận 1",
    city: "TP. Hồ Chí Minh",
    label: "Công ty",
    isDefault: false,
  },
  {
    id: "3",
    fullName: "Trần Thị B",
    phone: "0912345678",
    street: "Số 25 Lý Tự Trọng",
    ward: "Phường Bến Nghé",
    district: "Quận 1",
    city: "TP. Hồ Chí Minh",
    label: "Nhà riêng",
    isDefault: false,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = React.useState<Address[]>(INITIAL);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [showForm, setShowForm] = React.useState(false);

  const handleDelete = (id: string) => {
    if (confirm("Xoá địa chỉ này?")) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-3">
            <AccountSidebar />
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white border border-zinc-100 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                  Tài khoản
                </p>
                <h1 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 tracking-tight">
                  Sổ địa chỉ
                </h1>
                <p className="text-sm text-zinc-500 mt-1">
                  Quản lý địa chỉ giao hàng của bạn
                </p>
              </div>
              <Button
                onClick={() => setShowForm(true)}
                className="rounded-xl font-bold"
              >
                <Plus className="h-4 w-4 mr-2" />
                Thêm địa chỉ
              </Button>
            </div>

            {/* Address list */}
            {addresses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <MapPin className="h-7 w-7 text-zinc-400" />
                </div>
                <p className="text-base font-bold text-zinc-900 mb-1">
                  Chưa có địa chỉ nào
                </p>
                <Button
                  onClick={() => setShowForm(true)}
                  className="mt-4 rounded-xl"
                >
                  Thêm địa chỉ đầu tiên
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {addresses.map((addr, i) => (
                  <motion.div
                    key={addr.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl bg-white border border-zinc-100 p-5 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            addr.label === "Công ty"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {addr.label === "Công ty" ? (
                            <Building2 className="h-3 w-3" />
                          ) : (
                            <MapPin className="h-3 w-3" />
                          )}
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            Mặc định
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5 mb-4">
                      <p className="text-sm font-bold text-zinc-900 flex items-center gap-2">
                        <User className="h-3.5 w-3.5 text-zinc-400" />
                        {addr.fullName}
                      </p>
                      <p className="text-sm text-zinc-600 flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-zinc-400" />
                        {addr.phone}
                      </p>
                      <p className="text-sm text-zinc-600 leading-relaxed">
                        {addr.street}, {addr.ward}, {addr.district}, {addr.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-100">
                      {!addr.isDefault && (
                        <button
                          onClick={() => handleSetDefault(addr.id)}
                          className="text-xs font-semibold text-zinc-500 hover:text-primary"
                        >
                          Đặt mặc định
                        </button>
                      )}
                      <div className="ml-auto flex items-center gap-1">
                        <button
                          onClick={() => setEditingId(addr.id)}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-zinc-100"
                          aria-label="Sửa"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(addr.id)}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-red-50 text-red-500"
                          aria-label="Xoá"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Add/Edit form modal */}
      <AnimatePresence>
        {showForm && (
          <AddressFormModal
            onClose={() => {
              setShowForm(false);
              setEditingId(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AddressFormModal({ onClose }: { onClose: () => void }) {
  const [label, setLabel] = React.useState<"Nhà riêng" | "Công ty">("Nhà riêng");

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-lg bg-white rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-zinc-100 p-4 flex items-center justify-between">
          <h3 className="text-base font-black">Thêm địa chỉ mới</h3>
          <button
            onClick={onClose}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg hover:bg-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form
          className="p-5 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
              Loại địa chỉ
            </label>
            <div className="flex gap-2">
              {(["Nhà riêng", "Công ty"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLabel(l)}
                  className={`flex-1 h-10 rounded-xl text-sm font-bold transition-colors ${
                    label === l
                      ? "bg-primary text-primary-foreground"
                      : "bg-zinc-100 text-zinc-700"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormInput label="Họ tên" placeholder="Nguyễn Văn A" />
            <FormInput label="Số điện thoại" placeholder="0987654321" />
          </div>
          <FormInput label="Địa chỉ" placeholder="Số nhà, tên đường" />
          <div className="grid grid-cols-2 gap-3">
            <FormInput label="Phường/Xã" placeholder="Phường Bến Nghé" />
            <FormInput label="Quận/Huyện" placeholder="Quận 1" />
          </div>
          <FormInput label="Tỉnh/Thành phố" placeholder="TP. Hồ Chí Minh" />
          <label className="flex items-center gap-2 cursor-pointer pt-2">
            <input type="checkbox" className="peer sr-only" />
            <span className="inline-block w-4 h-4 rounded border-2 border-zinc-300 peer-checked:bg-primary peer-checked:border-primary" />
            <span className="text-sm text-zinc-700">Đặt làm địa chỉ mặc định</span>
          </label>

          <div className="flex gap-2 pt-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-xl"
            >
              Huỷ
            </Button>
            <Button type="submit" className="flex-1 rounded-xl">
              <Check className="h-4 w-4 mr-2" />
              Lưu
            </Button>
          </div>
        </form>
      </motion.div>
    </>
  );
}

function FormInput({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full h-10 px-3 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
      />
    </div>
  );
}