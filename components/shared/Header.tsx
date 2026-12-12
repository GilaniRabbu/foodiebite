import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";

const Header = () => (
  <header className="border-b border-crust bg-flour">
    {/* tablecloth edge */}
    <div className="gingham h-2" aria-hidden="true" />
    <DesktopHeader />
    <MobileHeader />
  </header>
);

export default Header;
