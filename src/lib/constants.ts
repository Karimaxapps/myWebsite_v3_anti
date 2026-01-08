import { Github, Twitter, Linkedin, Facebook, Mail, LucideIcon } from "lucide-react";

export interface SocialLink {
    href: string;
    icon: LucideIcon;
    label: string;
}

export const socialLinks: SocialLink[] = [
    {
        href: "https://x.com/kareem_lazaar",
        icon: Twitter,
        label: "X"
    },
    {
        href: "https://github.com/Karimaxapps",
        icon: Github,
        label: "GitHub"
    },
    {
        href: "https://www.linkedin.com/in/karimlazaar",
        icon: Linkedin,
        label: "LinkedIn"
    },
    {
        href: "https://facebook.com/karimax",
        icon: Facebook,
        label: "Facebook"
    },
    {
        href: "mailto:contact@karimlazaar.com",
        icon: Mail,
        label: "Email"
    },
];
