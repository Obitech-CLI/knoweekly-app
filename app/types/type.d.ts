import { type, ReactNode, SetStateAction } from "react";

export type childrenNode = {
  children: ReactNode;
};

export type SuccessModalType = {
  successMsg: string;
  setSuccessMsg: React.Dispatch<SetStateAction<string>>;
};

export type ErrorModalType = {
  errorMsg: string;
  setErrorMsg: React.Dispatch<SetStateAction<string>>;
};

export type storyType = {
  id: number;
  headline: string;
  what_happened: string;
  context: string;
  why_it_matters: string;
  what_next: string;
  who_is_affected: string[];
  source: string;
  source_url: string;
  image: string;
};
