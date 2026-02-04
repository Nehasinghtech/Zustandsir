import { create } from "zustand";

const useMyStore = create((set) => ({
  data: 1,
  //   update: () => set((dt) => ({ data: data.count + 1 })),
  update: (dt) => set((dt) => ({ data: dt })),
}));

export { useMyStore };
