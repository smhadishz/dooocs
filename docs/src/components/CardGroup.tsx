import React from "react";

type CardGroupProps = {
  cols?: number | string;
  children: React.ReactNode;
};

export const CardGroup = ({ cols = 3, children }: CardGroupProps) => {
  const style = ({ ["--cols" as any]: String(cols) } as unknown) as React.CSSProperties;
  return (
    <div className="card-group" style={style}>
      {React.Children.map(children, (child, index) => (
        <div key={index} className="card">
          {child}
        </div>
      ))}
    </div>
  );
};
