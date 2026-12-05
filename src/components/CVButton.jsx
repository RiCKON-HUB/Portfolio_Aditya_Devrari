import { personal } from "../data/portfolioData.js";
import { asset } from "./utils.js";
import Icon from "./Icon.jsx";

export default function CVButton({ className = "btn btn-primary", label = "Download CV" }) {
  const { file, available } = personal.cv;
  if (available) {
    return (
      <a className={className} href={asset(file)} download>
        <Icon name="Download" size={16} /> {label}
      </a>
    );
  }
  // Placeholder until the real CV PDF is uploaded
  return (
    <button
      type="button"
      className={className}
      title="CV not uploaded yet"
      onClick={() =>
        alert(`CV placeholder: add your PDF as public/${file} and set cv.available to true in src/data/portfolioData.js.`)
      }
    >
      <Icon name="Download" size={16} /> {label}
    </button>
  );
}
