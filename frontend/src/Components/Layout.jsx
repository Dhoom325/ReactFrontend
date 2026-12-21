import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EnquiryModal from "./EnquiryModal";
import useSiteBehaviour from "../hooks/useSiteBehaviour";

const EnquiryContext = createContext({ openEnquiry: () => {} });

// Pages call this to open the Quick Enquiry pop-up from their own buttons.
export const useEnquiry = () => useContext(EnquiryContext);

// Every page sits inside this: navbar, page content, footer and (optionally) the enquiry pop-up.
// "page" picks the page's own stylesheet, e.g. page="home" -> .page-home
function Layout({ page, title, nav = "public", enquiry = false, children }) {
    const wrapRef = useRef(null);
    const { pathname } = useLocation();
    const [enquiryOpen, setEnquiryOpen] = useState(false);
    const openEnquiry = useCallback(() => setEnquiryOpen(true), []);
    const closeEnquiry = useCallback(() => setEnquiryOpen(false), []);

    useSiteBehaviour(wrapRef, closeEnquiry);

    useEffect(() => {
        document.title = title;
    }, [title]);

    // start every new page at the top
    useEffect(() => {
        if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        setEnquiryOpen(false);
    }, [pathname]);

    return (
        <EnquiryContext.Provider value={{ openEnquiry }}>
            <div className={"univia-page page-" + page} ref={wrapRef}>
                <Navbar nav={nav} />
                {children}
                <Footer />
                {enquiry && <EnquiryModal open={enquiryOpen} onOpen={openEnquiry} onClose={closeEnquiry} />}
            </div>
        </EnquiryContext.Provider>
    );
}

export default Layout;
