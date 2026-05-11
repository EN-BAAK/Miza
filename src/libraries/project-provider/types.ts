export type ToastMessage = {
    message: string;
    type: ToastMessageType;
    title?: string
};

export type Warning = {
    message: string;
    btn1?: string;
    btn2: string;
    handleBtn2: () => void;
};

export type ToastProps = {
    onClose: () => void;
    toast: ToastMessage
};

export type WarningProps = {
    onClose: () => void,
    warning: Warning
}

export enum ToastMessageType {
    SUCCESS = "SUCCESS",
    FAILED = "FAILED",
    WARNING = "WARNING",
    INFO = "INFO"
}

export type AppContextProps = {
    pushToast: (toastMessage: ToastMessage) => void;
    showWarning: (warning: Warning) => void;
}