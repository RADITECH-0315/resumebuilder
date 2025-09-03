import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const uid = () => Math.random().toString(36).slice(2) + Date.now();

const defaultData = {
  basics: { name: "", role: "", email: "", phone: "", location: "", summary: "" },
  links: [{ id: uid(), label: "LinkedIn", url: "" }, { id: uid(), label: "GitHub", url: "" }],
  skills: ["JavaScript", "React"],
  experience: [{ id: uid(), company: "", title: "", start: "", end: "", bullets: [""] }],
  education: [{ id: uid(), school: "", degree: "", start: "", end: "", details: "" }],
  projects: [{ id: uid(), name: "", link: "", tagline: "", bullets: [""] }],
  jobDescription: "",    // <-- used by ATS across pages
};

export const useResume = create(
  persist(
    (set, get) => ({
      data: defaultData,
      setBasics: (patch) =>
        set((s) => ({ data: { ...s.data, basics: { ...s.data.basics, ...patch } } })),
      pushItem: (key, item) => set((s) => ({ data: { ...s.data, [key]: [...s.data[key], item] } })),
      updateItem: (key, idx, patch) =>
        set((s) => {
          const next = [...s.data[key]];
          next[idx] = { ...next[idx], ...patch };
          return { data: { ...s.data, [key]: next } };
        }),
      removeItem: (key, idx) =>
        set((s) => {
          const next = [...s.data[key]];
          next.splice(idx, 1);
          return { data: { ...s.data, [key]: next } };
        }),
      setSkills: (skills) => set((s) => ({ data: { ...s.data, skills } })),
      setJD: (jd) => set((s) => ({ data: { ...s.data, jobDescription: jd } })),
      replaceAll: (payload) => set({ data: payload }),
      reset: () => set({ data: defaultData }),

      exportJSON: () => {
        const blob = new Blob([JSON.stringify(get().data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "resume-data.json"; a.click();
        URL.revokeObjectURL(url);
      },
      importJSONFromFile: async (file) => {
        const text = await file.text();
        const json = JSON.parse(text);
        set({ data: json });
      },
    }),
    { name: "resume-data", storage: createJSONStorage(() => localStorage), partialize: (s) => ({ data: s.data }) }
  )
);
