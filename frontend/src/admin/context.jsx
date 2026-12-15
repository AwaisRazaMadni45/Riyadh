import { createContext, useContext } from 'react';

export const AdminContext = createContext(null);

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used inside the admin panel');
  return context;
}

export const categoryName = (categories, id, lang) => {
  const found = categories.find((category) => category.id === id);
  return found ? found.title[lang] : id;
};
