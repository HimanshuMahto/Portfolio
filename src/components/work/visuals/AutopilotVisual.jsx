// A confirmed finding as API Autopilot reports it. The example is the real
// cross-user bug its demo shop API surfaces (see api-autopilot.vercel.app).
const PIPELINE = ['spec', 'plan', 'policy', 'execute', 'oracles', 'confirm'];

const STEPS = [
  { actor: 'alice', method: 'POST', path: '/orders',      status: 201 },
  { actor: 'bob',   method: 'GET',  path: '/orders/{id}', status: 200, bad: true },
];

const AutopilotVisual = () => (
  <div className="viz viz--autopilot">
    <ol className="viz__pipeline" aria-label="How a run works">
      {PIPELINE.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>

    <div className="viz__panel viz__finding" aria-label="Example confirmed finding">
      <div className="viz__badges">
        <span className="viz__badge viz__badge--high">high</span>
        <span className="viz__badge viz__badge--ok">confirmed 2/2</span>
      </div>
      <p className="viz__finding-title">One customer can open another customer’s order</p>

      <ul className="viz__steps">
        {STEPS.map(({ actor, method, path, status, bad }) => (
          <li key={actor} className="viz__step">
            <span className="viz__actor">{actor}</span>
            <span className="viz__req">
              <b>{method}</b> {path}
            </span>
            <span className={`viz__status${bad ? ' viz__status--bad' : ''}`}>{status}</span>
          </li>
        ))}
      </ul>

      <p className="viz__note">Bob should have been told the order doesn’t exist. He got all of it.</p>
      <div className="viz__finding-foot">
        <span className="viz__oracle">auth_differential</span>
        <span>saved → <b>autopilot replay</b></span>
      </div>
    </div>
  </div>
);

export default AutopilotVisual;
