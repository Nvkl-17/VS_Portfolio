import Panel from "../components/Panel.jsx";
import CertList from "../components/CertList.jsx";
import { CERT } from "../data.js";

export default function Certificates() {
  return (
    <Panel title="Certificates" icon="🏅"><CertList items={CERT} columns /></Panel>
  );
}
