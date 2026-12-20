import type { MockupName } from "@/data/portfolio";

const client = "Harbour & Finch Ltd";

function Top({ section }: { section: string }) {
  return (
    <div className="ys-top">
      <span>youSAME</span>
      <span>{section}</span>
    </div>
  );
}

function AddClient() {
  return (
    <div className="ys-screen">
      <Top section="Clients" />
      <div className="ys-body">
        <div className="ys-steps" aria-hidden="true">
          <span data-on="true" />
          <span />
          <span />
        </div>
        <span className="ys-kicker">Step 1 of 3 · Details</span>
        <span className="ys-title">Add client</span>
        {[
          ["Client name", client],
          ["Entity type", "Limited company"],
          ["Year end", "31 March"],
          ["Accountant", "R. Osei"],
        ].map(([k, v]) => (
          <div className="ys-field" key={k}>
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
        <span className="ys-button">Continue to documents</span>
      </div>
    </div>
  );
}

function Documents() {
  const docs: [string, "missing" | "ok"][] = [
    ["VAT return · Q3", "missing"],
    ["Receipts · October", "missing"],
    ["Bank statements", "ok"],
    ["Payroll summary", "ok"],
  ];
  return (
    <div className="ys-screen">
      <Top section={client} />
      <div className="ys-body">
        <span className="ys-kicker">Documents</span>
        <span className="ys-title">2 missing</span>
        <div>
          {docs.map(([name, tone]) => (
            <div className="ys-doc" key={name}>
              <span>{name}</span>
              <span className="ys-badge" data-tone={tone}>
                {tone === "missing" ? "Missing" : "Received"}
              </span>
            </div>
          ))}
        </div>
        <span className="ys-button">Remind client</span>
      </div>
    </div>
  );
}

function Reminder() {
  return (
    <div className="ys-screen">
      <Top section={client} />
      <div className="ys-body">
        <span className="ys-kicker">Reminder</span>
        <span className="ys-title">Request missing documents</span>
        <div className="ys-field">
          <span>Documents</span>
          <span>VAT return · Q3, Receipts · Oct</span>
        </div>
        <div className="ys-field">
          <span>Send on</span>
          <span>Mon 4 Nov</span>
        </div>
        <div className="ys-field">
          <span>Repeat</span>
          <span>Weekly until received</span>
        </div>
        <div className="ys-confirm">
          <span className="ys-badge" data-tone="set" style={{ alignSelf: "flex-start" }}>
            Reminder set
          </span>
          <span>Next reminder Mon 4 Nov</span>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const rows: [string, string, string, "missing" | "ok" | "set"][] = [
    [client, "VAT return · 7 Nov", "2 missing", "set"],
    ["Northgate Studio", "Payroll · 19 Nov", "All received", "ok"],
    ["Ostrava Foods", "Year end · 30 Nov", "1 missing", "missing"],
    ["Pell & Daughters", "Confirmation · 2 Dec", "All received", "ok"],
    ["Wren Lettings", "Self assessment · 31 Jan", "3 missing", "missing"],
  ];
  const label = { missing: "Not reminded", ok: "Up to date", set: "Reminder set" };
  return (
    <div className="ys-dash">
      <div className="ys-side">
        <strong>youSAME</strong>
        <span data-on="true">Clients</span>
        <span>Deadlines</span>
        <span>Documents</span>
        <span>Archive</span>
      </div>
      <div className="ys-main">
        <span className="ys-kicker" style={{ fontSize: "0.9cqi" }}>
          Practice overview
        </span>
        <h3>Due next</h3>
        <table className="ys-table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Next deadline</th>
              <th>Documents</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, due, docs, tone]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{due}</td>
                <td>{docs}</td>
                <td>
                  <span className="ys-badge" data-tone={tone}>
                    {label[tone]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Mockup({ name, label }: { name: MockupName; label: string }) {
  const content = {
    "yousame-trio": (
      <div className="ys-trio">
        <AddClient />
        <Documents />
        <Reminder />
      </div>
    ),
    "yousame-dashboard": <Dashboard />,
    "yousame-add": <AddClient />,
    "yousame-documents": <Documents />,
    "yousame-reminder": <Reminder />,
  }[name];
  return (
    <div role="img" aria-label={label} style={{ height: "100%" }}>
      <div aria-hidden="true" style={{ height: "100%" }}>
        {content}
      </div>
    </div>
  );
}
