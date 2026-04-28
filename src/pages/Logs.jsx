import LiveFeedCard from "../components/card/LiveFeedCard";

export default function Logs() {
  return (
    <>
      <div className="pageTitle">
        <div className="h1">Logs</div>
        <div className="sub">Live TCP RX stream</div>
      </div>

      <div className="grid">
        <div className="span-12">
          <LiveFeedCard />
        </div>
      </div>
    </>
  );
}
