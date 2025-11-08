"use client";

import Link from "next/link";
import { useState } from "react";

interface Character {
  id: string;
  name: string;
  nameAr: string;
  rarity: string;
  roleAr: string;
  image: string;
}

export default function CharacterCard({ character }: { character: Character }) {
  const [imageSrc, setImageSrc] = useState(character.image);

  return (
    <Link
      href={`/character/${character.id}`}
      className={`character-card rarity-${character.rarity} rounded-2xl p-6 border-4 shadow-xl cursor-pointer`}
    >
      <div className="flex flex-col items-center">
        {/* Character Image */}
        <div className="w-32 h-32 mb-4 relative">
          <img
            src={imageSrc}
            alt={character.nameAr}
            className="w-full h-full object-contain drop-shadow-2xl"
            onError={() => {
              setImageSrc(
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%23999'%3E%3F%3C/text%3E%3C/svg%3E"
              );
            }}
          />
        </div>

        {/* Character Info */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          {character.nameAr}
        </h2>
        <p className="text-sm text-gray-600 mb-2 text-center">
          {character.name}
        </p>

        {/* Role Badge */}
        <span className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold mb-2">
          {character.roleAr}
        </span>

        {/* Rarity Badge */}
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
            character.rarity === "common"
              ? "bg-gray-600 text-white"
              : character.rarity === "rare"
              ? "bg-blue-600 text-white"
              : "bg-purple-600 text-white"
          }`}
        >
          {character.rarity === "common"
            ? "عادي"
            : character.rarity === "rare"
            ? "نادر"
            : "أسطوري"}
        </span>
      </div>
    </Link>
  );
}
