"use client";

import { useState } from "react";

export type BookingModalState = {
  open: boolean;
  mentor?: {
    name: string;
    avatar: string;
    title: string;
  };
};

export function useBookingModal() {
  const [state, setState] = useState<BookingModalState>({
    open: false,
  });

  function openModal(mentor: BookingModalState["mentor"]) {
    setState({ open: true, mentor });
  }

  function closeModal() {
    setState({ open: false });
  }

  return { state, openModal, closeModal };
}