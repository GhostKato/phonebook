import s from "./Footer.module.css";
import ghostLogo from "../../img/logo_dev_2d_transp_dark.png";

const START_YEAR = 2024;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const yearLabel =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;

  return (
    <footer className={s.container}>
      <a
        className={s.authorBadge}
        href="https://www.linkedin.com/in/maksym-osadchenko"
        target="_blank"
        rel="noopener noreferrer">
        <img src={ghostLogo} alt="GhostKato" className={s.authorLogo} />
        <span className={s.authorText}>
          Developed by <strong>GhostKato</strong> &copy; {yearLabel}
        </span>
      </a>
    </footer>
  );
};

export default Footer;
