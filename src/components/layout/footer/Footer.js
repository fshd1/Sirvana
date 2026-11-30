import Container from "../../ui/Container";

import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterSocials from "./FooterSocials";

function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-surface lg:mt-16">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterBrand />
          </div>

          <FooterLinks />

          <FooterSocials />
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-5 text-center text-xs text-muted md:flex-row">
          <p>© ۲۰۲۶ سیروانا — تمامی حقوق محفوظ است.</p>

          <p>ساخته شده برای جامعه Dota 2 ایران</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
