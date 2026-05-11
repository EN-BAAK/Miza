import { ToastMessageType } from "./types";

export const toastConfig: Record<ToastMessageType, any> = {
    SUCCESS: {
        icon: "check-circle",
        iconColor: "#16A34A",
        titleText: "Success",
        titleColor: "#15803D",
        messageColor: "#166534",
    },
    FAILED: {
        icon: "close-circle",
        iconColor: "#DC2626",
        titleText: "Error",
        titleColor: "#B91C1C",
        messageColor: "#7F1D1D",
    },
    WARNING: {
        icon: "alert-circle",
        iconColor: "#D97706",
        titleText: "Warning",
        titleColor: "#B45309",
        messageColor: "#92400E",
    },
    INFO: {
        icon: "information",
        iconColor: "#2563EB",
        titleText: "Info",
        titleColor: "#1D4ED8",
        messageColor: "#1E40AF",
    },
};