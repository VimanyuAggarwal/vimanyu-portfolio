"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  User,
  Briefcase,
  PenLine,
  Leaf,
  Clock,
  MapPin,
  Camera,
  Mail,
  ExternalLink,
  Sun,
} from "lucide-react";

const pages = [
  { label: "Home", href: "/", icon: Sun },
  { label: "About", href: "/about", icon: User },
  { label: "Work", href: "/work", icon: Briefcase },
  { label: "Writing", href: "/writing", icon: PenLine },
  { label: "Garden", href: "/garden", icon: Leaf },
  { label: "Now", href: "/now", icon: Clock },
  { label: "Trips", href: "/trips", icon: MapPin },
  { label: "Photos", href: "/photos", icon: Camera },
  { label: "Contact", href: "/contact", icon: Mail },
];

const work = [
  { label: "Chargebee Checkout", href: "/work/chargebee-checkout" },
  { label: "Premium Support", href: "/work/chargebee-premium-support" },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const run = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText("hello@vimanyuaggarwal.com");
    setOpen(false);
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Where would you like to go?" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Pages">
          {pages.map((page) => (
            <CommandItem key={page.href} onSelect={() => run(page.href)}>
              <page.icon className="mr-2 h-4 w-4 opacity-50" />
              {page.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Work">
          {work.map((item) => (
            <CommandItem key={item.href} onSelect={() => run(item.href)}>
              <Briefcase className="mr-2 h-4 w-4 opacity-50" />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem onSelect={copyEmail}>
            <Mail className="mr-2 h-4 w-4 opacity-50" />
            Copy email address
          </CommandItem>
          <CommandItem
            onSelect={() => {
              window.open("https://www.linkedin.com/in/vimanyu-aggarwal", "_blank");
              setOpen(false);
            }}
          >
            <ExternalLink className="mr-2 h-4 w-4 opacity-50" />
            LinkedIn profile
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
