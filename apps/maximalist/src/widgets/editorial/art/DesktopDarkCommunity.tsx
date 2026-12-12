import { ReelPoster } from '../reel-poster';
import { PanoramicSource } from '../panoramic-images';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const imgReelDWrrPwkAwvo = '/design/reel-dwrr-pwk-awvo-9a4d523151b73efb.webp';
const imgReelDWpQ2Zwj3Dv = '/design/campaign-640.webp';
const imgReelDXwyPcIxn3G = '/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda.webp';
const imgReelDw7B5AgTs4 = '/design/collection-photo-ff53db7bd876758a.webp';
const imgReelDyGPBcdt = '/design/reel-dy-gpbcdt-b60a8adbd9bf77aa.webp';
const imgPlay = '/design/play-a3dd7bd2367901b7.svg';
const imgPlay1 = '/design/play1-ae710d631830237a.svg';
const imgPlay2 = '/design/play2-16dd2c841c1786f4.svg';

function ReelsMaximalistDesktop({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e6ff22254e'}
      data-figma="2052:53620"
      data-name="Reels / Maximalist / Desktop"
    >
      <ReelPoster
        className="ea58692a7a"
        reel="DWrrPwkAWVO"
        data-figma="2052:53621"
        data-name="Reel · DWrrPwkAWVO"
      >
        <picture>
          <PanoramicSource photo="shop" sizes="min(36vw, 1200px)" />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgReelDWrrPwkAwvo}
          />
        </picture>
        <div className="e38e1b152b" data-figma="2052:53622" data-name="Play reel">
          <div className="ed181bbff7" data-figma="2052:53623" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="e505c1b6ef"
        reel="DWpQ2zwj3Dv"
        data-figma="2052:53626"
        data-name="Reel · DWpQ2zwj3Dv"
      >
        <picture>
          <PanoramicSource
            photo="campaign"
            sizes="(min-resolution: 1.01dppx) max(min(30vw, 840px), 1020px), max(min(14vw, 475px), 520px)"
          />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgReelDWpQ2Zwj3Dv}
          />
        </picture>
        <div className="e795981ce5" data-figma="2052:53627" data-name="Play reel">
          <div className="e81b160a94" data-figma="2052:53628" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="eb508d6973"
        reel="DXwyPCIxn3g"
        data-figma="2052:53631"
        data-name="Reel · DXwyPCIxn3g"
      >
        <picture>
          <PanoramicSource
            photo="jeans"
            sizes="(min-resolution: 1.01dppx) min(23vw, 680px), max(min(14vw, 475px), 520px)"
          />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgReelDXwyPcIxn3G}
          />
        </picture>
        <div className="e795981ce5" data-figma="2052:53632" data-name="Play reel">
          <div className="e81b160a94" data-figma="2052:53633" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay1} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="eabfdbfc59"
        reel="DW7b-5agTs4"
        data-figma="2052:53636"
        data-name="Reel · DW7b-5agTs4"
      >
        <picture>
          <PanoramicSource
            photo="rail"
            sizes="(min-resolution: 1.01dppx) min(23vw, 680px), max(min(14vw, 475px), 520px)"
          />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgReelDw7B5AgTs4}
          />
        </picture>
        <div className="e795981ce5" data-figma="2052:53637" data-name="Play reel">
          <div className="e81b160a94" data-figma="2052:53638" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay2} />
          </div>
        </div>
      </ReelPoster>
      <ReelPoster
        className="e3c813ead0"
        reel="DY-g_P-Bcdt"
        data-figma="2052:53641"
        data-name="Reel · DY-g_P-Bcdt"
      >
        <picture>
          <PanoramicSource
            photo="shoes"
            sizes="(min-resolution: 1.01dppx) min(23vw, 680px), max(min(14vw, 475px), 520px)"
          />
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="ea179b8695"
            src={imgReelDyGPBcdt}
          />
        </picture>
        <div className="e795981ce5" data-figma="2052:53642" data-name="Play reel">
          <div className="e81b160a94" data-figma="2052:53643" data-name="Play">
            <img alt="" className="e0b91ac6d0" src={imgPlay2} />
          </div>
        </div>
      </ReelPoster>
    </div>
  );
}

export default function DesktopDarkCommunity() {
  return (
    <div className="ea6a9103dd" data-figma="39:5536" data-name="Community / 300,000 people">
      <div
        className="e26ca5e126"
        data-figma="2015:44193"
        data-name="Maximalist   ·   Community   /   Desktop"
      >
        <ReelsMaximalistDesktop className="e48cfb34f1" />
        <div className="community-copy">
          <p className="ee4af71f93" data-figma="I2015:44193;2015:43820">
            <Copy message="joinCommunity" />
          </p>
          <p className="e18b7a68ff" data-figma="I2015:44193;2015:43821" data-community-count="">
            +300.000
          </p>
          <p className="ebbe02f4bc" data-figma="I2015:44193;2015:43822">
            <Copy message="communityCount" />
          </p>
          <div className="community-links">
            <a
              data-press="secondary"
              className="e75b114984"
              href="https://instagram.com/conce.outlet"
              data-figma="I2015:44193;2015:43839"
              target="_blank"
              rel="noopener noreferrer"
              data-name="Instagram"
            >
              <p className="e3f3a918a1" data-figma="I2015:44193;2015:43840">
                Instagram ↗
              </p>
            </a>
            <a
              data-press="secondary"
              className="e14c2c00bb"
              href="https://tiktok.com/@conceoutlet"
              data-figma="I2015:44193;2015:43842"
              target="_blank"
              rel="noopener noreferrer"
              data-name="TikTok"
            >
              <p className="e3f3a918a1" data-figma="I2015:44193;2015:43843">
                TikTok ↗
              </p>
            </a>
            <a
              data-press="secondary"
              className="ea72ae6ea8"
              href="https://facebook.com/conceoutlet"
              data-figma="I2015:44193;2015:43845"
              target="_blank"
              rel="noopener noreferrer"
              data-name="Facebook"
            >
              <p className="e3f3a918a1" data-figma="I2015:44193;2015:43846">
                Facebook ↗
              </p>
            </a>
          </div>
          <a
            className="eb251b0270"
            href="https://www.instagram.com/conce.outlet/reels/"
            data-figma="I2015:44193;2053:53603"
            target="_blank"
            rel="noopener noreferrer"
            data-name="Reels · @conce.outlet"
          >
            <p
              className="e334582746"
              data-figma="I2015:44193;2053:53607"
            >{`Reels   /   @conce.outlet   ↗`}</p>
          </a>
        </div>
      </div>
    </div>
  );
}
