import type { ReactNode } from "react";

interface CardProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  onClick?: () => void;
  children?: ReactNode;
}

export function Card({ title, subtitle, imageUrl, onClick, children }: CardProps) {
  return (
    <div
      className="card"
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) onClick();
      }}
    >
      {imageUrl && <img className="card-image" src={imageUrl} alt={title} />}
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
