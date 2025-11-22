import { DoUntilSimulator } from "./components/DoUntilSimulator";

export default function Page() {
  return (
    <div className="container">
      <span className="badge" aria-label="نوع الحلقة">
        حلقة تكرارية • Do...Until
      </span>

      <h1 className="title">
        افعل... حتى
        <br />
        Do...Until Loop
      </h1>

      <p className="subtitle">
        الحلقة <span className="highlight">Do...Until</span> تضمن تنفيذ
        مجموعة الأوامر مرة واحدة على الأقل قبل التحقق من الشرط. إذا لم يتحقق
        الشرط، تستمر الحلقة في التكرار إلى أن يصبح الشرط صحيحًا.
      </p>

      <div className="content-grid">
        <section className="card visual-grid">
          <h2>الفكرة الأساسية</h2>
          <div className="step">
            <div className="step-index">1</div>
            <div>
              يبدأ التنفيذ داخل الكتلة بين <strong>Do</strong> و{" "}
              <strong>Loop</strong> مباشرة دون أي شرط مسبق.
            </div>
          </div>

          <div className="step">
            <div className="step-index">2</div>
            <div>
              بعد تنفيذ الأوامر، يتم تقييم عبارة{" "}
              <strong>Until (شرط)</strong>. إذا لم يتحقق الشرط، تعاد الحلقة.
            </div>
          </div>

          <div className="step">
            <div className="step-index">3</div>
            <div>
              تستمر الدورة حتى يصبح الشرط <strong>صحيحًا</strong>. عند تحقق
              الشرط، تتوقف الحلقة فورًا.
            </div>
          </div>
        </section>

        <section className="card">
          <h2>صيغة شبه برمجية (Pseudo Code)</h2>
          <pre className="code-block">
{`do {
    // أوامر تنفذ مرة واحدة على الأقل
    تنفيذ_المنطق();
} until (الشرط_صحيح);`}
          </pre>
          <p>
            لاحظ أن تقييم الشرط يحدث <strong>بعد</strong> تنفيذ الأوامر، لذلك
            يسمى هذا النوع أحيانًا <span className="highlight">post-test loop</span>.
          </p>
        </section>

        <section className="card">
          <h2>مثال بلغة VB</h2>
          <pre className="code-block">
{`Dim counter As Integer = 1

Do
    Console.WriteLine(counter)
    counter += 1
Loop Until counter > 5`}
          </pre>
          <p>
            سيتم طباعة الأرقام من 1 إلى 5. يتم التوقف عندما يصبح المتغير
            <code>counter</code> أكبر من 5 بعد تنفيذ الأوامر.
          </p>
        </section>

        <DoUntilSimulator />

        <section className="card">
          <h2>مقارنة سريعة</h2>
          <div className="comparison-grid">
            <div className="comparison-card">
              <h3>Do...Until</h3>
              <ul>
                <li>يتم تنفيذ الكتلة دائمًا مرة واحدة.</li>
                <li>يتوقف عندما يصبح الشرط <strong>صحيحًا</strong>.</li>
                <li>مفيد عندما تحتاج للتنفيذ على الأقل مرة واحدة.</li>
              </ul>
            </div>
            <div className="comparison-card">
              <h3>Do...While</h3>
              <ul>
                <li>قد لا يتم التنفيذ أبداً إذا كان الشرط خاطئًا.</li>
                <li>يستمر طالما أن الشرط <strong>صحيح</strong>.</li>
                <li>مفيد للعمليات ذات الشرط المسبق.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="card resources">
          <h2>موارد إضافية</h2>
          <a
            className="resource-link"
            href="https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/statements/do-loop-statement"
            target="_blank"
            rel="noreferrer"
          >
            <span>VB</span>
            وثائق حلقة Do...Loop في Visual Basic
          </a>
          <a
            className="resource-link"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while"
            target="_blank"
            rel="noreferrer"
          >
            <span>JS</span>
            شرح حلقة do...while في JavaScript (مكافئ قريب)
          </a>
        </section>
      </div>
    </div>
  );
}
