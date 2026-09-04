import { useQuery } from "@tanstack/react-query";
import React, { createContext, useContext } from "react";
import CustomError from "../components/CustomError";
import Loader from "../components/Loader";
import { apiRequest } from "../lib/queryClient";
import {
  Certificate,
  Educations,
  Jobs,
  PersonalInfo,
  Projects,
  Service,
  SkillCategories,
  SocialLinks,
} from "../types";

export interface PortfolioData {
  personalInfo: PersonalInfo;
  projects: Projects[];
  skills: SkillCategories[];
  experience: Jobs[];
  education: Educations[];
  socialLinks: SocialLinks[];
  services?: Service[];
  certificates?: Certificate[];
}

const PortfolioContext = createContext<PortfolioData | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { data, isPending, error } = useQuery<PortfolioData>({
    queryKey: ["/api/portfolio-data"],
    queryFn: async () => {
      const res = await apiRequest({
        method: "GET",
        url: "/api/portfolio-data",
      });
      return res.json();
    },
  });

  // `isPending` rather than `isLoading`: between retry attempts the query is
  // still pending but not fetching, and `isLoading` goes false there — which
  // would render the children with no data and throw in `usePortfolio`.
  if (isPending) return <Loader />;
  if (error) return <CustomError error={error} />;
  if (!data) return <CustomError error={new Error("No portfolio data was returned.")} />;

  return (
    <PortfolioContext.Provider value={data}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
