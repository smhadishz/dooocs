import React from "react";

type Tag = { name: string; link?: string; additionalClass?: string };

const Tags: React.FC<{ tags: Tag[] }> = ({ tags }) => {
  return (
    <div className="flex gap-2 mb-4">
      {tags.map((t, i) => (
        <a key={i} href={t.link || "#"} className={`px-2 py-1 text-xs rounded ${t.additionalClass || "bg-muted text-muted-foreground"}`}>
          {t.name}
        </a>
      ))}
    </div>
  );
};

export default Tags;
