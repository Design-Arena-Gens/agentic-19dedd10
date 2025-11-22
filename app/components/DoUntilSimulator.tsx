"use client";

import { useMemo, useState } from "react";

type LoopLog = {
  iteration: number;
  before: number;
  after: number;
  conditionMet: boolean;
};

const MAX_ITERATIONS = 50;

export function DoUntilSimulator() {
  const [startValue, setStartValue] = useState(1);
  const [step, setStep] = useState(2);
  const [target, setTarget] = useState(10);
  const [log, setLog] = useState<LoopLog[]>([]);
  const [terminatedByCondition, setTerminatedByCondition] = useState(false);
  const [iterationOverflow, setIterationOverflow] = useState(false);

  const conditionPreview = useMemo(
    () => `value >= ${target}`,
    [target]
  );

  const runLoop = () => {
    const iterations: LoopLog[] = [];
    let value = startValue;
    let conditionMet = false;

    for (let i = 1; i <= MAX_ITERATIONS; i += 1) {
      const before = value;
      const after = before + step;
      conditionMet = after >= target;

      iterations.push({
        iteration: i,
        before,
        after,
        conditionMet
      });

      value = after;

      if (conditionMet) {
        break;
      }
    }

    setIterationOverflow(!conditionMet && iterations.length >= MAX_ITERATIONS);
    setTerminatedByCondition(conditionMet);
    setLog(iterations);
  };

  return (
    <section className="card simulator" aria-label="محاكي حلقة Do...Until">
      <h2>محاكي الحلقة التكرارية</h2>
      <p>
        يمكنك تغيير المدخلات وتشغيل الحلقة لتلاحظ كيف يتم تنفيذ الكود مرة واحدة
        على الأقل قبل تقييم الشرط <span className="highlight">Until</span>.
      </p>

      <div className="form-grid" role="group" aria-label="مدخلات الحلقة">
        <div className="input-group">
          <label htmlFor="start-value">القيمة الابتدائية</label>
          <input
            id="start-value"
            type="number"
            value={startValue}
            onChange={(event) => setStartValue(Number(event.target.value))}
          />
        </div>

        <div className="input-group">
          <label htmlFor="step-value">التغير في كل دورة</label>
          <input
            id="step-value"
            type="number"
            value={step}
            onChange={(event) => setStep(Number(event.target.value))}
          />
        </div>

        <div className="input-group">
          <label htmlFor="target-value">الشرط النهائي (القيمة المستهدفة)</label>
          <input
            id="target-value"
            type="number"
            value={target}
            onChange={(event) => setTarget(Number(event.target.value))}
          />
        </div>
      </div>

      <button className="run-button" type="button" onClick={runLoop}>
        تشغيل الحلقة
      </button>

      <div className="card">
        <h3>الشرط بعد تنفيذ الكتلة</h3>
        <p>
          يتم تقييم العبارة <code>until ({conditionPreview})</code> بعد تنفيذ
          الأوامر داخل الحلقة في كل مرة.
        </p>
      </div>

      <div className="log" aria-live="polite">
        {log.length === 0 ? (
          <p>اضغط على زر تشغيل الحلقة لمشاهدة النتائج خطوة بخطوة.</p>
        ) : (
          log.map((entry) => (
            <div className="log-entry" key={entry.iteration}>
              <span>
                خطوة {entry.iteration}: {entry.before} ➜ {entry.after}
              </span>
              <span>{entry.conditionMet ? "الشرط تحقق ✓" : "لم يتحقق ✗"}</span>
            </div>
          ))
        )}
      </div>

      {log.length > 0 && (
        <div className="card visual-grid">
          <h3>نتيجة الحلقة</h3>
          <p>
            {iterationOverflow
              ? "تم الوصول إلى الحد الأقصى لعدد التكرارات دون تحقق الشرط."
              : terminatedByCondition
                ? "توقفت الحلقة لأن شرط Until تحقق بعد تنفيذ الأوامر."
                : "انتهت الحلقة دون أن يتحقق الشرط."}
          </p>
        </div>
      )}
    </section>
  );
}
