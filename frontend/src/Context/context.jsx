import { createContext, useContext, useState } from "react";

const Context = createContext();

function ContextProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  return (
    <Context.Provider
      value={{
        isModalOpen,
        setIsModalOpen,
        editId,
        setEditId,
        showDeleteModal,
        setShowDeleteModal,
      }}
    >
      {children}
    </Context.Provider>
  );
}

function useProvider() {
  const context = useContext(Context);

  if (!context) {
    throw new Error("useProvider must be used inside ContextProvider");
  }

  return context;
}

export { ContextProvider, useProvider };
