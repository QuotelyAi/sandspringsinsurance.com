import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Get a Free Quote',
  description: 'Get a free home or auto insurance quote in Sand Springs, OK. Compare rates from multiple carriers and save.',
};

export default function QuotePage() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Get Your Free Quote</h1>
          <p className="text-xl text-gray-600">
            Fill out the form below to get started with your free home or auto insurance quote.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 md:p-8">
          {/* JotForm Embed */}
          <iframe
            id="JotFormIFrame-242546337686164"
            title="Insurance Quote Form"
            src="https://form.jotform.com/242546337686164"
            style={{
              minWidth: '100%',
              maxWidth: '100%',
              height: '539px',
              border: 'none',
            }}
            scrolling="no"
            allow="geolocation; microphone; camera; fullscreen"
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if (typeof window !== 'undefined') {
                  var ifr = document.getElementById("JotFormIFrame-242546337686164");
                  if (ifr) {
                    var src = ifr.src;
                    var iframeParams = [];
                    if (window.location.href && window.location.href.indexOf("?") > -1) {
                      iframeParams = iframeParams.concat(window.location.href.substr(window.location.href.indexOf("?") + 1).split('&'));
                    }
                    if (iframeParams.length) ifr.src = src + (src.indexOf("?") > -1 ? "&" : "?") + iframeParams.join("&");
                  }
                  window.handleIFrameMessage = function(e) {
                    if (typeof e.data === 'object') { return; }
                    var args = e.data.split(":");
                    var iframe;
                    if (args.length > 2) { iframe = document.getElementById("JotFormIFrame-" + args[(args.length - 1)]); } else { iframe = document.getElementById("JotFormIFrame"); }
                    if (!iframe) { return; }
                    switch (args[0]) {
                      case "scrollIntoView":
                        iframe.scrollIntoView();
                        break;
                      case "setHeight":
                        iframe.style.height = args[1] + "px";
                        if (!isNaN(args[1]) && parseInt(iframe.style.minHeight) > parseInt(args[1])) {
                          iframe.style.minHeight = args[1] + "px";
                        }
                        break;
                      case "reloadPage":
                        window.location.reload();
                        break;
                      case "loadScript":
                        if( !window.isPermitted(e.origin, ['jotform.com', 'jotform.pro']) ) { break; }
                        var src2 = args[1];
                        if (args.length > 3) { src2 = args[1] + ':' + args[2]; }
                        var script = document.createElement('script');
                        script.src = src2;
                        script.type = 'text/javascript';
                        document.body.appendChild(script);
                        break;
                      case "exitFullscreen":
                        if (window.document.exitFullscreen) window.document.exitFullscreen();
                        else if (window.document.mozCancelFullScreen) window.document.mozCancelFullScreen();
                        else if (window.document.webkitExitFullscreen) window.document.webkitExitFullscreen();
                        else if (window.document.msExitFullscreen) window.document.msExitFullscreen();
                        break;
                    }
                    var isJotForm = (e.origin.indexOf("jotform") > -1) ? true : false;
                    if(isJotForm && "contentWindow" in iframe && "postMessage" in iframe.contentWindow) {
                      var urls = {"docurl":encodeURIComponent(document.URL),"referrer":encodeURIComponent(document.referrer)};
                      iframe.contentWindow.postMessage(JSON.stringify({"type":"urls","value":urls}), "*");
                    }
                  };
                  window.isPermitted = function(originUrl, whitelisted_domains) {
                    var dominated = false;
                    for(var i = 0; i < whitelisted_domains.length; i++) {
                      var domain = whitelisted_domains[i];
                      if (originUrl.indexOf(domain) > -1) { dominated = true; break; }
                    }
                    return dominated;
                  };
                  if (window.addEventListener) {
                    window.addEventListener("message", handleIFrameMessage, false);
                  } else if (window.attachEvent) {
                    window.attachEvent("onmessage", handleIFrameMessage);
                  }
                }
              `,
            }}
          />
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-2">Prefer to talk to someone?</p>
          <p className="text-2xl font-bold text-gold-600">
            <a href={agencyConfig.phoneHref}>{agencyConfig.phone}</a>
          </p>
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
          <Link href="/" className="text-gold-600 hover:text-gold-700">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
