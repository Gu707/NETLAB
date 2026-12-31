import { useState } from "react";
import type { Activity } from "../../types";

const same = (a: string[], b: string[]) =>
  a.length === b.length && a.every((v, i) => v === b[i]);
const shuffle = (list: string[]) => {
  const r = [...list];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const btn =
  "cursor-pointer rounded-xl bg-accent px-5 py-3 font-bold text-[#171717]";

export function ActivityView({
  activity: a,
  onSolved,
}: {
  activity: Activity;
  onSolved: () => void;
}) {
  const [choice, setChoice] = useState("");
  const [options] = useState(() =>
    a.kind !== "choice"
      ? []
      : a.label === "Verdadeiro ou falso"
        ? a.options
        : shuffle(a.options),
  );
  const [matches, setMatches] = useState<string[]>([]);
  // começa fora de ordem (rotação)
  const [order, setOrder] = useState(
    a.kind === "order" ? [...a.items.slice(1), a.items[0]] : [],
  );
  const [result, setResult] = useState<"ok" | "no">();

  const change = (fn: () => void) => {
    fn();
    setResult(undefined);
  };
  const check = () => {
    const ok =
      a.kind === "choice"
        ? choice === a.answer
        : a.kind === "order"
          ? same(order, a.items)
          : a.pairs.every(([, right], i) => matches[i] === right);
    setResult(ok ? "ok" : "no");
    if (ok) onSolved();
  };
  const up = (i: number) =>
    change(() =>
      setOrder(
        order.map((v, j) =>
          j === i - 1 ? order[i] : j === i ? order[i - 1] : v,
        ),
      ),
    );

  return (
    <div className="space-y-3">
      <fieldset disabled={result === "ok"} className="space-y-2">
        <legend className="mb-3 text-lg font-bold">
          <span className="block text-sm font-normal text-muted">
            {a.kind === "choice"
              ? a.label
              : a.kind === "match"
                ? "Associação"
                : "Ordenação"}
          </span>
          {a.question}
        </legend>
        {a.kind === "choice" &&
          options.map((o) => (
            <label
              key={o}
              className="flex cursor-pointer gap-3 rounded-xl border border-line p-3"
            >
              <input
                type="radio"
                name={a.id}
                checked={choice === o}
                onChange={() => change(() => setChoice(o))}
              />
              {o}
            </label>
          ))}
        {a.kind === "match" &&
          a.pairs.map(([left], i) => (
            <label
              key={left}
              className="grid gap-1 sm:grid-cols-2 sm:items-center"
            >
              <span className="font-semibold">{left}</span>
              <select
                value={matches[i] ?? ""}
                className="rounded-xl border border-line bg-surface p-3"
                onChange={(e) =>
                  change(() =>
                    setMatches(
                      a.pairs.map((_, j) =>
                        j === i ? e.target.value : matches[j],
                      ),
                    ),
                  )
                }
              >
                <option value="">Escolha…</option>
                {a.pairs
                  .map(([, r]) => r)
                  .sort()
                  .map((r) => (
                    <option key={r}>{r}</option>
                  ))}
              </select>
            </label>
          ))}
        {a.kind === "order" &&
          order.map((item, i) => (
            <div
              key={item}
              className="flex min-h-14 items-center justify-between rounded-xl border border-line px-3"
            >
              <span>
                {i + 1}. {item}
              </span>
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => up(i)}
                  aria-label={`Subir ${item}`}
                  className="size-11 cursor-pointer"
                >
                  ↑
                </button>
              )}
            </div>
          ))}
      </fieldset>
      <div role="status">
        {result === "ok" && (
          <p className="font-bold">✓ Resposta correta. {a.explanation}</p>
        )}
        {result === "no" && (
          <p>
            ✗ Resposta incorreta. {a.hint ?? "Releia a explicação e o exemplo."}{" "}
            Tente novamente.
          </p>
        )}
      </div>
      {result !== "ok" && (
        <button type="button" onClick={check} className={btn}>
          Verificar
        </button>
      )}
    </div>
  );
}
