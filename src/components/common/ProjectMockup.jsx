export default function ProjectMockup({ kind }) {
  if (kind === "skoolnet") {
    return (
      <div className="p-mock" aria-hidden="true">
        <div className="p-mock-row">
          <div className="p-mock-kpi">
            <strong>1,240</strong>
            <small>Students</small>
          </div>
          <div className="p-mock-kpi">
            <strong>48</strong>
            <small>Campaigns</small>
          </div>
          <div className="p-mock-kpi">
            <strong>94%</strong>
            <small>Active</small>
          </div>
        </div>
        <div className="p-mock-bars">
          <span style={{ height: "40%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "54%" }} />
          <span style={{ height: "88%" }} />
          <span style={{ height: "72%" }} />
          <span style={{ height: "94%" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="p-mock-store" aria-hidden="true">
      <div>
        <h4>
          Traditional
          <br />
          Thekua &amp; Achar
        </h4>
        <p>Leaflet store locator &amp; online ordering</p>
      </div>
      <div className="p-mock-map">
        <div className="p-pin" />
      </div>
    </div>
  );
}
