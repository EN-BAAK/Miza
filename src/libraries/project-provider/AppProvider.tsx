"use client";

import React, { createContext, useContext, useState } from "react";
import { AppContextProps } from "./types";
import Warning from "./Warning";
import { ToastMessage, Warning as WarningType } from "./types";
import Toast from "./Toast";
import { View } from "react-native";
import framework from "../../styles/framework";
import { CommonParentProps } from "../../types/global";

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider = ({ children }: CommonParentProps): React.JSX.Element => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [warning, setWarning] = useState<WarningType | undefined>(undefined);

  const pushToast = (toastMessage: ToastMessage) => {
    setToasts((prev) => [...prev, toastMessage]);
  };

  const removeToast = (index: number) => {
    setToasts((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <AppContext.Provider
      value={{
        pushToast,
        showWarning: (warningProps) => setWarning(warningProps),
      }}
    >
      <View style={[framework.w100, framework.gap3, framework.absolute, framework.indexPopup, { left: 15, top: 80 }]}>
        {toasts.map((toast, i) => (
          <Toast
            key={i}
            toast={toast}
            onClose={() => removeToast(i)}
          />
        ))}
      </View>

      {warning && (
        <Warning
          onClose={() => setWarning(undefined)}
          warning={warning}
        />
      )}

      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const CONTEXT = useContext(AppContext);
  return CONTEXT as AppContextProps;
};

export default AppProvider;
