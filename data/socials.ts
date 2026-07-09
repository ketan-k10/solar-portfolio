import { Github, Linkedin, Mail, Code2, Trophy, Terminal } from "lucide-react";
import type { SocialLink } from "@/types";

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ketan-k10", handle: "@ketan-k10", icon: Github },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/ketan-joshi-b4151a28a",
    handle: "ketan-joshi",
    icon: Linkedin,
  },
  { id: "leetcode", label: "LeetCode", href: "https://leetcode.com/u/ketan_k_j", handle: "ketan_k_j", icon: Code2 },
  {
    id: "codeforces",
    label: "Codeforces",
    href: "https://codeforces.com/profile/ketan_k_j",
    handle: "ketan_k_j",
    icon: Trophy,
  },
  {
    id: "codechef",
    label: "CodeChef",
    href: "https://www.codechef.com/users/ketan_k_j",
    handle: "ketan_k_j",
    icon: Terminal,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:professional.ketankj@gmail.com",
    handle: "professional.ketankj@gmail.com",
    icon: Mail,
  },
];

export const socialById = (id: string) => socials.find((s) => s.id === id);
