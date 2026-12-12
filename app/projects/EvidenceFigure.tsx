import Image from "next/image";
import type { EvidenceVisual } from "./evidence";

export default function EvidenceFigure({ visual }: { visual: EvidenceVisual }) {
  const { equivalent } = visual;

  return (
    <>
      <h3 className="visual-evidence-heading">{visual.heading}</h3>
      {visual.filename && (
        <figure className="visual-evidence surface">
          <Image
            src={`/projects/evidence/${visual.filename}`}
            width={visual.width}
            height={visual.height}
            alt={visual.alt}
          />
          <figcaption>
            <span className="status status-training">{visual.label}</span>
            <p>{visual.caption}</p>
          </figcaption>
        </figure>
      )}
      {equivalent.kind === "table" ? (
        <div className="visual-equivalent">
          <table className="evidence-table">
            <caption>{equivalent.title}</caption>
            <thead>
              <tr>{equivalent.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr>
            </thead>
            <tbody>
              {equivalent.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, index) => <td key={equivalent.columns[index + 1]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="evidence-note">{equivalent.note}</p>
        </div>
      ) : (
        <dl className="case-evidence visual-equivalent" aria-label={visual.filename ? "Figure description" : visual.heading}>
          {equivalent.items.map(item => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
