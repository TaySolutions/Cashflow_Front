import { atom } from "recoil";
export const userErpAtom = atom({
  key: "userErpAtom", // unique ID (with respect to other atoms/selectors)
  default: null, // default value (aka initial value)
});
