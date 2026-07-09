import type { Achievement, CPPlatform } from "@/types";

export const cpPlatforms: CPPlatform[] = [
  {
    id: "codeforces",
    platform: "Codeforces",
    title: "Expert",
    rating: 1670,
    ratingLabel: "max rating",
    note: "Rank 272 in CF Round 1096 (Div. 3) among 24,000+ participants",
    href: "https://codeforces.com/profile/ketan_k_j",
    color: "#8b7bff",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    title: "Guardian",
    rating: 2153,
    ratingLabel: "max rating",
    distinction: "Top 1.2% globally",
    href: "https://leetcode.com/u/ketan_k_j",
    color: "#3ee0e6",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    title: "4★",
    rating: 1862,
    ratingLabel: "max rating",
    note: "Rank 149 in CodeChef Starters 170 (Div. 2) among 35,000+ participants",
    href: "https://www.codechef.com/users/ketan_k_j",
    color: "#b06cff",
  },
];

export const problemsSolved = {
  count: "1,500+",
  label: "problems solved across Codeforces, LeetCode & CodeChef",
};

export const achievements: Achievement[] = [
  {
    label: "Top 10 / 90 teams",
    detail: "Software hackathon, Cummins College of Engineering, Pune",
  },
];
