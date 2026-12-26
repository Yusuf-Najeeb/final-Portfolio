"use client";

import { Bot } from "lucide-react";

type DigitalTwinLauncherProps = {
  onOpen: () => void;
};

export default function DigitalTwinLauncher({
  onOpen,
}: DigitalTwinLauncherProps) {
  return (
    <button
      className="twin-launcher"
      type="button"
      onClick={onOpen}
      aria-label="Open Najeeb's digital twin"
    >
      <Bot size={20} strokeWidth={1.8} aria-hidden="true" />
      <span>Ask my twin</span>
    </button>
  );
}
