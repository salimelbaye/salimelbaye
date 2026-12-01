import Image from 'next/image';
import { Bot, Check, LayoutGrid, ShieldCheck, Smartphone, Store } from 'lucide-react';
import { apps } from '@/lib/site';

const PIPELINE = ['Design', 'AI-assisted build', 'Security check', 'Published'] as const;

const Live = () => (
  <span className="vbadge">
    <Check strokeWidth={3.4} /> Live
  </span>
);

/**
 * What is on Salim's screen: the DawnSpar studio console. Drawn as live DOM
 * rather than a screenshot — sharp at any density, weighs nothing, and reads
 * its two rows from the same `apps` data as the rest of the page, so it cannot
 * drift from it. Sizing comes from the `--u` container unit in globals.css, so
 * it scales with the laptop.
 *
 * Everything shown is a fact about the published apps. The pipeline and the
 * terminal illustrate how the work is done; they carry no figures.
 */
export function Dashboard() {
  return (
    <div
      className="dash"
      role="img"
      aria-label={`DawnSpar studio console showing ${apps.length} apps live on Google Play: ${apps
        .map((a) => a.name)
        .join(' and ')}`}
    >
      <nav className="drail" aria-hidden>
        <span className="logo">SE</span>
        {[LayoutGrid, Smartphone, ShieldCheck, Bot].map((Icon, i) => (
          <i key={i} className={i === 1 ? 'on' : undefined}>
            <Icon />
          </i>
        ))}
      </nav>

      <div className="dmain">
        <div className="dtop">
          <span className="dsearch">
            <Smartphone />
            DawnSpar · Apps
            <em>studio</em>
          </span>
          <span className="dexport">
            <Store /> Google Play
          </span>
          <span className="davatar">SE</span>
        </div>

        <div className="dbody">
          <div className="dkpis">
            <div className="dkpi">
              <div className="kt">Apps live</div>
              <div className="kv">{apps.length}</div>
              <div className="kd">Google Play</div>
            </div>
            <div className="dkpi">
              <div className="kt">Platform</div>
              <div className="kv">Android</div>
              <div className="kd">Sports category</div>
            </div>
            <div className="dkpi">
              <div className="kt">Sign-up</div>
              <div className="kv">None</div>
              <div className="kd">No account needed</div>
            </div>
          </div>

          <div className="dtable">
            <div className="dhead">
              <span>App</span>
              <span>Platform</span>
              <span>Price</span>
              <span>Status</span>
            </div>
            {apps.map((app) => (
              <div key={app.slug} className="drow">
                <span className="dapp">
                  <Image src={app.icon} alt="" width={64} height={64} />
                  <span>
                    <b>{app.name}</b>
                    <small>{app.packageId}</small>
                  </span>
                </span>
                <span>{app.platform}</span>
                <span>Free</span>
                <Live />
              </div>
            ))}
          </div>

          <div className="dpipe">
            {PIPELINE.map((step) => (
              <span key={step}>
                <Check strokeWidth={3.2} />
                {step}
              </span>
            ))}
          </div>

          <div className="dterm">
            <p>
              <i>~/boxer-ai</i> <b>$</b> flutter build appbundle --release
            </p>
            <p className="ok">✓ Built app-release.aab</p>
            <p>
              <i>~/boxer-ai</i> <b>$</b> <span className="caret" />
            </p>
          </div>

          <div className="dfoot">
            <span>dawnspar.com</span>
            <span className="dsync">
              <i /> Live on Google Play
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
