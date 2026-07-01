import './FauxOmnitrix.css'

// Lightweight CSS-only Omnitrix for low-power / mobile devices (no WebGL).
export default function FauxOmnitrix() {
  return (
    <div className="faux">
      <div className="faux__omni">
        <span className="faux__notch n1" /><span className="faux__notch n2" />
        <span className="faux__notch n3" /><span className="faux__notch n4" />
        <div className="faux__face">
          <div className="faux__hourglass" />
        </div>
      </div>
    </div>
  )
}
