export default function Footer() {
  return (
    <>
      <div className="footer-tricolor" />
      <footer className="gov-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>Entrepreneur AI Platform</h4>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                An AI-powered digital platform by the Ministry of MSME, Government of India,
                to support entrepreneurs with personalized guidance, learning, funding access,
                and business growth tools.
              </p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#capabilities">Platform Capabilities</a></li>
                <li><a href="#dashboards">Dashboards</a></li>
                <li><a href="#">Schemes & Subsidies</a></li>
                <li><a href="#">Training Programmes</a></li>
                <li><a href="#">Help & Support</a></li>
              </ul>
            </div>
            <div>
              <h4>Resources</h4>
              <ul>
                <li><a href="#">User Manual</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
                <li><a href="#">RTI</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href="#">helpdesk-msme@gov.in</a></li>
                <li><a href="#">1800-180-6763 (Toll Free)</a></li>
                <li><a href="#">Udyam Registration Portal</a></li>
                <li><a href="#">Digital India</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Ministry of MSME, Government of India. All rights reserved.</span>
            <span>Last updated: 10 July 2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
